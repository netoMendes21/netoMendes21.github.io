import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    document.title = "Página não encontrada";
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        margin: 0,
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
        color: "#0e1426",
        background: "#eff1f4",
      }}
    >
      <div>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)", margin: 0 }}>404</h1>
        <p>Essa página não existe.</p>
        <a href="/" style={{ color: "#3a5eb8" }}>
          Ir para o início
        </a>
      </div>
    </main>
  );
}
