import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const LOJAS_DIR = resolve(__dirname, "src/lojas");

interface StoreMeta {
  slug: string;
  name: string;
  tagline: string;
  light: StageColors;
  dark?: StageColors;
}
type StageColors = [background: string, ink: string];

/** Lê do texto do `config.ts` o que o HTML precisa antes de o JavaScript da loja carregar. */
function readStore(slug: string): StoreMeta {
  const source = readFileSync(join(LOJAS_DIR, slug, "config.ts"), "utf-8");
  const field = (name: string) => source.match(new RegExp(`\\b${name}:\\s*"([^"]*)"`))?.[1];
  const stage = (name: string): StageColors | undefined => {
    const colors = source.match(
      new RegExp(`\\b${name}:\\s*\\{\\s*background:\\s*"([^"]*)",\\s*ink:\\s*"([^"]*)"`),
    );
    return colors ? [colors[1], colors[2]] : undefined;
  };
  return {
    slug,
    name: field("name") ?? slug,
    tagline: field("tagline") ?? "",
    light: stage("stage") ?? ["#ffffff", "#242022"],
    dark: stage("darkStage"),
  };
}

/** Pastas de `src/lojas/` que viram rota: têm `config.ts` e não começam com "_". */
const readStores = () =>
  readdirSync(LOJAS_DIR, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !entry.name.startsWith("_") &&
        existsSync(join(LOJAS_DIR, entry.name, "config.ts")),
    )
    .map(({ name }) => readStore(name));

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Título, descrição e cor da loja, para a prévia do link no WhatsApp mostrar o nome certo. */
function storePage(html: string, { name, tagline, light }: StoreMeta) {
  const title = escapeHtml(tagline ? `${name} — ${tagline}` : name);
  const description = escapeHtml(`${name}: ${tagline}.`);
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta name="theme-color" content=")[^"]*(")/, `$1${light[0]}$2`)
    .replace(
      "</head>",
      `  <meta property="og:title" content="${title}" />\n    <meta property="og:description" content="${description}" />\n  </head>`,
    );
}

/** Entrega ao `index.html` a lista de lojas usada na tela de carregamento. */
function storeList(): Plugin {
  return {
    name: "lojas-lista",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const list = Object.fromEntries(
          readStores().map(({ slug, name, light, dark }) => [
            slug.toLowerCase(),
            { name, light, dark },
          ]),
        );
        return html.replace("__STORES__", () => JSON.stringify(list).replace(/</g, "\\u003c"));
      },
    },
  };
}

/**
 * Depois do build, cria `dist/<Loja>/index.html` para cada loja e um
 * `404.html` para a Vercel abrir rotas digitadas com maiúsculas.
 */
function storePages(): Plugin {
  return {
    name: "lojas-paginas",
    apply: "build",
    closeBundle() {
      const dist = resolve(__dirname, "dist");
      const html = readFileSync(join(dist, "index.html"), "utf-8");
      writeFileSync(join(dist, "404.html"), html);

      for (const store of readStores()) {
        mkdirSync(join(dist, store.slug), { recursive: true });
        writeFileSync(join(dist, store.slug, "index.html"), storePage(html, store));
      }
    },
  };
}

// O site é publicado na raiz do domínio da Vercel, por isso base "/".
export default defineConfig({
  plugins: [react(), storeList(), storePages()],
  base: "/",
});
