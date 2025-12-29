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

// const TableOfContentsSvg = document.querySelector(".Table-of-contents-svg");
// TableOfContentsSvg?.addEventListener("click", (e) => {
//   // e.preventDefault();
//   e.target.closest(".Table-of-contents").classList.toggle("h-52");
//   e.target.classList.toggle("rotate-180");
// });

const TableOfContentsSvgContainer = document.querySelector(".Table-of-contents-svg-container");
TableOfContentsSvgContainer?.addEventListener("click", (e) => {
  // e.target.closest(".Table-of-contents").classList.toggle("h-52");
  // e.target.classList.toggle("rotate-180");
  e.preventDefault();
  const CommentSection = e.target.closest(".Table-of-contents");
  CommentSection?.classList.toggle("h-40");
  CommentSection?.classList.toggle("h-min");
  // CommentSection?.classList.toggle("min-h-20");
  // CommentSection?.classList.toggle("min-h-max");
  CommentSection?.querySelector("svg").classList.toggle("rotate-180");
});

// const CommentSectionSvg = document.querySelector(".Comment-section-svg");
// CommentSectionSvg?.addEventListener("click", (e) => {
//   e.target.closest(".Comment-section").classList.toggle("h-10");
//   e.target.classList.toggle("rotate-180");
// });
const CommentSectionSvgContainer = document.querySelector(".Comment-section-svg-container");
CommentSectionSvgContainer?.addEventListener("click", (e) => {
  // e.target.closest(".Comment-section").classList.toggle("h-10");
  // e.target.classList.toggle("rotate-180");
  e.preventDefault();
  const CommentSection = e.target.closest(".Comment-section");
  CommentSection?.classList.toggle("h-10");
  CommentSection?.querySelector("svg").classList.toggle("rotate-180");
});
// const ReferencesSectionSvg = document.querySelector(".References-section-svg");
// ReferencesSectionSvg?.addEventListener("click", (e) => {
//   e.preventDefault()
//   e.target.closest(".References-section").classList.toggle("h-10");
//   e.target.classList.toggle("rotate-180");
// });
const ReferencesSectionSvgContainer = document.querySelector(".References-section-svg-container");
ReferencesSectionSvgContainer?.addEventListener("click", (e) => {
  e.preventDefault();
  const ReferencesSection = e.target.closest(".References-section");
  ReferencesSection?.classList.toggle("h-10");
  ReferencesSection?.querySelector("svg").classList.toggle("rotate-180");
  // e.target.classList.toggle("rotate-180");
});

(() => {
  const progressBar = document.getElementById("progress-bar");

  // تابع برای محاسبه و تنظیم عرض نوار
  function updateProgress() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const scrollableHeight = scrollHeight - clientHeight;
    const progressPercent = (scrollTop / scrollableHeight) * 100;
    progressBar.style.width = `${Math.min(progressPercent, 100)}%`;
  }

  // استفاده از requestAnimationFrame برای بهینه‌سازی تعداد فراخوانی‌ها
  let isTicking = false;
  window.addEventListener("scroll", () => {
    if (!isTicking) {
      window.requestAnimationFrame(() => {
        updateProgress();
        isTicking = false;
      });
      isTicking = true;
    }
  });

  // حساب اولیه در صورتی که صفحه لود شده باشد
  window.addEventListener("load", updateProgress);
})();

document.getElementById("themeToggle").addEventListener("click", () => {
  const icon = document.getElementById("iconPath");
  const isDark = document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark");
  icon.setAttribute(
    "d",
    isDark
      ? "M12 4.354a7.646 7.646 0 1 1 0 15.292 7.646 7.646 0 0 1 0-15.292z" // خورشید
      : "M21.75 12.004c0 5.387-4.363 9.75-9.75 9.75a9.732 9.732 0 0 1-6.9-2.896c3.625-.132 6.58-3.176 6.58-6.854s-2.956-6.722-6.58-6.854A9.73 9.73 0 0 1 12 2.254c5.387 0 9.75 4.363 9.75 9.75z"
  ); // ماه
});

const ChangeProfilePictureModal = document.getElementById("ChangeProfilePictureModal");
ChangeProfilePictureModal?.addEventListener("click", (e) => {
  if (e.target.closest(".illustrations")) {
    //nothing
  } else if (e.target.closest(".FromComputer")) {
    //go to third page
    document.getElementById("ChangeProfilePictureModal").classList.add("hidden");
    document.getElementById("ShowProfilePictureModal").classList.add("hidden");
    document.getElementById("ChangeProfilePictureFromPCModal").classList.remove("hidden");
  } else if (e.target.nodeName == "IMG") {
    //click on pictures
  }
});
const ChangeProfilePictureFromPCModal = document.getElementById("ChangeProfilePictureFromPCModal");
ChangeProfilePictureFromPCModal?.addEventListener("click", (e) => {
  if (e.target.closest(".illustrations")) {
    //go to second page
    document.getElementById("ShowProfilePictureModal").classList.add("hidden");
    document.getElementById("ChangeProfilePictureFromPCModal").classList.add("hidden");
    document.getElementById("ChangeProfilePictureModal").classList.remove("hidden");
  } else if (e.target.closest(".FromComputer")) {
    //nothing
  } else if (e.target.nodeName == "IMG") {
    //click on pictures
  }
});

const blogItemsChangePictureSvg = document.getElementById("blogItemsChangePictureSvg");
blogItemsChangePictureSvg?.addEventListener("click", () => {
  const wrapper = blogItemsChangePictureSvg.closest(".toast_wrapper");
  wrapper.classList.toggle("lg:w-1/3");
  // wrapper.classList.toggle("lg:w-3/5");
  wrapper.classList.toggle("lg:w-[calc(100%-45rem)]");
  document.getElementById("ChangeProfilePictureModal").classList.toggle("hidden");
  document.getElementById("ShowProfilePictureModal").classList.toggle("hidden");
  document
    .getElementById("ProfileImageToast")
    ?.querySelector(".toast-back-btn")
    .classList.toggle("hidden");
  document
    .getElementById("ProfileImageToast")
    ?.querySelector(".toast-close-box")
    ?.parentElement.classList.toggle("hidden");
});

const ModalChangePicturefirstPageLogo = document.getElementById("ModalChangePicturefirstPageLogo");
ModalChangePicturefirstPageLogo?.addEventListener("click", () => {
  const wrapper = blogItemsChangePictureSvg.closest(".toast_wrapper");
  wrapper.classList.toggle("lg:w-1/3");
  // wrapper.classList.toggle("lg:w-3/5");
  wrapper.classList.toggle("lg:w-[calc(100%-45rem)]");
  document.getElementById("ChangeProfilePictureModal").classList.toggle("hidden");
  document.getElementById("ShowProfilePictureModal").classList.toggle("hidden");
  document
    .getElementById("ProfileImageToast")
    ?.querySelector(".toast-back-btn")
    .classList.toggle("hidden");
  document
    .getElementById("ProfileImageToast")
    ?.querySelector(".toast-close-box")
    ?.parentElement.classList.toggle("hidden");
});

const changePictureBackOptions = document.getElementById("changePictureBackOptions");
changePictureBackOptions?.addEventListener("click", () => {
  const wrapper = changePictureBackOptions.closest(".toast_wrapper");
  wrapper.classList.toggle("lg:w-1/3");
  // wrapper.classList.toggle("lg:w-3/5");
  wrapper.classList.toggle("lg:w-[calc(100%-45rem)]");
  // if(document.getElementById("ChangeProfilePictureModal").classList.contains("hidden")){
  document.getElementById("ChangeProfilePictureFromPCModal").classList.add("hidden");
  document.getElementById("ChangeProfilePictureModal").classList.add("hidden");
  document.getElementById("ShowProfilePictureModal").classList.remove("hidden");
  // }
  // document.getElementById("ChangeProfilePictureModal").classList.toggle("hidden");
  // document.getElementById("ShowProfilePictureModal").classList.toggle("hidden");
  document
    .getElementById("ProfileImageToast")
    ?.querySelector(".toast-back-btn")
    .classList.toggle("hidden");
  document
    .getElementById("ProfileImageToast")
    ?.querySelector(".toast-close-box")
    ?.parentElement.classList.toggle("hidden");

  // document.getElementById('ChangeProfilePictureModal').classList.toggle('hidden');
  // document.getElementById('ShowProfilePictureModal').classList.toggle('hidden');
  // document.getElementById('ProfileImageToast')?.querySelector('.toast-back-btn').classList.toggle('hidden');
  // document.getElementById('ProfileImageToast')?.querySelector('.toast-close-box').classList.toggle('hidden')
});

const changePictureCloseOptions = document.getElementById("changePictureCloseOptions");
changePictureCloseOptions?.addEventListener("click", (e) => {
  e.preventDefault();
  const ProfileImageToast = document.getElementById("ProfileImageToast");
  ProfileImageToast?.classList.remove("active");
});

// const changePicture3pointOptions = document.getElementById("changePicture3pointOptions");
// // changePicture3pointOptions?.addEventListener("click", (e) => {
// //   e.preventDefault();
// //   const next = e.target.nextElementSibling;
// //   if (next.classList.contains("h-0")) {
// //     next.classList.remove("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
// //     next.classList.add("h-auto", "w-auto");
// //   } else {
// //     next.classList.remove("h-auto", "w-auto");
// //     next.classList.add("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
// //   }
// // });
// const changePicture3pointOptionsFunction = (e) => {
//   e.preventDefault();
//   const next = e.target.nextElementSibling;
//   if (next.classList.contains("h-0")) {
//     next.classList.remove("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
//     next.classList.add("h-auto", "w-auto");
//   } else {
//     next.classList.remove("h-auto", "w-auto");
//     next.classList.add("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
//   }
// };
// changePicture3pointOptions?.addEventListener("mouseenter", changePicture3pointOptionsFunction);
// changePicture3pointOptions?.addEventListener("mouseleave", changePicture3pointOptionsFunction);

// const changePicture3pointOptionsSVG = document.getElementById("changePicture3pointOptionsSVG");
// // changePicture3pointOptionsSVG?.addEventListener("click", (e) => {
// //   e.preventDefault();
// //   const next = e.target.parentElement.nextElementSibling;
// //   if (next.classList.contains("h-0")) {
// //     next.classList.remove("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
// //     next.classList.add("h-auto", "w-auto");
// //   } else {
// //     next.classList.remove("h-auto", "w-auto");
// //     next.classList.add("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
// //   }
// // });
// const changePicture3pointOptionsSVGFunction = (e) => {
//   e.preventDefault();
//   const next = e.target.parentElement.nextElementSibling;
//   if (next.classList.contains("h-0")) {
//     next.classList.remove("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
//     next.classList.add("h-auto", "w-auto");
//   } else {
//     next.classList.remove("h-auto", "w-auto");
//     next.classList.add("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
//   }
// };
// changePicture3pointOptionsSVG?.addEventListener(
//   "mouseenter",
//   changePicture3pointOptionsSVGFunction
// );
// changePicture3pointOptionsSVG?.addEventListener(
//   "mouseleave",
//   changePicture3pointOptionsSVGFunction
// );
const changePicture3pointOptionsContainer = document.getElementById(
  "changePicture3pointOptionsContainer"
);
// changePicture3pointOptionsSVG?.addEventListener("click", (e) => {
//   e.preventDefault();
//   const next = e.target.parentElement.nextElementSibling;
//   if (next.classList.contains("h-0")) {
//     next.classList.remove("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
//     next.classList.add("h-auto", "w-auto");
//   } else {
//     next.classList.remove("h-auto", "w-auto");
//     next.classList.add("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
//   }
// });
const changePicture3pointOptionsContainerFunction = (e) => {
  e.preventDefault();
  console.log("changePicture3pointOptionsContainerFunction");
  const next = e.target.lastElementChild;
  console.log("next", next);
  if (next.classList.contains("h-0")) {
    next.classList.remove("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
    next.classList.add("h-auto", "w-auto");
  } else {
    next.classList.remove("h-auto", "w-auto");
    next.classList.add("h-0", "w-0", "max-h-0", "max-w-0", "opacity-0", "invisible");
  }
};
changePicture3pointOptionsContainer?.addEventListener(
  "mouseenter",
  changePicture3pointOptionsContainerFunction
);
changePicture3pointOptionsContainer?.addEventListener(
  "mouseleave",
  changePicture3pointOptionsContainerFunction
);

// //---------------------------------------------------------------------------------------
// const dropZone = document.getElementById("dropZone");
// const fileInput = document.getElementById("fileInput");
// const cameraButton = document.getElementById("cameraButton");
// const previewImage = document.getElementById("previewImage");
// const defaultIcon = document.getElementById("defaultIcon");

// // روی کلیک، دیالوگ انتخاب فایل باز بشه
// dropZone.addEventListener("click", () => {
//   fileInput.click();
// });

// // استایل حین Drag Over
// dropZone.addEventListener("dragover", (e) => {
//   e.preventDefault();
//   dropZone.classList.add("border-blue-500", "bg-blue-50");
// });

// dropZone.addEventListener("dragleave", () => {
//   dropZone.classList.remove("border-blue-500", "bg-blue-50");
// });

// // وقتی فایل رها شد
// dropZone.addEventListener("drop", (e) => {
//   e.preventDefault();
//   dropZone.classList.remove("border-blue-500", "bg-blue-50");
//   const file = e.dataTransfer.files[0];
//   handleFile(file);
// });

// // وقتی از طریق دیالوگ فایل انتخاب شد
// fileInput.addEventListener("change", () => {
//   handleFile(fileInput.files[0]);
// });

// // تابع عمومی برای نمایش پیش‌نمایش
// function handleFile(file) {
//   if (!file || !file.type.startsWith("image/")) return;
//   const reader = new FileReader();
//   reader.onload = (e) => {
//     previewImage.src = e.target.result;
//     previewImage.classList.remove("hidden");
//     defaultIcon.classList.add("hidden");
//   };
//   reader.readAsDataURL(file);
// }

// // ---- Camera Button ----
// cameraButton.addEventListener("click", async () => {
//   try {
//     const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//     const track = stream.getVideoTracks()[0];
//     const imageCapture = new ImageCapture(track);
//     const photo = await imageCapture.takePhoto();
//     const url = URL.createObjectURL(photo);

//     previewImage.src = url;
//     previewImage.classList.remove("hidden");
//     defaultIcon.classList.add("hidden");
//     track.stop();
//   } catch {
//     alert("Camera access denied or not available.");
//   }
// });

// عناصر DOM
const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const cameraButton = document.getElementById("cameraButton");
const previewImage = document.getElementById("previewImage");
const defaultIcon = document.getElementById("defaultIcon");
const previewContainer = document.getElementById("previewContainer");

let activeStream = null; // برای ذخیرهٔ MediaStream جاری
let activeVideo = null; // برای مرجع به ویدیو ساخته‌شده

// ---------- آپلود و درگ‌اندرآپ (بدون تغییر) ----------

dropZone.addEventListener("click", () => fileInput.click());

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("border-blue-500", "bg-blue-50");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("border-blue-500", "bg-blue-50");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("border-blue-500", "bg-blue-50");
  handleFile(e.dataTransfer.files[0]);
});

fileInput.addEventListener("change", () => {
  handleFile(fileInput.files[0]);
});

function handleFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  stopCamera(); // در صورت فعال بودن ویدیو، قطعش کن
  previewImage.src = URL.createObjectURL(file);
  previewImage.classList.remove("hidden");
  if (defaultIcon) defaultIcon.classList.add("hidden");
}

// ---------- ضبط عکس با دوربین و نمایش زنده ----------

cameraButton.addEventListener("click", async () => {
  // اگر قبلاً دوربین فعاله، قطعش کن
  if (activeStream) {
    stopCamera();
    return;
  }

  try {
    // درخواست دسترسی به دوربین
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    activeStream = stream;

    // ساخت عنصر <video> برای نمایش زنده
    const video = document.createElement("video");
    activeVideo = video;
    video.autoplay = true;
    video.playsInline = true;
    video.style.width = "100%";
    video.style.height = "100%";
    video.style.objectFit = "cover";
    video.classList.add("cursor-pointer");

    // جایگزینی آواتار پیش‌فرض / تصویر ثابت
    if (defaultIcon) defaultIcon.classList.add("hidden");
    previewImage.classList.add("hidden");
    previewContainer.appendChild(video);

    // ست کردن استریم روی ویدیو و پخش آن
    video.srcObject = stream;

    // وقتی کاربر روی ویدیو کلیک کرد: عکس بگیر
    video.addEventListener("click", () => {
      const track = stream.getVideoTracks()[0];
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // خروجی گرفتن به صورت data URL
      const dataURL = canvas.toDataURL("image/png");
      previewImage.src = dataURL;
      previewImage.classList.remove("hidden");

      // پاک کردن ویدیو و قطع استریم
      stopCamera();
    });
  } catch (err) {
    console.error(err);
    alert("دسترسی به دوربین ممکن نیست یا لغو شد.");
  }
});

// تابع کمکی برای قطع دوربین و پاکسازی DOM
function stopCamera() {
  if (activeVideo) {
    activeVideo.remove(); // حذف تگ <video>
    activeVideo = null;
  }
  if (activeStream) {
    activeStream.getTracks().forEach((t) => t.stop());
    activeStream = null;
  }
}

// const dropZone = document.getElementById("dropZone");
// const fileInput = document.getElementById("fileInput");
// const uploadButton = document.getElementById("uploadButton");
// const cameraButton = document.getElementById("cameraButton");
// const previewImage = document.getElementById("previewImage");
// const defaultIcon = document.getElementById("defaultIcon");

// // ---- Handle File Selection ----
// function handleFile(file) {
//   if (!file || !file.type.startsWith("image/")) return;
//   const reader = new FileReader();
//   reader.onload = (e) => {
//     previewImage.src = e.target.result;
//     previewImage.classList.remove("hidden");
//     defaultIcon.classList.add("hidden");
//   };
//   reader.readAsDataURL(file);
// }

// // ---- Drag & Drop ----
// dropZone.addEventListener("dragover", (e) => {
//   e.preventDefault();
//   dropZone.classList.add("dragover");
// });

// dropZone.addEventListener("dragleave", () => {
//   dropZone.classList.remove("dragover");
// });

// dropZone.addEventListener("drop", (e) => {
//   e.preventDefault();
//   dropZone.classList.remove("dragover");
//   const file = e.dataTransfer.files[0];
//   handleFile(file);
// });

// // ---- Upload Button ----
// uploadButton.addEventListener("click", () => fileInput.click());

// fileInput.addEventListener("change", () => {
//   handleFile(fileInput.files[0]);
// });

// // ---- Camera Button ----
// cameraButton.addEventListener("click", async () => {
//   try {
//     const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//     const track = stream.getVideoTracks()[0];
//     // // @ts-ignore
//     // const imageCapture = new ImageCapture(track);
//     /** @type {any} */
//     const imageCapture = new ImageCapture(track);
//     const photo = await imageCapture.takePhoto();

//     const url = URL.createObjectURL(photo);
//     previewImage.src = url;
//     previewImage.classList.remove("hidden");
//     defaultIcon.classList.add("hidden");

//     track.stop();
//   } catch (err) {
//     alert("Camera access denied or not available.");
//   }
// });
const toggleWrap = document.getElementById("ShowMoreAndShowLess");
const toggleWrapBtn = toggleWrap?.firstElementChild;
const ReadMoreBlogItemsContainer = document.querySelector(".Read-more-blog-items-container");
// toggleWrap?.addEventListener("click", () => {
//   ReadMoreBlogItemsContainer?.classList.toggle("max-h-96");
//   if (toggleWrap.firstElementChild.innerText == "Show more...") {
//     toggleWrap.firstElementChild.innerText == "Show less...";
//   } else {
//     toggleWrap.firstElementChild.innerText == "Show more...";
//   }
// });

toggleWrap.addEventListener("click", () => {
  // موقعیت دکمه قبل از تغییر
  const rectBefore = toggleWrapBtn.getBoundingClientRect();
  const scrollYBefore = window.scrollY;
  // toggle ارتفاع
  ReadMoreBlogItemsContainer.classList.toggle("max-h-96");
  // بعد از تغییر DOM و رندر
  requestAnimationFrame(() => {
    const rectAfter = toggleWrapBtn.getBoundingClientRect();
    const deltaY = rectAfter.top - rectBefore.top;
    window.scrollTo({
      top: scrollYBefore + deltaY,
      behavior: "smooth",
    });
  });
  // تصحیح متن دکمه
  if (toggleWrapBtn.innerText.trim() === "Show more...") {
    toggleWrapBtn.innerText = "Show less...";
  } else {
    toggleWrapBtn.innerText = "Show more...";
  }
});

// ReadMoreBlogItemsContainer.addEventListener('transitionend', (e) => {
//   if (e.propertyName === 'max-height') {
//     toggleWrapBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
//   }
// });
