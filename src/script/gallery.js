import Swiper from "swiper/bundle";
import { Pagination } from "swiper/modules";
// import "swiper/css/bundle";
const swipergallery = new Swiper(".gallery-slider", {
  modules: [Pagination],
  // loop: true,
  // autoplay: {
  //   delay: 2000, // فاصله زمانی بین تغییر اسلایدها به میلی‌ثانیه
  //   disableOnInteraction: false, // پس از تعامل، حرکت خودکار ادامه خواهد یافت
  // },
  speed: 1000,
  slidesPerView: 1,
  breakpoints: {
    640: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
  spaceBetween: 30,
  // centeredSlides: true,
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
    clickable: true,
    bulletElement: "div",
    renderBullet: function (index, className) {
      return (
        // '<span width="48px" height="48px" class="' + className + '">' + (index + 1) + "</span>"
        // '<div class="bullet-container"><span  class="' + className + '">' + "</span></div>"
        '<div class="bullet-container ' + className + '"><span  class="' + '"> ' + " </span></div>"
      );
    },
  },
});

const PicToast = document.getElementById("PicToast");
PicToast?.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("toast-close-box") ||
    e.target.classList.contains("gallery_toast_container")
  ) {
    PicToast.classList.remove("active");
  }
});
window.addEventListener("load", () => {
  document.querySelectorAll(".picToast")?.forEach((item) => {
    item.addEventListener("click", () => {
      // console.log(PicToast);
      // PicToast.classList.remove("hidden");
      PicToast?.classList.add("active");
      PicToast?.querySelector("img")?.setAttribute("src", item.lastElementChild.src);
      // console.log(item, item.lastElementChild.src);
    });
  });
});
