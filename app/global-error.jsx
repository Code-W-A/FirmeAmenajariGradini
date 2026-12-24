"use client";

const page = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  margin: 0,
  padding: 24,
  boxSizing: "border-box",
  textAlign: "center",
  fontFamily: "system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  lineHeight: 1.5,
  color: "#222",
  background: "#fff",
};

const button = {
  margin: "24px 0",
  padding: "14px 28px",
  border: 0,
  borderRadius: 25,
  font: "inherit",
  fontWeight: 700,
  color: "#fff",
  background: "#07632e",
  cursor: "pointer",
};

// Shown when the frame of the site (app/layout.jsx) fails, so it brings its
// own page and styles. All other failures are shown by app/error.jsx.
export default function GlobalError() {
  return (
    <html lang="ro">
      <head>
        <title>Ceva nu a mers bine | FirmeAmenajariGradini.ro</title>
      </head>
      <body style={page}>
        <main>
          <h1 style={{ margin: "0 0 12px" }}>Ceva nu a mers bine</h1>
          <p style={{ margin: 0 }}>
            Pagina nu a putut fi afișată. Încearcă din nou peste câteva momente.
          </p>
          <button
            type="button"
            style={button}
            onClick={() => window.location.reload()}
          >
            Încearcă din nou
          </button>
          <p style={{ margin: 0 }}>
            <a href="/" style={{ color: "#07632e" }}>
              Mergi la prima pagină
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
