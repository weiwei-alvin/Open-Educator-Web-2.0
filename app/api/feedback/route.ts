import { validateFeedback } from "@/lib/feedback/validate";

/**
 * Receives teacher feedback and forwards it to the feedback Worker, which stores it.
 * Without FEEDBACK_WORKER_URL there is nowhere honest to put it, so this answers 503
 * and the page says feedback cannot be sent right now. It never pretends to succeed.
 */

// Rate limiting lives in the Worker (KV counters), so it holds across serverless instances.
// We only pass a salted hash of the address; the Worker never sees the raw address.
async function clientKey(address: string, secret: string): Promise<string> {
  const data = new TextEncoder().encode(`${secret}:${address}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad-request" }, { status: 400 });
  }
  const result = validateFeedback(body);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 400 });
  }

  const workerUrl = process.env.FEEDBACK_WORKER_URL;
  if (!workerUrl) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const secret = process.env.FEEDBACK_WORKER_SECRET;
  if (!secret) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const headers: Record<string, string> = {
    "content-type": "application/json",
    "x-oew-feedback-secret": secret,
  };
  if (address) headers["x-oew-client"] = await clientKey(address, secret);

  try {
    const response = await fetch(workerUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...result.value, receivedAt: new Date().toISOString() }),
    });
    if (response.status === 429) {
      return Response.json({ error: "rate-limited" }, { status: 429 });
    }
    if (!response.ok) {
      return Response.json({ error: "unavailable" }, { status: 503 });
    }
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  return Response.json({ ok: true });
}
