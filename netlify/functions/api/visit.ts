import { Handler } from "@netlify/functions";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    const ip = event.headers["x-forwarded-for"] || event.headers["client-ip"] || "unknown";
    const visitorData = {
      ts: Date.now(),
      ip,
      ...JSON.parse(event.body || "{}"),
      headers: {
        userAgent: event.headers["user-agent"],
        acceptLanguage: event.headers["accept-language"],
        referer: event.headers["referer"],
      }
    };

    // Forward to webhook if configured
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const content = `New site visit:\n` +
          `🌐 IP: ${visitorData.ip}\n` +
          `📱 Device: ${visitorData.deviceType}\n` +
          `🔄 Returning: ${visitorData.returningUser ? "Yes" : "No"}\n` +
          `📍 Path: ${visitorData.path}\n` +
          `🌍 Language: ${visitorData.headers.acceptLanguage}\n` +
          `↩️ Referrer: ${visitorData.headers.referer || "direct"}\n` +
          `📺 Screen: ${JSON.stringify(visitorData.screen) || "unknown"}\n` +
          `🔍 UA: ${visitorData.headers.userAgent}`;

        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content })
        });
      } catch (err) {
        console.warn("Webhook send failed:", err);
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true }),
    };
  } catch (err) {
    console.error("/api/visit error", err);
    return {
      statusCode: 500,
      body: "Server error",
    };
  }
};