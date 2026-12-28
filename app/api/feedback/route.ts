import { validateFeedback } from "@/lib/feedback/validate";

/**
 * Receives teacher feedback and forwards it to the feedback Worker, which stores it.
 * Without FEEDBACK_WORKER_URL there is nowhere honest to put it, so this answers 503
 * and the page says feedback cannot be sent right now. It never pretends to succeed.
 */

// Basic in-memory rate limit: a handful of submissions per address per hour.
// Serverless instances each keep their own count; this only slows down flooding.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const submissions = new Map<string, number[]>();

function rateLimited(address: string, now: number): boolean {
  const recent = (submissions.get(address) ?? []).filter((at) => now - at < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    submissions.set(address, recent);
    return true;
  }
  recent.push(now);
  submissions.set(address, recent);
  return false;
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

  const address =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(address, Date.now())) {
    return Response.json({ error: "rate-limited" }, { status: 429 });
  }

  try {
    const response = await fetch(workerUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...result.value, receivedAt: new Date().toISOString() }),
    });
    if (!response.ok) {
      return Response.json({ error: "unavailable" }, { status: 503 });
    }
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  return Response.json({ ok: true });
}
