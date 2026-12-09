const ALLOWED_MODELS = new Set([
  "gpt-4o-mini",
  "gpt-4o",
  "gpt-4.1-mini"
]);

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowOrigin =
      origin === "https://mohamed-emad-2027.github.io" ||
      origin.startsWith("http://localhost") ||
      origin.startsWith("http://127.0.0.1")
        ? origin
        : "https://mohamed-emad-2027.github.io";

    const corsHeaders = {
      "Access-Control-Allow-Origin": allowOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: corsHeaders });
    }

    if (!env.OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ error: { message: "OPENAI_API_KEY is not configured in Worker secrets." } }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await request.json();
    const safeModel = ALLOWED_MODELS.has(body?.model) ? body.model : "gpt-4o-mini";
    const payload = {
      ...(body?.payload || {}),
      model: safeModel,
      stream: Boolean(body?.stream)
    };

    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${env.OPENAI_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const headers = new Headers(corsHeaders);
    headers.set("Content-Type", openaiRes.headers.get("Content-Type") || "application/json");
    return new Response(openaiRes.body, { status: openaiRes.status, headers });
  }
};
