const phoneOrEmailInput = document.getElementById("login_phoneOrEmailInput");
const underInputWarning = document.getElementById("login_underInputWarning");
const alertChecks = document.querySelector(".alertChecks");
const alertChecksItems = document.querySelectorAll(".alertChecksItems");
const QuickSignInBTN = document.getElementById("QuickSignInBTN");
let capsLockOn = false;
if (window.innerWidth > 960) {
  phoneOrEmailInput.focus();
}
document.addEventListener("keydown", function (event) {
  capsLockOn = event.getModifierState("CapsLock");
  inputHandler();
});

const inputHandler = (event) => {
  let inputVal = phoneOrEmailInput?.value.trim();
  const englishLetters = new RegExp(/^[A-Za-z0-9@_+./`\- ]+$/);
  if (!englishLetters.test(inputVal) && inputVal.trim() !== "") {
    alertChecksItems[1]?.classList.remove("mark");
  } else {
    alertChecksItems[1]?.classList.add("mark");
    if (inputVal.trim() === "" && capsLockOn) {
      underInputWarning.innerHTML = "You're typing in CAPS";
    } else if (!inputVal.trim()) {
      underInputWarning.innerHTML = "";
    } else if (capsLockOn) {
      underInputWarning.innerHTML = "You're typing in CAPS";
    } else {
      underInputWarning.innerHTML = " ";
    }
  }
};
phoneOrEmailInput?.addEventListener("input", inputHandler);
phoneOrEmailInput?.addEventListener("input", () => {
  alertChecks?.classList.remove("hidden");
  alertChecks?.classList.add("flex");
});
phoneOrEmailInput?.addEventListener("blur", () => {
  alertChecks?.classList.add("hidden");
  alertChecks?.classList.remove("flex");
});
const submitBTN = document.getElementById("submitBTN");
submitBTN?.addEventListener("click", (e) => {
  e.preventDefault();
  const input = phoneOrEmailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  if (emailRegex.test(input)) {
    underInputWarning.innerHTML = " ";
  } else if (phoneRegex.test(input)) {
    underInputWarning.innerHTML = " ";
  } else if (capsLockOn) {
    underInputWarning.innerHTML = "Valid email or phone required & You're typing in CAPS";
  } else {
    underInputWarning.innerHTML = "Valid email or phone required";
  }
});

window.addEventListener("load", () => {
  phoneOrEmailInput?.focus();
});

async function supportsFingerprintOnly() {
  if (!window.PublicKeyCredential) {
    return false;
  }

  try {
    // بررسی وجود platform authenticator
    const hasPlatformAuth =
      await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();

    if (!hasPlatformAuth) return false;

    // بررسی اینکه مرورگر اجازه می‌ده از اثر انگشت استفاده کنیم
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
          authenticatorAttachment: "platform", // فقط داخلی (مثل اثر انگشت)
          userVerification: "required",
        },
        timeout: 60000,
      },
    });

    // اگر موفق شدیم، یعنی دستگاه اثر انگشت یا بیومتریک داخلی داره
    return !!cred;
  } catch (err) {
    return false;
  }
}

QuickSignInBTN?.addEventListener("click", () => {
  supportsFingerprintOnly().then((supported) => {
    if (supported) {
      console.log("✅ دستگاه از ورود با اثر انگشت پشتیبانی می‌کند");
    } else {
      console.log("❌ دستگاه پشتیبانی نمی‌کند");
    }
  });
});
