<template>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand-block">
        <h1>{{ $t("app.name") }}</h1>
        <p>{{ $t("app.tagline") }}</p>
      </div>
      <nav>
        <NuxtLink to="/" :class="{ active: route.path === '/' }">{{ $t("nav.dashboard") }}</NuxtLink>
        <NuxtLink to="/brands" :class="{ active: route.path === '/brands' }">{{ $t("nav.brands") }}</NuxtLink>
        <NuxtLink to="/payments" :class="{ active: route.path === '/payments' }">{{ $t("nav.payments") }}</NuxtLink>
        <NuxtLink to="/commissions" :class="{ active: route.path === '/commissions' }">{{ $t("nav.commissions") }}</NuxtLink>
        <NuxtLink to="/reports" :class="{ active: route.path === '/reports' }">{{ $t("nav.reports") }}</NuxtLink>
      </nav>
      <div class="sidebar-foot">
        <button class="lang-switch" @click="toggleLocale">
          {{ otherLocaleLabel }}
        </button>
        <button class="lang-switch" @click="logout">{{ $t("nav.logout") }}</button>
      </div>
    </aside>
    <main class="main">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { locale, locales, setLocale } = useI18n();
const auth = useAuthStore();

const otherLocaleLabel = computed(() => {
  const other = locales.value.find((l) => l.code !== locale.value);
  return other ? other.name : "English";
});

function toggleLocale() {
  const other = locales.value.find((l) => l.code !== locale.value);
  if (other) setLocale(other.code);
}

function logout() {
  auth.clear();
  navigateTo("/login");
}
</script>
