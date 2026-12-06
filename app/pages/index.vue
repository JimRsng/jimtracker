<template>
  <TrackerInfo />
  <NuxtLink
    to="/season/2026/soloboom"
    aria-label="Ver SoloBoom 2026"
    class="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-md border border-orange-300/40 bg-neutral-950/90 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow-[0_0_16px_2px_rgba(251,146,60,0.45)] backdrop-blur transition-all hover:border-orange-300 hover:bg-neutral-900 hover:shadow-[0_0_22px_3px_rgba(251,146,60,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
  >
    <span>SoloBoom</span>
    <span class="rounded-full bg-orange-500/15 px-2 py-0.5 text-xs text-orange-300">2026</span>
    <Icon name="ph:arrow-right-bold" size="16" class="text-orange-300" />
  </NuxtLink>
</template>
