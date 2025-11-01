import { Handler } from "@netlify/functions";

export const handler: Handler = async (event, context) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    console.log('Visit function called with method:', event.httpMethod);
    console.log('Headers:', JSON.stringify(event.headers, null, 2));
    console.log('Body:', event.body);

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
    
    console.log('Processed visitor data:', JSON.stringify(visitorData, null, 2));

    // Forward to webhook if configured
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    console.log('🎮 Discord webhook URL configured:', !!webhookUrl);
    
    if (webhookUrl) {
      try {
        const content = `New site visit:\n` +
          `🌐 IP: ${visitorData.ip}\n` +
          `📱 Device: ${JSON.parse(event.body || "{}").deviceType || "unknown"}\n` +
          `📍 Path: ${JSON.parse(event.body || "{}").path || "/"}\n` +
          `🌍 Language: ${visitorData.headers.acceptLanguage || "unknown"}\n` +
          `↩️ Referrer: ${visitorData.headers.referer || "direct"}\n` +
          `🔍 UA: ${visitorData.headers.userAgent}`;

        console.log('📨 Sending to Discord webhook:', content);

        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content })
        });

        const result = await response.text();
        console.log('📬 Discord webhook response:', response.status, result);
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