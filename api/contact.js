// api/contact.js
// Vercel serverless function: sends portfolio contact form messages by email
// through the Brevo HTTP API.
// Required env var on Vercel: BREVO_API_KEY.
// Optional env vars: CONTACT_TO (who receives messages) and EMAIL_FROM
// (a sender verified in Brevo, e.g. "Portfolio <you@example.com>").

const DEFAULT_CONTACT_TO = "codewithshivamupadhyay@gmail.com";
const DEFAULT_EMAIL_FROM = "Shivam Portfolio <codewithshivamupadhyay@gmail.com>";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple per-instance rate limit: 5 messages per IP per hour.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_LIMIT;
  if (!limited) recent.push(now);
  hits.set(ip, recent);
  return limited;
}

function parseAddress(value) {
  const match = /^\s*(.*?)\s*<([^>]+)>\s*$/.exec(value);
  if (match) return { name: match[1].replace(/^"|"$/g, "") || undefined, email: match[2] };
  return { email: value.trim() };
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "The contact form is not set up yet.", fallback: "mailto" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid request." });
    }
  }
  body = body || {};

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 80);
  const email = clean(body.email, 160).toLowerCase();
  const subject = clean(body.subject, 150) || "New message from your portfolio";
  const message = clean(body.message, 4000);

  if (!name || !message) return res.status(400).json({ error: "Please fill in your name and message." });
  if (!EMAIL_PATTERN.test(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  if (message.length < 10) return res.status(400).json({ error: "Please write a little more in your message." });

  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  if (isRateLimited(ip)) return res.status(429).json({ error: "Too many messages. Please try again later." });

  const to = process.env.CONTACT_TO || DEFAULT_CONTACT_TO;
  const sender = parseAddress(process.env.EMAIL_FROM || DEFAULT_EMAIL_FROM);

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender,
        to: [{ email: to }],
        replyTo: { email, name },
        subject: `[Portfolio] ${subject}`,
        textContent: `From: ${name} <${email}>\n\n${message}`,
        htmlContent: `<p><b>${escapeHtml(name)}</b> &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error(`Contact email failed: Brevo error ${response.status} ${detail.slice(0, 300)}`);
      return res.status(502).json({ error: "Your message could not be sent right now.", fallback: "mailto" });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error?.message || error);
    return res.status(502).json({ error: "Your message could not be sent right now.", fallback: "mailto" });
  }
}
