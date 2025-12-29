// import "core-js/stable";
import "vite/modulepreload-polyfill";
import "regenerator-runtime/runtime";
// import "animate.css";
// import "../style/index.scss";
// const navbar = document.querySelector("#navbar");
const navbar = document.getElementById("navbar");
// const btn_gototop = document.querySelector(".btn_gototop");
// const btn_gototop = document.getElementById("btn_gototop");
const btn_opensidebar = document.getElementById("btnOpenMenu");
// const sidebar_menu = document.querySelector(".sidebar_menu");
const sidebar_menu = document.getElementById("sideMenu");

// function handleObserver(classname, trigger) {
//     const observer = new IntersectionObserver(function (entries) {
//         entries.forEach(function (entry) {
//             if (entry.isIntersecting || entry.intersectionRatio > 0) {
//                 entry.target.classList.add("animate__animated", classname);
//             }
//         });
//     });
//     observer.observe(trigger);
// }
// function handleScrollToTop() {
//     window.scrollTo({
//         top: 0,
//         left: 0,
//         behavior: "smooth",
//     });
//     btn_gototop.classList.remove("show");
// }
// function displayBtnGoToTop() {
//     if (window.scrollY >= 100) {
//         btn_gototop.classList.add("show");
//     } else btn_gototop.classList.remove("show");
// }
function displayShadowNavbar() {
    if (window.scrollY > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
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

// document.addEventListener("DOMContentLoaded", function () {
//     document.body.classList.remove("preload");
// });

// btn_gototop.addEventListener("click", handleScrollToTop);

// if (document.querySelectorAll(".trigger-fade").length) {
//     document.querySelectorAll(".trigger-fade").forEach(function (trigger) {
//         handleObserver("animate__fadeIn", trigger);
//     });
// }

if (sidebar_menu && btn_opensidebar) {
    // const overlay = sidebar_menu.querySelector(".sidebar_menu-overlay");
    const overlay = document.getElementById("sidebar_menu-overlay");
    // const btn_close = sidebar_menu.querySelector(".sidebar_menu-close");
    const btn_close = document.getElementById("sidebar_menu-close");
    const dropdownToggles = sidebar_menu.querySelectorAll(".sidebar_dropdown");
    dropdownToggles.forEach(function (toggle) {
        toggle.addEventListener("click", function (e) {
            e.preventDefault();
            this.classList.toggle("open");
        });
    });
    btn_opensidebar.addEventListener("click", function () {
        sidebar_menu.classList.add("show");
        document.body.style.overflowY = "hidden";
    });
    overlay.addEventListener("click", function () {
        sidebar_menu.classList.remove("show");
        document.body.style.overflowY = "visible";
    });
    btn_close.addEventListener("click", function () {
        sidebar_menu.classList.remove("show");
        document.body.style.overflowY = "visible";
    });
}

let shouldSetDefaultActive = true;
const sitePath = window.location.pathname;
Array.from(document.getElementsByClassName("menu_items_a")).forEach(function (item) {
    if (sitePath.includes(item.ariaLabel.toLowerCase())) {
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
    document.getElementById("navbar").querySelector('[aria-label="home"]').parentElement.classList.add("active");
}
let shouldSetDefaultActiveMobile = true;
Array.from(document.getElementsByClassName("menu_items_mobile")).forEach(function (item) {
    if (sitePath.includes(item.ariaLabel.toLowerCase())) {
        if (item.parentElement.className.includes("navbar_item_mobile")) {
            item.parentElement.classList.add("active");
            shouldSetDefaultActiveMobile = false;
        } else {
            item.parentElement.parentElement.parentElement.classList.add("active");
            item.parentElement.classList.add("active");
            shouldSetDefaultActiveMobile = false;
        }
    }
});
if (shouldSetDefaultActiveMobile) {
    document.getElementById("sideMenu").querySelector('[aria-label="home"]').parentElement.classList.add("active");
}

// if (window.innerWidth > 1000) {
//     let chnageMenuActive = true;
//     Array.from(document.getElementsByClassName("menu_items_a")).forEach(function (item) {
//         if (window.location.pathname.includes(item.ariaLabel.toLowerCase())) {
//             if (item.parentElement.className.includes("navbar_item")) {
//                 item.parentElement.classList.add("active");
//                 chnageMenuActive = false;
//             } else {
//                 item.parentElement.parentElement.parentElement.classList.add("active");
//                 chnageMenuActive = false;
//             }
//         }
//     });
//     if (chnageMenuActive) {
//         document.getElementById("navbar").querySelector('[aria-label="home"]').parentElement.classList.add("active");
//         // document.querySelector(".navbar").querySelector('[aria-label="home"]').parentElement.classList.add("active");
//     }
// } else {
//     let chnageMenuActiveMobile = true;
//     Array.from(document.getElementsByClassName("menu_items_mobile")).forEach(function (item) {
//         if (window.location.pathname.includes(item.ariaLabel.toLowerCase())) {
//             if (item.parentElement.className.includes("navbar_item_mobile")) {
//                 item.parentElement.classList.add("active");
//                 chnageMenuActiveMobile = false;
//             } else {
//                 item.parentElement.parentElement.parentElement.classList.add("active");
//                 item.parentElement.classList.add("active");
//                 chnageMenuActiveMobile = false;
//             }
//         }
//     });
// if (chnageMenuActiveMobile) {
//     // document.querySelector(".sidebar_menu").querySelector('[aria-label="home"]').parentElement.classList.add("active");
//     document.getElementById("sideMenu").querySelector('[aria-label="home"]').parentElement.classList.add("active");
// }
// }

// window.addEventListener("DOMContentLoaded", function () {
//     document.querySelectorAll(".image_load").forEach(function (img) {
//         handleObserverMer(img);
//     });
// });
window.addEventListener("load", function () {
    document.querySelectorAll(".image_load").forEach(function (img) {
        handleObserverMer(img);
    });
    handleObserverBackimg(document.querySelector(".bg-flower"));
});

function handleObserverMer(trigger) {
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
}

function handleObserverBackimg(trigger) {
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
}
// function imageSizeHandler(imageElement, absolutreElement, h = "100%", maxH = "100%", speed = 1000) {
//     document.getElementById(imageElement).style.transition = `all ${speed}ms linear`;
//     if (window.innerWidth > 1024) {
//         document.getElementById(imageElement).style.maxHeight = window.getComputedStyle(
//             document.getElementById(absolutreElement)
//         ).height;
//         document.getElementById(imageElement).style.height = window.getComputedStyle(
//             document.getElementById(absolutreElement)
//         ).height;
//     } else {
//         document.getElementById(imageElement).style.height = h;
//         document.getElementById(imageElement).style.maxHeight = maxH;
//     }
// }

// window.addEventListener("DOMContentLoaded", function () {
//     // imageSizeHandler("headerImg", "headerSwiper", "302px", 2000);
//     imageSizeHandler("searchSectionImage", "searchSectionText", "auto");
//     // imageSizeHandler("text-section-img-1", "text-section-text-1");
//     // imageSizeHandler("text-section-img-2", "text-section-text-2");
// });
// addEventListener("resize", function () {
//     // imageSizeHandler("headerImg", "headerSwiper", "302px");
//     imageSizeHandler("searchSectionImage", "searchSectionText", "auto");
//     // imageSizeHandler("text-section-img-1", "text-section-text-1");
//     // imageSizeHandler("text-section-img-2", "text-section-text-2");
// });
// window.addEventListener("load", function () {
//     // imageSizeHandler("headerImg", "headerSwiper", "302px", 2000);
//     imageSizeHandler("searchSectionImage", "searchSectionText", "auto");
//     // imageSizeHandler("text-section-img-1", "text-section-text-1");
//     // imageSizeHandler("text-section-img-2", "text-section-text-2");
// });

// window.addEventListener("DOMContentLoaded", function () {
//     function swiperHandler(
//         element,
//         breakpoints = {},
//         slidesPerView = 2,
//         Pagination = false,
//         delay = 2000,
//         speed = 500,
//         hideEffectOnChange = false,
//         hideEffectOnChangeArray = [],
//         hideEffectOnChangeSpeed = 400
//     ) {
//         let timeout = "";
//         let isMouseMoveStart = false;
//         let isMouseMovedoing = false;
//         let isAfterMouseMove = false;
//         const swiper = document.querySelector(element);
//         const wrapper = swiper.querySelector(".swiper-wrapperTest");
//         let slides = [...swiper.querySelectorAll(".swiper-slideTest")];
//         const PaginationContainer = swiper.querySelector(".swiper-paginationTest");
//         if (Pagination) {
//             const item = document.createElement("span");
//             slides.forEach(function (slide) {
//                 let newitem = item.cloneNode(true);
//                 newitem.classList.add(slide.attributes["alt"].value);
//                 PaginationContainer.appendChild(newitem);
//             });
//             PaginationContainer.firstElementChild.classList.add("active");
//         }
//         slides.forEach(function (slide) {
//             slide.style.width = 100 / slidesPerView + "%";
//         });
//         function breakPointChangeHandler(breakpoints) {
//             slides = [...swiper.querySelectorAll(".swiper-slideTest")];
//             if (Object.keys(breakpoints).length) {
//                 for (const [key, value] of Object.entries(breakpoints)) {
//                     if (window.innerWidth > Number(key)) {
//                         slides.forEach(function (slide) {
//                             slide.style.width = 100 / value.slidesPerView + "%";
//                         });
//                     }
//                 }
//             }
//         }
//         breakPointChangeHandler(breakpoints);
//         window.addEventListener("resize", function () {
//             breakPointChangeHandler(breakpoints);
//         });
//         function setIntervalHandler(slides, swiper, PaginationContainer, speed) {
//             slides = [...swiper.querySelectorAll(".swiper-slideTest")];
//             let newEl = slides[0].cloneNode(true);
//             let q = Number(window.getComputedStyle(slides[0]).width.slice(0, -2));
//             wrapper.style.animation = `translate3d(0px, 0px, 0px)`;
//             wrapper.style.transition = `transform ${speed}ms ease`;
//             wrapper.style.transform = `translateX(-${q}px)`;
//             setTimeout(function () {
//                 wrapper.style.transition = "none";
//                 wrapper.appendChild(newEl);
//                 slides[0].remove();
//                 wrapper.style.transform = `translateX(0)`;
//                 if (hideEffectOnChange) {
//                     let l = [];
//                     [...slides[1].children].forEach(function (item, index) {
//                         if (hideEffectOnChangeArray.includes(index)) {
//                             item.style.transition = `none`;
//                             item.style.opacity = 0;
//                             l.push(item);
//                         }
//                     });
//                     setTimeout(function () {
//                         l.forEach(function (item) {
//                             item.style.transition = `opacity ${hideEffectOnChangeSpeed}ms ease`;
//                             item.style.opacity = 1;
//                         });
//                         isBackeventEnd = true;
//                     }, 150);
//                 } else {
//                     isBackeventEnd = true;
//                 }
//             }, speed);

//             if (Pagination) {
//                 slides = [...swiper.querySelectorAll(".swiper-slideTest")];
//                 [...PaginationContainer.children].forEach(function (pag) {
//                     pag.classList.remove("active");
//                     if (pag.classList.contains(slides[1].firstElementChild.attributes["alt"].value)) {
//                         pag.classList.add("active");
//                     }
//                 });
//             }
//         }
//         function timerHandler(slides, swiper, PaginationContainer) {
//             clearInterval(timeout);
//             timeout = null;
//             if (isAfterMouseMove) {
//                 setIntervalHandler(slides, swiper, PaginationContainer, speed);
//                 timeout = setInterval(function () {
//                     isBackeventEnd = false;
//                     setIntervalHandler(slides, swiper, PaginationContainer, speed);
//                 }, delay);
//                 isAfterMouseMove = false;
//             } else if (!isMouseMoveStart) {
//                 timeout = setInterval(function () {
//                     setIntervalHandler(slides, swiper, PaginationContainer, speed);
//                 }, delay);
//             }
//         }

//         timerHandler(slides, swiper, PaginationContainer);

//         let lastmousePosition = 0;
//         let deadMousePosition = 0;
//         let isBackeventEnd = true;
//         function stratMouseMove(e) {
//             if (!isMouseMoveStart && isBackeventEnd) {
//                 mouseMoveArrow = "";
//                 isRunnigFunctiondoingMouseMove = false;
//                 // isBackeventEnd = false;
//                 isMouseMoveStart = true;
//                 lastmousePosition = e.pageX !== undefined ? e.pageX : e.touches[0].pageX;
//                 deadMousePosition = Number(wrapper.style.transform.slice(11, -3));
//             }
//         }
//         let isRunnigFunctiondoingMouseMove = true;
//         let mouseMoveArrow = "";
//         let lastmovePixels = 0;
//         function doingMouseMove(e) {
//             e.stopPropagation();
//             if (isMouseMoveStart) {
//                 if (timeout) {
//                     clearInterval(timeout);
//                     timeout = null;
//                 }
//                 let newMousePosition = e.pageX !== undefined ? e.pageX : e.touches[0].pageX;
//                 let elementsWidth = Number(
//                     window.getComputedStyle(swiper.querySelector(".swiper-slideTest")).width.slice(0, -2)
//                 );
//                 let movePixels = newMousePosition - lastmousePosition;
//                 if (movePixels > lastmovePixels) {
//                     mouseMoveArrow = "gotoright";
//                     lastmovePixels = movePixels;
//                 } else {
//                     mouseMoveArrow = "gotoleft";
//                     lastmovePixels = movePixels;
//                 }

//                 if (movePixels >= 0) {
//                     //rtl
//                     let m = Number(wrapper.style.transform.slice(11, -3));
//                     if (m > 0) {
//                         lastmousePosition = lastmousePosition + elementsWidth;
//                         slides = [...swiper.querySelectorAll(".swiper-slideTest")];
//                         let newEl = slides[slides.length - 1].cloneNode(true);
//                         wrapper.prepend(newEl);
//                         slides[slides.length - 1].remove();

//                         wrapper.style.transform = `translateX(-${elementsWidth}px)`;
//                     } else {
//                         wrapper.style.transform = `translateX(${movePixels + deadMousePosition}px)`;
//                     }
//                 } else if (movePixels < 0) {
//                     let m = Number(wrapper.style.transform.slice(11, -3));
//                     let n = elementsWidth * -1;
//                     if (m < n) {
//                         lastmousePosition = lastmousePosition - elementsWidth;
//                         slides = [...swiper.querySelectorAll(".swiper-slideTest")];
//                         let newEl = slides[0].cloneNode(true);
//                         wrapper.append(newEl);
//                         slides[0].remove();
//                         wrapper.style.transform = `translateX(0px)`;
//                     } else {
//                         wrapper.style.transform = `translateX(${movePixels + deadMousePosition}px)`;
//                     }
//                 }
//             }
//             isRunnigFunctiondoingMouseMove = false;
//         }

//         wrapper.addEventListener("mousedown", (e) => {
//             stratMouseMove(e);
//         });

//         function mouseMoveHandler(e) {
//             if (isMouseMoveStart) {
//                 isBackeventEnd = false;
//                 isMouseMovedoing = true;
//                 if (!isRunnigFunctiondoingMouseMove) {
//                     isRunnigFunctiondoingMouseMove = true;
//                     window.requestAnimationFrame(function () {
//                         doingMouseMove(e);
//                     });
//                 }
//             }
//         }
//         window.addEventListener("mousemove", mouseMoveHandler);

//         function mouseUpHandler() {
//             if (isMouseMoveStart) {
//                 isMouseMoveStart = false;
//                 isAfterMouseMove = true;
//                 if (isMouseMovedoing) {
//                     isMouseMovedoing = false;
//                     if (Object.keys(breakpoints).length == 0 && slidesPerView == 1) {
//                         let m = Number(wrapper.style.transform.slice(11, -3));
//                         let elementsWidth = Number(
//                             window.getComputedStyle(swiper.querySelector(".swiper-slideTest")).width.slice(0, -2)
//                         );
//                         if (m > (elementsWidth / 1.1) * -1 && m < -30 && mouseMoveArrow == "gotoright") {
//                             slides = [...swiper.querySelectorAll(".swiper-slideTest")];
//                             let newEl = slides[slides.length - 1].cloneNode(true);
//                             wrapper.prepend(newEl);
//                             wrapper.style.transform = `translateX(${m - elementsWidth}px)`;
//                             setTimeout(() => {
//                                 slides[slides.length - 1].remove();
//                             }, speed);
//                             timerHandler(slides, swiper, PaginationContainer);
//                         } else {
//                             timerHandler(slides, swiper, PaginationContainer);
//                         }
//                     } else {
//                         timerHandler(slides, swiper, PaginationContainer);
//                     }
//                 } else {
//                     isBackeventEnd = true;
//                 }
//             }
//         }
//         window.addEventListener("mouseup", mouseUpHandler);
//         // //touch event
//         wrapper.addEventListener(
//             "touchstart",
//             (e) => {
//                 stratMouseMove(e);
//             },
//             { passive: true }
//         );
//         // wrapper.addEventListener("touchstart", stratMouseMove, { passive: true });
//         window.addEventListener("touchmove", mouseMoveHandler, { passive: true });
//         window.addEventListener("touchend", mouseUpHandler, { passive: true });
//     }

//     swiperHandler(
//         ".certified-slider3",
//         {
//             556: {
//                 slidesPerView: 3,
//             },
//             756: {
//                 slidesPerView: 4,
//             },
//             991: {
//                 slidesPerView: 5,
//             },
//         },
//         4,
//         true,
//         2000,
//         500
//     );
//     swiperHandler(".certified-slider-mini2", {}, 2, false, 5000, 500);
//     swiperHandler(".swiper-commentsTest", {}, 1, true, 6000, 800);
//     swiperHandler(".swiper-headerTest", {}, 1, false, 6000, 500);
// });

let textIndex = 0,
    charIndex = 0,
    htmlTagMatches = [],
    currentHtmlTagIndex = 0,
    characterIncrement = 1,
    typingSpeed = 300,
    typingDelay = 2000,
    newSpanElement;
const cursorSpan = `<span class="inline text-4xl leading-[3.5rem] font-semibold text-secondary" id="mouseCursor"
    style="animation-duration: ${typingSpeed}ms;" >|</span>`;

const textsEnglish = [
    'find everything <span class="text-[rgb(58,129,248)]">about saffron</span> here easy and fast',
    `Unlocking the <span class="text-[rgb(58,129,248)]">power of data</span> with Artificial intelligence technology`,
];

const textsFarsi = [
    'یافتن همه چیز <span class="text-[rgb(58,129,248)]">درباره زعفران</span> در اینجا به صورت آسان و سریع',
    'باز کردن <span class="text-[rgb(58,129,248)]">قدرت اطلاعات</span> با فناوری هوش مصنوعی',
];

// function type(innerSpeed, innerDelay) {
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
//                 function innerFn() {
//                     typewriterWrapper.innerHTML = texts[textIndex].slice(0, htmlArr[isHtmlIndex].index);
//                     searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCuesor;
//                     newSpan = "";
//                     newSpan = document.createElement("span");
//                     newSpan.innerHTML =
//                         htmlArr[isHtmlIndex][0] +
//                         texts[textIndex].slice(htmlArr[isHtmlIndex].index + htmlArr[isHtmlIndex][0].length, charIndex) +
//                         htmlArr[isHtmlIndex + 1][0];
//                     typewriterWrapper.appendChild(newSpan);
//                     searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCuesor;
//                     if (charIndex + innerNum > htmlArr[isHtmlIndex + 1].index) {
//                         charIndex += htmlArr[isHtmlIndex + 1][0].length;
//                         isHtmlIndex += 2;
//                         setTimeout(type, speed);
//                     } else {
//                         charIndex++;
//                         setTimeout(innerFn, speed);
//                     }
//                 }
//                 innerFn();
//             } else {
//                 typewriterWrapper.innerHTML += texts[textIndex].charAt(charIndex);
//                 searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + spanCuesor;
//                 charIndex++;
//                 setTimeout(type, speed);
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
//                 type();
//             }, delay);
//         }
//     }
// }

window.addEventListener("DOMContentLoaded", function () {
    function linearSwiperHandler(element, speed = 1, MaxTurn = 20) {
        const swiper = document.querySelector(element);
        const initialSlides = [...swiper.querySelectorAll(".linear-swiper-slide")];
        const wrapper = swiper.querySelector(".linear-swiper-wrapper");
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
            // console.log("mouserenter test");
        });
        swiper.addEventListener("mouseleave", () => {
            if (!isDragging) {
                isLinearSwiperActive = true;
                startLinearSwiper();
            }
        });

        // wraper.addEventListener("mousedown", (e) => {
        //     isDragging = true;
        //     startX = e.clientX;
        //     wraper.style.cursor = "grabbing";
        //     isLinearSwiperActive = false;
        // });

        // window.addEventListener("mousemove", (e) => {
        //     if (isDragging) {
        //         const diff = e.clientX - startX;
        //         currentTranslate = prevTranslate + diff;
        //         wraper.style.transform = `translateX(${currentTranslate}px)`;
        //     }
        // });

        // window.addEventListener("mouseup", () => {
        //     if (isDragging) {
        //         isDragging = false;
        //         prevTranslate = currentTranslate;
        // // if(currentTranslate){
        // //     prevTranslate = currentTranslate;
        // //     currentTranslate=0
        // // }
        //         wraper.style.cursor = "grab";
        //         isLinearSwiperActive = true;
        //         startLinearSwiper();
        //     }
        // });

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

    linearSwiperHandler(".linear-swiper3");
});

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
    if (document.getElementById("searchEffectTypingEn")) {
        type(100, 1000, "searchTypeWrapperEn", "searchEffectTypingEn", textsEnglish);
    }
    if (document.getElementById("searchEffectTypingFa")) {
        type(100, 1000, "searchTypeWrapperFa", "searchEffectTypingFa", textsFarsi);
    }
    [...document.querySelectorAll(".navbar_item.group ul")].forEach(function (item) {
        item.classList.remove("hidden");
    });
    document.querySelector(".navbar").classList.add("transition-all");
    document.querySelector(".navbar").classList.add("duration-500");
});

function type(typingSpeedParam, typingDelayParam, wrapperElementId, displayElementId, textsArray) {
    const typewriterWrapper = document.getElementById(wrapperElementId);
    const searchEffectTyping = document.getElementById(displayElementId);
    if (typingSpeedParam !== undefined) {
        typingSpeed = typingSpeedParam;
    }
    if (typingDelayParam !== undefined) {
        typingDelay = typingDelayParam;
    }
    if (charIndex == 0) {
        htmlTagMatches = [...textsArray[textIndex].matchAll(/<[^>]+>/g)];
    }
    if (textIndex < textsArray.length) {
        if (charIndex < textsArray[textIndex].length) {
            if (charIndex == htmlTagMatches[currentHtmlTagIndex]?.index) {
                charIndex += htmlTagMatches[currentHtmlTagIndex][0].length;
                function handleHtmlTag(typewriterWrapper, searchEffectTyping) {
                    typewriterWrapper.innerHTML = textsArray[textIndex].slice(0, htmlTagMatches[currentHtmlTagIndex].index);
                    searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + cursorSpan;
                    newSpanElement = document.createElement("span");
                    newSpanElement.innerHTML =
                        htmlTagMatches[currentHtmlTagIndex][0] +
                        textsArray[textIndex].slice(htmlTagMatches[currentHtmlTagIndex].index + htmlTagMatches[currentHtmlTagIndex][0].length, charIndex) +
                        htmlTagMatches[currentHtmlTagIndex + 1][0];
                    typewriterWrapper.appendChild(newSpanElement);
                    searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + cursorSpan;
                    if (charIndex + characterIncrement > htmlTagMatches[currentHtmlTagIndex + 1].index) {
                        charIndex += htmlTagMatches[currentHtmlTagIndex + 1][0].length;
                        currentHtmlTagIndex += 2;
                        setTimeout(() => {
                            type(typingSpeedParam, typingDelayParam, wrapperElementId, displayElementId, textsArray);
                        }, typingSpeed);
                    } else {
                        charIndex++;
                        setTimeout(() => {
                            handleHtmlTag(typewriterWrapper, searchEffectTyping);
                        }, typingSpeed);
                    }
                }
                handleHtmlTag(typewriterWrapper, searchEffectTyping);
            } else {
                typewriterWrapper.innerHTML += textsArray[textIndex].charAt(charIndex);
                searchEffectTyping.firstElementChild.innerHTML = typewriterWrapper.innerHTML + cursorSpan;
                charIndex++;
                setTimeout(() => {
                    type(typingSpeedParam, typingDelayParam, wrapperElementId, displayElementId, textsArray);
                }, typingSpeed);
            }
        } else {
            typewriterWrapper.style.transition = `opacity ${typingDelay}ms linear`;
            typewriterWrapper.style.opacity = 0;
            setTimeout(function () {
                charIndex = 0;
                typewriterWrapper.style.transition = ``;
                typewriterWrapper.innerHTML = "";
                typewriterWrapper.style.opacity = 1;
                searchEffectTyping.firstElementChild.style.transition = ``;
                searchEffectTyping.firstElementChild.innerHTML = "";
                searchEffectTyping.firstElementChild.style.opacity = 1;
                if (textIndex < textsArray.length - 1) {
                    textIndex++;
                } else {
                    textIndex = 0;
                }
                currentHtmlTagIndex = 0;
                type(typingSpeedParam, typingDelayParam, wrapperElementId, displayElementId, textsArray);
            }, typingDelay);
        }
    }
}

// document.addEventListener("DOMContentLoaded", function () {
//  const lazyImages = document.querySelectorAll('img[data-src]');

//      const imageObserver = new IntersectionObserver((entries, observer) => {
//      entries.forEach((entry) => {
//      if (entry.isIntersecting) {
//      const img = entry.target;
//      img.src = img.dataset.src;
//      img.removeAttribute('data-src');
//      observer.unobserve(img);
//      }
//      });
//  });

//  lazyImages.forEach((img) => {
//   imageObserver.observe(img);
//   });
//     });

// const images = import.meta.glob('./assets/images/*')
// import imageUrl from '@/assets/images/logo.svg'
// import imageUrl1 from "../assets/images/services2-desktop.jpg";
// require(`../assets/images/services2-desktop.jpg`);
document.addEventListener("DOMContentLoaded", function () {
    const lazyImages = document.querySelectorAll(".lazy-image");

    // const imageObserver = new IntersectionObserver((entries, observer) => {
    //     entries.forEach(
    //         (entry) => {
    //             if (entry.isIntersecting || entry.intersectionRatio >= 0.9) {
    //                 // console.log(entry.isIntersecting);
    //                 const img = entry.target;

    //                 // برای <picture>
    //                 const sources = img.parentNode.querySelectorAll("source");
    //                 sources.forEach((source) => {
    //                     if (source.dataset.srcset) {
    //                         source.srcset = source.dataset.srcset;
    //                         source.removeAttribute("data-srcset");
    //                     }
    //                 });

    //                 // برای <img>
    //                 if (img.dataset.src) {
    //                     img.src = img.dataset.src;
    //                     img.removeAttribute("data-src");
    //                 }
    //                 // console.log(img);
    //                 observer.unobserve(img);
    //             }
    //         },
    //         { threshold: 0.1 }
    //     );
    // });
    // lazyImages.forEach((img) => {
    //     imageObserver.observe(img);
    // });

    lazyImages.forEach((img) => {
        const sources = img.parentNode.querySelectorAll("source");
        sources.forEach((source) => {
            if (source.dataset.srcset) {
                source.srcset = source.dataset.srcset;
                source.removeAttribute("data-srcset");
            }
        });

        // برای <img>
        if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
        }
    });
});

// const images = import.meta.glob("../assets/images/*");

// document.addEventListener("DOMContentLoaded", function () {
//     const lazyImages = document.querySelectorAll(".lazy-image");

//     const imageObserver = new IntersectionObserver((entries, observer) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting || entry.intersectionRatio >= 0.9) {
//                 const img = entry.target;

//                 // برای <img>
//                 if (img.dataset.src) {
//                     // img.src = images[`../assets/images/${img.dataset.src}`];
//                     // img.src = images[`${img.dataset.src}`];
//                     img.src = require(`${img.dataset.src}`);
//                     img.removeAttribute("data-src");
//                 }

//                 // برای <picture>
//                 const sources = img.parentNode.querySelectorAll("source");
//                 sources.forEach((source) => {
//                     if (source.dataset.srcset) {
//                         // source.srcset = images[`./assets/images/${source.dataset.srcset}`];
//                         // source.srcset = images[`${source.dataset.srcset}`];
//                         source.srcset = require(`${source.dataset.srcset}`);
//                         source.removeAttribute("data-srcset");
//                     }
//                 });
//                 observer.unobserve(img);
//             }
//         });
//     });

//     lazyImages.forEach((img) => {
//         imageObserver.observe(img);
//     });
// });

// const images = import.meta.globEager("./assets/images/*");

// document.addEventListener("DOMContentLoaded", function () {
//     const lazyImages = document.querySelectorAll(".lazy-image");

//     const imageObserver = new IntersectionObserver((entries, observer) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting || entry.intersectionRatio >= 0.9) {
//                 const img = entry.target;

//                 // برای <img>
//                 if (img.dataset.src) {
//                     img.src = images[`./assets/images/${img.dataset.src}`].default;
//                     img.removeAttribute("data-src");
//                 }

//                 // برای <picture>
//                 const sources = img.parentNode.querySelectorAll("source");
//                 sources.forEach((source) => {
//                     if (source.dataset.srcset) {
//                         source.srcset = images[`./assets/images/${source.dataset.srcset}`].default;
//                         source.removeAttribute("data-srcset");
//                     }
//                 });
//                 observer.unobserve(img);
//             }
//         });
//     });

//     lazyImages.forEach((img) => {
//         imageObserver.observe(img);
//     });
// });

// const images = import.meta.globEager("../assets/images/*");

// document.addEventListener("DOMContentLoaded", function () {
//     const lazyImages = document.querySelectorAll(".lazy-image");

//     const imageObserver = new IntersectionObserver((entries, observer) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting || entry.intersectionRatio >= 0.9) {
//                 const img = entry.target;

//                 // برای <img>
//                 if (img.dataset.src) {
//                     img.src = images[`${img.dataset.src}`].default;
//                     img.removeAttribute("data-src");
//                 }

//                 // برای <picture>
//                 const sources = img.parentNode.querySelectorAll("source");
//                 sources.forEach((source) => {
//                     if (source.dataset.srcset) {
//                         source.srcset = images[`${source.dataset.srcset}`].default;
//                         source.removeAttribute("data-srcset");
//                     }
//                 });
//                 observer.unobserve(img);
//             }
//         });
//     });

//     lazyImages.forEach((img) => {
//         imageObserver.observe(img);
//     });
// });

document.addEventListener("DOMContentLoaded", function () {
    const lazyImagesTimer = document.querySelectorAll(".lazy-image-timer");
    // setTimeout(() => {
    //     lazyImagesTimer.forEach((img) => {
    //         if (img.dataset.src) {
    //             img.src = img.dataset.src;
    //             img.removeAttribute("data-src");
    //         }

    //         const sources = img.parentNode.querySelectorAll("source");
    //         sources.forEach((source) => {
    //             if (source.dataset.srcset) {
    //                 source.srcset = source.dataset.srcset;
    //                 source.removeAttribute("data-srcset");
    //             }
    //         });
    //     });
    // }, 2000);

    lazyImagesTimer.forEach((img) => {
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
    });
});

// document.addEventListener("DOMContentLoaded", function () {
//     const swiper = document.querySelector(".swiper-commentsTest");
//     const lazyImages = swiper.querySelectorAll(".lazy-image-timer");

//     const imageObserver = new IntersectionObserver((entries, observer) => {
//         entries.forEach(
//             (entry) => {
//                 if (entry.isIntersecting || entry.intersectionRatio >= 0.5) {
//                     lazyImages.forEach((img) => {
//                         if (img.dataset.src) {
//                             // console.log(img);
//                             img.src = img.dataset.src;
//                             img.removeAttribute("data-src");
//                         }

//                         // برای <picture>
//                         const sources = img.parentNode.querySelectorAll("source");
//                         sources.forEach((source) => {
//                             if (source.dataset.srcset) {
//                                 source.srcset = source.dataset.srcset;
//                                 source.removeAttribute("data-srcset");
//                             }
//                         });
//                     });
//                     // const img = entry.target;

//                     // // برای <img>
//                     // if (img.dataset.src) {
//                     //     img.src = img.dataset.src;
//                     //     img.removeAttribute("data-src");
//                     // }

//                     // // برای <picture>
//                     // const sources = img.parentNode.querySelectorAll("source");
//                     // sources.forEach((source) => {
//                     //     if (source.dataset.srcset) {
//                     //         source.srcset = source.dataset.srcset;
//                     //         source.removeAttribute("data-srcset");
//                     //     }
//                     // });
//                     // console.log(img);
//                     observer.unobserve(swiper);
//                 }
//             },
//             { threshold: 0.1 }
//         );
//     });

//     imageObserver.observe(swiper);
// });

window.addEventListener("load", function () {
    function swiperHandler(
        element,
        breakpoints = {},
        slidesPerView = 2,
        Pagination = false,
        delay = 2000,
        speed = 500,
        hideEffectOnChange = false,
        hideEffectOnChangeArray = [],
        hideEffectOnChangeSpeed = 400
    ) {
        let autoplayTimeout = null;
        let isMouseMoveStart = false;
        let isMouseMoveDoing = false;
        let isAfterMouseMove = false;
        const swiper = document.querySelector(element);
        const wrapper = swiper.querySelector(".swiper-wrapperTest");
        let slides = [...swiper.querySelectorAll(".swiper-slideTest")];
        const PaginationContainer = swiper.querySelector(".swiper-paginationTest");
        if (Pagination) {
            const item = document.createElement("span");
            slides.forEach(function (slide) {
                let newitem = item.cloneNode(true);
                newitem.classList.add(slide.attributes["alt"].value);
                PaginationContainer.appendChild(newitem);
            });
            PaginationContainer.firstElementChild.classList.add("active");
        }
        slides.forEach(function (slide) {
            slide.style.width = 100 / slidesPerView + "%";
        });
        function breakPointChangeHandler(breakpoints) {
            slides = [...swiper.querySelectorAll(".swiper-slideTest")];
            if (Object.keys(breakpoints).length) {
                for (const [key, value] of Object.entries(breakpoints)) {
                    if (window.innerWidth > Number(key)) {
                        slides.forEach(function (slide) {
                            slide.style.width = 100 / value.slidesPerView + "%";
                        });
                    }
                }
            }
        }
        breakPointChangeHandler(breakpoints);
        window.addEventListener("resize", function () {
            breakPointChangeHandler(breakpoints);
        });
        function setIntervalHandler(slides, swiper, PaginationContainer, speed) {
            slides = [...swiper.querySelectorAll(".swiper-slideTest")];
            const clonedSlide = slides[0].cloneNode(true);
            const slideWidth = Number(window.getComputedStyle(slides[0]).width.slice(0, -2));
            wrapper.style.animation = `translate3d(0px, 0px, 0px)`;
            wrapper.style.transition = `transform ${speed}ms ease`;
            wrapper.style.transform = `translateX(-${slideWidth}px)`;
            setTimeout(function () {
                wrapper.style.transition = "none";
                wrapper.appendChild(clonedSlide);
                slides[0].remove();
                wrapper.style.transform = `translateX(0)`;
                if (hideEffectOnChange) {
                    const elementsToAnimate = [];
                    [...slides[1].children].forEach(function (item, index) {
                        if (hideEffectOnChangeArray.includes(index)) {
                            item.style.transition = `none`;
                            item.style.opacity = 0;
                            elementsToAnimate.push(item);
                        }
                    });
                    setTimeout(function () {
                        elementsToAnimate.forEach(function (item) {
                            item.style.transition = `opacity ${hideEffectOnChangeSpeed}ms ease`;
                            item.style.opacity = 1;
                        });
                        isBackEventEnd = true;
                    }, 150);
                } else {
                    isBackEventEnd = true;
                }
            }, speed);

            if (Pagination) {
                slides = [...swiper.querySelectorAll(".swiper-slideTest")];
                [...PaginationContainer.children].forEach(function (pag) {
                    pag.classList.remove("active");
                    if (pag.classList.contains(slides[1].firstElementChild.attributes["alt"].value)) {
                        pag.classList.add("active");
                    }
                });
            }
        }
        function timerHandler(slides, swiper, PaginationContainer) {
            clearInterval(autoplayTimeout);
            autoplayTimeout = null;
            if (isAfterMouseMove) {
                setIntervalHandler(slides, swiper, PaginationContainer, speed);
                autoplayTimeout = setInterval(function () {
                    isBackEventEnd = false;
                    setIntervalHandler(slides, swiper, PaginationContainer, speed);
                }, delay);
                isAfterMouseMove = false;
            } else if (!isMouseMoveStart) {
                autoplayTimeout = setInterval(function () {
                    setIntervalHandler(slides, swiper, PaginationContainer, speed);
                }, delay);
            }
        }

        timerHandler(slides, swiper, PaginationContainer);

        let lastMousePosition = 0;
        let initialTranslateX = 0;
        let isBackEventEnd = true;
        function startMouseMove(e) {
            if (!isMouseMoveStart && isBackEventEnd) {
                mouseMoveDirection = "";
                isRunningMouseMoveFunction = false;
                isMouseMoveStart = true;
                lastMousePosition = e.pageX !== undefined ? e.pageX : e.touches[0].pageX;
                initialTranslateX = Number(wrapper.style.transform.slice(11, -3));
            }
        }
        let isRunningMouseMoveFunction = true;
        let mouseMoveDirection = "";
        let lastMovePixels = 0;
        function handleMouseMove(e) {
            e.stopPropagation();
            if (isMouseMoveStart) {
                if (autoplayTimeout) {
                    clearInterval(autoplayTimeout);
                    autoplayTimeout = null;
                }
                const currentMousePosition = e.pageX !== undefined ? e.pageX : e.touches[0].pageX;
                const slideWidth = Number(
                    window.getComputedStyle(swiper.querySelector(".swiper-slideTest")).width.slice(0, -2)
                );
                const movePixels = currentMousePosition - lastMousePosition;
                if (movePixels > lastMovePixels) {
                    mouseMoveDirection = "gotoright";
                    lastMovePixels = movePixels;
                } else {
                    mouseMoveDirection = "gotoleft";
                    lastMovePixels = movePixels;
                }

                if (movePixels >= 0) {
                    const currentTranslateX = Number(wrapper.style.transform.slice(11, -3));
                    if (currentTranslateX > 0) {
                        lastMousePosition = lastMousePosition + slideWidth;
                        slides = [...swiper.querySelectorAll(".swiper-slideTest")];
                        const clonedSlide = slides[slides.length - 1].cloneNode(true);
                        wrapper.prepend(clonedSlide);
                        slides[slides.length - 1].remove();

                        wrapper.style.transform = `translateX(-${slideWidth}px)`;
                    } else {
                        wrapper.style.transform = `translateX(${movePixels + initialTranslateX}px)`;
                    }
                } else if (movePixels < 0) {
                    const currentTranslateX = Number(wrapper.style.transform.slice(11, -3));
                    const minTranslateX = slideWidth * -1;
                    if (currentTranslateX < minTranslateX) {
                        lastMousePosition = lastMousePosition - slideWidth;
                        slides = [...swiper.querySelectorAll(".swiper-slideTest")];
                        const clonedSlide = slides[0].cloneNode(true);
                        wrapper.append(clonedSlide);
                        slides[0].remove();
                        wrapper.style.transform = `translateX(0px)`;
                    } else {
                        wrapper.style.transform = `translateX(${movePixels + initialTranslateX}px)`;
                    }
                }
            }
            isRunningMouseMoveFunction = false;
        }

        wrapper.addEventListener("mousedown", (e) => {
            startMouseMove(e);
        });

        function mouseMoveHandler(e) {
            if (isMouseMoveStart) {
                isBackEventEnd = false;
                isMouseMoveDoing = true;
                if (!isRunningMouseMoveFunction) {
                    isRunningMouseMoveFunction = true;
                    window.requestAnimationFrame(function () {
                        handleMouseMove(e);
                    });
                }
            }
        }
        window.addEventListener("mousemove", mouseMoveHandler);

        function mouseUpHandler() {
            if (isMouseMoveStart) {
                isMouseMoveStart = false;
                isAfterMouseMove = true;
                if (isMouseMoveDoing) {
                    isMouseMoveDoing = false;
                    if (Object.keys(breakpoints).length == 0 && slidesPerView == 1) {
                        const currentTranslateX = Number(wrapper.style.transform.slice(11, -3));
                        const slideWidth = Number(
                            window.getComputedStyle(swiper.querySelector(".swiper-slideTest")).width.slice(0, -2)
                        );
                        if (currentTranslateX > (slideWidth / 1.1) * -1 && currentTranslateX < -30 && mouseMoveDirection == "gotoright") {
                            slides = [...swiper.querySelectorAll(".swiper-slideTest")];
                            const clonedSlide = slides[slides.length - 1].cloneNode(true);
                            wrapper.prepend(clonedSlide);
                            wrapper.style.transform = `translateX(${currentTranslateX - slideWidth}px)`;
                            setTimeout(() => {
                                slides[slides.length - 1].remove();
                            }, speed);
                            timerHandler(slides, swiper, PaginationContainer);
                        } else {
                            timerHandler(slides, swiper, PaginationContainer);
                        }
                    } else {
                        timerHandler(slides, swiper, PaginationContainer);
                    }
                } else {
                    isBackEventEnd = true;
                }
            }
        }
        window.addEventListener("mouseup", mouseUpHandler);
        wrapper.addEventListener(
            "touchstart",
            (e) => {
                startMouseMove(e);
            },
            { passive: true }
        );
        window.addEventListener("touchmove", mouseMoveHandler, { passive: true });
        window.addEventListener("touchend", mouseUpHandler, { passive: true });
    }

    swiperHandler(
        ".certified-slider3",
        {
            556: {
                slidesPerView: 3,
            },
            756: {
                slidesPerView: 4,
            },
            991: {
                slidesPerView: 5,
            },
        },
        4,
        true,
        2000,
        500
    );
    swiperHandler(".certified-slider-mini2", {}, 2, false, 5000, 500);
    swiperHandler(".swiper-commentsTest", {}, 1, true, 6000, 800);
    swiperHandler(".swiper-headerTest", {}, 1, false, 6000, 500);
});
