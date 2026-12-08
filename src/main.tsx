import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { findStore } from "./lojas/index.ts";

// Cada página é um pacote separado (JS + CSS próprios): o portfólio e as
// lojas nunca compartilham estilos, tema ou identidade.
const Portfolio = lazy(() => import("./portfolio/Portfolio.tsx"));
const StorePage = lazy(() => import("./loja/StorePage.tsx"));
const NotFound = lazy(() => import("./NotFound.tsx"));

const path = decodeURIComponent(window.location.pathname)
  .replace(/\/index\.html$/, "")
  .replace(/^\/+|\/+$/g, "");

const store = path ? findStore(path) : undefined;

function Route() {
  if (!path) return <Portfolio />;
  if (store) return <StorePage entry={store} />;
  return <NotFound />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Route />
    </Suspense>
  </StrictMode>,
);
