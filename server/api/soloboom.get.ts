import { load } from "cheerio";

export default defineCachedEventHandler(async () => {
  const storage = useStorage("cache");
  const info = await storage.getItem<UserLeague>("info-soloboom-2026");
  if (!info) {
    throw createError({ statusCode: 404, statusMessage: "SoloBoom info not found", fatal: true });
  }

  const soloboomOverlay = await $fetch<string>("/overlay/soloboom/jimrising", {
    baseURL: "https://aurea.gg",
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36",
      "sec-fetch-dest": "document",
      "sec-fetch-mode": "navigate",
      "sec-fetch-site": "same-origin"
    },
    responseType: "text",
    timeout: 10000
  }).catch(() => null);

  if (!soloboomOverlay) {
    throw createError({ statusCode: 503, statusMessage: "SoloBoom leaderboard is currently unavailable", fatal: true });
  }
  const $ = load(soloboomOverlay);
  const placementText = $("span.text-foreground")
    .map((_, element) => $(element).text().trim())
    .get()
    .find(text => /^#\d+$/.test(text));
  if (!placementText) {
    throw createError({ statusCode: 404, statusMessage: "Placement not found", fatal: true });
  }
  return {
    rank: Number(placementText.slice(1))
  };
}, {
  maxAge: 5 * 60, // 5 minutes
  swr: false,
  getKey: () => "rank",
  group: "api",
  name: "soloboom"
});
