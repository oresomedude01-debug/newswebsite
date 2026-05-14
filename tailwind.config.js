/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--accent)",
          foreground: "white",
        },
        surface: "var(--surface)",
        border: "var(--border)",
      },
      borderRadius: {
        lg: "var(--radius-m)",
        md: "calc(var(--radius-m) - 2px)",
        sm: "calc(var(--radius-m) - 4px)",
      },
    },
  },
  plugins: [],
}
