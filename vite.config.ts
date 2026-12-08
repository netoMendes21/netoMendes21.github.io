import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const LOJAS_DIR = resolve(__dirname, "src/lojas");
/** Rotas antigas que continuam abrindo uma loja (mesma lista de src/lojas/index.ts). */
const ALIASES: Record<string, string> = { bicicleta: "Pliko" };

function readField(source: string, field: string) {
  return source.match(new RegExp(`${field}:\\s*"([^"]*)"`))?.[1];
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

/**
 * Depois do build, cria `dist/<Loja>/index.html` para cada pasta de
 * `src/lojas/` (com título e descrição da loja, ótimo para prévia de link no
 * WhatsApp) e um `404.html` para o GitHub Pages servir rotas em qualquer caixa.
 */
function lojasPages(): Plugin {
  return {
    name: "lojas-pages",
    apply: "build",
    closeBundle() {
      const dist = resolve(__dirname, "dist");
      const html = readFileSync(join(dist, "index.html"), "utf-8");
      writeFileSync(join(dist, "404.html"), html);

      const stores = readdirSync(LOJAS_DIR, { withFileTypes: true }).filter(
        (entry) =>
          entry.isDirectory() &&
          !entry.name.startsWith("_") &&
          existsSync(join(LOJAS_DIR, entry.name, "config.ts")),
      );

      const pages = new Map<string, string>();
      for (const { name } of stores) {
        const config = readFileSync(join(LOJAS_DIR, name, "config.ts"), "utf-8");
        const storeName = readField(config, "name") ?? name;
        const tagline = readField(config, "tagline") ?? "";
        const background = readField(config, "background") ?? "#ffffff";
        const title = escapeHtml(tagline ? `${storeName} — ${tagline}` : storeName);
        const description = escapeHtml(`${storeName}: ${tagline}.`);
        const page = html
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<meta name="theme-color" content=")[^"]*(")/, `$1${background}$2`)
          .replace(
            "</head>",
            `  <meta property="og:title" content="${title}" />\n    <meta property="og:description" content="${description}" />\n  </head>`,
          );
        pages.set(name, page);
      }

      for (const [alias, target] of Object.entries(ALIASES)) {
        const page = pages.get(target);
        if (page) pages.set(alias, page);
      }

      for (const [route, page] of pages) {
        mkdirSync(join(dist, route), { recursive: true });
        writeFileSync(join(dist, route, "index.html"), page);
      }
    },
  };
}

// O site é publicado na raiz de netoMendes21.github.io, por isso base "/".
export default defineConfig({
  plugins: [react(), lojasPages()],
  base: "/",
});
