/**
 * Clicky Proxy Worker
 *
 * Proxies requests to OpenRouter, Munsit, and AssemblyAI so the app never
 * ships with raw API keys. Keys are stored as Cloudflare secrets.
 *
 * Routes:
 *   POST /chat             → OpenRouter Anthropic-compatible Messages API
 *   GET  /transcribe-stream → Munsit streaming transcription WebSocket
 *   POST /tts              → Munsit text-to-speech API
 *   POST /transcribe-token → AssemblyAI temporary token (legacy fallback)
 */

interface Env {
  OPENROUTER_API_KEY: string;
  MUNSIT_API_KEY: string;
  MUNSIT_VOICE_ID: string;
  ASSEMBLYAI_API_KEY: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    try {
      if (url.pathname === "/transcribe-stream") {
        return await handleMunsitTranscriptionWebSocket(request, env);
      }

      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
      }

      if (url.pathname === "/chat") {
        return await handleChat(request, env);
      }

      if (url.pathname === "/tts") {
        return await handleTTS(request, env);
      }

      if (url.pathname === "/transcribe-token") {
        return await handleTranscribeToken(env);
      }
    } catch (error) {
      console.error(`[${url.pathname}] Unhandled error:`, error);
      return new Response(
        JSON.stringify({ error: String(error) }),
        { status: 500, headers: { "content-type": "application/json" } }
      );
    }

    return new Response("Not found", { status: 404 });
  },
};

/**
 * The macOS app sends Anthropic-style model identifiers like
 * "claude-sonnet-4-6". OpenRouter expects vendor-prefixed, dot-versioned
 * identifiers like "anthropic/claude-sonnet-4.6", so translate before
 * forwarding. Identifiers that already contain a "/" are passed through
 * untouched so callers can request any OpenRouter model directly.
 */
function translateAnthropicModelIdToOpenRouterModelId(anthropicModelId: string): string {
  if (anthropicModelId.includes("/")) {
    return anthropicModelId;
  }

  // "claude-sonnet-4-6" → "claude-sonnet-4.6"
  const dotVersionedModelId = anthropicModelId.replace(
    /-(\d+)-(\d+)$/,
    (_fullMatch, majorVersion, minorVersion) => `-${majorVersion}.${minorVersion}`
  );

  return `anthropic/${dotVersionedModelId}`;
}

async function handleChat(request: Request, env: Env): Promise<Response> {
  const originalRequestBody = await request.json<{ model?: string }>();

  if (typeof originalRequestBody.model === "string") {
    originalRequestBody.model = translateAnthropicModelIdToOpenRouterModelId(
      originalRequestBody.model
    );
  }

  const body = JSON.stringify(originalRequestBody);

  const response = await fetch("https://openrouter.ai/api/v1/messages", {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
      "content-type": "application/json",
    },
    body,
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`[/chat] OpenRouter API error ${response.status}: ${errorBody}`);
    return new Response(errorBody, {
      status: response.status,
      headers: { "content-type": "application/json" },
    });
  }

  return new Response(response.body, {
    status: response.status,
    headers: {
      "content-type": response.headers.get("content-type") || "text/event-stream",
      "cache-control": "no-cache",
    },
  });
}

async function handleMunsitTranscriptionWebSocket(
  request: Request,
  env: Env
): Promise<Response> {
  if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
    return new Response("Expected Upgrade: websocket", { status: 426 });
  }

  const munsitWebSocketURL = new URL("https://api.munsit.com/api/v1/listen");
  munsitWebSocketURL.searchParams.set("encoding", "linear16");
  munsitWebSocketURL.searchParams.set("sample_rate", "16000");
  munsitWebSocketURL.searchParams.set("channels", "1");
  munsitWebSocketURL.searchParams.set("model", "munsit-en-ar");
  munsitWebSocketURL.searchParams.set("language", "ar");
  munsitWebSocketURL.searchParams.set("interim_results", "true");
  munsitWebSocketURL.searchParams.set("endpointing", "800");
  munsitWebSocketURL.searchParams.set("smart_turn", "true");
  munsitWebSocketURL.searchParams.set("api_key", env.MUNSIT_API_KEY);

  return fetch(munsitWebSocketURL, {
    headers: { Upgrade: "websocket" },
  });
}

async function handleTranscribeToken(env: Env): Promise<Response> {
  const response = await fetch(
    "https://streaming.assemblyai.com/v3/token?expires_in_seconds=480",
    {
      method: "GET",
      headers: {
        authorization: env.ASSEMBLYAI_API_KEY,
      },
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`[/transcribe-token] AssemblyAI token error ${response.status}: ${errorBody}`);
    return new Response(errorBody, {
      status: response.status,
      headers: { "content-type": "application/json" },
    });
  }

  const data = await response.text();
  return new Response(data, {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

async function handleTTS(request: Request, env: Env): Promise<Response> {
  const requestBody = await request.json<{ text?: string }>();
  const text = requestBody.text?.trim();

  if (!text) {
    return new Response(JSON.stringify({ error: "text is required" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const response = await fetch(
    "https://api.munsit.com/api/v1/text-to-speech/faseeh-v1-preview",
    {
      method: "POST",
      headers: {
        "x-api-key": env.MUNSIT_API_KEY,
        "content-type": "application/json",
        accept: "audio/wav",
      },
      body: JSON.stringify({
        voice_id: env.MUNSIT_VOICE_ID,
        text,
        stability: 0.5,
        speed: 1.0,
        streaming: false,
        sample_rate: 48_000,
        dialect: "auto",
      }),
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`[/tts] Munsit API error ${response.status}: ${errorBody}`);
    return new Response(errorBody, {
      status: response.status,
      headers: { "content-type": "application/json" },
    });
  }

  return new Response(response.body, {
    status: response.status,
    headers: {
      "content-type": response.headers.get("content-type") || "audio/wav",
    },
  });
}
