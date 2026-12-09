export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  devtools: { enabled: false },

  modules: ["@pinia/nuxt", "@nuxtjs/i18n"],

  i18n: {
    locales: [
      { code: "ar", iso: "ar-SY", name: "العربية", dir: "rtl", file: "ar.json" },
      { code: "en", iso: "en-US", name: "English", dir: "ltr", file: "en.json" },
    ],
    langDir: "locales/",
    defaultLocale: "ar",
    strategy: "no_prefix",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "brandfin_i18n",
      redirectOn: "root",
    },
  },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: "Brand Finance — نظام إدارة المالية والمدفوعات",
      meta: [
        { name: "theme-color", content: "#16324F" },
        { name: "description", content: "نظام إدارة مالية البراندات والمدفوعات والعمولات مع لوحة تحكم وتقارير." },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Brand Finance" },
        { property: "og:title", content: "Brand Finance — نظام إدارة المالية والمدفوعات" },
        { property: "og:description", content: "نظام إدارة مالية البراندات والمدفوعات والعمولات مع لوحة تحكم وتقارير." },
        { property: "og:url", content: "https://brand-finance.vercel.app/" },
        { property: "og:image", content: "https://brand-finance.vercel.app/og.png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1",
    },
  },
})
