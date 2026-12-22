import { Resend } from "resend";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 12_000;
const MESSAGE_LIMIT = 5_000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 3;
const CONTACT_RECIPIENT = "sejwalateri18@gmail.com";
const requestsByIp = new Map();
let lastRateLimitCleanup = 0;

function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers });
}

function validEmail(value) {
  return typeof value === "string" && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function getClientIp(request) {
  const forwarded = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip");
  return forwarded?.split(",")[0].trim() || "unknown";
}

function consumeRateLimit(ip, now) {
  const existing = requestsByIp.get(ip);
  if (!existing || existing.resetAt <= now) {
    requestsByIp.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true };
  }
  if (existing.count >= RATE_LIMIT) return { allowed: false, retryAfter: Math.ceil((existing.resetAt - now) / 1000) };

  existing.count += 1;
  return { allowed: true };
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return json({ error: "This request could not be verified." }, 403);
      }
    } catch {
      return json({ error: "This request could not be verified." }, 403);
    }
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) return json({ error: "The submitted message is too large." }, 413);
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return json({ error: "Send the contact form as JSON." }, 415);
  }

  let payload;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return json({ error: "The submitted message is too large." }, 413);
    }
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "The submitted form could not be read." }, 400);
  }

  const name = typeof payload?.name === "string" ? payload.name.trim() : "";
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";
  const website = typeof payload?.website === "string" ? payload.website.trim() : "";

  if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) {
    return json({ error: "Enter a valid name of up to 100 characters." }, 400);
  }
  if (!validEmail(email)) return json({ error: "Enter a valid email address." }, 400);
  if (message.length < 10 || message.length > MESSAGE_LIMIT) {
    return json({ error: "Your message must be between 10 and 5,000 characters." }, 400);
  }

  // Quietly discard likely bots that fill the visually hidden field.
  if (website) return json({ ok: true, filtered: true });

  const now = Date.now();
  if (now - lastRateLimitCleanup > 60_000) {
    lastRateLimitCleanup = now;
    for (const [key, entry] of requestsByIp) {
      if (entry.resetAt <= now) requestsByIp.delete(key);
    }
  }
  const limit = consumeRateLimit(getClientIp(request), now);
  if (!limit.allowed) {
    return json(
      { error: "Too many messages were submitted. Please wait a little while and try again." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return json({ error: "Email delivery is temporarily unavailable. Please email me directly." }, 503);
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [CONTACT_RECIPIENT],
      replyTo: email,
      subject: "New portfolio contact message",
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (error || !data?.id) {
      return json({ error: "The email provider couldn’t accept your message. Please try again or email me directly." }, 502);
    }

    return json({ ok: true });
  } catch {
    return json({ error: "The contact service could not be reached. Please try again or email me directly." }, 502);
  }
}
