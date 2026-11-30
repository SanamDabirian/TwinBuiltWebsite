import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://twinbuiltstudio.net",
  trailingSlash: "always",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en-CA", fr: "fr-CA" },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
