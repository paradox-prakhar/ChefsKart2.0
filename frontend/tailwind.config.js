/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        brand: "linear-gradient(135deg, #00202e 0%, #003f5c 55%, #2c4875 100%)",
      },
      colors: {
        background: "#00202e",
        cards: "#003f5c",
        primary: "#bc5090",
        accent: "#ffa600",
        text: "#ffd380",
      },
      animation: {
        'slow-pan': 'pan 20s linear infinite',
      },
      keyframes: {
        pan: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}

