/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f172a", // Slate 900
        surface: "#1e293b",    // Slate 800
        primary: "#8b5cf6",    // Violet 500
        secondary: "#06b6d4",  // Cyan 500
        accent: "#f43f5e",     // Rose 500
        text: "#f8fafc",       // Slate 50
        "text-muted": "#94a3b8", // Slate 400
      },

      /*
       * El violeta hace dos trabajos incompatibles y el mismo tono no puede cumplir los dos.
       * Sobre el fondo oscuro, como TEXTO, tiene que ser más claro para llegar a 4,5:1; como
       * FONDO de un botón con texto blanco tiene que ser más oscuro, por el mismo motivo.
       * `#8b5cf6` daba 4,22 en el primer caso y 4,23 en el segundo: pasaba WCAG sólo para texto
       * grande. Estos dos mapas, que existen únicamente por propiedad, resuelven el conflicto sin
       * tocar un solo componente y **sin mover `primary`**: el degradé de marca (`from-primary`),
       * los bordes, los anillos de foco y los matices `bg-primary/20` siguen en `#8b5cf6`.
       *
       *   text-primary        → #a78bfa  6,56:1 sobre background
       *   bg-primary          → #7c3aed  5,70:1 con texto blanco
       *
       * Ver design/system.md, «Jerarquía de color».
       */
      textColor: {
        primary: "#a78bfa", // Violet 400
      },
      backgroundColor: {
        primary: "#7c3aed", // Violet 600
      },
      fontFamily: {
        // Inter is self-hosted from src/assets/fonts — see the @font-face in src/index.css.
        // The fallback chain only runs while the font is loading or if it fails.
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
