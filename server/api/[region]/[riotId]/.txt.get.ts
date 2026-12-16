import { Constants, LolApi, RiotApi } from "twisted";
import { upperFirst } from "scule";

const regions = new Map([
  ["br", Constants.Regions.BRAZIL],
  ["eune", Constants.Regions.EU_EAST],
  ["euw", Constants.Regions.EU_WEST],
  ["jp", Constants.Regions.JAPAN],
  ["kr", Constants.Regions.KOREA],
  ["lan", Constants.Regions.LAT_NORTH],
  ["las", Constants.Regions.LAT_SOUTH],
  ["me", Constants.Regions.MIDDLE_EAST],
  ["na", Constants.Regions.AMERICA_NORTH],
  ["oce", Constants.Regions.OCEANIA],
  ["ru", Constants.Regions.RUSSIA],
  ["sg", Constants.Regions.SINGAPORE],
  ["tr", Constants.Regions.TURKEY],
  ["tw", Constants.Regions.TAIWAN],
  ["vn", Constants.Regions.VIETNAM]
]);

export default defineCachedEventHandler(async (event): Promise<string> => {
  const regionAlias = getRouterParam(event, "region")?.toLowerCase();
  const region = regionAlias ? regions.get(regionAlias) : undefined;
  if (!region) {
    throw createError({ status: 400, message: "Unsupported region" });
  }

  const riotId = getRouterParam(event, "riotId") || "";
  const separator = riotId.lastIndexOf("-");
  if (separator <= 0 || separator === riotId.length - 1) {
    throw createError({ status: 400, message: "Riot ID must use the name-tag format" });
  }

  const gameName = riotId.slice(0, separator);
  const tagLine = riotId.slice(separator + 1);
  const config = useRuntimeConfig(event);
  const riot = new RiotApi(config.riot.apiKey);
  const lol = new LolApi(config.riot.apiKey);
  const accountData = await riot.Account.getByRiotId(
    gameName,
    tagLine,
    Constants.regionToRegionGroupForAccountAPI(region)
  );
  const leagueData = await lol.League.byPUUID(accountData.response.puuid, region);
  const rankedData = leagueData.response.find(entry => entry.queueType === Constants.Queues.RANKED_SOLO_5x5);
  const rankText = rankedData ? `${upperFirst(rankedData.tier.toLowerCase())} ${rankedData.rank} (${rankedData.leaguePoints} LP)` : "Unranked";
  return `${accountData.response.gameName}#${accountData.response.tagLine} | ${rankText}`;
}, {
  maxAge: 3 * 60,
  swr: false,
  getKey: event => `${getRouterParam(event, "region")}/${getRouterParam(event, "riotId")}`,
  group: "api",
  name: "riotId"
});
