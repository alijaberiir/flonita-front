/** @type {import('tailwindcss').Config} */

// import forms from "@tailwindcss/forms";

export default {
  darkMode: "class", // یا 'media' برای فعال‌سازی خودکار با سیستم کاربر
  // content: ["./src/**/*.{html,js,css}", "./pages/*.html", "*.html"],
  content: ["./src/**/*.{html,js,css,scss}", "./pages/*.html", "*.html"],
  theme: {
    container: {
      center: true,
      screens: {
        // smd: "575px",
        // xl: "1170px",
        // xxl: "1280px",
        "3xl": "109rem",
      },
    },
    extend: {
      // inset: {
      //   'safe-bottom': 'env(safe-area-inset-bottom)',
      // }
      backgroundImage: {
        // flower: "url(../assets/image/Flonita_Saffron_yellow.jpg)",
        // "flower-2": "url(../assets/image/Flonita-buy-saffron_pWaSJI9.webp)",
        // "flower-3": "url(../assets/image/reduce/Flonita-buy-saffron_40.webp)",
        flower: "url(../assets/images/Flonita_Saffron_yellow.webp)",
        // "flower-2": "url(../assets/image/reduce/Flonita-buy-saffron_pWaSJI9.webp)",
        // "flower-3": "url(../assets/image/reduce/Flonita-buy-saffron_40.webp)",
      },
      colors: {
        // secondary5: "#dc133b",
        primary: "#dc133b",
        // secondary: "#525252",
        // secondary2: "#383838",
        // secondary3: "#404040",
        secondary4: "#626161",
        "gray-text": "#ededed",
        "menu-text": "#101f46",
        secondary: "#242424",
        secondary2: "#181818",
        secondary3: "#1f1f1f",
        // lightblue: "#ddebfc",
        lightblue: "#6595eb",
      },
      screens: {
        smd: "575px",
        // xxl: "1390px",
        "3xl": "1800px",
      },
      keyframes: {
        borderThreeStep: {
          "0%": { borderColor: "#ffffff" }, // رنگ اولیه (مثال: gray-200)
          "30%": { borderColor: "#e5e7eb" }, // رنگ دوم (مثال: amber-500)
          "70%": { borderColor: "#6595EB" }, // رنگ سوم و نهایی (مثال: red-500)
          "100%": { borderColor: "#6595EB" },
        },
        outlineThreeStep: {
          "0%": { boxShadow: "0 0 0 2px rgba(229,231,235,1)" },
          "30%": { boxShadow: "0 0 0 2px rgba(245,158,11,1)" },
          "70%": { boxShadow: "0 0 0 2px rgba(239,68,68,1)" },
          "100%": { boxShadow: "0 0 0 2px rgba(239,68,68,1)" },
        },
      },
      animation: {
        "border-three-step": "borderThreeStep 450ms linear forwards",
        "outline-three-step": "outlineThreeStep 450ms linear forwards",
        // "border-three-step": "borderThreeStep 450ms ease forwards",
        // "outline-three-step": "outlineThreeStep 450ms ease forwards",
      },
    },
  },
  plugins: [
    // forms({
    //   // strategy: 'base',  // پیش‌فرض: روی همه‌ی فرم‌ها اعمال میشه
    //   // strategy: 'class'  // فقط با کلاس form-*
    // }),
  ],
};
