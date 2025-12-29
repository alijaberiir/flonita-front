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
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.1.2/lazysizes.min.js";
    document.body.appendChild(script);
  }
}
const emailToast = document.getElementById("EmailToast");
const ProfileImageToast = document.getElementById("ProfileImageToast");

let firstLoadLoginBoxImage = true;
window.addEventListener("load", () => {
  const signinOverlayContainer = document.getElementById("signin-overlay-container");

  function handleBoxClick(item) {
    item.addEventListener("click", () => {
      emailToast?.classList.add("active");
      signinOverlayContainer?.classList.remove("active");
      signinOverlayContainer?.classList.remove("activeAnimation");
      signinOverlayContainer?.classList.remove("activeAnimation-singin-overlay-box");
    });
  }
  document.getElementById("toastHandler")?.addEventListener("click", () => {
    handleBoxClick(document.getElementById("toastHandler"));
  });

  document.querySelectorAll(".login-box-footer")?.forEach((item) => {
    handleBoxClick(item);
  });

  function emailToastHandler() {
    emailToast?.classList.remove("active");
    signinOverlayContainer?.classList.add("active");
    signinOverlayContainer?.classList.add("activeAnimation");
    signinOverlayContainer?.classList.add("activeAnimation-singin-overlay-box");
  }
  function ProfileImageToastHandler() {
    ProfileImageToast?.classList.remove("active");
  }
  emailToast?.addEventListener("click", (e) => {
    const tar = e.target.classList;
    if (
      tar.contains("toast_container") ||
      tar.contains("close-btn") ||
      tar.contains("toast-close-box")
    ) {
      emailToastHandler();
    }
  });
  ProfileImageToast?.addEventListener("click", (e) => {
    const tar = e.target.classList;
    if (
      tar.contains("toast_ProfileImage_container") ||
      tar.contains("close-btn") ||
      tar.contains("toast-close-box")
    ) {
      ProfileImageToastHandler();
    }
  });

  document?.getElementById("signinLogo")?.addEventListener("click", () => {
    if (firstLoadLoginBoxImage) {
      const profileImage = signinOverlayContainer?.querySelector("img");
      if (profileImage) {
        profileImage.src = profileImage.dataset.src;
        profileImage.removeAttribute("data-src");
      }

      firstLoadLoginBoxImage = false;
    }
    if (signinOverlayContainer?.classList.contains("active")) {
      handleSigninOverlayClose();
    } else {
      signinOverlayContainer?.classList.add("active");
      signinOverlayContainer?.classList.add("activeAnimation");
      setTimeout(() => {
        signinOverlayContainer?.classList.add("activeAnimation-singin-overlay-box");
      }, 100);
    }
  });

  document.getElementById("signinlogo-mobile")?.addEventListener("click", () => {
    if (firstLoadLoginBoxImage) {
      const profileImage = signinOverlayContainer?.querySelector("img");
      if (profileImage) {
        profileImage.src = profileImage.dataset.src;
        profileImage.removeAttribute("data-src");
      }
      firstLoadLoginBoxImage = false;
    }
    if (signinOverlayContainer?.classList.contains("active")) {
      handleSigninOverlayClose();
    } else {
      signinOverlayContainer?.classList.add("active");
      signinOverlayContainer?.classList.add("activeAnimation");
      setTimeout(() => {
        signinOverlayContainer?.classList.add("activeAnimation-singin-overlay-box");
      }, 100);
    }
  });

  function handleSigninOverlayClose() {
    signinOverlayContainer?.classList.remove("active");
    signinOverlayContainer?.classList.remove("activeAnimation");
    signinOverlayContainer?.classList.remove("activeAnimation-singin-overlay-box");
    setTimeout(() => {
      document.querySelectorAll(".singin-overlay-child-accordion")?.forEach((item) => {
        item.classList.remove("max-h-[calc(100vh-120px)]");
        item.classList.remove("h-[calc(100vh-120px)]");
        item.classList.remove("py-2");
        item.classList.add("max-h-0");
      });
      document.querySelectorAll(".singin-overlay-child")?.forEach((el) => {
        el.classList.remove("invisible");
        el.classList.remove("max-h-0");
        el.classList.add("mb-3");
      });
      document.querySelector(".singin-overlay-child-fixed")?.classList.remove("invisible");
      document.querySelector(".singin-overlay-child-fixed")?.classList.remove("opacity-0");
      document.querySelectorAll(".singin-overlay-child-element")?.forEach((el) => {
        el.classList.remove("invisible");
        el.classList.add("visible");
        el.classList.add("rounded-lg");
        el.classList.remove("rounded-t-lg");
      });
      document.querySelectorAll(".plus")?.forEach((el) => {
        el.innerHTML = "+";
        el.classList.add("bg-gray-200");
      });
    }, 150);
  }

  signinOverlayContainer?.addEventListener("click", (e) => {
    const targetClasses = e.target.classList;
    if (
      targetClasses.contains("signin-overlay-container") ||
      targetClasses.contains("close-btn") ||
      targetClasses.contains("singin-overlay-child-close-btn")
    ) {
      handleSigninOverlayClose();
    }
  });

  document.querySelectorAll(".singin-overlay-child-element")?.forEach((item) => {
    item.addEventListener("click", () => {
      let nextElement = item.nextElementSibling;
      if (nextElement?.classList.contains("singin-overlay-child-accordion")) {
        if (nextElement.classList.contains("max-h-[calc(100vh-120px)]")) {
          document.querySelectorAll(".singin-overlay-child").forEach((el) => {
            el.classList.remove("invisible");
            el.classList.remove("max-h-0");
            el.classList.add("mb-3");
          });
          nextElement.classList.remove("max-h-[calc(100vh-120px)]");
          nextElement.classList.remove("h-[calc(100vh-120px)]");
          nextElement.classList.remove("py-2");
          nextElement.classList.add("max-h-0");
          document.querySelector(".singin-overlay-child-fixed")?.classList.remove("invisible");
          document.querySelector(".singin-overlay-child-fixed")?.classList.remove("opacity-0");
          document.querySelectorAll(".singin-overlay-child-element")?.forEach((el) => {
            el.classList.remove("invisible");
            el.classList.add("visible");
            if (el == item) {
              item.classList.add("rounded-lg");
              item.classList.remove("rounded-t-lg");
            }
          });
          document.querySelectorAll(".plus")?.forEach((el) => {
            el.innerHTML = "+";
            el.classList.add("bg-gray-200");
          });
        } else {
          document.querySelectorAll(".singin-overlay-child-accordion")?.forEach((el) => {
            el.classList.remove("max-h-[calc(100vh-120px)]");
          });
          document.querySelectorAll(".singin-overlay-child")?.forEach((el) => {
            if (el != item.parentElement) {
              el.classList.add("invisible");
              el.classList.add("max-h-0");
              el.classList.remove("mb-3");
            }
          });
          document.querySelectorAll(".singin-overlay-child-element")?.forEach((el) => {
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

          nextElement.classList.add("max-h-[calc(100vh-120px)]");
          nextElement.classList.add("h-[calc(100vh-120px)]");
          nextElement.classList.add("py-2");
          nextElement.classList.remove("max-h-0");
          document.querySelector(".singin-overlay-child-fixed")?.classList.add("invisible");
          document.querySelector(".singin-overlay-child-fixed")?.classList.add("opacity-0");
          document.querySelectorAll(".plus")?.forEach((el) => {
            el.innerHTML = "+";
            el.classList.remove("bg-gray-200");
          });
          item.querySelector(".plus").innerHTML = "-";
        }
      }
    });
  });
});

window.addEventListener("load", function () {
  document.querySelectorAll(".removeCLS")?.forEach((item) => {
    item.classList.add("justify-between");
    item.classList.remove("hidden");
  });
  document.querySelectorAll(".removeCLS2")?.forEach((item) => {
    item.classList.remove("lg:hidden");
  });
  document.querySelectorAll(".removeCLS3")?.forEach((item) => {
    item.classList.remove("hidden");
  });
  document.getElementById("body")?.classList.remove("overflow-hidden");
  document.getElementById("preloader")?.classList.add("opacity-0");
  document.getElementById("preloader")?.classList.add("invisible");
  const EmailToast1 = document.getElementById("EmailToast");
  if (EmailToast1) {
    EmailToast1.style.display = "";
  }

  [...document.querySelectorAll(".navbar_item.group ul")]?.forEach(function (item) {
    item.classList.remove("hidden");
  });
  document.querySelector(".navbar")?.classList.add("transition-all");
  document.querySelector(".navbar")?.classList.add("duration-500");
});

window.addEventListener("load", function () {
  const languagesList = document.getElementById("languagesList");
  const currencyList = document.getElementById("CurrencyList");
  const selectedLanguageDisplay = document.getElementById("selectLanguageShow");
  const selectedCurrencyDisplay = document.getElementById("selectCurrencyShow");
  const languageSearchInput = document.getElementById("searchLanguageInput");
  const currencySearchInput = document.getElementById("searchCurrencyInput");

  const SIGNIN_BOX_ANIMATION_DELAY = 700;
  languagesList?.addEventListener("click", (e) => {
    if (e.target.classList.contains("showName")) {
      selectedLanguageDisplay.firstElementChild.innerHTML = e.target.innerHTML;
      selectedLanguageDisplay.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      languagesList?.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.classList.add("active");
      setTimeout(() => {
        languagesList.querySelector(".hideitem")?.classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    } else if (e.target.classList.contains("showCode")) {
      selectedLanguageDisplay.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
      selectedLanguageDisplay.lastElementChild.innerHTML = e.target.innerHTML;
      languagesList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.previousElementSibling.classList.add("active");

      setTimeout(() => {
        languagesList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    } else if (e.target.classList.contains("circle")) {
      selectedLanguageDisplay.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      selectedLanguageDisplay.lastElementChild.innerHTML =
        e.target.nextElementSibling.nextElementSibling.innerHTML;
      languagesList.querySelector(".active")?.classList.remove("active");
      e.target.classList.add("active");

      setTimeout(() => {
        languagesList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    } else if (e.target.classList.contains("singin-overlay-child-accordion-items")) {
      selectedLanguageDisplay.firstElementChild.innerHTML =
        e.target.lastElementChild.previousElementSibling.innerHTML;
      selectedLanguageDisplay.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
      languagesList.querySelector(".active")?.classList.remove("active");
      e.target.firstElementChild.classList.add("active");

      setTimeout(() => {
        languagesList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    }
  });

  currencyList?.addEventListener("click", (e) => {
    if (e.target.classList.contains("showName")) {
      selectedCurrencyDisplay.firstElementChild.innerHTML = e.target.innerHTML;
      selectedCurrencyDisplay.lastElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      currencyList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.classList.add("active");

      setTimeout(() => {
        currencyList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    } else if (e.target.classList.contains("showCode")) {
      selectedCurrencyDisplay.firstElementChild.innerHTML = e.target.previousElementSibling.innerHTML;
      selectedCurrencyDisplay.lastElementChild.innerHTML = e.target.innerHTML;
      currencyList.querySelector(".active")?.classList.remove("active");
      e.target.previousElementSibling.previousElementSibling.classList.add("active");

      setTimeout(() => {
        currencyList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    } else if (e.target.classList.contains("circle")) {
      selectedCurrencyDisplay.firstElementChild.innerHTML = e.target.nextElementSibling.innerHTML;
      selectedCurrencyDisplay.lastElementChild.innerHTML =
        e.target.nextElementSibling.nextElementSibling.innerHTML;
      currencyList.querySelector(".active")?.classList.remove("active");
      e.target.classList.add("active");

      setTimeout(() => {
        currencyList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.parentElement.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    } else if (e.target.classList.contains("singin-overlay-child-accordion-items")) {
      selectedCurrencyDisplay.firstElementChild.innerHTML =
        e.target.lastElementChild.previousElementSibling.innerHTML;
      selectedCurrencyDisplay.lastElementChild.innerHTML = e.target.lastElementChild.innerHTML;
      currencyList.querySelector(".active")?.classList.remove("active");
      e.target.firstElementChild.classList.add("active");
      setTimeout(() => {
        currencyList.querySelector(".hideitem").classList.remove("hideitem");
        e.target.classList.add("hideitem");
      }, SIGNIN_BOX_ANIMATION_DELAY);
    }
  });

  const languageListItems = languagesList?.querySelectorAll(".singin-overlay-child-accordion-items");
  const SEARCH_DEBOUNCE_DELAY = 300;
  const debounceLanguageSearch = debounce((e) => {
    const searchTerm = e.target.value.toLowerCase();
    if (searchTerm == "") {
      for (let i = 0; i < languageListItems.length; i++) {
        if (!languageListItems[i].classList.contains("hideitem")) {
          languageListItems[i]?.classList.remove("hidesearch");
        }
      }
    } else {
      for (let i = 0; i < languageListItems.length; i++) {
        languageListItems[i]?.classList.remove("hidesearch");
        if (!languageListItems[i].innerText.toLowerCase().includes(searchTerm)) {
          languageListItems[i]?.classList.add("hidesearch");
        }
      }
    }
  }, SEARCH_DEBOUNCE_DELAY);
  languageSearchInput?.addEventListener("input", (event) => {
    debounceLanguageSearch(event);
  });

  function debounce(func, delay) {
    let debounceTimer;
    return function (...args) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => func.apply(this, args), delay);
    };
  }

  const currencyListItems = currencyList?.querySelectorAll(".singin-overlay-child-accordion-items");
  const debounceCurrencySearch = debounce((e) => {
    const searchTerm = e.target.value.toLowerCase();
    if (searchTerm == "") {
      for (let i = 0; i < currencyListItems.length; i++) {
        if (!currencyListItems[i].classList.contains("hideitem")) {
          currencyListItems[i]?.classList.remove("hidesearch");
        }
      }
    } else {
      for (let i = 0; i < currencyListItems.length; i++) {
        currencyListItems[i]?.classList.remove("hidesearch");
        if (!currencyListItems[i].innerText.toLowerCase().includes(searchTerm)) {
          currencyListItems[i]?.classList.add("hidesearch");
        }
      }
    }
  }, SEARCH_DEBOUNCE_DELAY);
  currencySearchInput?.addEventListener("input", (event) => {
    debounceCurrencySearch(event);
  });
  document.getElementById("seemoreLan")?.addEventListener("click", async () => {
    languageSearchInput?.parentElement?.classList.remove("hidden");
    languageSearchInput?.parentElement?.classList.add("searchInput");
    document.getElementById("seemoreLan")?.classList.add("hidden");
  });

  document.getElementById("seemoreCur")?.addEventListener("click", () => {
    currencySearchInput?.parentElement?.classList.remove("hidden");
    currencySearchInput?.parentElement?.classList.add("searchInput");
    document.getElementById("seemoreCur")?.classList.add("hidden");
  });
});
