import { ConnectionOAuth } from "../../../../lib/connection-oauth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
};
const service = () => new ConnectionOAuth(process.env);
type Context = { params: Promise<{ action: string }> };
export async function GET(request: Request, context: Context) {
  const { action } = await context.params;
  try {
    if (action === "status")
      return Response.json({ providers: service().configured() }, { headers });
    if (action === "callback")
      return new Response(null, {
        status: 303,
        headers: {
          ...headers,
          Location: service().callback(new URL(request.url).searchParams),
        },
      });
    return new Response(null, { status: 404, headers });
  } catch {
    return new Response(
      "Connection expired or cancelled. Return to Taskforce and try again.",
      { status: 400, headers },
    );
  }
}
export async function POST(request: Request, context: Context) {
  const { action } = await context.params;
  if (
    !request.headers.get("content-type")?.startsWith("application/json") ||
    request.headers.has("origin")
  )
    return new Response(null, { status: 403, headers });
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error("InvalidInput");
    let bytes = 0;
    const chunks: Uint8Array[] = [];
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      bytes += part.value.length;
      if (bytes > 32000) {
        await reader.cancel();
        throw new Error("InvalidInput");
      }
      chunks.push(part.value);
    }
    const input = JSON.parse(Buffer.concat(chunks).toString());
    const api = service();
    const result =
      action === "start"
        ? api.start(input)
        : action === "exchange"
          ? await api.exchange(input)
          : action === "refresh"
            ? await api.refresh(input)
            : null;
    return Response.json(result, {
      status: result === null ? 404 : 200,
      headers,
    });
  } catch (error) {
    const allowed = [
      "OAuthNotConfigured",
      "InvalidProvider",
      "InvalidOAuthState",
      "InvalidProof",
      "InvalidRedirect",
      "SourceAuthenticationRequired",
    ];
    const code =
      error instanceof Error && allowed.includes(error.message)
        ? error.message
        : "SourceUnavailable";
    return Response.json({ error: code }, { status: 400, headers });
  }
}
