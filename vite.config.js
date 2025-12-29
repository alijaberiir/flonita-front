import { defineConfig } from "vite";
import VitePluginSvgSpritemap from "@spiriit/vite-plugin-svg-spritemap";
import { createHtmlPlugin } from "vite-plugin-html";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { purgeCss } from "vite-plugin-tailwind-purgecss";

// لیست نام‌های مربوط به manual chunk ها برای استفاده در chunkFileNames
const chunkNames = [
  "critical",
  "noncritical",
  "customSlider",
  "login-box",
  "cart",
  "signin",
  "work",
  "contactus",
  "contactusALL",
  "signin-password",
  "signin-passwordReset",
  "signin-verifyEmail",
  "signin-verifyPhone",
  "dashboard",
  "gallery",
];

export default defineConfig({
  plugins: [
    // استفاده از purgeCss جهت پاکسازی CSS های استفاده نشده؛ مسیرها به روز و تمیز ثبت شده‌اند
    purgeCss({
      // legacy: true,
      // safelist: {
      //   greedy: [/^hljs-/, /^some-dynamic-/], // مثال: الگوهای regex برای کلاس‌های داینامیک
      //   standard: ['modal-open', 'is-active'] // مثال: نام‌های مشخص که همیشه نگه داشته شوند
      // },
      content: [
        "./index.html",
        "./signin.html",
        "./cart.html",
        "./work.html",
        "./contactus.html",
        "./testimonial.html",
        "./testimonial-news.html",
        "./gallery.html",
        "login-box.html",
        "dashboard.html",
        "user-payment-inf.html",
        "signin-forget.html",
        "signin-verifyEmail.html",
        "signin-verifyPhone.html",
        "signin-password.html",
        "signin-successReset.html",
        "signin-passwordReset.html",
        "./src/style/noncritical.scss",
        "./src/style/critical.scss",
        "./src/style/signin.scss",
      ],
    }),

    // ایجاد sprite از آیکون‌های svg
    VitePluginSvgSpritemap("./src/assets/icon/*.svg"),

    // ساخت html با امکان minify
    createHtmlPlugin({
      minify: true,
      // minify: false, // جلوگیری از فشرده‌سازی HTML
    }),

    // کپی کردن استاتیک تصاویر به پوشه مقصد
    viteStaticCopy({
      targets: [{ src: "./src/assets/images/*", dest: "assets/images" }],
    }),
  ],
  build: {
    modulePreload: {
      polyfill: false,
    },
    outDir: "tdist",
    minify: "terser",

    // minify: false, // غیرفعال کردن فشرده‌سازی
    // terserOptions: {
    //   format: {
    //     comments: false, // حذف کامنت‌ها
    //   },
    // },

    // minify: false, // غیرفعال کردن فشرده‌سازی
    // esbuild: {
    //   minifyWhitespace: true, // حذف فضاهای اضافی
    //   minifyIdentifiers: false, // حفظ نام متغیرها
    //   minifySyntax: false, // جلوگیری از تغییر ساختار کد
    // },

    // minify: "terser",
    // terserOptions: {
    //   format: {
    //     beautify: true, // حفظ خوانایی و ساختار کد
    //     comments: false, // حذف کامنت‌ها
    //   },
    //   compress: {
    //     collapse_vars: false, // جلوگیری از تغییر ساختار کد
    //     reduce_funcs: false, // جلوگیری از ادغام توابع
    //     passes: 1, // تعداد مراحل فشرده‌سازی را کم کنید
    //   },
    // },

    target: "es6",
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: "index.html",
        signin: "signin.html",
        cart: "cart.html",
        work: "work.html",
        gallery: "gallery.html",
        contactus: "contactus.html",
        testimonial: "testimonial.html",
        testimonialnews: "testimonial-news.html",
        signinforget: "signin-forget.html",
        signinemail: "signin-verifyEmail.html",
        signinphone: "signin-verifyPhone.html",
        signinpassword: "signin-password.html",
        successreset: "signin-successReset.html",
        passwordreset: "signin-passwordReset.html",
        loginBox: "login-box.html",
        dashboard: "dashboard.html",
        information: "information.html",
        faq: "faq.html",
        OurPrivacyPolicy: "OurPrivacyPolicy.html",
        TermCondition: "TermCondition.html",
        blogitems: "blog-items.html",
        science: "science.html",
        test1: "test1.html",
        userpaymentinf: "user-payment-inf.html",
        signinverifyaccount: "signin-verifyAccount.html",
        signinsuccess: "signin-success.html",
      },
      output: {
        // تعریف manual chunks برای جداسازی فایل‌های CSS/JS بحرانی و غیر بحرانی
        manualChunks: {
          critical: ["./src/style/critical.scss", "./src/script/critical.js"],
          noncritical: ["./src/style/noncritical.scss", "./src/script/noncritical.js"],
          customSlider: ["./src/script/customSlider.js"],
          contactus: ["./src/script/contactus.js"],
          contactusALL: ["./src/script/contactusALL.js"],
          work: ["./src/script/work.js"],
          "login-box": ["./src/script/login-box.js"],
          cart: ["./src/script/cart.js"],
          // signin: ["./src/style/signin.scss", "./src/script/signin.js"],
          signin: ["./src/style/signin.scss"],
          "signin-page": ["./src/style/signin-page.scss", "./src/script/signin-page.js"],
          dashboard: ["./src/script/dashboard.js"],
          gallery: ["./src/script/gallery.js"],
          "signin-password": [
            "./src/style/signin-password.scss",
            "./src/script/signin-password.js",
          ],
          "signin-passwordReset": [
            "./src/style/signin-passwordReset.scss",
            "./src/script/signin-passwordReset.js",
          ],
          "signin-verifyEmail": ["./src/script/signin-verifyEmail.js"],
          "signin-verifyPhone": ["./src/script/signin-verifyPhone.js"],
          "signin-success": ["./src/style/signin-success.scss"],
          blogitems: ["./src/script/blog-items.js"],
          userpaymentinf: ["./src/style/user-payment-inf.scss", "./src/script/user-payment-inf.js"],
          "signin-verifyAccount": [
            "./src/style/signin-verifyAccount.scss",
            "./src/script/signin-verifyAccount.js",
          ],
        },
        // نامگذاری فایل‌های استاتیک خروجی
        assetFileNames: ({ name }) => {
          if (/\.(gif|jpe?g|png|svg|webp)$/.test(name ?? "")) {
            return "assets/images/[name][extname]";
          }
          if (/\.css$/.test(name ?? "")) {
            return "css/[name][extname]";
          }
          if (/\.woff|woff2|ttf$/.test(name ?? "")) {
            return "assets/fonts/[name][extname]";
          }
          return "assets/[name][extname]";
        },
        // استفاده از mapping برای نامگذاری chunkهایی که در manualChunks تعریف شده‌اند
        chunkFileNames: ({ name }) =>
          chunkNames.includes(name) ? `js/${name}.js` : "js/[name].js",
      },
    },
  },
});
