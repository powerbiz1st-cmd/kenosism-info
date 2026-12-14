import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  server: { watch: { usePolling: true } },
  build: {
    rollupOptions: {
      // Keep /privacy.html and /terms.html as real pages (they are linked from app store listings and OAuth consent).
      input: {
        index: path.resolve(__dirname, "index.html"),
        privacy: path.resolve(__dirname, "privacy.html"),
        terms: path.resolve(__dirname, "terms.html"),
      },
    },
  },
});
