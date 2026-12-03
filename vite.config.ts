import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Puts the built JS and CSS inside index.html, so dist/index.html works on its own:
 * it can be opened straight from disk (file://) or hosted as a static page.
 */
function inlineIntoHtml(): Plugin {
  return {
    name: "inline-into-html",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const html = Object.values(bundle).find((f) => f.type === "asset" && f.fileName === "index.html");
      if (!html || html.type !== "asset") return;
      let source = String(html.source).replace(/<!--source-note-->[\s\S]*?<!--\/source-note-->/, "");
      for (const [name, file] of Object.entries(bundle)) {
        if (file.type === "chunk" && file.isEntry) {
          const code = file.code.replace(/<\/script/gi, "<\\/script");
          source = source.replace(
            new RegExp(`<script type="module" crossorigin src="[^"]*${escape(name)}"></script>`),
            () => `<script type="module">${code}</script>`,
          );
          delete bundle[name];
        } else if (file.type === "asset" && name.endsWith(".css")) {
          source = source.replace(
            new RegExp(`<link rel="stylesheet" crossorigin href="[^"]*${escape(name)}">`),
            () => `<style>${String(file.source)}</style>`,
          );
          delete bundle[name];
        }
      }
      html.source = source;
    },
  };
}

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default defineConfig({
  base: "./",
  plugins: [react(), inlineIntoHtml()],
  build: {
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  server: { host: true, port: 5180 },
});
