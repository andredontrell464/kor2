import express from "express";
import { z } from "zod";
import Redis from "ioredis";

const router = express.Router();

const ContactSchema = z.object({
  firstName: z.string().max(100).optional(),
  lastName: z.string().max(100).optional(),
  email: z.string().email(),
  interest: z.string().max(200).optional(),
  budget: z.string().max(100).optional(),
  description: z.string().max(2000).optional(),
});

// Rate limiting defaults
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 6; // max 6 submissions per IP per window

// If REDIS_URL is provided, use Redis for rate-limiting and analytics
const redisUrl = process.env.REDIS_URL || process.env.REDIS;
let redisClient: Redis | null = null;
if (redisUrl) {
  try {
    redisClient = new Redis(redisUrl);
    // optional: handle errors gracefully
    redisClient.on("error", (err) => console.warn("Redis error:", err));
  } catch (e) {
    console.warn("Failed to create Redis client, falling back to in-memory limiter", e);
    redisClient = null;
  }
}

// In-memory fallback (per process)
const ipTimestamps = new Map<string, number[]>();

const disposableDomains = new Set([
  "mailinator.com",
  "10minutemail.com",
  "temp-mail.org",
  "yopmail.com",
  "guerrillamail.com",
  "maildrop.cc",
  "trashmail.com",
  "tempmail.com",
  "dispostable.com",
]);

const isDisposable = (email: string) => {
  const parts = email.split("@");
  if (parts.length < 2) return false;
  return disposableDomains.has(parts[1].toLowerCase());
};

router.post("/contact", async (req, res) => {
  try {
    const ip = (req.ip || req.headers["x-forwarded-for"] || "unknown") as string;

    // Rate limiting (Redis if available, otherwise in-memory)
    const now = Date.now();
    if (redisClient) {
      const key = `contact:ip:${ip}`;
      // Increment and set expiry atomically
      const count = await redisClient.incr(key);
      if (count === 1) {
        await redisClient.pexpire(key, RATE_LIMIT_WINDOW_MS);
      }
      if (count > RATE_LIMIT_MAX) {
        // Log blocked attempt to analytics
        await redisClient.rpush("contact:analytics", JSON.stringify({ ts: now, ip, email: req.body?.email || null, success: false, reason: "rate_limited" }));
        return res.status(429).send("Too many submissions, please try again later.");
      }
    } else {
      const timestamps = ipTimestamps.get(ip) || [];
      const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (recent.length >= RATE_LIMIT_MAX) {
        return res.status(429).send("Too many submissions, please try again later.");
      }
      recent.push(now);
      ipTimestamps.set(ip, recent);
    }

    const parsed = ContactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.format() });
    }

    const payload = parsed.data;

    if (isDisposable(payload.email)) {
      if (redisClient) await redisClient.rpush("contact:analytics", JSON.stringify({ ts: Date.now(), ip, email: payload.email, success: false, reason: 'disposable_email' }));
      return res.status(400).send("Disposable email addresses are not allowed.");
    }

    // Send to Discord webhook if configured
    const discordWebhook = process.env.DISCORD_WEBHOOK_URL_CONTACT;
    console.log('🎮 Discord contact webhook URL configured:', !!discordWebhook);

    let sentToDiscord = false;
    if (discordWebhook) {
      try {
        const content = `📬 New contact submission:\n` +
          `👤 Name: **${payload.firstName || ""} ${payload.lastName || ""}**\n` +
          `📧 Email: ${payload.email}\n` +
          `🎯 Interest: ${payload.interest || "-"}\n` +
          `💰 Budget: ${payload.budget || "-"}\n` +
          `📝 Description:\n${payload.description || "(no description)"}`;

        console.log('📨 Sending to Discord webhook:', content);
        const doFetch: typeof fetch | undefined = (globalThis as any).fetch;
        if (doFetch) {
          await doFetch(discordWebhook, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content }),
          });
          sentToDiscord = true;
        } else {
          console.warn("fetch is not available in this Node runtime; Discord webhook not sent");
        }
      } catch (err) {
        console.warn("Discord webhook send failed:", err);
      }
    }

    // Log analytics event (success or failure)
    try {
      if (redisClient) {
        await redisClient.rpush("contact:analytics", JSON.stringify({ ts: Date.now(), ip, email: payload.email, success: true, sentToDiscord }));
      }
    } catch (e) {
      console.warn("Failed to push analytics to Redis:", e);
    }

    // Only send Discord webhook; email sending removed per request

    // Return success
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("/api/contact error", err);
    return res.status(500).send("Server error");
  }
});

export default router;
