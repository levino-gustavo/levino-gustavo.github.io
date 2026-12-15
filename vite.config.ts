import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// O GitHub Pages só serve arquivos estáticos, então o build pré-renderiza as páginas em HTML
// (resultado em dist/client). O alias "@/..." vem do tsconfig.json.
export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tanstackStart({ prerender: { enabled: true, crawlLinks: false } }),
    viteReact(),
    tailwindcss(),
  ],
});
