const verifyContainer = document.getElementById("verifycode");
const verifyInputs = verifyContainer.querySelectorAll("input");
const submitcode = document.getElementById("submitcode");
const remaningtime = document.getElementById("remaningtime");
const remaningtimeLabel = document.getElementById("remaningtimeLabel");
const resendCode = document.getElementById("resendCode");
const resendCodeLabel = document.getElementById("resendCodeLabel");
const warningEmpty = document.getElementById("warningEmpty");
const threeErrorToast = document.getElementById("threeErrorToast");
const countDownWarning = document.getElementById("countDownWarning");

let timer;
let timerCount = 1;
const TimerSecond = remaningtime.innerText;
const numberLetters = new RegExp(/^[0-9]+$/);
if (window.innerWidth > 960) {
  verifyContainer.firstElementChild.focus();
}

function focusHandler() {
  const verifyContainer = document.getElementById("verifycode");
  const inputs = Array.from(verifyContainer.querySelectorAll("input"));
  inputs.forEach((i) => i.classList.remove("active"));
  const firstEmpty = inputs.find((i) => !i.value && i.value !== "0");
  const target = firstEmpty ?? inputs[inputs.length - 1];
  if (target) {
    target.focus();
    target.classList.add("active");
  }
}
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
    remaningtime.innerText = TimerSecond;
    remaningtime.classList.add("hidden");
    remaningtimeLabel.classList.add("hidden");
    resendCode.classList.remove("hidden");
    resendCodeLabel.classList.remove("hidden");
    clearInterval(timer);
    timer = null;
  }
}

verifyContainer.addEventListener("click", focusHandler);
verifyContainer.addEventListener("keydown", (e) => {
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
    const key = e.target.value.trim();
    if (!numberLetters.test(key)) {
      e.target.value = "";
      return;
    }
    if (key !== "") {
      if (item.nextElementSibling) {
        item.nextElementSibling.classList.add("active");
        item.classList.remove("active");
        item.nextElementSibling.focus();
      }
    }
  });
});

const submitcodeclickHandler = (e) => {
  e.preventDefault();
  const inputs = Array.from(verifyContainer.querySelectorAll("input[type='text']"));
  const numbers = inputs
    .map((i) => {
      const v = i.value.trim();
      return v === "" ? NaN : Number(v);
    })
    .join("");

  let lastCharacter = verifyContainer.lastElementChild.value;
  if (!lastCharacter) {
    warningEmpty.classList.remove("hidden");
    setTimeout(() => {
      warningEmpty.classList.add("hidden");
    }, 3000);
    return;
  }
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  warningEmpty.classList.add("hidden");
  console.log("send numbers to server", numbers);
};
submitcode.addEventListener("click", submitcodeclickHandler);
window.addEventListener("load", () => {
  timer = setInterval(() => {
    remaningtimeHandler();
  }, 1000);
});
resendCode.addEventListener("click", () => {
  if (timerCount < 5 && timerCount !== 3) {
    timerCount++;
    remaningtime.innerText = TimerSecond;
    remaningtime.classList.remove("hidden");
    remaningtimeLabel.classList.remove("hidden");
    resendCode.classList.add("hidden");
    resendCodeLabel.classList.add("hidden");
    timer = setInterval(() => {
      remaningtimeHandler();
    }, 1000);
  } else if (timerCount == 3) {
    timerCount++;
    remaningtime.innerText = TimerSecond;
    remaningtime.classList.remove("hidden");
    remaningtimeLabel.classList.remove("hidden");
    resendCode.classList.add("hidden");
    resendCodeLabel.classList.add("hidden");
    threeErrorToast?.classList.toggle("active");
  } else if (timerCount >= 5) {
    remaningtime.classList.add("hidden");
    remaningtimeLabel.classList.add("hidden");
    resendCode.classList.add("hidden");
    resendCodeLabel.classList.add("hidden");
    document.getElementById("CountCodeWarning").classList.remove("hidden");
    document.getElementById("dontForget").classList.add("hidden");
    submitcode.disabled = true;
    submitcode.removeEventListener("click", submitcodeclickHandler);
    verifyContainer.removeEventListener("click", focusHandler);
    verifyInputs.forEach((input) => {
      input.classList.remove("active");
      input.disabled = true;
    });
    countDownWarningHandler();
  }
});
threeErrorToast?.addEventListener("click", (e) => {
  const tar = e.target.classList;
  if (
    tar.contains("toast_container") ||
    tar.contains("close-btn") ||
    tar.contains("toast-close-box")
  ) {
    threeErrorToast?.classList.remove("active");
  } else if (tar.contains("threeErrorToastClose")) {
    threeErrorToast?.classList.remove("active");
    timer = setInterval(() => {
      remaningtimeHandler();
    }, 1000);
  }
});

const countDownWarningHandler = () => {
  countDownWarning?.classList.remove("hidden");
  timer = null;
  timer = setInterval(() => {
    remaningCountDownWarningtimeHandler();
  }, 1000);
};

function remaningCountDownWarningtimeHandler() {
  let min = Number(countDownWarning.innerText.split(":")[0]);
  let sec = Number(countDownWarning.innerText.split(":")[1]);
  if (min >= 0 && sec > 0) {
    sec--;
    countDownWarning.innerText = `${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`;
  } else if (min > 0 && sec == 0) {
    min--;
    sec = 59;
    countDownWarning.innerText = `${min < 10 ? "0" + min : min}:${sec < 10 ? "0" + sec : sec}`;
  } else {
    countDownWarning.innerText = TimerSecond;
    countDownWarning.classList.add("hidden");
    clearInterval(timer);
    timer = null;
  }
}

(async () => {
  if ("OTPCredential" in window) {
    try {
      const ac = new AbortController();
      setTimeout(() => ac.abort(), 60000);
      const cred = await navigator.credentials.get({
        otp: { transport: ["sms"] },
        signal: ac.signal,
      });
      const code = (cred.code || "").trim();
      [...verifyInputs].forEach((input, i) => {
        input.value = code.charAt(i) || "";
      });
      submitcode.click();
    } catch (err) {
      console.log("WebOTP failed or timed out", err);
    }
  } else {
    console.log("WebOTP not supported; use manual entry");
  }
})();
