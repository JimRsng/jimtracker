import { formatDistanceStrict } from "date-fns";
import { es } from "date-fns/locale";

export default defineEventHandler(async () => {
  const latestHaircut = new Date(2026, 0, 7, 0, 0, 0, 0).getTime();

  return formatDistanceStrict(latestHaircut, Date.now(), { addSuffix: true, locale: es, unit: "day" });
});
