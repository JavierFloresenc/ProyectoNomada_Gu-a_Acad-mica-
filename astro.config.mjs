import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://guia-academica-peru.netlify.app",
  vite: {
    plugins: [tailwindcss()],
  },
});
