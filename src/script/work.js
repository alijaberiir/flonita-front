// import "./noncritical.js";
// import Swiper from "swiper/bundle";
// const swiperFooter = new Swiper(".certified-slider-mini3", {
//   loop: true,
//   autoplay: {
//     delay: 2000, // فاصله زمانی بین تغییر اسلایدها به میلی‌ثانیه
//     disableOnInteraction: false, // پس از تعامل، حرکت خودکار ادامه خواهد یافت
//   },
//   speed: 1000,
//   slidesPerView: 2,
//   spaceBetween: 30,
// });
const fileinputContainer = document.getElementById("fileinputContainer");
const fileInput = document.getElementById("fileInput");
fileinputContainer?.addEventListener("click", function () {
  fileInput.click();
});
fileInput?.addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (file) {
    // const fileInfo = `
    //   <p><strong>نام فایل:</strong> ${file.name}</p>
    //   <p><strong>اندازه فایل:</strong> ${(file.size / 1024).toFixed(2)} KB</p>
    //   <p><strong>نوع فایل:</strong> ${file.type || "نامشخص"}</p>
    // `;
    // document.getElementById("fileInfo").innerHTML = fileInfo;
    fileinputContainer.lastElementChild.innerHTML = file.name;
  } else {
    fileinputContainer.lastElementChild.innerHTML = "no file selected";
  }
});

const workForm = document?.getElementById("workForm");
const workFormInputs = workForm?.querySelectorAll("input");
const workFormTextarea = workForm?.querySelector("textarea");
const WorkLoginToast = document.getElementById("WorkLoginToast");
const AdditionalInformationToast = document.getElementById("AdditionalInformationToast");
const singinOoverlayContainer = document.getElementById("signin-overlay-container");

//for show login modal because client not login
fileinputContainer?.addEventListener("click", function () {
  WorkLoginToast?.classList.add("active");
  fileinputContainer.blur();
});
workFormTextarea?.addEventListener("click", () => {
  WorkLoginToast?.classList.add("active");
  workFormTextarea.blur();
});
workFormInputs?.forEach((input) => {
  input.addEventListener("click", (e) => {
    WorkLoginToast?.classList.add("active");
    input.blur();
  });
});
// workForm?.addEventListener("click", (e) => {
//   console.log(e);
//   if (e.target.closest("#AdditionalInformationSvg")) {
//     // if (e.target.closest("#AdditionalInformationSvg").id == "AdditionalInformationSvg") {
//     // AdditionalInformationToast?.classList.add("active");
//   } else {
//     WorkLoginToast?.classList.add("active");
//   }
//   // WorkLoginToast?.classList.add("active");
//   workForm.blur();
// });
// emailToast?.classList.add("active");
function WorkLoginToastHandler() {
  WorkLoginToast?.classList.remove("active");
  singinOoverlayContainer?.classList.add("active");
  singinOoverlayContainer?.classList.add("activeAnimation");
  singinOoverlayContainer?.classList.add("activeAnimation-singin-overlay-box");
}
WorkLoginToast?.addEventListener("click", (e) => {
  const tar = e.target.classList;
  if (
    tar.contains("toast_container") ||
    tar.contains("close-btn") ||
    tar.contains("toast-close-box")
  ) {
    WorkLoginToastHandler();
  }
});
function AdditionalInformationHandler() {
  AdditionalInformationToast?.classList.remove("active");
  singinOoverlayContainer?.classList.add("active");
  singinOoverlayContainer?.classList.add("activeAnimation");
  singinOoverlayContainer?.classList.add("activeAnimation-singin-overlay-box");
}
AdditionalInformationToast?.addEventListener("click", (e) => {
  const tar = e.target.classList;
  if (
    tar.contains("toast_container") ||
    tar.contains("close-btn") ||
    tar.contains("toast-close-box")
  ) {
    AdditionalInformationHandler();
  }
});
