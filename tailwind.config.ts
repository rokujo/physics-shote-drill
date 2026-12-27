import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#1F2328",
          muted: "#57606A",
        },
        line: {
          DEFAULT: "#E4E2DC",
          strong: "#D1CEC5",
        },
        accent: {
          DEFAULT: "#1E3A5F",
          hover: "#162C49",
          soft: "#EEF3F8",
        },
        ok: {
          text: "#1F6E43",
          bg: "#EDF7F1",
          border: "#B8DFC7",
        },
        ng: {
          text: "#A82A2A",
          bg: "#FDF1F1",
          border: "#ECC2C2",
        },
        warn: {
          text: "#8A5A00",
          bg: "#FEF7E6",
          border: "#EED7A1",
        },
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', '"Hiragino Kaku Gothic ProN"', '"Yu Gothic"', "sans-serif"],
        serif: ['"Noto Serif JP"', '"Hiragino Mincho ProN"', '"Yu Mincho"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
