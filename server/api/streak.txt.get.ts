export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const soloboom = query.soloboom as string;

  const info = await $fetch("/api/info", {
    query: soloboom ? { soloboom } : {}
  });

  if (info.streak > 0) {
    const streakText = info.streak === 1 ? "victoria" : "victorias seguidas";
    return `${info.user?.gameName} tiene una racha de ${info.streak} ${streakText}! 🔥`;
  }
  if (info.streak < 0) {
    const streakText = info.streak === -1 ? "derrota" : "derrotas seguidas";
    return `${info.user?.gameName} tiene una racha de ${-info.streak} ${streakText}. JU`;
  }

  return "No se pudo determinar la racha";
});
