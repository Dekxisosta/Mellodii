import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // Relative base: the built site works from any path (GitHub Pages /repo-name/, a custom domain, a subfolder).
  base: "./",

  build: {
    // The CSS was never minified or rewritten before; keep it exactly as written until you choose otherwise.
    // (Turn cssMinify on later for a smaller file; check the app after.)
    cssMinify: false,
    cssTarget: "esnext"
  },

  plugins: [
    VitePWA({
      // "prompt": a new version waits until the page applies it (see the registration snippet in index.html),
      // so an update never swaps the app mid-session.
      registerType: "prompt",
      injectRegister: false, // index.html registers sw.js itself
      manifest: {
        name: "mellodii - habit tracker",
        short_name: "mellodii",
        description: "Habits, goals, tasks, timer and journal in one place. Works offline.",
        id: "./",
        start_url: "./index.html",
        scope: "./",
        display: "standalone",
        orientation: "any",
        background_color: "#10131c",
        theme_color: "#4350c9",
        icons: [
          { src: "icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      },
      workbox: {
        // Every built file is precached with a content hash, so there is no CACHE_VERSION to bump.
        globPatterns: ["**/*.{html,js,css,png,svg,ico,webmanifest,woff2}"],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        navigateFallback: "index.html", // any page load while offline opens the precached app
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        importScripts: ["cleanup-legacy.js"] // removes the caches of the old hand-written service worker
      }
    })
  ]
});
