/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        kp: {
          primary: "#7c9cff",
          primaryStrong: "#5f86ff",
          accent: "#34d399"
        }
      },
      boxShadow: {
        glow: "0 10px 30px rgba(0,0,0,0.35)"
      },
      borderRadius: {
        xl2: "1rem"
      }
    },
  },
  plugins: [],
}
