import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        localBlue: "#00B4FF",
        localDark: "#111827",
        localGray: "#F5F5F5",
        localGanonBlue: "#a8e4f6",
      },
      borderRadius: {
        card: "18px",
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
