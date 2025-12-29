import { Pagination } from "swiper/modules";
import Swiper from "swiper/bundle";
const swiper1 = new Swiper(".swiperSlider-blogs6", {
  modules: [Pagination],
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  speed: 1000,
  slidesPerView: 1,
  breakpoints: {
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
    clickable: true,
    bulletElement: "div",
    renderBullet: function (index, className) {
      return (
        '<div class="bullet-container ' + className + '"><span  class="' + '"> ' + " </span></div>"
      );
    },
  },
  spaceBetween: 30,
});
const swiper2 = new Swiper(".swiperSlider-blogs7", {
  modules: [Pagination],
  loop: true,
  slidesPerView: 1,
  breakpoints: {
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
    clickable: true,
    bulletElement: "div",
    renderBullet: function (index, className) {
      return (
        '<div class="bullet-container ' + className + '"><span  class="' + '"> ' + " </span></div>"
      );
    },
  },
  spaceBetween: 30,
});
const swiper4 = new Swiper(".certified-slider3", {
  slidesPerView: 2,
  breakpoints: {
    640: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 5,
    },
  },
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
    clickable: true,
    bulletElement: "div",
    renderBullet: function (index, className) {
      return (
        '<div class="bullet-container ' + className + '"><span  class="' + '"> ' + " </span></div>"
      );
    },
  },
  speed: 1000,
});
const swiper5 = new Swiper(".CustomSlider-comments", {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  speed: 1000,
  slidesPerView: 1,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
    clickable: true,
    bulletElement: "div",
    renderBullet: function (index, className) {
      return (
        '<div class="bullet-container ' + className + '"><span  class="' + '"> ' + " </span></div>"
      );
    },
  },
});
const swiper7 = new Swiper(".CustomSlider-header", {
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  speed: 1000,
  slidesPerView: 1,
  spaceBetween: 30,
});
