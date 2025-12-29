const verifyContainer = document.getElementById("verifycode");
const submitcode = document.getElementById("submitcode");
const remaningtime = document.getElementById("remaningtime");
const resendCode = document.getElementById("resendCode");
const warningEmpty = document.getElementById("warningEmpty");
let timer;
let timerCount = 1;
if (window.innerWidth > 960) {
  verifyContainer?.firstElementChild?.focus();
}
// verifyContainer.focus();
// verifyContainer.addEventListener("click", () => {
//     let text = verifyContainer.innerText.trim();
//     verifyContainer.children[text.length].focus();
// });
function focusHandler() {
  const verifyContainer = document.getElementById("verifycode");
  const [firstCH, secondCH, thirdCH, fourthCH] = Array.from(verifyContainer?.children);
  [...verifyContainer.children].forEach((item) => item.classList.remove("active"));
  if (!firstCH.value && firstCH.value !== "0") {
    firstCH.focus();
    firstCH.classList.add("active");
  } else if (!secondCH.value && secondCH.value !== "0") {
    secondCH.focus();
    secondCH.classList.add("active");
  } else if (!thirdCH.value && thirdCH.value !== "0") {
    thirdCH.focus();
    thirdCH.classList.add("active");
  } else {
    fourthCH.focus();
    fourthCH.classList.add("active");
  }
}
verifyContainer?.addEventListener("click", (e) => {
  focusHandler();
});
verifyContainer?.addEventListener("keydown", (e) => {
  if (e.key == "Backspace" || e.key == "Delete") {
    if (!e.target.value && e.target.previousElementSibling) {
      e.target.previousElementSibling.classList.add("active");
      e.target.classList.remove("active");
      e.target.previousElementSibling.focus();
    } else {
      e.target.value = "";
    }
  }
});
[...verifyContainer.children].forEach((item) => {
  item.addEventListener("input", (e) => {
    // if (timer) {
    //   return;
    // }
    const key = e.target.value.trim();
    if (key !== "") {
      if (item.nextElementSibling) {
        // item.nextElementSibling.value = "";
        item.nextElementSibling.classList.add("active");
        item.classList.remove("active");
        item.nextElementSibling.focus();
      }
    }
  });
});
// verifyContainer.addEventListener("keydown", (e) => {
//   if (timer) {
//     return;
//   }
//   focusHandler();
//   focusHandler();
//   // let text = verifyContainer.innerText.trim().replace(/\n/g, "");
//   //   console.log([...verifyContainer.children]);
//   //   let len = Array(verifyContainer.children).filter((item) => item.value || item.value == "0");
//   //   let len = [...verifyContainer.children].filter((item) => item.value);
//   //   let len = "";
//   //   [...verifyContainer.children].forEach((item) => (len += item.value));
//   //   console.log("len", len);
//   //   const key = e.key;
//   //   const regex = /^[a-zA-Z0-9]$/;
//   //   if (!regex.test(key) && key !== "Backspace" && key !== "Delete") {
//   //     return;
//   //   }
//   //   if (key == "Backspace" || key == "Delete") {
//   //     if (len.length > 0) {
//   //       //   verifyContainer.children[text.length - 1].innerText = "";
//   //       //   verifyContainer.children[len.length - 1].value = "";
//   //       //   verifyContainer.children[len.length - 1].classList.add("active");
//   //       //   verifyContainer.children[len.length - 1].focus();
//   //       if (len.length < 4) {
//   //         // verifyContainer.children[len.length].classList.remove("active");
//   //       }
//   //     }
//   //   } else {
//   //     if (len.length < 4) {
//   //       //   verifyContainer.children[text.length].innerText = e.key;
//   //       //   verifyContainer.children[len.length].value = e.key;

//   //       //   verifyContainer.children[len.length].classList.remove("active");
//   //       if (len.length < 3) {
//   //         // verifyContainer.children[len.length + 1].classList.add("active");
//   //         // verifyContainer.children[len.length + 1].focus();
//   //       }
//   //     }
//   //   }
// });

// verifyContainer.addEventListener("keydown", (e) => {
//   if (timer) {
//     return;
//   }
//   let text = verifyContainer.innerText.trim().replace(/\n/g, "");
//   console.log(text);
//   const key = e.key;
//   const regex = /^[a-zA-Z0-9]$/;
//   if (!regex.test(key) && key !== "Backspace" && key !== "Delete") {
//     return;
//   }
//   if (key == "Backspace" || key == "Delete") {
//     if (text.length > 0) {
//       //   verifyContainer.children[text.length - 1].innerText = "";
//       verifyContainer.children[text.length - 1].value = "";
//       verifyContainer.children[text.length - 1].classList.add("active");
//       verifyContainer.children[text.length - 1].focus();
//       if (text.length < 4) {
//         verifyContainer.children[text.length].classList.remove("active");
//       }
//     }
//   } else {
//     if (text.length < 4) {
//       //   verifyContainer.children[text.length].innerText = e.key;
//       verifyContainer.children[text.length].value = e.key;
//       verifyContainer.children[text.length].classList.remove("active");
//       if (text.length < 3) {
//         verifyContainer.children[text.length + 1].classList.add("active");
//         verifyContainer.children[text.length + 1].focus();
//       }
//     }
//   }
// });

function remaningtimeHandler() {
  let min = Number(remaningtime.innerText.split(":")[0]);
  let sec = Number(remaningtime.innerText.split(":")[1]);
  if (min >= 0 && sec > 0) {
    sec--;
    remaningtime.innerText = `${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`;
  } else if (min > 0 && sec == 0) {
    min--;
    sec = 59;
    remaningtime.innerText = `${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`;
  } else {
    remaningtime.innerText = `00:20`;
    remaningtime?.parentElement.classList.add("hidden");
    resendCode?.classList.remove("hidden");
    submitcode?.firstElementChild?.classList.remove("active");
    clearInterval(timer);
    timer = null;
  }
}
submitcode?.addEventListener("click", () => {
  // if (timer) {
  //   return;
  // }
  //   let text = verifyContainer.innerText.trim().replace(/\n/g, "");
  let text = verifyContainer?.lastElementChild.value;
  //   if (text.length < 4) {
  if (!text) {
    warningEmpty?.classList.remove("hidden");
    if (!remaningtime.parentElement.classList.contains("hidden")) {
      remaningtime?.parentElement?.classList.add("hidden");
    }
    if (!resendCode.classList.contains("hidden")) {
      resendCode?.classList.add("hidden");
    }
    return;
  }
  if (timer) {
    clearInterval(timer);
    timer = null;
  }

  // remaningtime.parentElement.classList.remove("hidden");
  // if (!warningEmpty.classList.contains("hidden")) {
  //   warningEmpty.classList.add("hidden");
  // }
  // if (!resendCode.classList.contains("hidden")) {
  //   resendCode.classList.add("hidden");
  // }
  submitcode?.firstElementChild?.classList.add("active");
  remaningtime?.parentElement?.classList.add("active");
  resendCode?.classList.add("active");
  warningEmpty?.classList.add("hidden");
  // submitcode.firstElementChild.classList.add("active");

  // timer = setInterval(() => {
  //   remaningtimeHandler();
  // }, 1000);
});
window.addEventListener("load", () => {
  timer = setInterval(() => {
    remaningtimeHandler();
  }, 1000);
});

resendCode?.addEventListener("click", () => {
  if (timerCount < 3) {
    timerCount++;
    remaningtime.innerText = `00:08`;
    remaningtime?.parentElement?.classList.remove("hidden");
    resendCode?.classList.add("hidden");
    // submitcode.firstElementChild.classList.remove("active");
    // clearInterval(timer);
    timer = setInterval(() => {
      remaningtimeHandler();
    }, 1000);
  } else {
    remaningtime?.parentElement?.classList.add("hidden");
    resendCode?.classList.add("hidden");
    document.getElementById("CountCodeWarning")?.classList.remove("hidden");
  }
});
