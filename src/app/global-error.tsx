"use client";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: Props) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          padding: "24px",
          textAlign: "center",
          background: "#010A30",
          color: "#ffffff",
          fontFamily:
            "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        }}
      >
        <h1 style={{ fontSize: "1.75rem", margin: 0 }}>
          No pudimos cargar el sitio
        </h1>
        <p style={{ maxWidth: "36rem", margin: 0, opacity: 0.8 }}>
          Ocurrió un error inesperado. Puedes intentar de nuevo o volver al
          inicio.
        </p>
        {error.digest ? (
          <p style={{ margin: 0, fontSize: "0.75rem", opacity: 0.5 }}>
            Código de referencia: {error.digest}
          </p>
        ) : null}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={reset}
            style={{
              border: 0,
              cursor: "pointer",
              background: "#E66400",
              color: "#ffffff",
              padding: "10px 24px",
              borderRadius: "9999px",
            }}
          >
            Intentar de nuevo
          </button>
          <a
            href="/"
            style={{
              color: "#ffffff",
              padding: "10px 24px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.4)",
              textDecoration: "none",
            }}
          >
            Volver al inicio
          </a>
        </div>
      </body>
    </html>
  );
}
