import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash, randomBytes } from "node:crypto";
import { ConnectionOAuth } from "../src/lib/connection-oauth.ts";
const env = { CONNECTIONS_ENABLED_PROVIDERS: "Notion,GitHub,Slack,GoogleCalendar,Gmail", CONNECTIONS_PUBLIC_ORIGIN: "https://connect.example.com", CONNECTIONS_SEAL_KEY: "a".repeat(64), NOTION_SOURCE_CLIENT_ID: "notion-client", NOTION_SOURCE_CLIENT_SECRET: "never-in-client-secret", SLACK_SOURCE_CLIENT_ID: "slack-client", SLACK_SOURCE_CLIENT_SECRET: "never-in-client-secret", GOOGLE_SOURCE_CLIENT_ID: "google-client", GOOGLE_SOURCE_CLIENT_SECRET: "never-in-client-secret", GITHUB_SOURCE_CLIENT_ID: "github-client", GITHUB_SOURCE_CLIENT_SECRET: "never-in-client-secret" };
function input(provider = "Notion") { const verifier = randomBytes(32).toString("base64url"); return { verifier, provider, redirect: "http://127.0.0.1:45231/connections/callback", nonce: randomBytes(32).toString("base64url"), challenge: createHash("sha256").update(verifier).digest("base64url") }; }
test("OAuth callback is sealed, nonce-bound and redeemable only by the initiating desktop", async () => {
  let calls = 0;
  const api = new ConnectionOAuth(env, (async (url: unknown, init: RequestInit) => { calls++; assert.equal(url, "https://api.notion.com/v1/oauth/token"); assert.equal(JSON.parse(String(init.body)).code, "one-use-provider-code"); return Response.json({ access_token: "notion-test-access-token", refresh_token: "notion-refresh-token" }); }) as typeof fetch);
  const start = input(); const result = api.start(start); assert.equal(calls, 0);
  assert.ok(!result.authorizationUrl.includes(env.NOTION_SOURCE_CLIENT_SECRET));
  const state = new URL(result.authorizationUrl).searchParams.get("state")!;
  const callback = api.callback(new URLSearchParams({ state, code: "one-use-provider-code" }));
  assert.ok(!callback.includes("one-use-provider-code")); assert.ok(!callback.includes("notion-test-access-token"));
  assert.equal(new URL(callback).searchParams.get("nonce"), start.nonce);
  const ticket = new URL(callback).searchParams.get("ticket")!;
  await assert.rejects(api.exchange({ ticket, verifier: "x".repeat(43) }), /InvalidProof/); assert.equal(calls, 0);
  const tokens = await api.exchange({ ticket, verifier: start.verifier }); assert.equal(tokens.accessToken, "notion-test-access-token"); assert.ok(tokens.refreshProof); assert.equal(calls, 1);
  await assert.rejects(api.refresh({ refreshToken: "another-token", refreshProof: tokens.refreshProof }), /InvalidProof/);
});
test("OAuth rejects foreign redirects, forged or expired state, and separates Gmail permissions", () => {
  let now = 1000; const api = new ConnectionOAuth(env, fetch, () => now);
  for (const redirect of ["https://attacker.example/callback", "http://localhost:45231/connections/callback", "http://127.0.0.1:45231/connections/callback?injected=true", "http://127.0.0.1:80/connections/callback"]) assert.throws(() => api.start({ ...input(), redirect }), /InvalidRedirect/);
  const state = new URL(api.start(input()).authorizationUrl).searchParams.get("state")!;
  assert.throws(() => api.callback(new URLSearchParams({ state: state.slice(1), code: "code" })), /InvalidOAuthState/);
  const cancel = new URL(api.callback(new URLSearchParams({ state, error: "access_denied" }))); assert.equal(cancel.searchParams.get("error"), "SourceCancelled"); assert.ok(!cancel.searchParams.has("ticket"));
  now += 600001; assert.throws(() => api.callback(new URLSearchParams({ state, code: "code" })), /InvalidOAuthState/);
  const gmail = new URL(api.start(input("Gmail")).authorizationUrl); assert.match(gmail.searchParams.get("scope")!, /gmail.readonly/); assert.doesNotMatch(gmail.searchParams.get("scope")!, /gmail.modify|gmail.send|calendar/); assert.equal(gmail.searchParams.get("code_challenge_method"), "S256");
  const calendar = new URL(api.start(input("GoogleCalendar")).authorizationUrl); assert.doesNotMatch(calendar.searchParams.get("scope")!, /gmail/);
  assert.deepEqual(new ConnectionOAuth({}).configured(), []);
  assert.deepEqual(new ConnectionOAuth({ ...env, CONNECTIONS_ENABLED_PROVIDERS: "GoogleCalendar" }).configured(), ["GoogleCalendar"]);
  assert.deepEqual(new ConnectionOAuth({ ...env, CONNECTIONS_ENABLED_PROVIDERS: "" }).configured(), []);
  assert.throws(() => new ConnectionOAuth({ ...env, CONNECTIONS_ENABLED_PROVIDERS: "GoogleCalendar" }).start(input("Gmail")), /OAuthNotConfigured/);
});
test("Slack requests versioned message reads without message-writing scopes", () => {
  const url = new URL(new ConnectionOAuth(env).start(input("Slack")).authorizationUrl);
  assert.deepEqual(url.searchParams.get("user_scope")?.split(",").sort(),
    ["channels:read", "channels:history", "groups:read", "groups:history", "search:read", "im:read", "im:history"].sort());
  assert.ok(!url.searchParams.has("scope"));
});

test("Outlook OAuth uses delegated read scopes, PKCE, bound proof and rotating refresh credentials", async () => {
  const outlookEnv = { ...env, CONNECTIONS_ENABLED_PROVIDERS: "Outlook", OUTLOOK_SOURCE_CLIENT_ID: "outlook-client", OUTLOOK_SOURCE_CLIENT_SECRET: "never-in-client-secret" };
  const requests: URLSearchParams[] = [];
  const api = new ConnectionOAuth(outlookEnv, (async (endpoint: unknown, init: RequestInit) => {
    assert.equal(endpoint, "https://login.microsoftonline.com/common/oauth2/v2.0/token");
    assert.equal(init.method, "POST"); assert.equal(init.redirect, "error");
    const fields = new URLSearchParams(String(init.body)); requests.push(fields);
    return Response.json({ access_token: `outlook-access-token-${requests.length}`, refresh_token: `outlook-refresh-token-${requests.length}`,
      scope: "openid offline_access User.Read Mail.Read", expires_in: 3600 });
  }) as typeof fetch);
  const start = input("Outlook");
  const authorize = new URL(api.start(start).authorizationUrl);
  assert.equal(authorize.origin, "https://login.microsoftonline.com");
  assert.equal(authorize.pathname, "/common/oauth2/v2.0/authorize");
  assert.equal(authorize.searchParams.get("code_challenge"), start.challenge);
  assert.equal(authorize.searchParams.get("code_challenge_method"), "S256");
  assert.deepEqual(new Set(authorize.searchParams.get("scope")!.split(" ")),
    new Set(["openid", "offline_access", "https://graph.microsoft.com/User.Read", "https://graph.microsoft.com/Mail.Read"]));
  assert.doesNotMatch(authorize.href, /Mail\.ReadWrite|Mail\.Send|never-in-client-secret/);
  const state = authorize.searchParams.get("state")!;
  const callback = new URL(api.callback(new URLSearchParams({ state, code: "outlook-provider-code" })));
  const ticket = callback.searchParams.get("ticket")!;
  await assert.rejects(api.exchange({ ticket, verifier: "x".repeat(43) }), /InvalidProof/);
  assert.equal(requests.length, 0);
  const first = await api.exchange({ ticket, verifier: start.verifier });
  assert.equal(requests[0].get("code_verifier"), start.verifier);
  assert.equal(requests[0].get("grant_type"), "authorization_code");
  assert.equal(first.refreshToken, "outlook-refresh-token-1");
  const second = await api.refresh({ refreshToken: first.refreshToken, refreshProof: first.refreshProof });
  assert.equal(requests[1].get("grant_type"), "refresh_token");
  assert.equal(requests[1].get("refresh_token"), first.refreshToken);
  assert.equal(second.refreshToken, "outlook-refresh-token-2");
  await assert.rejects(api.refresh({ refreshToken: first.refreshToken, refreshProof: second.refreshProof }), /InvalidProof/);
});

test("Outlook grant remains unavailable when registration, mail scope or offline refresh is absent", async () => {
  const outlookEnv = { ...env, CONNECTIONS_ENABLED_PROVIDERS: "Outlook", OUTLOOK_SOURCE_CLIENT_ID: "outlook-client", OUTLOOK_SOURCE_CLIENT_SECRET: "never-in-client-secret" };
  assert.deepEqual(new ConnectionOAuth({ ...outlookEnv, OUTLOOK_SOURCE_CLIENT_ID: undefined }).configured(), []);
  assert.throws(() => new ConnectionOAuth({ ...outlookEnv, OUTLOOK_SOURCE_CLIENT_SECRET: undefined }).start(input("Outlook")), /OAuthNotConfigured/);
  const start = input("Outlook");
  const exchange = async (grant: object) => {
    const api = new ConnectionOAuth(outlookEnv, (async () => Response.json(grant)) as typeof fetch);
    const state = new URL(api.start(start).authorizationUrl).searchParams.get("state")!;
    const ticket = new URL(api.callback(new URLSearchParams({ state, code: "provider-code" }))).searchParams.get("ticket")!;
    return api.exchange({ ticket, verifier: start.verifier });
  };
  await assert.rejects(exchange({ access_token: "outlook-access-token", refresh_token: "outlook-refresh-token", scope: "User.Read" }), /SourceScopeUnavailable/);
  await assert.rejects(exchange({ access_token: "outlook-access-token", scope: "User.Read Mail.Read" }), /SourceScopeUnavailable/);
  await assert.rejects(exchange({ access_token: "outlook-access-token", refresh_token: "outlook-refresh-token", scope: "openid offline_access Mail.Read" }), /SourceScopeUnavailable/);
});
