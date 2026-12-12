// Kurumsal site (public/*.html) için Tailwind yapılandırması.
// Eskiden sayfalarda cdn.tailwindcss.com çalışma zamanı vardı; artık
// `npm run build:css` ile public/css/tailwind.css derleniyor (next build'den önce
// otomatik çalışır). HTML'e yeni Tailwind sınıfı eklerseniz yeniden derleyin.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.html", "./public/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        olive: { DEFAULT: "#14351F", dark: "#0B2013", light: "#1F4A2C" },
        gold: { DEFAULT: "#C9A15A", light: "#DCBF8A", dark: "#A9803F" },
        cream: "#F5F4F0",
        stone: "#8B8B8B",
      },
      fontFamily: {
        serif: ["Fraunces", "Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
