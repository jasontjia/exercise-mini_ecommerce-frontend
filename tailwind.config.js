/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",   // halaman app dir
    "./pages/**/*.{js,ts,jsx,tsx}", // kalau masih ada pages dir
    "./components/**/*.{js,ts,jsx,tsx}", // komponen custom
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
