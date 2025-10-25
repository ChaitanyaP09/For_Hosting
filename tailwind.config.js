/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        scroll: {
          to: { transform: "translate(calc(-50% - 0.5rem))" }
        }
      },
      animation: {
        scroll: "scroll var(--animation-duration, 40s) linear infinite var(--animation-direction, forwards)"
      },
      transitionDuration: {
        2000: '2000ms',
      },
      fontFamily: {
        brand: ['Marcellus SC', 'serif'],
        heading: ['Playfair Display', 'serif'],
        body: ['IBM Plex Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
