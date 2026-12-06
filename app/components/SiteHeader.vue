<script setup lang="ts">
const { pages: navPages, bodyPages } = await useNavbar();
</script>

<template>
  <UHeader>
    <template #title>
      <div class="flex items-center gap-2">
        <img :src="SITE.logo" class="h-10 w-auto light:invert" :alt="SITE.main">
        <h1 class="font-normal text-lg uppercase font-bebas tracking-widest">{{ SITE.main }}</h1>
      </div>
    </template>
    <UNavigationMenu
      id="nav-main"
      :items="navPages.main"
      variant="link"
      class="w-full justify-center"
      :ui="{ linkLabel: 'uppercase', item: 'p-0' }"
    />
    <USeparator orientation="vertical" class="h-8 mx-4" color="primary" />
    <UNavigationMenu
      :items="navPages.apps"
      variant="link"
      class="w-full justify-center"
      :ui="{ linkLabel: 'uppercase', item: 'p-0' }"
    />
    <template #body>
      <UNavigationMenu
        id="nav-body-main"
        :items="bodyPages.main"
        variant="link"
        orientation="vertical"
        class="w-full justify-center"
        :ui="{ linkLabel: 'uppercase' }"
      />
      <USeparator orientation="horizontal" class="my-4" color="primary" />
      <UNavigationMenu
        :items="bodyPages.apps"
        variant="link"
        orientation="vertical"
        class="w-full justify-center"
        :ui="{ linkLabel: 'uppercase' }"
      />
    </template>
  </UHeader>
  <SiteHeaderToggler>
    <UHeader :toggle="false">
      <UNavigationMenu
        :items="bodyPages.apps?.find(item => item.label === SITE.name)?.children || []"
        variant="link"
        arrow
        content-orientation="vertical"
      />

      <template #title>
        <div class="flex items-center gap-2">
          <h2>{{ SITE.name }}</h2>
        </div>
      </template>
    </UHeader>
  </SiteHeaderToggler>
</template>
