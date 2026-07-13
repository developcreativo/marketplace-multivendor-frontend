module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./src/components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /* ── Fulfillec Brand Palette ── */

        /* Primarios */
        "fturquoise":       "#28C3C8",   /* turquesa principal */
        "fturquoise-dark":  "#1FA6AA",   /* hover state */
        "fturquoise-deep":  "#1A8F93",   /* active / pressed */
        "fpetrol":          "#1F6F78",   /* azul petróleo — headers, textos importantes */
        "forange":          "#F59E0B",   /* naranja energético — CTAs, acentos */
        "forange-dark":     "#EA8C00",   /* hover naranja */

        /* Secundarios / UI */
        "fwhite":           "#FFFFFF",
        "fgray-bg":         "#F5F7F8",   /* fondo general */
        "fgray-mid":        "#D1D5DB",   /* bordes, inputs */
        "fgray-dark":       "#374151",   /* textos secundarios */
        "fgray-disabled":   "#9CA3AF",   /* texto deshabilitado */

        /* ── Aliases legacy → brand (mantienen compatibilidad JSX) ── */
        primarygray:        "#F5F7F8",   /* era #f8f8f8 */
        qblack:             "#222222",
        /* qgreen → turquesa principal (reemplaza verde original) */
        qgreen:             "#28C3C8",
        qgreenlow:          "#E8F9FA",
        /* qyellow → naranja energético (reemplaza amarillo original) */
        qyellow:            "#F59E0B",
        qred:               "#EF262C",
        qgray:              "#374151",
        qblacktext:         "#1D1D1D",
        qgraytwo:           "#6B7280",
        "qgray-border":     "#D1D5DB",
        "qblue-white":      "#E0F7F8",
        /* qh2-green → azul petróleo */
        "qh2-green":        "#1F6F78",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["League Spartan", "sans-serif"],
      },
      borderRadius: {
        brand: "10px",    /* radio de botones / cards */
      },
      boxShadow: {
        card:   "0 2px 12px 0 rgba(31, 111, 120, 0.08)",
        "card-hover": "0 6px 24px 0 rgba(40, 195, 200, 0.18)",
        btn:    "0 2px 8px 0 rgba(40, 195, 200, 0.25)",
        "btn-hover": "0 4px 16px 0 rgba(40, 195, 200, 0.35)",
      },
      transitionDuration: {
        brand: "200ms",
      },
      scale: {
        60: "0.6",
      },
    },
  },
  variants: {
    extend: {
      textColor: ["focus-within"],
      borderColor: ["last"],
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
};
