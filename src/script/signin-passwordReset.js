const passwordInput = document.getElementById("login_passwordInput");
const RePasswordInput = document.getElementById("login_RePasswordInput");
const showOrHiddenPass = document.getElementById("showOrHiddenPass");
const showOrHiddenRePass = document.getElementById("showOrHiddenRePass");
const alertChecks = document.querySelectorAll(".alertChecks");
const alertChecksItemsPass = alertChecks?.[0]?.querySelectorAll(".alertChecksItems");
const alertChecksItemsRePass = alertChecks?.[1]?.querySelectorAll(".alertChecksItems");
const underInputWarning = document.getElementById("login_underInputWarning");
const underInputWarningRepeat = document.getElementById("login_underInputWarningRepeat");
const weaknessBoxs = document.querySelectorAll(".weaknessBox");
const submitBTN = document.getElementById("submitBTN");
const SuggestPasswordBox = document.getElementById("SuggestPasswordBox");
let capsLockOn = false;
const upperCaseContainerPass = alertChecksItemsPass?.[0];
const lowerCaseContainerPass = alertChecksItemsPass?.[1];
const numberContainerPass = alertChecksItemsPass?.[2];
const specialChatContainerPass = alertChecksItemsPass?.[3];
const switchToEnContainerPass = alertChecksItemsPass?.[4];

let createPassCont = 0;
let timer;

const ShowSuggestPasswordBox = () => {
  SuggestPasswordBox?.classList.remove("hidden");
  SuggestPasswordBox?.classList.add("flex");
};
const closeSuggestPasswordBox = async () => {
  SuggestPasswordBox?.classList.add("hidden");
  SuggestPasswordBox?.classList.remove("flex");
};

SuggestPasswordBox.addEventListener("mousedown", function () {
  const password = generatePassword();
  passwordInput.value = password;
  RePasswordInput.value = password;
  if (createPassCont >= 1) {
    createPassCont++;
  }
});

function updateStrengthClass(inputVal, box = document.querySelector(".weaknessBox")) {
  if (!box) return;
  const classes = ["white", "weak", "medium", "strong"];
  box.classList.remove(...classes);
  const len = (inputVal ?? "").length;
  const cls = len < 1 ? "white" : len < 5 ? "weak" : len < 8 ? "medium" : "strong";
  box.classList.add(cls);
}
function updateStrengthClassRePass(inputVal, box = document.querySelector(".weaknessBox")) {
  if (!box) return;
  const classes = ["white", "weak", "medium", "strong"];
  box.classList.remove(...classes);
  const len = (inputVal ?? "").length;
  const cls = len < 1 ? "white" : passwordInput.value === inputVal ? "strong" : "white";
  box.classList.add(cls);
}
const passwordInputHandler = (event) => {
  if (createPassCont > 1) {
    createPassCont++;
    closeSuggestPasswordBox();
  }
  let inputVal = passwordInput?.value;
  if (inputVal.length) {
    const hasUpperCase = /[A-Z]/.test(inputVal);
    const hasLowerCase = /[a-z]/.test(inputVal);
    const hasspecialChar = /[@_+./`\- ]/.test(inputVal);
    const hasNumber = /\d/.test(inputVal);
    const isEnglishLetters = new RegExp(/^[A-Za-z0-9@_+./`\- ]+$/).test(inputVal);
    if (hasUpperCase) {
      upperCaseContainerPass?.classList.add("mark");
    } else {
      upperCaseContainerPass?.classList.remove("mark");
    }
    if (hasLowerCase) {
      lowerCaseContainerPass?.classList.add("mark");
    } else {
      lowerCaseContainerPass?.classList.remove("mark");
    }
    if (hasNumber) {
      numberContainerPass?.classList.add("mark");
    } else {
      numberContainerPass?.classList.remove("mark");
    }
    if (hasspecialChar) {
      specialChatContainerPass?.classList.add("mark");
    } else {
      specialChatContainerPass?.classList.remove("mark");
    }
    if (isEnglishLetters) {
      switchToEnContainerPass?.classList.add("mark");
    } else {
      switchToEnContainerPass?.classList.remove("mark");
    }
    if (hasNumber && hasUpperCase && hasLowerCase && hasspecialChar && isEnglishLetters) {
      alertChecks?.[0]?.classList.add("hidden");
      alertChecks?.[0]?.classList.remove("flex");
    } else {
      alertChecks?.[0]?.classList.remove("hidden");
      alertChecks?.[0]?.classList.add("flex");
    }
  } else {
  }

  updateStrengthClass(inputVal, weaknessBoxs[0]);
};
function RePasswordInputHandler() {
  if (RePasswordInput.value == passwordInput.value) {
    alertChecks?.[1]?.classList.add("hidden");
    alertChecks?.[1]?.classList.remove("flex");
  } else {
    alertChecks?.[1]?.classList.remove("hidden");
    alertChecks?.[1]?.classList.add("flex");
  }
  updateStrengthClassRePass(RePasswordInput.value, weaknessBoxs[1]);
}

document.addEventListener("keydown", function (event) {
  capsLockOn = event.getModifierState("CapsLock");
  if (capsLockOn) {
    underInputWarning.innerHTML = "You're typing in CAPS";
  } else {
    underInputWarning.innerHTML = " ";
  }
});

passwordInput?.addEventListener("input", passwordInputHandler);

RePasswordInput?.addEventListener("input", RePasswordInputHandler);
showOrHiddenPass?.addEventListener("click", () => {
  if (showOrHiddenPass.firstElementChild.classList.contains("hidden")) {
    showOrHiddenPass.firstElementChild.classList.remove("hidden");
    showOrHiddenPass.lastElementChild.classList.add("hidden");
    passwordInput.type = "text";

    showOrHiddenRePass.firstElementChild.classList.remove("hidden");
    showOrHiddenRePass.lastElementChild.classList.add("hidden");
    RePasswordInput.type = "text";
  } else {
    showOrHiddenPass.firstElementChild.classList.add("hidden");
    showOrHiddenPass.lastElementChild.classList.remove("hidden");
    passwordInput.type = "password";

    showOrHiddenRePass.firstElementChild.classList.add("hidden");
    showOrHiddenRePass.lastElementChild.classList.remove("hidden");
    RePasswordInput.type = "password";
  }
});
showOrHiddenRePass?.addEventListener("click", () => {
  if (showOrHiddenRePass.firstElementChild.classList.contains("hidden")) {
    showOrHiddenRePass.firstElementChild.classList.remove("hidden");
    showOrHiddenRePass.lastElementChild.classList.add("hidden");
    RePasswordInput.type = "text";

    showOrHiddenPass.firstElementChild.classList.remove("hidden");
    showOrHiddenPass.lastElementChild.classList.add("hidden");
    passwordInput.type = "text";
  } else {
    showOrHiddenRePass.firstElementChild.classList.add("hidden");
    showOrHiddenRePass.lastElementChild.classList.remove("hidden");
    RePasswordInput.type = "password";

    showOrHiddenPass.firstElementChild.classList.add("hidden");
    showOrHiddenPass.lastElementChild.classList.remove("hidden");
    passwordInput.type = "password";
  }
});

const inputHandler = (input, reInput) => {
  let inputVal = input?.value.trim();
  const englishLetters = new RegExp(/^[A-Za-z0-9@_+./`\- ]+$/);
  if (!englishLetters.test(inputVal) && inputVal.trim() !== "") {
  } else {
    if (inputVal.trim() === "" && capsLockOn) {
      reInput.innerHTML = "You're typing in CAPS";
    } else if (!inputVal.trim()) {
      reInput.innerHTML = "";
    } else if (capsLockOn) {
      reInput.innerHTML = "You're typing in CAPS";
    } else {
      reInput.innerHTML = " ";
    }
  }
};

RePasswordInput?.addEventListener("input", () => {
  inputHandler(RePasswordInput, underInputWarningRepeat);
});
passwordInput?.addEventListener("input", () => {
  inputHandler(passwordInput, underInputWarning);
});
passwordInput?.addEventListener("blur", async (e) => {
  alertChecks?.[0]?.classList.add("hidden");
  alertChecks?.[0]?.classList.remove("flex");
  passwordInput.parentElement.classList.remove("active");
  await closeSuggestPasswordBox();
});
RePasswordInput?.addEventListener("blur", (e) => {
  alertChecks?.[1]?.classList.add("hidden");
  alertChecks?.[1]?.classList.remove("flex");
  e.target.parentElement.classList.remove("active");
});

submitBTN?.addEventListener("click", (e) => {
  e.preventDefault();
  const input = passwordInput.value.trim();
  const Reinput = RePasswordInput.value.trim();
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (input !== Reinput) {
    underInputWarningRepeat.innerHTML = "Your password and confirmation must be identical.";
  } else {
    underInputWarningRepeat.innerHTML = "";
  }
  if (passwordRegex.test(input) && input == Reinput) {
    underInputWarning.innerHTML = " ";
  } else if (capsLockOn) {
    underInputWarning.innerHTML = "Valid password required & You're typing in CAPS";
  } else {
    underInputWarning.innerHTML = "Valid password required";
  }
});

passwordInput?.addEventListener("focus", (e) => {
  passwordInput.parentElement.classList.add("active");
  if (createPassCont == 0) {
    ShowSuggestPasswordBox();
    createPassCont++;
  }
});
RePasswordInput?.addEventListener("focus", (e) => {
  e.target.parentElement.classList.add("active");
});

function generatePassword(options = {}) {
  const {
    minLength = 8,
    maxLength = 12,
    requireUpper = true,
    requireLower = true,
    requireNumber = true,
    requireSymbol = true,
  } = options;

  if (minLength < 1 || maxLength < minLength) {
    throw new Error("طول نامعتبر است");
  }

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()-_=+[]{};:,.<>?/~`|\\";

  let allChars = "";
  if (requireUpper) allChars += upper;
  if (requireLower) allChars += lower;
  if (requireNumber) allChars += numbers;
  if (requireSymbol) allChars += symbols;

  if (!allChars) {
    throw new Error("هیچ مجموعه کاراکتری برای تولید رمز تعریف نشده است");
  }

  const length = Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength;

  const passwordChars = [];

  if (requireUpper) passwordChars.push(upper[Math.floor(Math.random() * upper.length)]);
  if (requireLower) passwordChars.push(lower[Math.floor(Math.random() * lower.length)]);
  if (requireNumber) passwordChars.push(numbers[Math.floor(Math.random() * numbers.length)]);
  if (requireSymbol) passwordChars.push(symbols[Math.floor(Math.random() * symbols.length)]);

  while (passwordChars.length < length) {
    const idx = Math.floor(Math.random() * allChars.length);
    passwordChars.push(allChars[idx]);
  }

  for (let i = passwordChars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
  }

  return passwordChars.join("");
}

window.addEventListener("load", () => {
  createPassCont--;
  passwordInput?.focus();
  createPassCont++;
  timer = setTimeout(() => {
    if (createPassCont === 0) {
      ShowSuggestPasswordBox();
      createPassCont++;
      createPassCont++;
    }
  }, 4000);
});
