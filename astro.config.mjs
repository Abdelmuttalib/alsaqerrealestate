import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "static",
  site: "https://alsaqerrealestate.vercel.app",

  i18n: {
    defaultLocale: "ar",
    locales: ["en", "ar"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  // sitemap-index.xml for search engines; the 404 page is left out.
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],

  // The stylesheets are small, so they go inside the page instead of blocking the first paint as separate requests.
  build: { inlineStylesheets: "always" },

  devToolbar: { enabled: false },

  // Keep the copy's straight quotes exactly as written.
  markdown: { smartypants: false },

  vite: {
    plugins: [tailwindcss()],
  },
});
