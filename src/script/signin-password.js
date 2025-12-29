const PasswordInput = document.getElementById("login_PasswordInput");
const underInputWarning = document.getElementById("login_underInputWarning");
const showOrHiddenPass = document.getElementById("showOrHiddenPass");
const submitBTN = document.getElementById("submitBTN");
const alertChecks = document.querySelector(".alertChecks");
const QuickSignInBTN = document.getElementById("QuickSignInBTN");
const threeErrorToast = document.getElementById("threeErrorToast");
const countDownWarning = document.getElementById("countDownWarning");
const CountCodeWarning = document.getElementById("CountCodeWarning");
const TimerSecond = countDownWarning.innerText;
let timer;
let timerCount = 1;

let capsLockOn = false;
if (window.innerWidth > 960) {
  PasswordInput.focus();
}

async function supportsFingerprintOnly() {
  if (!window.PublicKeyCredential) {
    return false;
  }

  try {
    const hasPlatformAuth =
      await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    if (!hasPlatformAuth) return false;
    const cred = await navigator.credentials.create({
      publicKey: {
        challenge: new Uint8Array(32),
        rp: { name: "Test" },
        user: {
          id: new Uint8Array(16),
          name: "testuser",
          displayName: "Test User",
        },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required",
        },
        timeout: 60000,
      },
    });
    return !!cred;
  } catch (err) {
    return false;
  }
}

function updateStrengthClass(inputVal, box = document.querySelector(".weaknessBox")) {
  if (!box) return;
  const classes = ["white", "weak", "medium", "strong"];
  box.classList.remove(...classes);
  const len = (inputVal ?? "").length;
  const cls = len < 1 ? "white" : len < 5 ? "weak" : len < 8 ? "medium" : "strong";
  box.classList.add(cls);
}

const inputHandler = (event) => {
  let inputVal = PasswordInput?.value;
  const englishLetters = new RegExp(/^[A-Za-z0-9@_+./`\- ]+$/);
  if (!englishLetters.test(inputVal) && inputVal !== "") {
    alertChecks?.classList.remove("hidden");
    alertChecks?.classList.add("flex");
  } else {
    alertChecks?.classList.add("hidden");
    alertChecks?.classList.remove("flex");
    if (inputVal === "" && capsLockOn) {
      underInputWarning.innerHTML = "You're typing in CAPS";
    } else if (!inputVal) {
      underInputWarning.innerHTML = "";
    } else if (capsLockOn) {
      underInputWarning.innerHTML = "You're typing in CAPS";
    } else {
      underInputWarning.innerHTML = " ";
    }
  }
  updateStrengthClass(inputVal);
};

document.addEventListener("keydown", function (event) {
  capsLockOn = event.getModifierState("CapsLock");
  inputHandler();
});

PasswordInput?.addEventListener("input", inputHandler);
showOrHiddenPass?.addEventListener("click", () => {
  if (showOrHiddenPass?.firstElementChild?.classList.contains("hidden")) {
    showOrHiddenPass?.firstElementChild?.classList.remove("hidden");
    showOrHiddenPass?.lastElementChild?.classList.add("hidden");
    PasswordInput.type = "text";
  } else {
    showOrHiddenPass?.firstElementChild?.classList.add("hidden");
    showOrHiddenPass?.lastElementChild?.classList.remove("hidden");
    PasswordInput.type = "password";
  }
});

QuickSignInBTN?.addEventListener("click", () => {
  supportsFingerprintOnly().then((supported) => {
    if (supported) {
      console.log("✅ دستگاه از ورود با اثر انگشت پشتیبانی می‌کند");
    } else {
      console.log("❌ دستگاه پشتیبانی نمی‌کند");
    }
  });
});

const wrongPasswordCountdownHandler = () => {
  if (timerCount == 3) {
    threeErrorToast?.classList.toggle("active");
  } else if (timerCount >= 5) {
    submitBTN.disabled = true;
    PasswordInput.disabled = true;
    submitBTN?.removeEventListener("click", submitBTNclickHandler);
    submitBTN?.classList.add("disabled");
    PasswordInput?.classList.add("disabled");
    PasswordInput?.parentElement?.classList.add("disabled");
    CountCodeWarning?.classList.remove("hidden");
    underInputWarning.innerHTML = " ";
    countDownWarningHandler();
  }
  timerCount++;
};

const countDownWarningHandler = () => {
  countDownWarning?.classList.remove("hidden");
  timer = null;
  timer = setInterval(() => {
    remaningCountDownWarningtimeHandler();
  }, 1000);
};

const submitBTNclickHandler = (e) => {
  e.preventDefault();
  const input = PasswordInput.value.trim();
  // الگوی regex برای پسورد (حداقل 8 کاراکتر، شامل حروف بزرگ، کوچک، عدد و کاراکتر خاص)
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (passwordRegex.test(input) && !!input) {
    underInputWarning.innerHTML = " ";
    console.log("this password can be send to backend");
    submitBTN.classList.add("hidden");
  } else {
    wrongPasswordCountdownHandler();
    if (timerCount >= 5) return;
    if (capsLockOn && !input) {
      underInputWarning.innerHTML = "Kindly enter your password & You're typing in CAPS";
    } else if (!input) {
      underInputWarning.innerHTML = "Kindly enter your password";
    } else if (capsLockOn) {
      underInputWarning.innerHTML = "You're typing in CAPS";
    }
  }
};

submitBTN?.addEventListener("click", submitBTNclickHandler);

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
    clearInterval(timer);
    timer = null;
    countDownWarning.innerText = TimerSecond;
    countDownWarning.classList.add("hidden");
    CountCodeWarning?.classList.add("hidden");

    submitBTN.disabled = false;
    PasswordInput.disabled = false;
    PasswordInput.value = "";
    updateStrengthClass(PasswordInput.value);
    submitBTN?.addEventListener("click", submitBTNclickHandler);
    submitBTN?.classList.remove("disabled");
    PasswordInput?.classList.remove("disabled");
    PasswordInput?.parentElement?.classList.remove("disabled");
    timerCount = 1;
  }
}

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
  }
});
