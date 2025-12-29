const navbar = document?.getElementById("navbar");
const btn_opensidebar = document?.getElementById("btnOpenMenu");
const sidebar_menu = document?.getElementById("sideMenu");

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
        // displayBtnGoToTop();
        isScrolling = false;
      });
    }
  },
  { passive: true }
);
let isFirstMenuMobileOpen = true;
if (sidebar_menu && btn_opensidebar) {
  const overlay = document?.getElementById("sidebar_menu-overlay");
  const btn_close = document?.getElementById("sidebar_menu-close");
  const dropdownToggles = sidebar_menu?.querySelectorAll(".sidebar_dropdown");
  dropdownToggles?.forEach(function (toggle) {
    toggle.addEventListener("click", function (e) {
      // e.preventDefault();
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
    sidebar_menu?.classList.remove("show");
    document.body.style.overflowY = "visible";
  });
  btn_close?.addEventListener("click", function () {
    sidebar_menu?.classList.remove("show");
    document.body.style.overflowY = "visible";
  });
}

sidebar_menu?.addEventListener("click", (e) => {
  e.target.scrollIntoView({ behavior: "smooth" });
});
const fisrt_window_innerWidth = window.innerWidth;
function menuColorDesktop() {
  let chnageMenuActive = true;
  Array.from(document.getElementsByClassName("menu_items_a")).forEach(function (item) {
    if (window.location.pathname.includes(item.ariaLabel.toLowerCase())) {
      if (item.parentElement.className.includes("navbar_item")) {
        item.parentElement.classList.add("active");
        chnageMenuActive = false;
      } else {
        item.parentElement.parentElement.parentElement.classList.add("active");
        chnageMenuActive = false;
      }
    }
  });
  if (chnageMenuActive) {
    document
      ?.getElementById("navbar")
      ?.querySelector('[aria-label="home"]')
      ?.parentElement.classList.add("active");
  }
}
function menuColorMobile() {
  let chnageMenuActiveMobile = true;
  Array.from(document?.getElementsByClassName("menu_items_mobile")).forEach(function (item) {
    if (window.location.pathname.includes(item.ariaLabel.toLowerCase())) {
      if (item.parentElement.className.includes("navbar_item_mobile")) {
        item.parentElement.classList.add("active");
        chnageMenuActiveMobile = false;
      } else {
        item.parentElement.parentElement.parentElement.classList.add("active");
        item.parentElement.classList.add("active");
        chnageMenuActiveMobile = false;
      }
    }
  });
  if (chnageMenuActiveMobile) {
    document
      .getElementById("sideMenu")
      .querySelector('[aria-label="home"]')
      .parentElement.classList.add("active");
  }
}

menuColorDesktop();
menuColorMobile();
if (window.location.pathname.includes("cart.html")) {
  document?.querySelector(".sprite-cart")?.classList.add("text-primary");
} else {
  document?.querySelector(".sprite-HomeIcon")?.classList.add("text-primary");
}
window.addEventListener("DOMContentLoaded", function () {
  function linearSwiperHandler(element, speed = 1, MaxTurn = 20) {
    const swiper = document.querySelector(element);
    let firstslides = [...swiper.querySelectorAll(".custom-linear-slider-slide")];
    let wraper = swiper.querySelector(".custom-linear-slider-wrapper");
    const firstwidth = Number(window.getComputedStyle(wraper).width.slice(0, -2));
    let isLinearSwiperActive = true;
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;

    let turn = 0;
    let px = 0;
    let xxx = firstwidth + 26;

    function createNewItem() {
      [1, 2].forEach(() => {
        firstslides.forEach((slide) => {
          let newitem = slide.cloneNode(true);
          wraper.append(newitem);
        });
      });
    }
    createNewItem();

    function translateSwiperLTR() {
      if (!isDragging) {
        wraper.style.transform = `translate(-${px}px)`;
        if (px > xxx) {
          if (turn < MaxTurn) {
            createNewItem();
            xxx = xxx + firstwidth + 26;
            px = px + speed;
          } else if (turn % MaxTurn == 0) {
            px = 0;
          }
          turn++;
        } else {
          px = px + speed;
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
    wraper.addEventListener(
      "touchstart",
      (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        isLinearSwiperActive = false;

        // prevTranslate = px;
      },
      { passive: true }
    );

    wraper.addEventListener(
      "touchmove",
      (e) => {
        if (isDragging) {
          const diff = e.touches[0].clientX - startX;
          currentTranslate = prevTranslate + diff;
          wraper.style.transform = `translateX(${currentTranslate}px)`;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      () => {
        if (isDragging) {
          isDragging = false;
          // if (currentTranslate) {
          //     px = currentTranslate;
          //     currentTranslate = 0;
          // }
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

            // برای <img>
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute("data-src");
            }

            // برای <picture>
            const sources = img.parentNode.querySelectorAll("source");
            sources.forEach((source) => {
              if (source.dataset.srcset) {
                source.srcset = source.dataset.srcset;
                source.removeAttribute("data-srcset");
              }
            });
            // console.log(img);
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
const lan_menu_container = document.querySelectorAll(".lan_menu_container");
lan_menu_container?.forEach((container) => {
  container.addEventListener("click", () => {
    if (container.nextElementSibling.classList.contains("hidden")) {
      container.nextElementSibling.classList.remove("hidden");
    } else {
      container.nextElementSibling.classList.add("hidden");
    }
  });
});

//non critical
// import "vite/modulepreload-polyfill";
// import "regenerator-runtime/runtime";
// import CurrencyList from "currency-list";

window.addEventListener("load", function () {
  document.querySelectorAll(".image_load")?.forEach(function (img) {
    handleObserverMer(img);
  });
  if (document.querySelector(".bg-flower")) {
    handleObserverBackimg(document.querySelector(".bg-flower"));
  }
});

function handleObserverMer(trigger) {
  if ("loading" in HTMLImageElement.prototype) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.intersectionRatio >= 0.9) {
            if (entry.target.style.opacity == "") {
              setTimeout(function () {
                entry.target.classList.remove("active");
              }, 300);
            }
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(trigger);
  } else {
    // Dynamically import the LazySizes library
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.1.2/lazysizes.min.js";
    document.body.appendChild(script);
  }
}

function handleObserverBackimg(trigger) {
  if ("loading" in HTMLImageElement.prototype) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.intersectionRatio >= 0.5) {
            if (entry.target.style.opacity == "") {
              entry.target.classList.remove("lazyBG");
            }
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(trigger);
  } else {
    // Dynamically import the LazySizes library
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.1.2/lazysizes.min.js";
    document.body.appendChild(script);
  }
}

// let textIndex = 0,
//     charIndex = 0,
//     htmlArr = [],
//     isHtmlIndex = 0,
//     innerNum = 1,
//     speed = 300,
//     delay = 2000,
//     newSpan;
// const spanCursor = `<span class="inline text-4xl leading-[3.5rem] font-semibold text-secondary" id="mouseCursor"
//     style="animation-duration: ${speed}ms;" >|</span>`;
// const spanCursor2 = `<span class="inline text-4xl leading-[3.5rem] font-semibold text-secondary"
//     style="animation-duration: ${speed}ms;" >|</span>`;
// item of typeWriter in texts array
// const textsEn = [
//     'find everything <span class="text-[rgb(58,129,248)]">about saffron</span> here easy and fast',
//     `Unlocking the <span class="text-[rgb(58,129,248)]">power of data</span> with Artificial intelligence technology`,
// ];

// const textsFa = [
//     'یافتن همه چیز <span class="text-[rgb(58,129,248)]">درباره زعفران</span> در اینجا به صورت آسان و سریع',
//     'باز کردن <span class="text-[rgb(58,129,248)]">قدرت اطلاعات</span> با فناوری هوش مصنوعی',
// ];
// const communityTextsEn = ["Join our community now"];

// function containerType(innerSpeed, innerDelay, id1, id3, texts, isspanCursor) {
//     let textIndex = 0,
//         charIndex = 0,
//         htmlArr = [],
//         isHtmlIndex = 0,
//         innerNum = 1,
//         speed = 300,
//         delay = 2000,
//         newSpan;
//     let spanCursor = `<span class="inline text-4xl leading-[3.5rem] font-semibold text-secondary" id="mouseCursor"
//         style="animation-duration: ${speed}ms;" >|</span>`;

//     if (isspanCursor == true) {
//         spanCursor = `<span class="inline text-4xl leading-[3.5rem] font-semibold text-secondary" id="mouseCursor"
//                 style="animation-duration: ${speed}ms;" >|</span>`;
//     }
//     if (isspanCursor == false) {
//         spanCursor = "";
//     }

//     // function type(innerSpeed, innerDelay, id1, id3, texts) {
//     //     // const searchTypeWrapperShow = document.getElementById(id2);
//     //     const typewriterWrapper = document.getElementById(id1);
//     //     const searchEffectTyping = document.getElementById(id3);

//     //     if (innerSpeed !== undefined) {
//     //         speed = innerSpeed;
//     //     }
//     //     if (innerDelay !== undefined) {
//     //         delay = innerDelay;
//     //     }
//     //     if (charIndex == 0) {
//     //         htmlArr = [...texts[textIndex].matchAll(/<[^>]+>/g)];
//     //     }
//     //     if (textIndex < texts.length) {
//     //         if (charIndex < texts[textIndex].length) {
//     //             if (charIndex == htmlArr[isHtmlIndex]?.index) {
//     //                 charIndex += htmlArr[isHtmlIndex][0].length;
//     //                 function innerFn(typewriterWrapper, searchEffectTyping) {
//     //                     typewriterWrapper.innerHTML = texts[textIndex].slice(0, htmlArr[isHtmlIndex].index);
//     //                     searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCursor;
//     //                     newSpan = "";
//     //                     newSpan = document.createElement("span");
//     //                     newSpan.innerHTML =
//     //                         htmlArr[isHtmlIndex][0] +
//     //                         texts[textIndex].slice(
//     //                             htmlArr[isHtmlIndex].index + htmlArr[isHtmlIndex][0].length,
//     //                             charIndex
//     //                         ) +
//     //                         htmlArr[isHtmlIndex + 1][0];
//     //                     typewriterWrapper.appendChild(newSpan);
//     //                     searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCursor;
//     //                     if (charIndex + innerNum > htmlArr[isHtmlIndex + 1].index) {
//     //                         charIndex += htmlArr[isHtmlIndex + 1][0].length;
//     //                         isHtmlIndex += 2;
//     //                         // setTimeout(type, speed);
//     //                         setTimeout(() => {
//     //                             type(innerSpeed, innerDelay, id1, id3, texts);
//     //                         }, speed);
//     //                     } else {
//     //                         charIndex++;
//     //                         setTimeout(() => {
//     //                             innerFn(typewriterWrapper, searchEffectTyping);
//     //                         }, speed);
//     //                     }
//     //                 }
//     //                 innerFn(typewriterWrapper, searchEffectTyping);
//     //             } else {
//     //                 typewriterWrapper.innerHTML += texts[textIndex].charAt(charIndex);
//     //                 searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCursor;
//     //                 charIndex++;
//     //                 // setTimeout(type, speed);
//     //                 setTimeout(() => {
//     //                     type(innerSpeed, innerDelay, id1, id3, texts);
//     //                 }, speed);
//     //             }
//     //         } else {
//     //             typewriterWrapper.style.transition = `opacity ${delay}ms linear`;
//     //             typewriterWrapper.style.opacity = 0;
//     //             setTimeout(function () {
//     //                 charIndex = 0;
//     //                 typewriterWrapper.style.transition = ``;
//     //                 typewriterWrapper.innerHTML = "";
//     //                 typewriterWrapper.style.opacity = 1;
//     //                 searchEffectTyping.firstElementChild.style.transition = ``;
//     //                 searchEffectTyping.firstElementChild.innerHTML = "";
//     //                 searchEffectTyping.firstElementChild.style.opacity = 1;
//     //                 if (textIndex < texts.length - 1) {
//     //                     textIndex++;
//     //                 } else {
//     //                     textIndex = 0;
//     //                 }
//     //                 isHtmlIndex = 0;
//     //                 // type();
//     //                 type(innerSpeed, innerDelay, id1, id3, texts);
//     //             }, delay);
//     //         }
//     //     }
//     // }
//     // type(innerSpeed, innerDelay, id1, id3, texts);
// }
// function type(innerSpeed, innerDelay, id1, id3, texts, spanCursor = "") {
//     // const searchTypeWrapperShow = document.getElementById(id2);
//     const typewriterWrapper = document.getElementById(id1);
//     const searchEffectTyping = document.getElementById(id3);

//     if (innerSpeed !== undefined) {
//         speed = innerSpeed;
//     }
//     if (innerDelay !== undefined) {
//         delay = innerDelay;
//     }
//     if (charIndex == 0) {
//         htmlArr = [...texts[textIndex].matchAll(/<[^>]+>/g)];
//     }
//     if (textIndex < texts.length) {
//         if (charIndex < texts[textIndex].length) {
//             if (charIndex == htmlArr[isHtmlIndex]?.index) {
//                 charIndex += htmlArr[isHtmlIndex][0].length;
//                 function innerFn(typewriterWrapper, searchEffectTyping) {
//                     typewriterWrapper.innerHTML = texts[textIndex].slice(0, htmlArr[isHtmlIndex].index);
//                     searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCursor;
//                     newSpan = "";
//                     newSpan = document.createElement("span");
//                     newSpan.innerHTML =
//                         htmlArr[isHtmlIndex][0] +
//                         texts[textIndex].slice(htmlArr[isHtmlIndex].index + htmlArr[isHtmlIndex][0].length, charIndex) +
//                         htmlArr[isHtmlIndex + 1][0];
//                     typewriterWrapper.appendChild(newSpan);
//                     searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCursor;
//                     if (charIndex + innerNum > htmlArr[isHtmlIndex + 1].index) {
//                         charIndex += htmlArr[isHtmlIndex + 1][0].length;
//                         isHtmlIndex += 2;
//                         // setTimeout(type, speed);
//                         setTimeout(() => {
//                             type(innerSpeed, innerDelay, id1, id3, texts);
//                         }, speed);
//                     } else {
//                         charIndex++;
//                         setTimeout(() => {
//                             innerFn(typewriterWrapper, searchEffectTyping);
//                         }, speed);
//                     }
//                 }
//                 innerFn(typewriterWrapper, searchEffectTyping);
//             } else {
//                 typewriterWrapper.innerHTML += texts[textIndex].charAt(charIndex);
//                 searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCursor;
//                 charIndex++;
//                 // setTimeout(type, speed);
//                 setTimeout(() => {
//                     type(innerSpeed, innerDelay, id1, id3, texts);
//                 }, speed);
//             }
//         } else {
//             typewriterWrapper.style.transition = `opacity ${delay}ms linear`;
//             typewriterWrapper.style.opacity = 0;
//             setTimeout(function () {
//                 charIndex = 0;
//                 typewriterWrapper.style.transition = ``;
//                 typewriterWrapper.innerHTML = "";
//                 typewriterWrapper.style.opacity = 1;
//                 searchEffectTyping.firstElementChild.style.transition = ``;
//                 searchEffectTyping.firstElementChild.innerHTML = "";
//                 searchEffectTyping.firstElementChild.style.opacity = 1;
//                 if (textIndex < texts.length - 1) {
//                     textIndex++;
//                 } else {
//                     textIndex = 0;
//                 }
//                 isHtmlIndex = 0;
//                 // type();
//                 type(innerSpeed, innerDelay, id1, id3, texts);
//             }, delay);
//         }
//     }
// }

// test
// test
// test
// test
// test

// document.addEventListener("load", function () {
//     const lazyImagesTimer = document.querySelectorAll(".lazy-image-timer");
//     setTimeout(() => {
//         lazyImagesTimer.forEach((img) => {
//             if (img.dataset.src) {
//                 img.src = img.dataset.src;
//                 img.removeAttribute("data-src");
//             }

//             const sources = img.parentNode.querySelectorAll("source");
//             sources.forEach((source) => {
//                 if (source.dataset.srcset) {
//                     source.srcset = source.dataset.srcset;
//                     source.removeAttribute("data-srcset");
//                 }
//             });
//         });
//     }, 2000);
// });

// document.getElementById("toastHandler").addEventListener("click", () => {
//   BoxClickHandler(document.getElementById("toastHandler"));
// });
// function BoxClickHandler(item) {
//   item.addEventListener("click", () => {
//     emailToast.classList.add("active");
//     singinOoverlayContainer.classList.remove("active");
//     singinOoverlayContainer.classList.remove("activeAnimation");
//     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
//   });
// }

// document.querySelectorAll(".iconItemLink").forEach((item) => {
//   BoxClickHandler(item);
//   // item.addEventListener("click", () => {
//   //     emailToast.classList.add("active");
//   //     singinOoverlayContainer.classList.remove("active");
//   //     singinOoverlayContainer.classList.remove("activeAnimation");
//   //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
//   //     // if (emailToast.classList.contains("active")) {
//   //     //     emailToast.classList.remove("active");
//   //     //     singinOoverlayContainer.classList.add("active");
//   //     //     singinOoverlayContainer.classList.add("activeAnimation");
//   //     //     singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
//   //     // } else {
//   //     //     emailToast.classList.add("active");
//   //     //     singinOoverlayContainer.classList.remove("active");
//   //     //     singinOoverlayContainer.classList.remove("activeAnimation");
//   //     //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
//   //     // }
//   // });
// });
// document.querySelectorAll(".login-box-footer").forEach((item) => {
//   BoxClickHandler(item);
//   // item.addEventListener("click", () => {
//   //     emailToast.classList.add("active");
//   //     singinOoverlayContainer.classList.remove("active");
//   //     singinOoverlayContainer.classList.remove("activeAnimation");
//   //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
//   //     // if (emailToast.classList.contains("active")) {
//   //     //     emailToast.classList.remove("active");
//   //     //     // let newsinginOoverlayContainer = document.getElementById("signin-overlay-container");
//   //     //     singinOoverlayContainer.classList.add("active");
//   //     //     singinOoverlayContainer.classList.add("activeAnimation");
//   //     //     singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
//   //     //     // singinOoverlayContainer.classList.remove("active");
//   //     //     // singinOoverlayContainer.classList.remove("activeAnimation");
//   //     //     // singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
//   //     // } else {
//   //     //     emailToast.classList.add("active");
//   //     //     // let newsinginOoverlayContainer = document.getElementById("signin-overlay-container");
//   //     //     singinOoverlayContainer.classList.remove("active");
//   //     //     singinOoverlayContainer.classList.remove("activeAnimation");
//   //     //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
//   //     //     // singinOoverlayContainer.classList.add("active");
//   //     //     // singinOoverlayContainer.classList.add("activeAnimation");
//   //     //     // singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
//   //     // }
//   // });
// });

const emailToast = document.getElementById("EmailToast");
// document.getElementById("toastHandler").addEventListener("click", () => {
//     emailToast.classList.toggle("active");
// });

// function emailToastHandler() {
//   emailToast.classList.remove("active");
//   singinOoverlayContainer.classList.add("active");
//   singinOoverlayContainer.classList.add("activeAnimation");
//   singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
// }
// emailToast.addEventListener("click", (e) => {
//   const tar = e.target.classList;
//   if (
//     tar.contains("toast_container") ||
//     tar.contains("close-btn") ||
//     tar.contains("toast-close-box")
//   ) {
//     emailToastHandler();
//   }
// });

let firstLoadLoginBoxImage = true;
window.addEventListener("load", () => {
  const singinOoverlayContainer = document.getElementById("signin-overlay-container");

  function BoxClickHandler(item) {
    item.addEventListener("click", () => {
      emailToast.classList.add("active");
      singinOoverlayContainer.classList.remove("active");
      singinOoverlayContainer.classList.remove("activeAnimation");
      singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
    });
  }
  document.getElementById("toastHandler").addEventListener("click", () => {
    BoxClickHandler(document.getElementById("toastHandler"));
  });

  document.querySelectorAll(".login-box-footer").forEach((item) => {
    BoxClickHandler(item);
  });

  document.querySelectorAll(".login-box-footer").forEach((item) => {
    BoxClickHandler(item);
  });

  function emailToastHandler() {
    emailToast.classList.remove("active");
    singinOoverlayContainer.classList.add("active");
    singinOoverlayContainer.classList.add("activeAnimation");
    singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
  }
  emailToast.addEventListener("click", (e) => {
    const tar = e.target.classList;
    if (
      tar.contains("toast_container") ||
      tar.contains("close-btn") ||
      tar.contains("toast-close-box")
    ) {
      emailToastHandler();
    }
  });

  document.getElementById("signinLogo").addEventListener("click", () => {
    if (firstLoadLoginBoxImage) {
      const x = singinOoverlayContainer?.querySelector("img");
      // console.log(x.dataset.src);
      if (x) {
        x.src = x.dataset.src;
        x.removeAttribute("data-src");
      }

      firstLoadLoginBoxImage = false;
    }
    if (singinOoverlayContainer.classList.contains("active")) {
      singinOoverlayContainerHandler();
      // singinOoverlayContainer.classList.remove("active");
      // singinOoverlayContainer.classList.remove("activeAnimation");
      // singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
    } else {
      singinOoverlayContainer.classList.add("active");
      singinOoverlayContainer.classList.add("activeAnimation");
      setTimeout(() => {
        singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
      }, 100);
    }
  });

  //sign in logo mobile
  document.getElementById("signinlogo-mobile").addEventListener("click", () => {
    if (firstLoadLoginBoxImage) {
      const x = singinOoverlayContainer.querySelector("img");
      // console.log(x.dataset.src);
      x.src = x.dataset.src;
      x.removeAttribute("data-src");
      firstLoadLoginBoxImage = false;
    }
    if (singinOoverlayContainer.classList.contains("active")) {
      singinOoverlayContainerHandler();
      // singinOoverlayContainer.classList.remove("active");
      // singinOoverlayContainer.classList.remove("activeAnimation");
      // singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
    } else {
      singinOoverlayContainer.classList.add("active");
      singinOoverlayContainer.classList.add("activeAnimation");
      setTimeout(() => {
        singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
      }, 100);
    }
  });

  function singinOoverlayContainerHandler() {
    singinOoverlayContainer.classList.remove("active");
    singinOoverlayContainer.classList.remove("activeAnimation");
    singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
    setTimeout(() => {
      document.querySelectorAll(".singin-overlay-child-accordion").forEach((item) => {
        item.classList.remove("max-h-[calc(100vh-120px)]");
        item.classList.remove("h-[calc(100vh-120px)]");
        item.classList.remove("py-2");
        item.classList.add("max-h-0");
      });
      document.querySelectorAll(".singin-overlay-child").forEach((el) => {
        el.classList.remove("invisible");
        el.classList.remove("max-h-0");
        el.classList.add("mb-3");
        // el.classList.add("p-2"); //امروز
      });
      // document.querySelector(".singin-overlay-child-fixed").classList.remove("hidden");
      document.querySelector(".singin-overlay-child-fixed").classList.remove("invisible");
      document.querySelector(".singin-overlay-child-fixed").classList.remove("opacity-0");
      document.querySelectorAll(".singin-overlay-child-element").forEach((el) => {
        el.classList.remove("invisible");
        el.classList.add("visible");
        el.classList.add("rounded-lg");
        el.classList.remove("rounded-t-lg");
        // if (el == item) {
        //     item.classList.add("rounded-lg");
        //     item.classList.remove("rounded-t-lg");
        // }
      });
      document.querySelectorAll(".plus").forEach((el) => {
        el.innerHTML = "+";
        el.classList.add("bg-gray-200");
      });
    }, 150);
  }

  singinOoverlayContainer.addEventListener("click", (e) => {
    const tar = e.target.classList;
    if (
      tar.contains("signin-overlay-container") ||
      tar.contains("close-btn") ||
      tar.contains("singin-overlay-child-close-btn")
    ) {
      singinOoverlayContainerHandler();
    }
  });

  document.querySelectorAll(".singin-overlay-child-element").forEach((item) => {
    item.addEventListener("click", () => {
      let nextElement = item.nextElementSibling;
      if (nextElement.classList.contains("singin-overlay-child-accordion")) {
        if (nextElement.classList.contains("max-h-[calc(100vh-120px)]")) {
          document.querySelectorAll(".singin-overlay-child").forEach((el) => {
            el.classList.remove("invisible");
            el.classList.remove("max-h-0");
            el.classList.add("mb-3");
            // el.classList.add("p-2"); //امروز
          });
          nextElement.classList.remove("max-h-[calc(100vh-120px)]");
          nextElement.classList.remove("h-[calc(100vh-120px)]");
          nextElement.classList.remove("py-2");
          nextElement.classList.add("max-h-0");
          // document.querySelector(".singin-overlay-child-fixed").classList.remove("hidden");
          document.querySelector(".singin-overlay-child-fixed").classList.remove("invisible");
          document.querySelector(".singin-overlay-child-fixed").classList.remove("opacity-0");
          document.querySelectorAll(".singin-overlay-child-element").forEach((el) => {
            el.classList.remove("invisible");
            el.classList.add("visible");
            if (el == item) {
              item.classList.add("rounded-lg");
              item.classList.remove("rounded-t-lg");
            }
          });
          document.querySelectorAll(".plus").forEach((el) => {
            el.innerHTML = "+";
            el.classList.add("bg-gray-200");
          });
        } else {
          document.querySelectorAll(".singin-overlay-child-accordion").forEach((el) => {
            el.classList.remove("max-h-[calc(100vh-120px)]");
          });
          document.querySelectorAll(".singin-overlay-child").forEach((el) => {
            if (el != item.parentElement) {
              el.classList.add("invisible");
              el.classList.add("max-h-0");
              el.classList.remove("mb-3");
              // el.classList.remove("p-2"); //امروز
            }
          });
          document.querySelectorAll(".singin-overlay-child-element").forEach((el) => {
            if (el != item) {
              if (el.classList.contains("rounded-t-lg")) {
                el.classList.remove("rounded-t-lg");
                el.classList.add("rounded-lg");
              }
              el.classList.add("invisible");
              el.classList.remove("visible");
            }
          });
          item.classList.remove("rounded-lg");
          item.classList.add("rounded-t-lg");
          // setTimeout(() => {
          //     nextElement.classList.add("h-[calc(100vh-120px)]");
          // }, 300);
          nextElement.classList.add("max-h-[calc(100vh-120px)]");
          nextElement.classList.add("h-[calc(100vh-120px)]");
          nextElement.classList.add("py-2");
          nextElement.classList.remove("max-h-0");
          // document.querySelector(".singin-overlay-child-fixed").classList.add("hidden");
          document.querySelector(".singin-overlay-child-fixed").classList.add("invisible");
          document.querySelector(".singin-overlay-child-fixed").classList.add("opacity-0");
          document.querySelectorAll(".plus").forEach((el) => {
            el.innerHTML = "+";
            el.classList.remove("bg-gray-200");
          });
          item.querySelector(".plus").innerHTML = "-";
        }
      }
    });
  });
});

// document.querySelector(".singin-overlay-child-fixed").classList.add("invisible");
// document.querySelector(".singin-overlay-child-fixed").classList.remove("visible")

// item.querySelector(".plus").classList.add("bg-gray-100");

// if (nextElement.style.maxHeight) {
//     nextElement.style.maxHeight = null;
//     nextElement.classList.remove("px-4");
//     nextElement.classList.remove("py-2");
//     // nextElement.classList.remove("overflow-y-auto");
//     // nextElement.classList.remove("active");
//     document.querySelector(".singin-overlay-child-fixed").classList.remove("hidden");
// } else {
//     nextElement.style.maxHeight = "'67vh'";
//     nextElement.classList.add("px-4");
//     nextElement.classList.add("py-2");
//     // nextElement.classList.add("overflow-y-auto");
//     // nextElement.classList.add("active");
//     document.querySelector(".singin-overlay-child-fixed").classList.add("hidden");
// }
window.addEventListener("load", function () {
  //new code removeCLS
  // document.getElementById("bahman").classList.add("justify-between");
  // document.getElementById("bahman").classList.remove("hidden");
  document.querySelectorAll(".removeCLS").forEach((item) => {
    item.classList.add("justify-between");
    item.classList.remove("hidden");
  });
  document.querySelectorAll(".removeCLS2").forEach((item) => {
    // item.classList.add("justify-between");
    item.classList.remove("lg:hidden");
  });
  document.querySelectorAll(".removeCLS3").forEach((item) => {
    // item.classList.add("justify-between");
    item.classList.remove("hidden");
  });
  //new code
  document.getElementById("body").classList.remove("overflow-hidden");
  document.getElementById("preloader").classList.add("opacity-0");
  document.getElementById("preloader").classList.add("invisible");
  // document.getElementById("preloader").style.display = "none";
  //last loader preloader

  // document.getElementById("EmailToast").classList.remove("hidden");
  document.getElementById("EmailToast").style.display = "";
  // if (document.getElementById("searchEffectTypingEn")) {
  //     // type(100, 1000, "searchTypeWrapperEn", "searchEffectTypingEn", textsEn, spanCursor);
  //     containerType(100, 1000, "searchTypeWrapperEn", "searchEffectTypingEn", textsEn, true);
  // }
  // if (document.getElementById("searchEffectTypingFa")) {
  //     // type(100, 1000, "searchTypeWrapperFa", "searchEffectTypingFa", textsFa, spanCursor);
  //     containerType(100, 1000, "searchTypeWrapperFa", "searchEffectTypingFa", textsFa, true);
  // }
  // if (document.getElementById("communityEffectTypingEn")) {
  //     // type(100, 1000, "communityTypeWrapperEn", "communityEffectTypingEn", communityTextsEn, spanCursor2);
  //     containerType(70, 1000, "communityTypeWrapperEn", "communityEffectTypingEn", communityTextsEn, false);
  // }
  [...document.querySelectorAll(".navbar_item.group ul")].forEach(function (item) {
    item.classList.remove("hidden");
  });
  document.querySelector(".navbar").classList.add("transition-all");
  document.querySelector(".navbar").classList.add("duration-500");
});

window.addEventListener("load", function () {
  const lanList = document.getElementById("languagesList");
  const CurList = document.getElementById("CurrencyList");
  const selectLanguageShow = document.getElementById("selectLanguageShow");
  const selectCurrencyShow = document.getElementById("selectCurrencyShow");
  const searchLanguageInput = document.getElementById("searchLanguageInput");
  const searchCurrencyInput = document.getElementById("searchCurrencyInput");
  const signinboxTimer = 700;
  lanList.addEventListener("click", (e) => {
    if (e.target.classList.contains("showName")) {
      selectLanguageShow.firstElementChild.innerHTML = e.target.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.classList.add("active");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
    } else if (e.target.classList.contains("showCode")) {
      selectLanguageShow.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML = e.target.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.previousElementSibling.classList.add("active");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
    } else if (e.target.classList.contains("circle")) {
      selectLanguageShow.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML =
        e.target.nextElementSibling.nextElementSibling.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.classList.add("active");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
    } else if (e.target.classList.contains("singin-overlay-child-accordion-items")) {
      selectLanguageShow.firstElementChild.innerHTML =
        e.target.lastElementChild.previousElementSibling.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.firstElementChild.classList.add("active");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.classList.add("hideitem");
      }, signinboxTimer);
    }
  });

  CurList.addEventListener("click", (e) => {
    if (e.target.classList.contains("showName")) {
      selectCurrencyShow.firstElementChild.innerHTML = e.target.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.classList.add("active");
      setTimeout(() => {
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
    } else if (e.target.classList.contains("showCode")) {
      selectCurrencyShow.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML = e.target.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.previousElementSibling.classList.add("active");

      setTimeout(() => {
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
    } else if (e.target.classList.contains("circle")) {
      selectCurrencyShow.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML =
        e.target.nextElementSibling.nextElementSibling.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.classList.add("active");
      setTimeout(() => {
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
    } else if (e.target.classList.contains("singin-overlay-child-accordion-items")) {
      selectCurrencyShow.firstElementChild.innerHTML =
        e.target.lastElementChild.previousElementSibling.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.firstElementChild.classList.add("active");
      setTimeout(() => {
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.classList.add("hideitem");
      }, signinboxTimer);
    }
  });
  const lanList_Items = lanList.querySelectorAll(".singin-overlay-child-accordion-items");
  const debounceLanguageSearch = debounce((e) => {
    const target = e.target.value.toLowerCase();
    if (target == "") {
      for (let i = 0; i < lanList_Items.length; i++) {
        if (!lanList_Items[i].classList.contains("hideitem")) {
          lanList_Items[i].classList.remove("hidesearch");
        }
      }
    } else {
      for (let i = 0; i < lanList_Items.length; i++) {
        lanList_Items[i].classList.remove("hidesearch");
        if (!lanList_Items[i].innerText.toLowerCase().includes(target)) {
          lanList_Items[i].classList.add("hidesearch");
        }
      }
    }
  }, 300);
  searchLanguageInput.addEventListener("input", (event) => {
    debounceLanguageSearch(event);
  });
  function debounce(func, delay) {
    let timerdebounce;
    return function (...args) {
      clearTimeout(timerdebounce); // تایمر قبلی را پاک می‌کند
      timerdebounce = setTimeout(() => func.apply(this, args), delay); // اجرای تابع بعد از delay
    };
  }

  const debounceCurrencySearch = debounce((e) => {
    const target = e.target.value.toLowerCase();
    if (target == "") {
      for (let i = 0; i < CurList_Items.length; i++) {
        if (!CurList_Items[i].classList.contains("hideitem")) {
          CurList_Items[i].classList.remove("hidesearch");
        }
      }
    } else {
      for (let i = 0; i < CurList_Items.length; i++) {
        CurList_Items[i].classList.remove("hidesearch");
        if (!CurList_Items[i].innerText.toLowerCase().includes(target)) {
          CurList_Items[i].classList.add("hidesearch");
        }
      }
    }
  }, 300);
  searchCurrencyInput.addEventListener("input", (event) => {
    debounceCurrencySearch(event);
  });
  const CurList_Items = CurList.querySelectorAll(".singin-overlay-child-accordion-items");

  document.getElementById("seemoreLan")?.addEventListener("click", async () => {
    searchLanguageInput.parentElement.classList.remove("hidden");
    searchLanguageInput.parentElement.classList.add("searchInput");
    document.getElementById("seemoreLan").classList.add("hidden");
  });

  document.getElementById("seemoreCur")?.addEventListener("click", () => {
    searchCurrencyInput.parentElement.classList.remove("hidden");
    searchCurrencyInput.parentElement.classList.add("searchInput");
    document.getElementById("seemoreCur").classList.add("hidden");
  });
});

//contact us
window.addEventListener("DOMContentLoaded", () => {
  const messageTextArea = document.getElementById("messageTextArea");
  messageTextArea.addEventListener("input", () => {
    messageTextArea.style.height = "auto"; // برای تنظیم اولیه
    messageTextArea.style.height = messageTextArea.scrollHeight + "px"; // افزایش ارتفاع بر اساس متن
  });
});

//login box

// const b = `<div class="singin-overlay-box overflow-y-hidden"><div class="singin-overlay-child-close-btn">×</div>
// <div class="singin-overlay-child flex flex-col scale-y-100 mb-3"><div class="singin-overlay-child-element rounded-lg overflow-hidden">
// <div class="w-5 h-5 min-h-5 min-w-5 rounded-full border-2 border-primary flex justify-center items-center" >
// <div class="w-3 h-3 rounded-full border-0 bg-primary"></div></div>
// <div class="grow py-2 ps-3 pe-4 flex justify-between" id="selectLanguageShow"><div class="capitalize">english</div>
// <div class="uppercase">en</div></div><div class="plus bg-gray-200">+</div></div>
// <div class="singin-overlay-child-accordion max-h-0"><div class="singin-overlay-child-fixed_first flex justify-center">
// <a href="#" class="" aria-label="save language">Save</a></div><div class="border-t-2 my-2 border-gray-300 w-full"></div>
// <div class="hidden"><input id="searchLanguageInput" type="text"
// class="grow my-1 ms-1 rounded-s-md p-2 focus:outline-none outline-none h-10" placeholder="Search..." autocomplete="off" />
// <div class="text-secondary bg-white flex justify-center items-center w-10 h-10 my-1 me-1">
// <svg class="w-4 h-4 rotate-90 text-inherit mr-[2px] font-bold" xmlns="http://www.w3.org/2000/svg">
// <use class="w-[16px] h-[16px] font-bold" width="16px" height="16px" xlink:href="/__spritemap#sprite-search"></use></svg></div></div>
// <!-- overflow-y-auto --><div class="flex flex-col w-full mt-4" id="languagesList"><div class="singin-overlay-child-accordion-items">
// <div class="circle"></div><div class="grow showName">Persian</div><div class="mr-2 showCode">FA</div></div><div class="singin-overlay-child-accordion-items">
// <div class="circle"></div><div class="grow showName">Arabic</div><div class="mr-2 showCode">AR</div></div>
// <div class="singin-overlay-child-accordion-items hideitem"><div class="circle"></div><div class="grow showName">English</div>
// <div class="mr-2 showCode">EN</div></div><div class="singin-overlay-child-accordion-items">
// <div class="circle"></div><div class="grow showName">United States English</div><div class="mr-2 showCode">US</div></div>
// <div class="my-3 mx-6 p-2 cursor-pointer text-center bg-secondary4 text-white hover:bg-lightblue"
//  id="seemoreLan">see more +</div>
// <div class="h-96"></div></div></div></div>
// <div class="singin-overlay-child flex flex-col scale-y-100 mb-3">
// <div class="singin-overlay-child-element rounded-lg overflow-hidden">
// <div class="w-5 h-5 min-h-5 min-w-5 rounded-full border-2 border-primary flex justify-center items-center" >
// <div class="w-3 h-3 rounded-full border-0 bg-primary"></div></div>
// <div class="grow py-2 ps-3 pe-4 flex justify-between" id="selectCurrencyShow"><div>United States Dollar</div>
// <div class="uppercase">usd</div></div><div class="plus bg-gray-200">+</div></div>
// <div class="singin-overlay-child-accordion max-h-0">
// <div class="singin-overlay-child-fixed_first flex justify-center">
// <a href="#" class="" aria-label="Scroll to our latest products section">Save</a></div>
// <div class="border-t-2 my-2 border-gray-300 w-full"></div><div class="hidden">
// <input type="text" class="grow my-1 ms-1 rounded-s-lg p-2 focus:outline-none outline-none h-10" placeholder="Search..." id="searchCurrencyInput" autocomplete="off" />
// <div class="bg-white text-secondary h-10 flex justify-center items-center w-10 min-w-10 my-1 me-1" >
// <svg class="w-4 h-4 rotate-90 text-inherit mr-[2px] font-bold" xmlns="http://www.w3.org/2000/svg" >
// <use class="w-[16px] h-[16px] font-bold" width="16px" height="16px" xlink:href="/__spritemap#sprite-search" ></use></svg></div></div>
// <!-- overflow-y-auto --><div class="flex flex-col w-full mt-4" id="CurrencyList"><div class="singin-overlay-child-accordion-items">
// <div class="circle"></div><div class="grow showName">British pound sterling</div>
// <div class="mr-2 showCode">GBP</div></div><div class="singin-overlay-child-accordion-items">
// <div class="circle"></div><div class="grow showName">Iranian rial</div><div class="mr-2 showCode">IRR</div>
// </div><div class="singin-overlay-child-accordion-items"><div class="circle"></div>
// <div class="grow showName">United Arab Emirates Dirham</div><div class="mr-2 showCode">AED</div></div>
// <div class="singin-overlay-child-accordion-items hideitem"><div class="circle"></div>
// <div class="grow showName">United States Dollar</div><div class="mr-2 showCode">USD</div></div>
// <div class="my-3 mx-6 p-2 cursor-pointer text-center bg-secondary4 text-white hover:bg-lightblue"
// id="seemoreCur" >see more +</div><div class="h-96"></div></div></div></div>
// <div class="singin-overlay-child-fixed text-lg font-semibold">
// <div class="border-t-2 mx-6 my-4"></div><div class="singin-overlay-child-fixed_first flex justify-center">
// <a href="#" class="" aria-label="My profile">My profile</a></div><div class="singin-overlay-child-fixed_second">
// <img loading="lazy" class="rounded-full mx-auto" width="100px" height="100px" data-src="/assets/images/comment-profile-desktop.webp" />
// <div class="iconItemLink-login mt-1"><div class="uppercase">hello hamed</div>
// <div>We're delighted to have you</div></div><div class="iconItemLink-login text-primary mt-5">
// <div class="uppercase text-primary">contact us</div><div class="text-primary">We're always happy to connect</div></div>
// <div class="iconItemLink-login text-primary">
// <div class="w-3/4 flex flex-row justify-around items-center"><svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg">
// <use class="w-[20px] h-[20px]" width="20px" height="20px" xlink:href="/__spritemap#sprite-facebookIcon" ></use></svg>
// <svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg"><use class="w-[20px] h-[20px]" width="20px" height="20px" xlink:href="/__spritemap#sprite-twitterIcon" ></use></svg>
// <svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg">
// <use class="w-[20px] h-[20px]" width="20px" height="20px" xlink:href="/__spritemap#sprite-LinkedInIcon" ></use></svg>
// <svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg"><use class="w-[20px] h-[20px]"
// width="20px" height="20px" xlink:href="/__spritemap#sprite-instagram"></use></svg></div><div class="iconItemLink-login mt-5">
// <div class="text-primary text-2xl font-base hover:text-lightblue cursor-pointer">Sign out</div></div></div></div></div></div>`;

const b = ``;
const a = document.createElement("div");
a.classList.add("signin-overlay-container");
a.setAttribute("id", "signin-overlay-container");
a.innerHTML = b;
document.body.appendChild(a);
