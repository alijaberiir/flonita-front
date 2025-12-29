const navbar = document?.getElementById("navbar");
const btn_opensidebar = document.getElementById("btnOpenMenu");
const sidebar_menu = document.getElementById("sideMenu");

function displayShadowNavbar() {
  if (window.scrollY > 20) {
    navbar?.classList.add("scrolled");
  } else {
    navbar?.classList.remove("scrolled");
  }
}
let isScrolling = false;
window.addEventListener(
  "scroll",
  function () {
    if (!isScrolling) {
      isScrolling = true;
      requestAnimationFrame(function () {
        displayShadowNavbar();
        isScrolling = false;
      });
    }
  },
  { passive: true }
);
let isFirstMenuMobileOpen = true;
if (sidebar_menu && btn_opensidebar) {
  const overlay = document.getElementById("sidebar_menu-overlay");
  const btn_close = document.getElementById("sidebar_menu-close");
  const dropdownToggles = sidebar_menu?.querySelectorAll(".sidebar_dropdown");
  dropdownToggles?.forEach(function (toggle) {
    toggle.addEventListener("click", function (e) {
      this.classList.toggle("open");
    });
  });
  btn_opensidebar?.addEventListener("click", function () {
    sidebar_menu?.classList.add("show");
    document.body.style.overflowY = "hidden";
    if (isFirstMenuMobileOpen) {
      menuColorMobile();
      isFirstMenuMobileOpen = false;
    }
  });
  overlay?.addEventListener("click", function () {
    sidebar_menu.classList.remove("show");
    document.body.style.overflowY = "visible";
  });
  btn_close?.addEventListener("click", function () {
    sidebar_menu.classList.remove("show");
    document.body.style.overflowY = "visible";
  });
}

sidebar_menu?.addEventListener("click", (e) => {
  e.target.scrollIntoView({ behavior: "smooth" });
});

function menuColorDesktop() {
  let shouldSetDefaultActive = true;
  Array.from(document.getElementsByClassName("menu_items_a"))?.forEach(function (item) {
    if (window.location.pathname.includes(item.ariaLabel.toLowerCase())) {
      if (item.parentElement.className.includes("navbar_item")) {
        item.parentElement.classList.add("active");
        shouldSetDefaultActive = false;
      } else {
        item.parentElement.parentElement.parentElement.classList.add("active");
        shouldSetDefaultActive = false;
      }
    }
  });
  if (shouldSetDefaultActive) {
    document
      ?.getElementById("navbar")
      ?.querySelector('[aria-label="home"]')
      ?.parentElement?.classList.add("active");
  }
}
function menuColorMobile() {
  let shouldSetDefaultActive = true;
  Array.from(document.getElementsByClassName("menu_items_mobile"))?.forEach(function (item) {
    if (window.location.pathname.includes(item.ariaLabel.toLowerCase())) {
      if (item.parentElement.className.includes("navbar_item_mobile")) {
        item.parentElement.classList.add("active");
        shouldSetDefaultActive = false;
      } else {
        item.parentElement.parentElement.parentElement.classList.add("active");
        item.parentElement.classList.add("active");
        shouldSetDefaultActive = false;
      }
    }
  });
  if (shouldSetDefaultActive) {
    document
      .getElementById("sideMenu")
      .querySelector('[aria-label="home"]')
      .parentElement.classList.add("active");
  }
}

menuColorDesktop();
menuColorMobile();
if (window.location.pathname.includes("cart.html")) {
  document.querySelector(".sprite-cart")?.classList.add("text-primary");
} else {
  document.querySelector(".sprite-HomeIcon")?.classList.add("text-primary");
}

window.addEventListener("DOMContentLoaded", function () {
  function linearSwiperHandler(element, speed = 1, MaxTurn = 20) {
    const swiper = document.querySelector(element);
    if (!swiper) {
      return;
    }
    const initialSlides = [...swiper.querySelectorAll(".custom-linear-slider-slide")];
    const wrapper = swiper.querySelector(".custom-linear-slider-wrapper");
    const initialWidth = Number(window.getComputedStyle(wrapper).width.slice(0, -2));
    let isLinearSwiperActive = true;
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;

    let turnCount = 0;
    let translateX = 0;
    let resetThreshold = initialWidth + 26;

    function duplicateSlides() {
      [1, 2].forEach(() => {
        initialSlides.forEach((slide) => {
          const clonedSlide = slide.cloneNode(true);
          wrapper.append(clonedSlide);
        });
      });
    }
    duplicateSlides();

    function translateSwiperLTR() {
      if (!isDragging) {
        wrapper.style.transform = `translate(-${translateX}px)`;
        if (translateX > resetThreshold) {
          if (turnCount < MaxTurn) {
            duplicateSlides();
            resetThreshold = resetThreshold + initialWidth + 26;
            translateX = translateX + speed;
          } else if (turnCount % MaxTurn == 0) {
            translateX = 0;
          }
          turnCount++;
        } else {
          translateX = translateX + speed;
        }
        if (isLinearSwiperActive) {
          window.requestAnimationFrame(translateSwiperLTR);
        }
      }
    }

    function startLinearSwiper() {
      window.requestAnimationFrame(translateSwiperLTR);
    }

    startLinearSwiper();

    swiper.addEventListener("mouseenter", function () {
      isLinearSwiperActive = false;
    });
    swiper.addEventListener("mouseleave", () => {
      if (!isDragging) {
        isLinearSwiperActive = true;
        startLinearSwiper();
      }
    });

    wrapper.addEventListener(
      "touchstart",
      (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        isLinearSwiperActive = false;
      },
      { passive: true }
    );

    wrapper.addEventListener(
      "touchmove",
      (e) => {
        if (isDragging) {
          const diff = e.touches[0].clientX - startX;
          currentTranslate = prevTranslate + diff;
          wrapper.style.transform = `translateX(${currentTranslate}px)`;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      () => {
        if (isDragging) {
          isDragging = false;

          prevTranslate = currentTranslate;
          isLinearSwiperActive = true;
          startLinearSwiper();
        }
      },
      { passive: true }
    );
  }

  linearSwiperHandler(".custom-linear-slider3");
});
document.addEventListener("DOMContentLoaded", function () {
  if ("loading" in HTMLImageElement.prototype) {
    const lazyImages = document.querySelectorAll(".lazy-image");

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(
        (entry) => {
          if (entry.isIntersecting || entry.intersectionRatio >= 0.9) {
            const img = entry.target;

            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute("data-src");
            }

            const sources = img.parentNode.querySelectorAll("source");
            sources.forEach((source) => {
              if (source.dataset.srcset) {
                source.srcset = source.dataset.srcset;
                source.removeAttribute("data-srcset");
              }
            });
            observer.unobserve(img);
          }
        },
        { threshold: 0.1 }
      );
    });
    lazyImages?.forEach((img) => {
      imageObserver?.observe(img);
    });
  } else {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.1.2/lazysizes.min.js";
    document.body.appendChild(script);
  }
});

const languageMenuContainers = document.querySelectorAll(".lan_menu_container");
languageMenuContainers?.forEach((container) => {
  container.addEventListener("click", () => {
    const nextSibling = container.nextElementSibling;
    if (nextSibling?.classList.contains("hidden")) {
      nextSibling.classList.remove("hidden");
    } else {
      nextSibling?.classList.add("hidden");
    }
  });
});
