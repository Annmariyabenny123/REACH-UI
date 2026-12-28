/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#07111f",
          900: "#0b1729",
          800: "#14233b",
          700: "#203653"
        },
        emergency: {
          red: "#ef4444",
          orange: "#f97316",
          yellow: "#facc15",
          green: "#22c55e"
        }
      },
      boxShadow: {
        soft: "0 10px 35px rgba(15, 23, 42, .08)",
        glow: "0 12px 40px rgba(239, 68, 68, .28)"
      }
    }
  },
  plugins: []
};
