// import Swiper from "swiper/bundle";
// const swiper3 = new Swiper(".certified-slider-mini2", {
//   loop: true,
//   autoplay: {
//     delay: 2000, // فاصله زمانی بین تغییر اسلایدها به میلی‌ثانیه
//     disableOnInteraction: false, // پس از تعامل، حرکت خودکار ادامه خواهد یافت
//   },
//   speed: 1000,
//   slidesPerView: 2,
//   spaceBetween: 30,
//   // centeredSlides: true,
// });
const messageTextArea = document?.getElementById("messageTextArea");
// const messageInput = document.getElementById("messageInput");
messageTextArea?.addEventListener("input", () => {
  messageTextArea.style.height = "auto"; // برای تنظیم اولیه
  messageTextArea.style.height = messageTextArea.scrollHeight + "px"; // افزایش ارتفاع بر اساس متن
});
// messageInput.addEventListener("input", () => {
//   messageInput.style.height = "auto"; // برای تنظیم اولیه
//   messageInput.style.height = messageInput.scrollHeight + "px"; // افزایش ارتفاع بر اساس متن
// });

// function autoExpand(input) {
//   input.style.height = 'auto'; // تنظیم اولیه ارتفاع
//   input.style.height = input.scrollHeight + 'px'; // تغییر ارتفاع بر اساس متن
// }
// function autoResize(textarea) {
//   textarea.style.height = 'auto'; // برای تنظیم اولیه
//   textarea.style.height = textarea.scrollHeight + 'px'; // افزایش ارتفاع بر اساس متن
// }

const contactusLoginToast = document.getElementById("contactusLoginToast");
const singinOoverlayContainer = document.getElementById("signin-overlay-container");
messageTextArea.addEventListener("click", () => {
  contactusLoginToast?.classList.add("active");
  messageTextArea.blur();
});
// emailToast?.classList.add("active");
function contactusLoginToastHandler() {
  contactusLoginToast?.classList.remove("active");
  singinOoverlayContainer?.classList.add("active");
  singinOoverlayContainer?.classList.add("activeAnimation");
  singinOoverlayContainer?.classList.add("activeAnimation-singin-overlay-box");
}
contactusLoginToast?.addEventListener("click", (e) => {
  const tar = e.target.classList;
  if (
    tar.contains("toast_container") ||
    tar.contains("close-btn") ||
    tar.contains("toast-close-box")
  ) {
    contactusLoginToastHandler();
  }
});
