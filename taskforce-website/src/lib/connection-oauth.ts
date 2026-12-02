import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

export const cloudProviders = [
  "Notion",
  "GitHub",
  "Slack",
  "GoogleCalendar",
  "Gmail",
  "Outlook",
] as const;
export type CloudProvider = (typeof cloudProviders)[number];
type Env = Record<string, string | undefined>;
type Grant = {
  kind: "state" | "ticket" | "refresh";
  provider: CloudProvider;
  expires: number;
  redirect?: string;
  nonce?: string;
  challenge?: string;
  code?: string;
  tokenHash?: string;
};
const googleScopes = {
  GoogleCalendar:
    "openid email https://www.googleapis.com/auth/calendar.calendarlist.readonly https://www.googleapis.com/auth/calendar.events.readonly",
  Gmail: "openid email https://www.googleapis.com/auth/gmail.readonly",
};
const prefix = (p: CloudProvider) =>
  p === "GoogleCalendar" || p === "Gmail" ? "GOOGLE" : p.toUpperCase();
const hash = (s: string) => createHash("sha256").update(s).digest("base64url");
const equal = (a: string, b: string) =>
  a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
export class ConnectionOAuth {
  private env: Env;
  private request: typeof fetch;
  private now: () => number;
  constructor(env: Env, request: typeof fetch = fetch, now = Date.now) {
    this.env = env;
    this.request = request;
    this.now = now;
  }
  private origin() {
    const url = new URL(
      this.env.CONNECTIONS_PUBLIC_ORIGIN || "https://unconfigured.invalid",
    );
    if (
      url.protocol !== "https:" &&
      !(this.env.NODE_ENV !== "production" && url.hostname === "127.0.0.1")
    )
      throw new Error("OAuthNotConfigured");
    return url.origin;
  }
  private key() {
    const key = Buffer.from(this.env.CONNECTIONS_SEAL_KEY || "", "hex");
    if (key.length !== 32) throw new Error("OAuthNotConfigured");
    return key;
  }
  configured() {
    const enabled = (this.env.CONNECTIONS_ENABLED_PROVIDERS ?? "").split(",").map((p) => p.trim());
    return cloudProviders.filter((p) => {
      if (!enabled.includes(p)) return false;
      try {
        this.key();
        this.origin();
      } catch {
        return false;
      }
      const name = prefix(p);
      return (
        !!this.env.CONNECTIONS_PUBLIC_ORIGIN &&
        !!this.env[`${name}_SOURCE_CLIENT_ID`] &&
        !!this.env[`${name}_SOURCE_CLIENT_SECRET`]
      );
    });
  }
  private provider(p: unknown): CloudProvider {
    if (!cloudProviders.includes(p as CloudProvider))
      throw new Error("InvalidProvider");
    if (!this.configured().includes(p as CloudProvider))
      throw new Error("OAuthNotConfigured");
    return p as CloudProvider;
  }
  private seal(data: Grant) {
    const iv = randomBytes(12),
      cipher = createCipheriv("aes-256-gcm", this.key(), iv);
    const value = Buffer.concat([
      cipher.update(JSON.stringify(data)),
      cipher.final(),
    ]);
    return Buffer.concat([iv, cipher.getAuthTag(), value]).toString(
      "base64url",
    );
  }
  private unseal(input: unknown, kind: Grant["kind"]): Grant {
    try {
      if (typeof input !== "string" || input.length > 12000) throw 0;
      const bytes = Buffer.from(input, "base64url"),
        cipher = createDecipheriv(
          "aes-256-gcm",
          this.key(),
          bytes.subarray(0, 12),
        );
      cipher.setAuthTag(bytes.subarray(12, 28));
      const data: Grant = JSON.parse(
        Buffer.concat([
          cipher.update(bytes.subarray(28)),
          cipher.final(),
        ]).toString(),
      );
      if (
        data.kind !== kind ||
        data.expires < this.now() ||
        !cloudProviders.includes(data.provider)
      )
        throw 0;
      return data;
    } catch {
      throw new Error("InvalidOAuthState");
    }
  }
  start(input: {
    provider: unknown;
    redirect: unknown;
    nonce: unknown;
    challenge: unknown;
  }) {
    const provider = this.provider(input.provider);
    const redirect = new URL(String(input.redirect));
    if (
      redirect.protocol !== "http:" ||
      redirect.hostname !== "127.0.0.1" ||
      !redirect.port ||
      Number(redirect.port) < 1024 ||
      redirect.pathname !== "/connections/callback" ||
      redirect.search ||
      redirect.hash ||
      redirect.username ||
      redirect.password
    )
      throw new Error("InvalidRedirect");
    if (
      typeof input.nonce !== "string" ||
      !/^[A-Za-z0-9_-]{43}$/.test(input.nonce) ||
      typeof input.challenge !== "string" ||
      !/^[A-Za-z0-9_-]{43}$/.test(input.challenge)
    )
      throw new Error("InvalidInput");
    const state = this.seal({
      kind: "state",
      provider,
      redirect: redirect.href,
      nonce: input.nonce,
      challenge: input.challenge,
      expires: this.now() + 600_000,
    });
    const callback = `${this.origin()}/api/connections/callback`;
    const url = new URL(
      provider === "Notion"
        ? "https://api.notion.com/v1/oauth/authorize"
        : provider === "Slack"
          ? "https://slack.com/oauth/v2/authorize"
          : provider === "GitHub"
            ? "https://github.com/login/oauth/authorize"
            : provider === "Outlook"
              ? "https://login.microsoftonline.com/common/oauth2/v2.0/authorize"
              : "https://accounts.google.com/o/oauth2/v2/auth",
    );
    url.search = new URLSearchParams({
      client_id: this.env[`${prefix(provider)}_SOURCE_CLIENT_ID`]!,
      redirect_uri: callback,
      state,
      response_type: "code",
    }).toString();
    if (provider === "Notion") url.searchParams.set("owner", "user");
    if (provider === "Slack")
      url.searchParams.set(
        "user_scope",
        "channels:read,channels:history,groups:read,groups:history,search:read,im:read,im:history",
      );
    if (provider === "Outlook") {
      url.searchParams.set("scope", "openid offline_access https://graph.microsoft.com/User.Read https://graph.microsoft.com/Mail.Read");
      url.searchParams.set("prompt", "select_account");
    }
    if (provider === "GitHub" || provider === "Outlook") {
      url.searchParams.set("code_challenge", input.challenge);
      url.searchParams.set("code_challenge_method", "S256");
    }
    if (provider === "GoogleCalendar" || provider === "Gmail") {
      url.searchParams.set("scope", googleScopes[provider]);
      url.searchParams.set("access_type", "offline");
      url.searchParams.set("prompt", "consent select_account");
      url.searchParams.set("code_challenge", input.challenge);
      url.searchParams.set("code_challenge_method", "S256");
    }
    return { authorizationUrl: url.href };
  }
  callback(query: URLSearchParams) {
    const state = this.unseal(query.get("state"), "state");
    const target = new URL(state.redirect!);
    target.searchParams.set("nonce", state.nonce!);
    if (query.has("error")) target.searchParams.set("error", "SourceCancelled");
    else {
      const code = query.get("code");
      if (!code || code.length > 4096) throw new Error("InvalidOAuthCode");
      target.searchParams.set(
        "ticket",
        this.seal({
          ...state,
          kind: "ticket",
          code,
          expires: Math.min(state.expires, this.now() + 120_000),
        }),
      );
    }
    return target.href;
  }
  async exchange(input: { ticket: unknown; verifier: unknown }) {
    const ticket = this.unseal(input.ticket, "ticket");
    if (
      typeof input.verifier !== "string" ||
      !/^[A-Za-z0-9_-]{43}$/.test(input.verifier) ||
      !equal(hash(input.verifier), ticket.challenge!)
    )
      throw new Error("InvalidProof");
    return this.token(ticket.provider, {
      grant_type: "authorization_code",
      code: ticket.code!,
      redirect_uri: `${this.origin()}/api/connections/callback`,
      ...(["GitHub", "GoogleCalendar", "Gmail", "Outlook"].includes(ticket.provider)
        ? { code_verifier: input.verifier }
        : {}),
    });
  }
  async refresh(input: { refreshToken: unknown; refreshProof: unknown }) {
    const proof = this.unseal(input.refreshProof, "refresh");
    if (
      typeof input.refreshToken !== "string" ||
      input.refreshToken.length > 16000 ||
      !equal(hash(input.refreshToken), proof.tokenHash!)
    )
      throw new Error("InvalidProof");
    return this.token(proof.provider, {
      grant_type: "refresh_token",
      refresh_token: input.refreshToken,
    });
  }
  private async token(provider: CloudProvider, fields: Record<string, string>) {
    this.provider(provider);
    const name = prefix(provider),
      clientId = this.env[`${name}_SOURCE_CLIENT_ID`]!,
      secret = this.env[`${name}_SOURCE_CLIENT_SECRET`]!;
    const endpoint =
      provider === "Notion"
        ? "https://api.notion.com/v1/oauth/token"
        : provider === "Slack"
          ? "https://slack.com/api/oauth.v2.access"
          : provider === "GitHub"
            ? "https://github.com/login/oauth/access_token"
            : provider === "Outlook"
              ? "https://login.microsoftonline.com/common/oauth2/v2.0/token"
              : "https://oauth2.googleapis.com/token";
    const response = await this.request(endpoint, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
      headers: {
        Accept: "application/json",
        "Content-Type":
          provider === "Notion"
            ? "application/json"
            : "application/x-www-form-urlencoded",
        ...(provider === "Notion"
          ? {
              Authorization: `Basic ${Buffer.from(`${clientId}:${secret}`).toString("base64")}`,
            }
          : {}),
      },
      body:
        provider === "Notion"
          ? JSON.stringify(fields)
          : new URLSearchParams({
              ...fields,
              client_id: clientId,
              client_secret: secret,
            }).toString(),
    });
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error("SourceAuthenticationRequired");
    }
    const reader = response.body?.getReader();
    if (!reader) throw new Error("SourceUnavailable");
    let bytes = 0;
    const chunks: Uint8Array[] = [];
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      bytes += part.value.length;
      if (bytes > 64000) {
        await reader.cancel();
        throw new Error("SourceUnavailable");
      }
      chunks.push(part.value);
    }
    const data = JSON.parse(Buffer.concat(chunks).toString());
    if (data.error || data.ok === false)
      throw new Error("SourceAuthenticationRequired");
    const result =
      provider === "Slack" && data.authed_user ? data.authed_user : data;
    if (
      typeof result.access_token !== "string" ||
      result.access_token.length < 10 ||
      result.access_token.length > 16000
    )
      throw new Error("SourceAuthenticationRequired");
    if (provider === "Outlook") {
      const scopes = new Set(typeof result.scope === "string" ? result.scope.toLowerCase().split(/\s+/).map((scope: string) => scope.replace("https://graph.microsoft.com/", "")) : []);
      if (!scopes.has("mail.read") || !scopes.has("user.read") || !(result.refresh_token || fields.refresh_token))
        throw new Error("SourceScopeUnavailable");
    }
    const refresh = result.refresh_token || fields.refresh_token;
    return {
      provider,
      accessToken: result.access_token,
      ...(typeof refresh === "string"
        ? {
            refreshToken: refresh,
            refreshProof: this.seal({
              kind: "refresh",
              provider,
              tokenHash: hash(refresh),
              expires: this.now() + 365 * 86400000,
            }),
          }
        : {}),
      ...(Number.isFinite(result.expires_in)
        ? { expiresAt: this.now() + result.expires_in * 1000 }
        : {}),
    };
  }
}
