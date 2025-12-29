import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const htmlPath = path.resolve(__dirname, "pydist/index.html");
const signinPath = path.resolve(__dirname, "pydist/signin.html");
const cartPath = path.resolve(__dirname, "pydist/cart.html");
const contactusPath = path.resolve(__dirname, "pydist/contactus.html");
const workPath = path.resolve(__dirname, "pydist/work.html");
const galleryPath = path.resolve(__dirname, "pydist/gallery.html");
const dashboardPath = path.resolve(__dirname, "pydist/dashboard.html");
const testimonialPath = path.resolve(__dirname, "pydist/testimonial.html");
const testimonialNewsPath = path.resolve(__dirname, "pydist/testimonial-news.html");
const BlogItemsPath = path.resolve(__dirname, "pydist/blog-items.html");
const forgetPath = path.resolve(__dirname, "pydist/signin-forget.html");
const passwordPath = path.resolve(__dirname, "pydist/signin-password.html");
const passwordResetPath = path.resolve(__dirname, "pydist/signin-passwordReset.html");
const successResetPath = path.resolve(__dirname, "pydist/signin-successReset.html");
const verifyEmailPath = path.resolve(__dirname, "pydist/signin-verifyEmail.html");
const verifyPhonePath = path.resolve(__dirname, "pydist/signin-verifyPhone.html");
const verifyAccountPath = path.resolve(__dirname, "pydist/signin-verifyAccount.html");
const successPath = path.resolve(__dirname, "pydist/signin-success.html");
const paymentPath = path.resolve(__dirname, "pydist/user-payment-inf.html");
const htmlLoginBox = path.resolve(__dirname, "pydist/login-box.html");
const jsLoginBox = path.resolve(__dirname, "pydist/js/login-box.js");
// const jsLoginBoxContactusALL = path.resolve(__dirname, "pydist/js/contactusALL.js");
let htmlContent = fs.readFileSync(htmlPath, "utf-8");
let signinContent = fs.readFileSync(signinPath, "utf-8");
let cartContent = fs.readFileSync(cartPath, "utf-8");
let contactusContent = fs.readFileSync(contactusPath, "utf-8");
let workContent = fs.readFileSync(workPath, "utf-8");
let galleryContent = fs.readFileSync(galleryPath, "utf-8");
let dashboardContent = fs.readFileSync(dashboardPath, "utf-8");
let testimonialContent = fs.readFileSync(testimonialPath, "utf-8");
let testimonialNewsContent = fs.readFileSync(testimonialNewsPath, "utf-8");
let BlogItemsContent = fs.readFileSync(BlogItemsPath, "utf-8");
let forgetContent = fs.readFileSync(forgetPath, "utf-8");
let passwordContent = fs.readFileSync(passwordPath, "utf-8");
let passwordResetContent = fs.readFileSync(passwordResetPath, "utf-8");
let successResetContent = fs.readFileSync(successResetPath, "utf-8");
let verifyEmailContent = fs.readFileSync(verifyEmailPath, "utf-8");
let verifyPhoneContent = fs.readFileSync(verifyPhonePath, "utf-8");
let verifyAccountContent = fs.readFileSync(verifyAccountPath, "utf-8");
let successContent = fs.readFileSync(successPath, "utf-8");
let paymentContent = fs.readFileSync(paymentPath, "utf-8");
let htmlLoginBoxContent = fs.readFileSync(htmlLoginBox, "utf-8");
let jsLoginBoxContent = fs.readFileSync(jsLoginBox, "utf-8");
// let jsLoginBoxContactusALLContent = fs.readFileSync(jsLoginBoxContactusALL, "utf-8");

// move css and js
// htmlContent = htmlContent.replace(/(<script type="module" crossorigin src="\/js\/main\.js"><\/script>)/, "");
htmlContent = htmlContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
// move critical css
htmlContent = htmlContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
//favicon
htmlContent = htmlContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials"\/>)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch"\/>)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
htmlContent = htmlContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/critical.css"><link rel="stylesheet" as="style" type="text/css"  crossorigin href="/css/noncritical.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/customSlider.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);

fs.writeFileSync(htmlPath, htmlContent, "utf-8");
console.log("Order fixed in index.HTML file.");

// fs.writeFileSync(htmlPath, htmlContent, "utf-8");
// console.log("Order fixed in HTML file.");

cartContent = cartContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/cart.css">)/,
  ""
);
// move critical css
cartContent = cartContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
cartContent = cartContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
cartContent = cartContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
cartContent = cartContent.replace(
  /(<script type="module" crossorigin src="\/js\/cart.js"><\/script>)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/cart.js">)/,
  ""
);
cartContent = cartContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
cartContent = cartContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
cartContent = cartContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
// cartContent = cartContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/cart.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/customSlider.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
// cartContent = cartContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/cart.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/cart.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
cartContent = cartContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/cart.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(cartPath, cartContent, "utf-8");
console.log("Order fixed in cart.HTML file.");

// fs.writeFileSync(htmlPath, htmlContent, "utf-8");
// console.log("Order fixed in HTML file.");

contactusContent = contactusContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/contactus.css">)/,
  ""
);
// move critical css
contactusContent = contactusContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<script type="module" crossorigin src="\/js\/contactus.js"><\/script>)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<script type="module" crossorigin src="\/js\/contactusALL.js"><\/script>)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/contactus.js">)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
contactusContent = contactusContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
contactusContent = contactusContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
// cartContent = cartContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/cart.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/customSlider.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
contactusContent = contactusContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/contactus.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/contactus.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
// contactusContent = contactusContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/contactus.css"><script type="module" crossorigin src="/js/contactusALL.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
fs.writeFileSync(contactusPath, contactusContent, "utf-8");
console.log("Order fixed in cart.HTML file.");

// fs.writeFileSync(htmlPath, htmlContent, "utf-8");
// console.log("Order fixed in HTML file.");

workContent = workContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/work.css">)/,
  ""
);
// move critical css
workContent = workContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
workContent = workContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
workContent = workContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
workContent = workContent.replace(
  /(<script type="module" crossorigin src="\/js\/work.js"><\/script>)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/work.js">)/,
  ""
);
workContent = workContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
workContent = workContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
workContent = workContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
// cartContent = cartContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/cart.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/customSlider.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
// workContent = workContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/work.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/work.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
workContent = workContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/work.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/work.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(workPath, workContent, "utf-8");
console.log("Order fixed in cart.HTML file.");

galleryContent = galleryContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/gallery.css">)/,
  ""
);
// move critical css
galleryContent = galleryContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<script type="module" crossorigin src="\/js\/gallery.js"><\/script>)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/gallery.js">)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
galleryContent = galleryContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
galleryContent = galleryContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
// cartContent = cartContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/cart.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/customSlider.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
// workContent = workContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/work.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/work.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
galleryContent = galleryContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/gallery.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/gallery.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(galleryPath, galleryContent, "utf-8");
console.log("Order fixed in gallery.HTML file.");

dashboardContent = dashboardContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/dashboard.css">)/,
  ""
);
// move critical css
dashboardContent = dashboardContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<script type="module" crossorigin src="\/js\/dashboard.js"><\/script>)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/dashboard.js">)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
dashboardContent = dashboardContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
dashboardContent = dashboardContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/dashboard.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/dashboard.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
// dashboardContent = dashboardContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/dashboard.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
fs.writeFileSync(dashboardPath, dashboardContent, "utf-8");
console.log("Order fixed in dashboard.HTML file.");

testimonialContent = testimonialContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/testimonial.css">)/,
  ""
);

// move critical css
testimonialContent = testimonialContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<script type="module" crossorigin src="\/js\/testimonial.js"><\/script>)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/testimonial.js">)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
testimonialContent = testimonialContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
testimonialContent = testimonialContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/testimonial.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(testimonialPath, testimonialContent, "utf-8");
console.log("Order fixed in testimonial.html file.");

//testimonial-news
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/testimonialnews.css">)/,
  ""
);

// move critical css
testimonialNewsContent = testimonialNewsContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<script type="module" crossorigin src="\/js\/testimonialnews.js"><\/script>)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/testimonialnews.js">)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
testimonialNewsContent = testimonialNewsContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/testimonialnews.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(testimonialNewsPath, testimonialNewsContent, "utf-8");
console.log("Order fixed in testimonial-news.html file.");

//BlogItemsContent
paymentContent = paymentContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/userpaymentinf.css">)/,
  ""
);

// move critical css
paymentContent = paymentContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<script type="module" crossorigin src="\/js\/userpaymentinf.js"><\/script>)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/userpaymentinf.js">)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
paymentContent = paymentContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
paymentContent = paymentContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/userpaymentinf.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><script type="module" crossorigin src="/js/userpaymentinf.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(paymentPath, paymentContent, "utf-8");
console.log("Order fixed in payment.html file.");
//BlogItemsContent
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/noncritical\.css">)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/font.css">)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/blogitems.css">)/,
  ""
);

// move critical css
BlogItemsContent = BlogItemsContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script>)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<script type="module" crossorigin src="\/js\/noncritical.js"><\/script>)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/noncritical.js">)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<script type="module" crossorigin src="\/js\/customSlider.js"><\/script>)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/customSlider.js">)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<script type="module" crossorigin src="\/js\/blogitems.js"><\/script>)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/blogitems.js">)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<script type="module" crossorigin src="\/js\/login-box.js"><\/script>)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/login-box.js">)/,
  ""
);
//favicon
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
BlogItemsContent = BlogItemsContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" as="style" type="text/css" crossorigin href="/css/blogitems.css"><script type="module" crossorigin src="/js/critical.js"></script><script type="module" crossorigin src="/js/noncritical.js"></script><script type="module" crossorigin src="/js/login-box.js"></script><script type="module" crossorigin src="/js/blogitems.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(BlogItemsPath, BlogItemsContent, "utf-8");
console.log("Order fixed in blog-items.html file.");

//sign in
signinContent = signinContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script><script type="module" crossorigin src="\/js\/noncritical.js"><\/script><script type="module" crossorigin src="\/js\/customSlider.js"><\/script><link rel="stylesheet" crossorigin href="\/css\/noncritical.css">)/,
  ""
);
signinContent = signinContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
signinContent = signinContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
signinContent = signinContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-page.js"><\/script>)/,
  ""
);
signinContent = signinContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin.css">)/,
  ""
);
signinContent = signinContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin-page.css">)/,
  ""
);
signinContent = signinContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
signinContent = signinContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
// signinContent = signinContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" crossorigin href="/css/signin.css"><script type="module" crossorigin src="/js/signin.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
signinContent = signinContent.replace(
  /(<\/head>)/,
  `<link rel="stylesheet" crossorigin href="/css/signin-page.css"><script type="module" crossorigin src="/js/signin-page.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>`
);

fs.writeFileSync(signinPath, signinContent, "utf-8");
console.log("Order fixed in signin.html file.");

//sign in verifyAccountContent
verifyAccountContent = verifyAccountContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script><script type="module" crossorigin src="\/js\/noncritical.js"><\/script><script type="module" crossorigin src="\/js\/signin-verifyAccount.js"><\/script><link rel="stylesheet" crossorigin href="\/css\/noncritical.css">)/,
  ""
);
verifyAccountContent = verifyAccountContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
verifyAccountContent = verifyAccountContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
verifyAccountContent = verifyAccountContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-verifyAccount.js"><\/script>)/,
  ""
);
verifyAccountContent = verifyAccountContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin-verifyAccount.css">)/,
  ""
);
verifyAccountContent = verifyAccountContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
verifyAccountContent = verifyAccountContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
verifyAccountContent = verifyAccountContent.replace(
  /(<\/head>)/,
  `<link rel="stylesheet" crossorigin href="/css/signin-verifyAccount.css"><script type="module" crossorigin src="/js/signin-verifyAccount.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>`
);

fs.writeFileSync(verifyAccountPath, verifyAccountContent, "utf-8");
console.log("Order fixed in signin-verifyAccount.html file.");

//sign in successContent
successContent = successContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script><script type="module" crossorigin src="\/js\/noncritical.js"><\/script><script type="module" crossorigin src="\/js\/success.js"><\/script><link rel="stylesheet" crossorigin href="\/css\/noncritical.css">)/,
  ""
);
successContent = successContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
successContent = successContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
successContent = successContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-success.js"><\/script>)/,
  ""
);
successContent = successContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin-success.css">)/,
  ""
);
successContent = successContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
successContent = successContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
successContent = successContent.replace(
  /(<\/head>)/,
  `<link rel="stylesheet" crossorigin href="/css/signin-success.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>`
);

fs.writeFileSync(successPath, successContent, "utf-8");
console.log("Order fixed in signin-success.html file.");

// forgetContent = forgetContent.replace(/(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/, "");
// forgetContent = forgetContent.replace(/(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/, "");
forgetContent = forgetContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin.js"><\/script>)/,
  ""
);
forgetContent = forgetContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin.css">)/,
  ""
);
forgetContent = forgetContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
forgetContent = forgetContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
forgetContent = forgetContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" crossorigin href="/css/signin.css"><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);

fs.writeFileSync(forgetPath, forgetContent, "utf-8");
console.log("Order fixed in forgetContent.");

passwordContent = passwordContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script><script type="module" crossorigin src="\/js\/noncritical.js"><\/script><script type="module" crossorigin src="\/js\/signin-password.js"><\/script><link rel="stylesheet" crossorigin href="\/css\/noncritical.css">)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-password.js"><\/script>)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin-password.css">)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);

// passwordContent = passwordContent.replace(/(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/, "");
// passwordContent = passwordContent.replace(/(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/, "");
passwordContent = passwordContent.replace(
  /(<script type="module" crossorigin src="\/js\/signinpassword.js"><\/script>)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-password.js"><\/script>)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin.css">)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
passwordContent = passwordContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" crossorigin href="/css/signin-password.css"><script type="module" crossorigin src="/js/signin-password.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
{
  /* <link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/> */
}
fs.writeFileSync(passwordPath, passwordContent, "utf-8");
console.log("Order fixed in passwordContent.");

// verifyEmailContent = verifyEmailContent.replace(/(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/, "");
// verifyEmailContent = verifyEmailContent.replace(/(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/, "");
verifyEmailContent = verifyEmailContent.replace(
  /(<script type="module" crossorigin src="\/js\/signinemail.js"><\/script>)/,
  ""
);
verifyEmailContent = verifyEmailContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-verifyEmail.js"><\/script>)/,
  ""
);
verifyEmailContent = verifyEmailContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin.css">)/,
  ""
);
verifyEmailContent = verifyEmailContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
verifyEmailContent = verifyEmailContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
verifyEmailContent = verifyEmailContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" crossorigin href="/css/signin.css"><script type="module" crossorigin src="/js/signin-verifyEmail.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);

fs.writeFileSync(verifyEmailPath, verifyEmailContent, "utf-8");
console.log("Order fixed in verifyEmailContent.");

// verifyPhoneContent = verifyPhoneContent.replace(/(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/, "");
// verifyPhoneContent = verifyPhoneContent.replace(/(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/, "");
verifyPhoneContent = verifyPhoneContent.replace(
  /(<script type="module" crossorigin src="\/js\/signinphone.js"><\/script>)/,
  ""
);
verifyPhoneContent = verifyPhoneContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-verifyPhone.js"><\/script>)/,
  ""
);
verifyPhoneContent = verifyPhoneContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin.css">)/,
  ""
);
verifyPhoneContent = verifyPhoneContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
verifyPhoneContent = verifyPhoneContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
verifyPhoneContent = verifyPhoneContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" crossorigin href="/css/signin.css"><script type="module" crossorigin src="/js/signin-verifyPhone.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);

fs.writeFileSync(verifyPhonePath, verifyPhoneContent, "utf-8");
console.log("Order fixed in verifyPhoneContent.");

passwordResetContent = passwordResetContent.replace(
  /(<script type="module" crossorigin src="\/js\/critical.js"><\/script><script type="module" crossorigin src="\/js\/noncritical.js"><\/script><script type="module" crossorigin src="\/js\/signin-passwordReset.js"><\/script><link rel="stylesheet" crossorigin href="\/css\/noncritical.css">)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-passwordReset.js"><\/script>)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin-passwordReset.css">)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
// verifyPhoneContent = verifyPhoneContent.replace(/(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/, "");
// verifyPhoneContent = verifyPhoneContent.replace(/(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/, "");
passwordResetContent = passwordResetContent.replace(
  /(<script type="module" crossorigin src="\/js\/passwordreset.js"><\/script>)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<script type="module" crossorigin src="\/js\/signin-passwordReset.js"><\/script>)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin.css">)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
passwordResetContent = passwordResetContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" crossorigin href="/css/signin-passwordReset.css"><script type="module" crossorigin src="/js/signin-passwordReset.js"></script><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
{
  /* <link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/> */
}
fs.writeFileSync(passwordResetPath, passwordResetContent, "utf-8");
console.log("Order fixed in passwordResetContent.");
// verifyPhoneContent = verifyPhoneContent.replace(/(<link rel="modulepreload" crossorigin href="\/js\/critical.js">)/, "");
// verifyPhoneContent = verifyPhoneContent.replace(/(<link rel="stylesheet" crossorigin href="\/css\/critical.css">)/, "");
// successResetContent = successResetContent.replace(
//   /(<script type="module" crossorigin src="\/js\/signinphone.js"><\/script>)/,
//   ""
// );
successResetContent = successResetContent.replace(
  /(<link rel="stylesheet" crossorigin href="\/css\/signin.css">)/,
  ""
);
successResetContent = successResetContent.replace(
  /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
  ""
);
successResetContent = successResetContent.replace(
  /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
  ""
);
// successResetContent = successResetContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" crossorigin href="/css/signin.css"><script type="module" crossorigin src="/js/signinphone.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
successResetContent = successResetContent.replace(
  /(<\/head>)/,
  '<link rel="stylesheet" crossorigin href="/css/signin.css"><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
);
fs.writeFileSync(successResetPath, successResetContent, "utf-8");
console.log("Order fixed in successResetContent.");

// jsLoginBoxContent = jsLoginBoxContent.replace(/(?<=innerHTML=`)([^`]*)/, htmlLoginBoxContent);
jsLoginBoxContent = jsLoginBoxContent.replace(
  /(innerHTML="")/,
  "innerHTML=`" + htmlLoginBoxContent + "`"
);
// successResetContent = successResetContent.replace(
//   /(<link rel="icon" href="\/favicon.svg" type="image\/svg\+xml" sizes="any" as="fetch" \/>)/,
//   ""
// );
// successResetContent = successResetContent.replace(
//   /(<link rel="manifest" href="\/assets\/manifest.webmanifest" crossorigin="use-credentials" \/>)/,
//   ""
// );
// // successResetContent = successResetContent.replace(
// //   /(<\/head>)/,
// //   '<link rel="stylesheet" crossorigin href="/css/signin.css"><script type="module" crossorigin src="/js/signinphone.js"></script><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// // );
// successResetContent = successResetContent.replace(
//   /(<\/head>)/,
//   '<link rel="stylesheet" crossorigin href="/css/signin.css"><link rel="manifest" href="/assets/manifest.webmanifest" crossorigin="use-credentials"/><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" as="fetch"/></head>'
// );
fs.writeFileSync(jsLoginBox, jsLoginBoxContent, "utf-8");
// console.log("Order fixed in successResetContent.");

// jsLoginBoxContactusALLContent = jsLoginBoxContactusALLContent.replace(
//   /(innerHTML="")/,
//   "innerHTML=`" + htmlLoginBoxContent + "`"
// );
// fs.writeFileSync(jsLoginBoxContactusALL, jsLoginBoxContactusALLContent, "utf-8");
