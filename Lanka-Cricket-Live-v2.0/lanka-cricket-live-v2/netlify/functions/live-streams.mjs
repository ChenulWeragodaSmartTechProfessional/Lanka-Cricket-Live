const APPROVED_CHANNELS = [
  { name: "Sri Lanka Cricket", handle: "srilankacricket" },
  { name: "TalentTV Sports", handle: "Talenttvsports" },
  { name: "ThePapare.com", handle: "thepapareofficial" },
  { name: "International Cricket Council", handle: "ICC" }
];

const json = (body, status = 200, extraHeaders = {}) => new Response(
  JSON.stringify(body),
  {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      // Cache the same response across Netlify's CDN for one hour.
      "Netlify-CDN-Cache-Control": "public, durable, max-age=3600, stale-while-revalidate=300",
      ...extraHeaders
    }
  }
);

async function youtube(endpoint, params, apiKey) {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${endpoint}`);
  for (const [key, value] of Object.entries({ ...params, key: apiKey })) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }
  const response = await fetch(url);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const reason = data?.error?.errors?.[0]?.reason || "youtube_api_error";
    throw new Error(reason);
  }
  return data;
}

export default async (request) => {
  if (request.method !== "GET") {
    return json({ code: "METHOD_NOT_ALLOWED", message: "Use GET." }, 405, { Allow: "GET" });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return json({
      code: "API_KEY_MISSING",
      message: "The site owner must add YOUTUBE_API_KEY in Netlify environment variables."
    }, 503, { "Netlify-CDN-Cache-Control": "no-store" });
  }

  try {
    const channelResults = await Promise.all(APPROVED_CHANNELS.map(async (channel) => {
      const data = await youtube("channels", {
        part: "id,snippet",
        forHandle: channel.handle,
        maxResults: 1
      }, apiKey);
      const item = data.items?.[0];
      return item ? {
        id: item.id,
        name: channel.name,
        handle: channel.handle
      } : null;
    }));

    const resolvedChannels = channelResults.filter(Boolean);
    if (!resolvedChannels.length) {
      return json({ streams: [], checkedAt: new Date().toISOString(), warning: "No approved channel handles resolved." });
    }

    const embedApprovedIds = new Set(
      (process.env.EMBED_APPROVED_CHANNEL_IDS || "")
        .split(",").map(value => value.trim()).filter(Boolean)
    );

    const results = await Promise.all(resolvedChannels.map(async (channel) => {
      const data = await youtube("search", {
        part: "snippet",
        channelId: channel.id,
        eventType: "live",
        type: "video",
        videoEmbeddable: "true",
        regionCode: "LK",
        q: "cricket",
        order: "date",
        maxResults: 10
      }, apiKey);

      return (data.items || []).map(item => ({
        videoId: item.id?.videoId,
        title: item.snippet?.title || "Live cricket",
        channelTitle: channel.name,
        channelId: channel.id,
        thumbnail: item.snippet?.thumbnails?.high?.url ||
          item.snippet?.thumbnails?.medium?.url ||
          item.snippet?.thumbnails?.default?.url || "",
        publishedAt: item.snippet?.publishedAt || null,
        // Embedding is OFF unless the site owner has explicit permission
        // for this broadcaster's streams and adds its channel ID below.
        embedAllowed: embedApprovedIds.has(channel.id)
      })).filter(stream => stream.videoId);
    }));

    const streams = results.flat()
      .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));

    return json({
      streams,
      checkedAt: new Date().toISOString(),
      sourcesChecked: resolvedChannels.map(channel => channel.name),
      policy: "Only allowlisted broadcaster channels are searched. Embedding is disabled unless explicitly approved by the site owner."
    });
  } catch (error) {
    // Avoid returning the API key or full upstream URL to visitors.
    return json({
      code: "LIVE_LOOKUP_FAILED",
      message: "YouTube live lookup failed. Check the API key, API enablement and quota in Google Cloud.",
      detail: String(error.message || "Unknown error")
    }, 502, { "Netlify-CDN-Cache-Control": "no-store" });
  }
};
