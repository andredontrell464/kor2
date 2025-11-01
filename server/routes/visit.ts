import express from "express";
import Redis from "ioredis";

const router = express.Router();

// If REDIS_URL is provided, use Redis for analytics
const redisUrl = process.env.REDIS_URL || process.env.REDIS;
let redisClient: Redis | null = null;
if (redisUrl) {
  try {
    redisClient = new Redis(redisUrl);
    redisClient.on("error", (err) => console.warn("Redis error:", err));
  } catch (e) {
    console.warn("Failed to create Redis client", e);
    redisClient = null;
  }
}

router.post("/visit", async (req, res) => {
  console.log('📝 Visit endpoint called');
  console.log('Headers:', JSON.stringify(req.headers, null, 2));
  console.log('Body:', JSON.stringify(req.body, null, 2));

  try {
    const ip = (req.ip || req.headers["x-forwarded-for"] || "unknown") as string;
    const visitorData = {
      ts: Date.now(),
      ip,
      ...req.body, // Include device info, returning visitor status etc. from client
      headers: {
        userAgent: req.headers["user-agent"],
        acceptLanguage: req.headers["accept-language"],
        referer: req.headers["referer"],
      }
    };
    
    console.log('📊 Processed visitor data:', JSON.stringify(visitorData, null, 2));

    // Store analytics in Redis if available
    if (redisClient) {
      await redisClient.rpush("visits:analytics", JSON.stringify(visitorData));
    }

    // Forward to webhook if configured
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL_VISITS;
    console.log('🔍 Environment variables:', {
      DISCORD_WEBHOOK_URL_VISITS: process.env.DISCORD_WEBHOOK_URL_VISITS,
      NODE_ENV: process.env.NODE_ENV
    });
    console.log('🎮 Discord visits webhook URL configured:', !!webhookUrl);
    
    if (webhookUrl) {
      try {
        const content = `New site visit:\n` +
          `🌐 IP: ${visitorData.ip}\n` +
          `📱 Device: ${req.body.deviceType || "unknown"}\n` +
          `📍 Path: ${req.body.path || "/"}\n` +
          `🌍 Language: ${visitorData.headers.acceptLanguage || "unknown"}\n` +
          `↩️ Referrer: ${visitorData.headers.referer || "direct"}\n` +
          `🔍 UA: ${visitorData.headers.userAgent}`;

        console.log('📨 Sending to Discord webhook:', content);

        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content })
        });
      } catch (err) {
        console.warn("Webhook send failed:", err);
      }
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("/api/visit error", err);
    return res.status(500).send("Server error");
  }
});

export default router;