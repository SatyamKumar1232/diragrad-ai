/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C4CF5",
          50: "#F2EEFE",
          100: "#E4DCFD",
          200: "#C9B9FB",
          300: "#AE96F9",
          400: "#8F73F7",
          500: "#6C4CF5",
          600: "#5433DB",
          700: "#4126AB",
          800: "#2E1B7B",
          900: "#1C104C",
        },
        secondary: {
          DEFAULT: "#A855F7",
          light: "#C084FC",
        },
        surface: "#F8FAFC",
        dark: "#0F172A",
      },
      fontFamily: {
        display: ["'Clash Display'", "'Sora'", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(108, 76, 245, 0.25)",
        glass: "0 8px 32px rgba(15, 23, 42, 0.08)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(90deg, #6C4CF5 0%, #A855F7 100%)",
        "gradient-radial": "radial-gradient(circle, var(--tw-gradient-stops))",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 6s ease-in-out 2s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
    },
  },
  plugins: [],
};
