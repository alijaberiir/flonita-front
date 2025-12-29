// import "vite/modulepreload-polyfill";
// import "regenerator-runtime/runtime";
// import CurrencyList from "currency-list";
window.addEventListener("load", function () {
  document.querySelectorAll(".image_load").forEach(function (img) {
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
function BoxClickHandler(item) {
  item.addEventListener("click", () => {
    emailToast.classList.add("active");
    singinOoverlayContainer.classList.remove("active");
    singinOoverlayContainer.classList.remove("activeAnimation");
    singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
  });
}
document.querySelectorAll(".iconItemLink").forEach((item) => {
  BoxClickHandler(item);
  // item.addEventListener("click", () => {
  //     emailToast.classList.add("active");
  //     singinOoverlayContainer.classList.remove("active");
  //     singinOoverlayContainer.classList.remove("activeAnimation");
  //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
  //     // if (emailToast.classList.contains("active")) {
  //     //     emailToast.classList.remove("active");
  //     //     singinOoverlayContainer.classList.add("active");
  //     //     singinOoverlayContainer.classList.add("activeAnimation");
  //     //     singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
  //     // } else {
  //     //     emailToast.classList.add("active");
  //     //     singinOoverlayContainer.classList.remove("active");
  //     //     singinOoverlayContainer.classList.remove("activeAnimation");
  //     //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
  //     // }
  // });
});
document.querySelectorAll(".login-box-footer").forEach((item) => {
  BoxClickHandler(item);
  // item.addEventListener("click", () => {
  //     emailToast.classList.add("active");
  //     singinOoverlayContainer.classList.remove("active");
  //     singinOoverlayContainer.classList.remove("activeAnimation");
  //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
  //     // if (emailToast.classList.contains("active")) {
  //     //     emailToast.classList.remove("active");
  //     //     // let newsinginOoverlayContainer = document.getElementById("signin-overlay-container");
  //     //     singinOoverlayContainer.classList.add("active");
  //     //     singinOoverlayContainer.classList.add("activeAnimation");
  //     //     singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
  //     //     // singinOoverlayContainer.classList.remove("active");
  //     //     // singinOoverlayContainer.classList.remove("activeAnimation");
  //     //     // singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
  //     // } else {
  //     //     emailToast.classList.add("active");
  //     //     // let newsinginOoverlayContainer = document.getElementById("signin-overlay-container");
  //     //     singinOoverlayContainer.classList.remove("active");
  //     //     singinOoverlayContainer.classList.remove("activeAnimation");
  //     //     singinOoverlayContainer.classList.remove("activeAnimation-singin-overlay-box");
  //     //     // singinOoverlayContainer.classList.add("active");
  //     //     // singinOoverlayContainer.classList.add("activeAnimation");
  //     //     // singinOoverlayContainer.classList.add("activeAnimation-singin-overlay-box");
  //     // }
  // });
});
const emailToast = document.getElementById("EmailToast");
// document.getElementById("toastHandler").addEventListener("click", () => {
//     emailToast.classList.toggle("active");
// });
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

const singinOoverlayContainer = document.getElementById("signin-overlay-container");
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

let firstLoadLoginBoxImage = true;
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
  document.getElementById("preloader").style.display = "none";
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
  // const lanquages = [
  //     { language: "Afar", code: "aa" },
  //     { language: "Abkhazian", code: "ab" },
  //     { language: "Afrikaans", code: "af" },
  //     { language: "Akan", code: "ak" },
  //     { language: "Amharic", code: "am" },
  //     { language: "Aragonese", code: "an" },
  //     { language: "Arabic", code: "ar" },
  //     { language: "Assamese", code: "as" },
  //     { language: "Avar", code: "av" },
  //     { language: "Aymara", code: "ay" },
  //     { language: "Azerbaijani", code: "az" },
  //     { language: "Bashkir", code: "ba" },
  //     { language: "Belarusian", code: "be" },
  //     { language: "Bulgarian", code: "bg" },
  //     { language: "Bihari", code: "bh" },
  //     { language: "Bislama", code: "bi" },
  //     { language: "Bambara", code: "bm" },
  //     { language: "Bengali", code: "bn" },
  //     { language: "Tibetan", code: "bo" },
  //     { language: "Breton", code: "br" },
  //     { language: "Bosnian", code: "bs" },
  //     { language: "Catalan", code: "ca" },
  //     { language: "Chechen", code: "ce" },
  //     { language: "Chamorro", code: "ch" },
  //     { language: "Corsican", code: "co" },
  //     { language: "Cree", code: "cr" },
  //     { language: "Czech", code: "cs" },
  //     { language: "Old Church Slavonic / Old Bulgarian", code: "cu" },
  //     { language: "Chuvash", code: "cv" },
  //     { language: "Welsh", code: "cy" },
  //     { language: "Danish", code: "da" },
  //     { language: "German", code: "de" },
  //     { language: "Divehi", code: "dv" },
  //     { language: "Dzongkha", code: "dz" },
  //     { language: "Ewe", code: "ee" },
  //     { language: "Greek", code: "el" },
  //     { language: "English", code: "en" },
  //     { language: "Esperanto", code: "eo" },
  //     { language: "Spanish", code: "es" },
  //     { language: "Estonian", code: "et" },
  //     { language: "Basque", code: "eu" },
  //     { language: "Persian", code: "fa" },
  //     { language: "Peul", code: "ff" },
  //     { language: "Finnish", code: "fi" },
  //     { language: "Fijian", code: "fj" },
  //     { language: "Faroese", code: "fo" },
  //     { language: "French", code: "fr" },
  //     { language: "West Frisian", code: "fy" },
  //     { language: "Irish", code: "ga" },
  //     { language: "Scottish Gaelic", code: "gd" },
  //     { language: "Galician", code: "gl" },
  //     { language: "Guarani", code: "gn" },
  //     { language: "Gujarati", code: "gu" },
  //     { language: "Manx", code: "gv" },
  //     { language: "Hausa", code: "ha" },
  //     { language: "Hebrew", code: "he" },
  //     { language: "Hindi", code: "hi" },
  //     { language: "Hiri Motu", code: "ho" },
  //     { language: "Croatian", code: "hr" },
  //     { language: "Haitian", code: "ht" },
  //     { language: "Hungarian", code: "hu" },
  //     { language: "Armenian", code: "hy" },
  //     { language: "Herero", code: "hz" },
  //     { language: "Interlingua", code: "ia" },
  //     { language: "Indonesian", code: "id" },
  //     { language: "Interlingue", code: "ie" },
  //     { language: "Igbo", code: "ig" },
  //     { language: "Sichuan Yi", code: "ii" },
  //     { language: "Inupiak", code: "ik" },
  //     { language: "Ido", code: "io" },
  //     { language: "Icelandic", code: "is" },
  //     { language: "Italian", code: "it" },
  //     { language: "Inuktitut", code: "iu" },
  //     { language: "Japanese", code: "ja" },
  //     { language: "Javanese", code: "jv" },
  //     { language: "Kongo", code: "kg" },
  //     { language: "Kikuyu", code: "ki" },
  //     { language: "Kuanyama", code: "kj" },
  //     { language: "Kazakh", code: "kk" },
  //     { language: "Greenlandic", code: "kl" },
  //     { language: "Cambodian", code: "km" },
  //     { language: "Kannada", code: "kn" },
  //     { language: "Korean", code: "ko" },
  //     { language: "Kanuri", code: "kr" },
  //     { language: "Kashmiri", code: "ks" },
  //     { language: "Kurdish", code: "ku" },
  //     { language: "Komi", code: "kv" },
  //     { language: "Cornish", code: "kw" },
  //     { language: "Kirghiz", code: "ky" },
  //     { language: "Latin", code: "la" },
  //     { language: "Luxembourgish", code: "lb" },
  //     { language: "Ganda", code: "lg" },
  //     { language: "Limburgian", code: "li" },
  //     { language: "Lingala", code: "ln" },
  //     { language: "Laotian", code: "lo" },
  //     { language: "Lithuanian", code: "lt" },
  //     { language: "Latvian", code: "lv" },
  //     { language: "Malagasy", code: "mg" },
  //     { language: "Marshallese", code: "mh" },
  //     { language: "Maori", code: "mi" },
  //     { language: "Macedonian", code: "mk" },
  //     { language: "Malayalam", code: "ml" },
  //     { language: "Mongolian", code: "mn" },
  //     { language: "Moldovan", code: "mo" },
  //     { language: "Marathi", code: "mr" },
  //     { language: "Malay", code: "ms" },
  //     { language: "Maltese", code: "mt" },
  //     { language: "Burmese", code: "my" },
  //     { language: "Nauruan", code: "na" },
  //     { language: "North Ndebele", code: "nd" },
  //     { language: "Nepali", code: "ne" },
  //     { language: "Ndonga", code: "ng" },
  //     { language: "Dutch", code: "nl" },
  //     { language: "Norwegian Nynorsk", code: "nn" },
  //     { language: "Norwegian", code: "no" },
  //     { language: "South Ndebele", code: "nr" },
  //     { language: "Navajo", code: "nv" },
  //     { language: "Chichewa", code: "ny" },
  //     { language: "Occitan", code: "oc" },
  //     { language: "Ojibwa", code: "oj" },
  //     { language: "Oromo", code: "om" },
  //     { language: "Oriya", code: "or" },
  //     { language: "Ossetian", code: "os" },
  //     { language: "Punjabi", code: "pa" },
  //     { language: "Pali", code: "pi" },
  //     { language: "Polish", code: "pl" },
  //     { language: "Pashto", code: "ps" },
  //     { language: "Portuguese", code: "pt" },
  //     { language: "Quechua", code: "qu" },
  //     { language: "Raeto Romance", code: "rm" },
  //     { language: "Kirundi", code: "rn" },
  //     { language: "Romanian", code: "ro" },
  //     { language: "Russian", code: "ru" },
  //     { language: "Rwandi", code: "rw" },
  //     { language: "Sanskrit", code: "sa" },
  //     { language: "Sardinian", code: "sc" },
  //     { language: "Sindhi", code: "sd" },
  //     { language: "Sango", code: "sg" },
  //     { language: "Serbo-Croatian", code: "sh" },
  //     { language: "Sinhalese", code: "si" },
  //     { language: "Slovak", code: "sk" },
  //     { language: "Slovenian", code: "sl" },
  //     { language: "Samoan", code: "sm" },
  //     { language: "Shona", code: "sn" },
  //     { language: "Somalia", code: "so" },
  //     { language: "Albanian", code: "sq" },
  //     { language: "Serbian", code: "sr" },
  //     { language: "Swati", code: "ss" },
  //     { language: "Southern Sotho", code: "st" },
  //     { language: "Sundanese", code: "su" },
  //     { language: "Swedish", code: "sv" },
  //     { language: "Swahili", code: "sw" },
  //     { language: "Tamil", code: "ta" },
  //     { language: "Telugu", code: "te" },
  //     { language: "Tajik", code: "tg" },
  //     { language: "Thai", code: "th" },
  //     { language: "Tigrinya", code: "ti" },
  //     { language: "Turkmen", code: "tk" },
  //     { language: "Tagalog", code: "tl" },
  //     { language: "Tswana", code: "tn" },
  //     { language: "Tonga", code: "to" },
  //     { language: "Turkish", code: "tr" },
  //     { language: "Tsonga", code: "ts" },
  //     { language: "Tatar", code: "tt" },
  //     { language: "Twi", code: "tw" },
  //     { language: "Tahitian", code: "ty" },
  //     { language: "Uyghur", code: "ug" },
  //     { language: "Urdu", code: "ur" },
  //     { language: "Venda", code: "ve" },
  //     { language: "Vietnamese", code: "vi" },
  //     { language: "Volapük", code: "vo" },
  //     { language: "Walloon", code: "wa" },
  //     { language: "Wolof", code: "wo" },
  //     { language: "Xhosa", code: "xh" },
  //     { language: "Yiddish", code: "yi" },
  //     { language: "Yoruba", code: "yo" },
  //     { language: "Zhuang", code: "za" },
  //     { language: "Chinese", code: "zh" },
  //     { language: "Zulu", code: "zu" },
  // ];

  const lanList = document.getElementById("languagesList");
  const CurList = document.getElementById("CurrencyList");
  const selectLanguageShow = document.getElementById("selectLanguageShow");
  const selectCurrencyShow = document.getElementById("selectCurrencyShow");
  const searchLanguageInput = document.getElementById("searchLanguageInput");
  const searchCurrencyInput = document.getElementById("searchCurrencyInput");

  // selectLanguageShow.firstElementChild.innerHTML = lanquages[2].language;
  // selectLanguageShow.lastElementChild.innerHTML = lanquages[2].code;

  // lanquages.forEach((item) => {
  //     lanList.innerHTML += `<div class="singin-overlay-child-accordion-items"><div class="circle ${
  //         item === lanquages[2] ? "active" : ""
  //     }"></div>
  // <div class="grow showName">${item.language}</div><div class="mr-2 showCode">${item.code}</div></div>`;
  // });
  // console.log("lanquages.length:", lanquages.length);
  const signinboxTimer = 700;
  lanList.addEventListener("click", (e) => {
    if (e.target.classList.contains("showName")) {
      selectLanguageShow.firstElementChild.innerHTML = e.target.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.classList.add("active");
      // console.log("lannnn");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
      // lanList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.parentElement.classList.add("hideitem");
      // Currency = CurrencyList.getAll(e.target.parentElement.lastElementChild.innerHTML);
      // changeCurrencyList();
    } else if (e.target.classList.contains("showCode")) {
      selectLanguageShow.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML = e.target.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.previousElementSibling.classList.add("active");

      // lanList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.parentElement.classList.add("hideitem");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
      // Currency = CurrencyList.getAll(e.target.parentElement.lastElementChild.innerHTML);
      // changeCurrencyList();
    } else if (e.target.classList.contains("circle")) {
      selectLanguageShow.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML =
        e.target.nextElementSibling.nextElementSibling.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.classList.add("active");

      // lanList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.parentElement.classList.add("hideitem");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
      // console.log("circle");
      // Currency = CurrencyList.getAll(e.target.parentElement.lastElementChild.innerHTML);
      // changeCurrencyList();
    } else if (e.target.classList.contains("singin-overlay-child-accordion-items")) {
      selectLanguageShow.firstElementChild.innerHTML =
        e.target.lastElementChild.previousElementSibling.innerHTML;
      selectLanguageShow.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
      lanList.querySelector(".active")?.classList.remove("active");
      e.target.firstElementChild.classList.add("active");

      // lanList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.classList.add("hideitem");
      setTimeout(() => {
        lanList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.classList.add("hideitem");
      }, signinboxTimer);
      // Currency = CurrencyList.getAll(e.target.lastElementChild.innerHTML);
      // changeCurrencyList();
    }
  });

  CurList.addEventListener("click", (e) => {
    if (e.target.classList.contains("showName")) {
      selectCurrencyShow.firstElementChild.innerHTML = e.target.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.classList.add("active");

      // CurList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.parentElement.classList.add("hideitem");
      setTimeout(() => {
        // selectCurrencyShow.firstElementChild.innerHTML = e.target.innerHTML;
        // selectCurrencyShow.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
      // Currency = CurrencyList.getAll(e.target.parentElement.lastElementChild.innerHTML);
      // changeCurrencyList();
    } else if (e.target.classList.contains("showCode")) {
      selectCurrencyShow.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML = e.target.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.previousElementSibling.classList.add("active");

      // CurList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.parentElement.classList.add("hideitem");

      setTimeout(() => {
        // selectCurrencyShow.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
        // selectCurrencyShow.lastElementChild.innerHTML = e.target.innerHTML;
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
      // Currency = CurrencyList.getAll(e.target.parentElement.lastElementChild.innerHTML);
      // changeCurrencyList();
    } else if (e.target.classList.contains("circle")) {
      selectCurrencyShow.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML =
        e.target.nextElementSibling.nextElementSibling.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.classList.add("active");

      // CurList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.parentElement.classList.add("hideitem");
      setTimeout(() => {
        // selectCurrencyShow.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
        // selectCurrencyShow.lastElementChild.innerHTML =
        //   e.target.nextElementSibling.nextElementSibling.innerHTML;
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, signinboxTimer);
      // console.log("circle");
      // Currency = CurrencyList.getAll(e.target.parentElement.lastElementChild.innerHTML);
      // changeCurrencyList();
    } else if (e.target.classList.contains("singin-overlay-child-accordion-items")) {
      selectCurrencyShow.firstElementChild.innerHTML =
        e.target.lastElementChild.previousElementSibling.innerHTML;
      selectCurrencyShow.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
      CurList.querySelector(".active")?.classList.remove("active");
      e.target.firstElementChild.classList.add("active");

      // CurList.querySelector(".hideitem").classList.remove("hideitem");
      // e.target.classList.add("hideitem");
      setTimeout(() => {
        // selectCurrencyShow.firstElementChild.innerHTML =
        //   e.target.lastElementChild.previousElementSibling.innerHTML;
        // selectCurrencyShow.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
        CurList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.classList.add("hideitem");
      }, signinboxTimer);
      // Currency = CurrencyList.getAll(e.target.lastElementChild.innerHTML);
      // changeCurrencyList();
    }
  });
  // searchLanguageInput.addEventListener("input", (e) => {
  //     const target = e.target.value.toLowerCase();
  //     if (target == "") {
  //         lanList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //             item.style.display = "flex";
  //         });
  //     } else {
  //         let x = lanquages.filter((item) => {
  //             // item.language.includes(target) || item.code.includes(target) ? item
  //             // return item.language.toLowerCase().includes(target);
  //             return item.language.toLowerCase().includes(target) || item.code.toLowerCase().includes(target);
  //         });
  //         let turn = 0;
  //         lanList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //             item.style.display = "flex";
  //             if (turn < x.length && item.lastElementChild.innerHTML == x[turn].code) {
  //                 turn++;
  //             } else {
  //                 item.style.display = "none";
  //             }
  //         });
  //     }
  // });

  const lanList_Items = lanList.querySelectorAll(".singin-overlay-child-accordion-items");
  const debounceLanguageSearch = debounce((e) => {
    const target = e.target.value.toLowerCase();
    if (target == "") {
      // for (let i = 0; i < lanList_Items.length; i++) {
      //   lanList_Items[i].style.display = "flex";
      // }
      for (let i = 0; i < lanList_Items.length; i++) {
        if (!lanList_Items[i].classList.contains("hideitem")) {
          // lanList_Items[i].style.display = "flex";
          lanList_Items[i].classList.remove("hidesearch");
        }
      }
    } else {
      for (let i = 0; i < lanList_Items.length; i++) {
        // lanList_Items[i].style.display = "flex";
        lanList_Items[i].classList.remove("hidesearch");
        if (!lanList_Items[i].innerText.toLowerCase().includes(target)) {
          // lanList_Items[i].style.display = "none";
          lanList_Items[i].classList.add("hidesearch");
        }
      }
    }
  }, 300);
  // let searchLanguageInputFirstTime = true;
  searchLanguageInput.addEventListener("input", (event) => {
    debounceLanguageSearch(event);
  });
  // searchLanguageInput.addEventListener("focus", (event) => {
  //   if (searchLanguageInputFirstTime) {
  //     //send request
  //     window.alert("first input language");
  //     searchLanguageInputFirstTime = false;
  //   }
  // });
  // searchLanguageInput.addEventListener("input", (e) => {
  //   const target = e.target.value.toLowerCase();
  //   if (target == "") {
  //     lanList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //       item.style.display = "flex";
  //     });
  //   } else {
  //     lanList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //       item.style.display = "flex";
  //       if (!item.innerText.includes(target)) {
  //         item.style.display = "none";
  //       }
  //     });
  //   }
  // });
  // console.log("CurrencyList.length:", CurrencyList.getAll().length);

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
        // CurList_Items[i].style.display = "flex";
        if (!CurList_Items[i].classList.contains("hideitem")) {
          // lanList_Items[i].style.display = "flex";
          CurList_Items[i].classList.remove("hidesearch");
        }
      }
    } else {
      for (let i = 0; i < CurList_Items.length; i++) {
        // CurList_Items[i].style.display = "flex";
        CurList_Items[i].classList.remove("hidesearch");
        if (!CurList_Items[i].innerText.toLowerCase().includes(target)) {
          // lanList_Items[i].style.display = "none";
          CurList_Items[i].classList.add("hidesearch");
        }
        // if (!CurList_Items[i].innerText.toLowerCase().includes(target)) {
        //   CurList_Items[i].style.display = "none";
        // }
      }
    }
  }, 300);
  // let searchCurrencyInputFirstTime = true;
  searchCurrencyInput.addEventListener("input", (event) => {
    debounceCurrencySearch(event);
  });
  // searchCurrencyInput.addEventListener("focus", (event) => {
  //   if (searchCurrencyInputFirstTime) {
  //     //send request
  //     window.alert("first input Currency");
  //     searchCurrencyInputFirstTime = false;
  //   }
  // });
  const CurList_Items = CurList.querySelectorAll(".singin-overlay-child-accordion-items");

  document.getElementById("seemoreLan")?.addEventListener("click", () => {
    // if (searchLanguageInputFirstTime) {
    //   //send request
    //   window.alert("first input language");
    //   searchLanguageInputFirstTime = false;
    // }
    searchLanguageInput.parentElement.classList.remove("hidden");
    searchLanguageInput.parentElement.classList.add("searchInput");
    document.getElementById("seemoreLan").classList.add("hidden");
  });

  document.getElementById("seemoreCur")?.addEventListener("click", () => {
    // if (searchCurrencyInputFirstTime) {
    //   //send request
    //   window.alert("first input Currency");
    //   searchCurrencyInputFirstTime = false;
    // }
    searchCurrencyInput.parentElement.classList.remove("hidden");
    searchCurrencyInput.parentElement.classList.add("searchInput");
    document.getElementById("seemoreCur").classList.add("hidden");
  });
  // searchCurrencyInput.addEventListener("input", async (e) => {
  //   const target = e.target.value.toLowerCase();
  //   if (target == "") {
  //     // CurList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //     //   item.style.display = "flex";
  //     // });
  //     for (let i = 0; i < CurList_Items.length; i++) {
  //       CurList_Items[i].style.display = "flex";
  //     }
  //   } else {
  //     // CurList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //     //   item.style.display = "flex";
  //     //   if (!item.innerText.toLowerCase().includes(target)) {
  //     //     item.style.display = "none";
  //     //   }
  //     // });
  //     for (let i = 0; i < CurList_Items.length; i++) {
  //       CurList_Items[i].style.display = "flex";
  //       if (!CurList_Items[i].innerText.toLowerCase().includes(target)) {
  //         CurList_Items[i].style.display = "none";
  //       }
  //     }
  //   }
  // });

  // let Currency = CurrencyList.getAll("ar");

  // console.log("lanquages[0].code", lanquages[0].code, typeof lanquages[0].code);
  // CurList.firstElementChild.innerHTML = lanquages[0].language;
  // CurList.lastElementChild.innerHTML = lanquages[0].code;
  // console.log(CurrencyList.getAll('en_US')) // Prints all currency lists for en_US locale
  // console.log(CurrencyList.get("EUR"))

  // let languages = [
  //     { language: "Afar", code: "aa" },
  //     { language: "Abkhazian", code: "ab" },
  //     // ... بقیه آبجکت‌ها
  //     { language: "Zulu", code: "zu" }
  // ];

  // languages.forEach((obj, index) => {
  //     obj.id = index;
  // });

  // console.log(languages);

  // import CurrencyList from "currency-list";

  // console.log(CurrencyList.getAll()); // Prints all currency lists for all locales
  // console.log("CurrencyList.length:", Object.keys(CurrencyList.getAll()).length);
  // console.log("Currency", Currency);

  // let Currency = CurrencyList.getAll(lanquages[2].code);
  // async function changeCurrencyList() {
  //     let firstItemShow1 = true;
  //     CurList.innerHTML = "";
  //     for (let key in Currency) {
  //         if (firstItemShow1) {
  //             selectCurrencyShow.firstElementChild.innerHTML = Currency[key].name;
  //             selectCurrencyShow.lastElementChild.innerHTML = Currency[key].code;
  //         }
  //         CurList.innerHTML += `<div class="singin-overlay-child-accordion-items"><div class="circle ${
  //             firstItemShow1 ? "active" : ""
  //         }"></div>
  //         <div class="grow showName">${Currency[key].name}</div><div class="mr-2 showCode">${
  //             Currency[key].code
  //         }</div></div>`;
  //         firstItemShow1 = false;
  //     }
  // }
  // changeCurrencyList();

  // CurList.addEventListener("click", (e) => {
  //     if (e.target.classList.contains("showName")) {
  //         selectCurrencyShow.firstElementChild.innerHTML = e.target.innerHTML;
  //         selectCurrencyShow.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
  //         CurList.querySelector(".active").classList.remove("active");
  //         e.target.previousElementSibling.classList.add("active");
  //     } else if (e.target.classList.contains("showCode")) {
  //         selectCurrencyShow.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
  //         selectCurrencyShow.lastElementChild.innerHTML = e.target.innerHTML;
  //         CurList.querySelector(".active").classList.remove("active");
  //         e.target.previousElementSibling.previousElementSibling.classList.add("active");
  //     } else if (e.target.classList.contains("circle")) {
  //         selectCurrencyShow.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
  //         selectCurrencyShow.lastElementChild.innerHTML = e.target.nextElementSibling.nextElementSibling.innerHTML;
  //         CurList.querySelector(".active").classList.remove("active");
  //         e.target.classList.add("active");
  //         // console.log("circle");
  //     } else if (e.target.classList.contains("singin-overlay-child-accordion-items")) {
  //         selectCurrencyShow.firstElementChild.innerHTML = e.target.lastElementChild.previousElementSibling.innerHTML;
  //         selectCurrencyShow.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
  //         CurList.querySelector(".active").classList.remove("active");
  //         e.target.firstElementChild.classList.add("active");
  //     }
  // });
  // searchCurrencyInput.addEventListener("input", (e) => {
  //     const target = e.target.value.toLowerCase();
  //     if (target == "") {
  //         CurList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //             item.style.display = "flex";
  //         });
  //     } else {
  //         //code
  //         // item.language.includes(target) || item.code.includes(target) ? item
  //         // return item.language.toLowerCase().includes(target);
  //         // let x = Currency.filter((item) => {
  //         //     return item.language.toLowerCase().includes(target) || item.code.toLowerCase().includes(target);
  //         // });
  //         let x = Object.keys(Currency)
  //             .filter((key) => {
  //                 let item = Currency[key];
  //                 return item.name.toLowerCase().includes(target) || item.code.toLowerCase().includes(target);
  //             })
  //             .map((key) => Currency[key]);

  //         // let x = lanquages.filter((item) => item.language.toLowerCase().includes(target));
  //         // console.log(x);
  //         let turn = 0;
  //         CurList.querySelectorAll(".singin-overlay-child-accordion-items").forEach((item) => {
  //             item.style.display = "flex";
  //             if (turn < x.length && item.lastElementChild.innerHTML == x[turn].code) {
  //                 turn++;
  //             } else {
  //                 item.style.display = "none";
  //             }
  //         });
  //     }
  // });
});

// const CurrenciesList = [
//     {
//       "value": "AFN",
//       "label": "Afghan Afghani",
//       "symbol": "؋",
//       "iso": "971"
//     },
//     {
//       "value": "ALL",
//       "label": "Albanian Lek",
//       "symbol": "Lek",
//       "iso": "008"
//     },
//     {
//       "value": "DZD",
//       "label": "Algerian Dinar",
//       "symbol": "دج",
//       "iso": "012"
//     },
//     {
//       "value": "AOA",
//       "label": "Angolan Kwanza",
//       "symbol": "Kz",
//       "iso": "973"
//     },
//     {
//       "value": "ARS",
//       "label": "Argentine Peso",
//       "symbol": "$",
//       "iso": "032"
//     },
//     {
//       "value": "AMD",
//       "label": "Armenian Dram",
//       "symbol": "֏",
//       "iso": "051"
//     },
//     {
//       "value": "AWG",
//       "label": "Aruban Florin",
//       "symbol": "ƒ",
//       "iso": "533"
//     },
//     {
//       "value": "AUD",
//       "label": "Australian Dollar",
//       "symbol": "$",
//       "iso": "036"
//     },
//     {
//       "value": "AZN",
//       "label": "Azerbaijani Manat",
//       "symbol": "₼",
//       "iso": "944"
//     },
//     {
//       "value": "BHD",
//       "label": "Bahraini Dinar",
//       "symbol": ".د.ب",
//       "iso": "048"
//     },
//     {
//       "value": "BSD",
//       "label": "Bahamian Dollar",
//       "symbol": "$",
//       "iso": "044"
//     },
//     {
//       "value": "BDT",
//       "label": "Bangladeshi Taka",
//       "symbol": "৳",
//       "iso": "050"
//     },
//     {
//       "value": "BBD",
//       "label": "Barbadian Dollar",
//       "symbol": "$",
//       "iso": "052"
//     },
//     {
//       "value": "BYN",
//       "label": "Belarusian Ruble",
//       "symbol": "Br",
//       "iso": "933"
//     },
//     {
//       "value": "BZD",
//       "label": "Belize Dollar",
//       "symbol": "$",
//       "iso": "084"
//     },
//     {
//       "value": "BMD",
//       "label": "Bermudian Dollar",
//       "symbol": "$",
//       "iso": "060"
//     },
//     {
//       "value": "BTN",
//       "label": "Bhutanese Ngultrum",
//       "symbol": "Nu.",
//       "iso": "064"
//     },
//     {
//       "value": "BOB",
//       "label": "Bolivian Boliviano",
//       "symbol": "Bs.",
//       "iso": "068"
//     },
//     {
//       "value": "BAM",
//       "label": "Bosnian Convertible Mark",
//       "symbol": "KM",
//       "iso": "977"
//     },
//     {
//       "value": "BWP",
//       "label": "Botswana Pula",
//       "symbol": "P",
//       "iso": "072"
//     },
//     {
//       "value": "BRL",
//       "label": "Brazilian Real",
//       "symbol": "R$",
//       "iso": "986"
//     },
//     {
//       "value": "GBP",
//       "label": "British Pound Sterling",
//       "symbol": "£",
//       "iso": "826"
//     },
//     {
//       "value": "BND",
//       "label": "Brunei Dollar",
//       "symbol": "$",
//       "iso": "096"
//     },
//     {
//       "value": "MMK",
//       "label": "Myanmar Kyat",
//       "symbol": "Ks",
//       "iso": "104"
//     },
//     {
//       "value": "BIF",
//       "label": "Burundian Franc",
//       "symbol": "Fr",
//       "iso": "108"
//     },
//     {
//       "value": "KHR",
//       "label": "Cambodian Riel",
//       "symbol": "៛",
//       "iso": "116"
//     },
//     {
//       "value": "CAD",
//       "label": "Canadian Dollar",
//       "symbol": "$",
//       "iso": "124"
//     },
//     {
//       "value": "CVE",
//       "label": "Cape Verdean Escudo",
//       "symbol": "Esc",
//       "iso": "132"
//     },
//     {
//       "value": "XAF",
//       "label": "Central African CFA Franc",
//       "symbol": "FCFA",
//       "iso": "950"
//     },
//     {
//       "value": "XPF",
//       "label": "CFP Franc",
//       "symbol": "Fr",
//       "iso": "953"
//     },
//     {
//       "value": "CLP",
//       "label": "Chilean Peso",
//       "symbol": "$",
//       "iso": "152"
//     },
//     {
//       "value": "CNY",
//       "label": "Chinese Yuan",
//       "symbol": "¥",
//       "iso": "156"
//     },
//     {
//       "value": "COP",
//       "label": "Colombian Peso",
//       "symbol": "$",
//       "iso": "170"
//     },
//     {
//       "value": "KMF",
//       "label": "Comorian Franc",
//       "symbol": "Fr",
//       "iso": "174"
//     },
//     {
//       "value": "CDF",
//       "label": "Congolese Franc",
//       "symbol": "Fr",
//       "iso": "976"
//     },
//     {
//       "value": "GTQ",
//       "label": "Guatemalan Quetzal",
//       "symbol": "Q",
//       "iso": "320"
//     },
//     {
//       "value": "GGP",
//       "label": "Guernsey Pound",
//       "symbol": "£",
//       "iso": "N/A"
//     },
//     {
//       "value": "GNF",
//       "label": "Guinean Franc",
//       "symbol": "Fr",
//       "iso": "324"
//     },
//     {
//       "value": "GYD",
//       "label": "Guyanese Dollar",
//       "symbol": "$",
//       "iso": "328"
//     },
//     {
//       "value": "HTG",
//       "label": "Haitian Gourde",
//       "symbol": "G",
//       "iso": "332"
//     },
//     {
//       "value": "HNL",
//       "label": "Honduran Lempira",
//       "symbol": "L",
//       "iso": "340"
//     },
//     {
//       "value": "HKD",
//       "label": "Hong Kong Dollar",
//       "symbol": "$",
//       "iso": "344"
//     },
//     {
//       "value": "HUF",
//       "label": "Hungarian Forint",
//       "symbol": "Ft",
//       "iso": "348"
//     },
//     {
//       "value": "ISK",
//       "label": "Icelandic Króna",
//       "symbol": "kr",
//       "iso": "352"
//     },
//     {
//       "value": "INR",
//       "label": "Indian Rupee",
//       "symbol": "₹",
//       "iso": "356"
//     },
//     {
//       "value": "IDR",
//       "label": "Indonesian Rupiah",
//       "symbol": "Rp",
//       "iso": "360"
//     },
//     {
//       "value": "IRR",
//       "label": "Iranian Rial",
//       "symbol": "﷼",
//       "iso": "364"
//     },
//     {
//       "value": "IQD",
//       "label": "Iraqi Dinar",
//       "symbol": "ع.د",
//       "iso": "368"
//     },
//     {
//       "value": "ILS",
//       "label": "Israeli New Shekel",
//       "symbol": "₪",
//       "iso": "376"
//     },
//     {
//       "value": "JMD",
//       "label": "Jamaican Dollar",
//       "symbol": "$",
//       "iso": "388"
//     },
//     {
//       "value": "JPY",
//       "label": "Japanese Yen",
//       "symbol": "¥",
//       "iso": "392"
//     },
//     {
//       "value": "JEP",
//       "label": "Jersey Pound",
//       "symbol": "£",
//       "iso": "N/A\t</option>\n<option\tvalue="
//     },
//     {
//       "value": "KZT",
//       "label": "Kazakhstani Tenge",
//       "symbol": "₸",
//       "iso": "398"
//     },
//     {
//       "value": "KES",
//       "label": "Kenyan Shilling",
//       "symbol": "Sh",
//       "iso": "404"
//     },
//     {
//       "value": "KID",
//       "label": "Kiribati Dollar",
//       "symbol": "$",
//       "iso": "N/A"
//     },
//     {
//       "value": "KGS",
//       "label": "Kyrgyzstani Som",
//       "symbol": "сом",
//       "iso": "417"
//     },
//     {
//       "value": "KWD",
//       "label": "Kuwaiti Dinar",
//       "symbol": "د.ك",
//       "iso": "414"
//     },
//     {
//       "value": "LAK",
//       "label": "Lao Kip",
//       "symbol": "₭",
//       "iso": "418"
//     },
//     {
//       "value": "LBP",
//       "label": "Lebanese Pound",
//       "symbol": "ل.ل",
//       "iso": "422"
//     },
//     {
//       "value": "LSL",
//       "label": "Lesotho Loti",
//       "symbol": "L",
//       "iso": "426"
//     },
//     {
//       "value": "LRD",
//       "label": "Liberian Dollar",
//       "symbol": "$",
//       "iso": "430"
//     },
//     {
//       "value": "LYD",
//       "label": "Libyan Dinar",
//       "symbol": "ل.د",
//       "iso": "434"
//     },
//     {
//       "value": "MOP",
//       "label": "Macanese Pataca",
//       "symbol": "P",
//       "iso": "446"
//     },
//     {
//       "value": "MKD",
//       "label": "Macedonian Denar",
//       "symbol": "ден",
//       "iso": "807"
//     },
//     {
//       "value": "MGA",
//       "label": "Malagasy Ariary",
//       "symbol": "Ar",
//       "iso": "969"
//     },
//     {
//       "value": "MWK",
//       "label": "Malawian Kwacha",
//       "symbol": "MK",
//       "iso": "454"
//     },
//     {
//       "value": "MYR",
//       "label": "Malaysian Ringgit",
//       "symbol": "RM",
//       "iso": "458"
//     },
//     {
//       "value": "MVR",
//       "label": "Maldivian Rufiyaa",
//       "symbol": "₧",
//       "iso": "462"
//     },
//     {
//       "value": "IMP",
//       "label": "Manx Pound",
//       "symbol": "£",
//       "iso": "N/A\t</option>\n<option\tvalue="
//     },
//     {
//       "value": "MUR",
//       "label": "Mauritian Rupee",
//       "symbol": "₨",
//       "iso": "480"
//     },
//     {
//       "value": "MXN",
//       "label": "Mexican Peso",
//       "symbol": "₱",
//       "iso": "484"
//     },
//     {
//       "value": "MDL",
//       "label": "Moldovan Leu",
//       "symbol": "L",
//       "iso": "498"
//     },
//     {
//       "value": "MNT",
//       "label": "Mongolian Tögrög",
//       "symbol": "₮",
//       "iso": "496"
//     },
//     {
//       "value": "MAD",
//       "label": "Moroccan Dirham",
//       "symbol": " د.م.",
//       "iso": "504"
//     },
//     {
//       "value": "MZN",
//       "label": "Mozambican Metical",
//       "symbol": "MT",
//       "iso": "943"
//     },
//     {
//       "value": "NAD",
//       "label": "Namibian Dollar",
//       "symbol": "$",
//       "iso": "516"
//     },
//     {
//       "value": "NPR",
//       "label": "Nepalese Rupee",
//       "symbol": "₹",
//       "iso": "524"
//     },
//     {
//       "value": "ANG",
//       "label": "Netherlands Antillean Guilder",
//       "symbol": "ƒ",
//       "iso": "532"
//     },
//     {
//       "value": "TWD",
//       "label": "New Taiwan Dollar",
//       "symbol": "NT$",
//       "iso": "901"
//     },
//     {
//       "value": "NZD",
//       "label": "New Zealand Dollar",
//       "symbol": "$",
//       "iso": "554"
//     },
//     {
//       "value": "NIO",
//       "label": "Nicaraguan Córdoba",
//       "symbol": "C$",
//       "iso": "558"
//     },
//     {
//       "value": "NGN",
//       "label": "Nigerian Naira",
//       "symbol": "₦",
//       "iso": "566"
//     },
//     {
//       "value": "KPW",
//       "label": "North Korean Won",
//       "symbol": "₩",
//       "iso": "408"
//     },
//     {
//       "value": "NOK",
//       "label": "Norwegian Krone",
//       "symbol": "kr",
//       "iso": "578"
//     },
//     {
//       "value": "OMR",
//       "label": "Omani Rial",
//       "symbol": "ﷻ",
//       "iso": "512"
//     },
//     {
//       "value": "PKR",
//       "label": "Pakistani Rupee",
//       "symbol": "₨",
//       "iso": "586"
//     },
//     {
//       "value": "PAB",
//       "label": "Panamanian Balboa",
//       "symbol": "B/",
//       "iso": "590"
//     },
//     {
//       "value": "PGK",
//       "label": "Papua New Guinean Kina",
//       "symbol": "K",
//       "iso": "598"
//     },
//     {
//       "value": "PYG",
//       "label": "Paraguayan Guaraní",
//       "symbol": "₲",
//       "iso": "600"
//     },
//     {
//       "value": "PEN",
//       "label": "Peruvian Sol",
//       "symbol": "S/",
//       "iso": "604"
//     },
//     {
//       "value": "PHP",
//       "label": "Philippine Peso",
//       "symbol": "₱",
//       "iso": "608"
//     },
//     {
//       "value": "PLN",
//       "label": "Polish Złoty",
//       "symbol": "zł",
//       "iso": "985"
//     },
//     {
//       "value": "QAR",
//       "label": "Qatari Rial",
//       "symbol": "ﷻ",
//       "iso": "634"
//     },
//     {
//       "value": "RON",
//       "label": "Romanian Leu",
//       "symbol": "lei",
//       "iso": "946"
//     },
//     {
//       "value": "RUB",
//       "label": "Russian Ruble",
//       "symbol": "₽",
//       "iso": "643"
//     },
//     {
//       "value": "RWF",
//       "label": "Rwandan Franc",
//       "symbol": "Fr",
//       "iso": "646"
//     },
//     {
//       "value": "SHP",
//       "label": "Saint Helena Pound",
//       "symbol": "£",
//       "iso": "654"
//     },
//     {
//       "value": "WST",
//       "label": "Samoan Tala",
//       "symbol": "T",
//       "iso": "882"
//     },
//     {
//       "value": "STN",
//       "label": "São Tomé and Príncipe Dobra",
//       "symbol": "Db",
//       "iso": "930"
//     },
//     {
//       "value": "SAR",
//       "label": "Saudi Riyal",
//       "symbol": "ﷻ",
//       "iso": "682"
//     },
//     {
//       "value": "RSD",
//       "label": "Serbian Dinar",
//       "symbol": "din",
//       "iso": "941"
//     },
//     {
//       "value": "SLL",
//       "label": "Sierra Leonean Leone",
//       "symbol": "Le",
//       "iso": "694"
//     },
//     {
//       "value": "SGD",
//       "label": "Singapore Dollar",
//       "symbol": "$",
//       "iso": "702"
//     },
//     {
//       "value": "SOS",
//       "label": "Somali Shilling",
//       "symbol": "Sh",
//       "iso": "706"
//     },
//     {
//       "value": "SLS",
//       "label": "Somaliland Shilling",
//       "symbol": "Sh.So.",
//       "iso": "N/A"
//     },
//     {
//       "value": "ZAR",
//       "label": "South African Rand",
//       "symbol": "R",
//       "iso": "710"
//     },
//     {
//       "value": "KRW",
//       "label": "South Korean Won",
//       "symbol": "₩",
//       "iso": "410"
//     },
//     {
//       "value": "SSP",
//       "label": "South Sudanese Pound",
//       "symbol": "£",
//       "iso": "728"
//     },
//     {
//       "value": "SRD",
//       "label": "Surinamese Dollar",
//       "symbol": "$",
//       "iso": "968"
//     },
//     {
//       "value": "SEK",
//       "label": "Swedish Krona",
//       "symbol": "kr",
//       "iso": "752"
//     },
//     {
//       "value": "BTC",
//       "label": "Bitcoin",
//       "symbol": "₿",
//       "iso": "N/A"
//     },
//     {
//       "value": "USDT\t",
//       "label": "Tether",
//       "symbol": "USD₮",
//       "iso": "N/A"
//     },
//     {
//       "value": "EUR",
//       "label": "Euro",
//       "symbol": "€",
//       "iso": "978"
//     },
//     {
//       "value": "KYD",
//       "label": "Cayman Islands Dollar",
//       "symbol": "$",
//       "iso": "136"
//     },
//     {
//       "value": "CRC",
//       "label": "Costa Rican Colón",
//       "symbol": "₡",
//       "iso": "188"
//     },
//     {
//       "value": "HRK",
//       "label": "Croatian Kuna",
//       "symbol": "kn",
//       "iso": "191"
//     },
//     {
//       "value": "CUC",
//       "label": "Cuban Convertible Peso",
//       "symbol": "$",
//       "iso": "931"
//     },
//     {
//       "value": "CUP",
//       "label": "Cuban Peso",
//       "symbol": "$",
//       "iso": "192"
//     },
//     {
//       "value": "CZK",
//       "label": "Czech Koruna",
//       "symbol": "Kč",
//       "iso": "203"
//     },
//     {
//       "value": "DKK",
//       "label": "Danish Krone",
//       "symbol": "kr",
//       "iso": "208"
//     },
//     {
//       "value": "DOP",
//       "label": "Dominican Peso",
//       "symbol": "$",
//       "iso": "214"
//     },
//     {
//       "value": "DJF",
//       "label": "Djiboutian Franc",
//       "symbol": "Fr",
//       "iso": "262"
//     },
//     {
//       "value": "XCD",
//       "label": "East Caribbean Dollar",
//       "symbol": "$",
//       "iso": "951"
//     },
//     {
//       "value": "EGP",
//       "label": "Egyptian Pound",
//       "symbol": "£",
//       "iso": "818"
//     },
//     {
//       "value": "ERN",
//       "label": "Eritrean Nakfa",
//       "symbol": "Nfk",
//       "iso": "232"
//     },
//     {
//       "value": "ETB",
//       "label": "Ethiopian Birr",
//       "symbol": "Br",
//       "iso": "230"
//     },
//     {
//       "value": "FKP",
//       "label": "Falkland Islands Pound",
//       "symbol": "£",
//       "iso": "238"
//     },
//     {
//       "value": "FJD",
//       "label": "Fijian Dollar",
//       "symbol": "$",
//       "iso": "242"
//     },
//     {
//       "value": "GMD",
//       "label": "Gambian Dalasi",
//       "symbol": "D",
//       "iso": "270"
//     },
//     {
//       "value": "GEL",
//       "label": "Georgian Lari",
//       "symbol": "₾",
//       "iso": "981"
//     },
//     {
//       "value": "GHS",
//       "label": "Ghanaian Cedi",
//       "symbol": "₵",
//       "iso": "936"
//     },
//     {
//       "value": "GIP",
//       "label": "Gibraltar Pound",
//       "symbol": "£",
//       "iso": "292"
//     }
//   ];
