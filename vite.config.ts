import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/* Build day in India time. Blog posts dated after it stay out of the listing, sitemap and feeds until the next build. */
const BUILD_DATE = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);

export default defineConfig({
  plugins: [react()],
  define: { __BUILD_DATE__: JSON.stringify(BUILD_DATE) },
  server: { port: 8080 },
});
