/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/context/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          100: "#FCE4EC",
          200: "#F8BBD0",
          300: "#F48FB1",
          400: "#F06292",
          500: "#F8BBD0",
          600: "#F06292",
          700: "#EC407A",
        },
        secondary: {
          100: "#F3E5F5",
          200: "#E1BEE7",
          300: "#CE93D8",
          400: "#BA68C8",
          500: "#AB47BC",
          600: "#9C27B0",
        },
        accent: {
          100: "#FFE0B2",
          200: "#FFCC80",
          300: "#FFB74D",
          400: "#FFA726",
          500: "#FF9800",
          600: "#FB8C00",
        },
        neutral: {
          100: "#FFFFFF",
          200: "#F5F5F5",
          300: "#E0E0E0",
          400: "#BDBDBD",
          500: "#757575",
          600: "#424242",
          700: "#212121",
          800: "#111111",
          900: "#000000",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-lato)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 45px -20px rgba(240, 98, 146, 0.35)",
      },
    },
  },
  plugins: [],
}
