import type { Config } from "tailwindcss";

const channel = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: channel("background"),
        foreground: channel("foreground"),
        "muted-foreground": channel("muted-foreground"),
        surface: { soft: channel("surface-soft") },
        accent: {
          DEFAULT: channel("accent"),
          hover: channel("accent-hover"),
          foreground: channel("accent-foreground"),
        },
        border: "var(--border)",
        panel: { DEFAULT: channel("panel"), raised: channel("panel-raised") },
        // Fixed brand colours, for the sections that look the same in both themes
        brand: {
          blue: "#1746FF",
          sky: "#6E8BFF",
          mist: "#EAF0FF",
          haze: "#A9B6D6",
        },
      },
      fontFamily: {
        sans: ["var(--font-onest)", "sans-serif"],
      },
      // The brand uses two weights of Onest: 400 for text, 800 for everything bold.
      fontWeight: {
        medium: "400",
        semibold: "800",
        bold: "800",
        black: "800",
      },
      fontSize: {
        display: ["clamp(2.75rem, 6.4vw, 5.25rem)", { lineHeight: "0.98", letterSpacing: "-0.045em" }],
        title: ["clamp(2.25rem, 4.6vw, 3.75rem)", { lineHeight: "1.04", letterSpacing: "-0.04em" }],
        heading: ["clamp(1.875rem, 3.5vw, 2.875rem)", { lineHeight: "1.1", letterSpacing: "-0.035em" }],
        subheading: ["clamp(1.25rem, 1.9vw, 1.5rem)", { lineHeight: "1.25", letterSpacing: "-0.022em" }],
        lead: ["clamp(1.125rem, 1.5vw, 1.3125rem)", { lineHeight: "1.5", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        blog: "720px",
        site: "1240px",
      },
      borderRadius: {
        md: "10px", // controls
        lg: "16px", // images and panels
      },
    },
  },
  plugins: [],
};
export default config;
