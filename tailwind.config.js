/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /*
         * Cores do logo da SB Company: azul-marinho do fundo, azul elétrico do "B" e o dourado do arco.
         * Contraste (WCAG): ink 15:1 e muted 6,6:1 sobre branco; navy-500 13:1 sobre branco;
         * branco 16:1 sobre navy-600/700; gold-300 10:1 sobre navy-700; gold-700 5,2:1 sobre branco.
         */
        paper: { DEFAULT: "#F3F5FA", 200: "#E7ECF5" },
        rule: "#D6DCE8",
        navy: {
          50: "#EEF2FA",
          100: "#DCE4F5",
          200: "#B4C3E6",
          300: "#7E95CC",
          400: "#3E5BA3",
          500: "#13285E",
          600: "#0D1D47",
          700: "#081331",
          800: "#050C22",
        },
        gold: { 200: "#F7E3AE", 300: "#F0CF7A", 400: "#E2B65A", 500: "#C99A3C", 700: "#8A6716" },
        electric: { 300: "#8CC3FF", 400: "#4FA3FF", 500: "#1E7BFF" },
        red: { 500: "#D64545" },
        ink: { DEFAULT: "#111A2E", muted: "#535D75" },
      },
      fontFamily: {
        /* Fira Sans: humanista, feita para leitura, com algarismos claros (telefone e horários). */
        sans: ['"Fira Sans"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "system-ui", "sans-serif"],
        /* Versão condensada só para rótulos pequenos e cabeçalhos de tabela. */
        label: ['"Fira Sans Condensed"', '"Fira Sans"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
};
