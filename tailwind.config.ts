import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        "solar-orange": "#E8670A",
        "deep-blue": "#1B3D8F",
        "midnight-blue": "#0D2259",
        "solar-green": "#4CAF50",
        "cloud-white": "#F8FAFF",
        "space-dark": "#0A0E1A",
        "charcoal": "#1A1A2E",
        "steel-gray": "#6B7280",
        "frosted-white": "#FFFFFF",
        "silver-line": "#E2E8F0",
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        "space-grotesk": ["var(--font-space-grotesk)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
