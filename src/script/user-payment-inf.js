// Initialize the highlight for default selected radio on page load
window.addEventListener("load", () => {
  // Initialize default values for form inputs per image placeholders
  document.getElementById("id_country").value = "United States";
  document.getElementById("id_city").value = "";
  document.getElementById("id_StateCounty").value = "";
  document.getElementById("id_zip").value = "";
  document.getElementById("id_address").value = "";
  document.getElementById("id_streetNumber").value = "";
  document.getElementById("id_recipient").value = "";
  document.getElementById("id_companyName").value = "Flowbite LLC";
  document.getElementById("id_vatNumber").value = "DE42313253";
  document.getElementById("id_additionalInfo").value = "";

  // Add event listener for save entries button (form submission)
  document.getElementById("billingPaymentForm").addEventListener("submit", function (e) {
    e.preventDefault();
    // Simple validation check
    const form = e.target;
    if (!form.checkValidity()) {
      alert("Please fill in all required fields marked with *");
      return;
    }
    if (document.getElementById("id_zip").classList.contains("warning")) {
      alert("Please edit Zip/Postal code - should be 5 digit number");
      return;
    }
    // Get the selected payment method radio value
    const paymentMethod = form.paymentMethod.value;
    // Show collected data in console (for demonstration)
    const data = {
      country: form.country.value,
      state: form.state.value,
      town: form.town.value,
      zip: form.zip.value,
      address: form.address.value,
      streetNumber: form.streetNumber.value,
      recipient: form.recipient.value,
      companyName: form.companyName.value,
      vatNumber: form.vatNumber.value,
      additionalInfo: form.additionalInfo.value,
      billingAddressVerification: document.getElementById("billingToggle").checked,
      shippingAddressVerification: document.getElementById("shippingToggle").checked,
      paymentMethodDefault: document.getElementById("paymentToggle").checked,
      purchaseVerification: document.getElementById("purchaseToggle").checked,
      paymentMethod: paymentMethod,
    };
    console.log("Form submission data:", data);
    alert("Entries saved successfully.");
  });

  // Cancel button resets form
  document.getElementById("cancelBtn").addEventListener("click", () => {
    if (confirm("Are you sure you want to cancel and reset the form?")) {
      document.getElementById("billingPaymentForm").reset();
      // Reset toggles default checked states as in image
      document.getElementById("billingToggle").checked = true;
      document.getElementById("shippingToggle").checked = true;
      document.getElementById("paymentToggle").checked = false;
      document.getElementById("purchaseToggle").checked = true;
    }
  });

  // Add new payment method button (trigger alert for demo)
  document.getElementById("addPaymentMethodBtn").addEventListener("click", () => {
    alert("Add new payment method functionality not implemented in this demo.");
  });

  // Highlight selected payment method by toggling border color
  const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      paymentRadios.forEach((r) => {
        if (r.checked) {
          r.closest("label").classList.add("border-blue-600");
          r.closest("label").classList.remove("hover:border-blue-400");
        } else {
          r.closest("label").classList.remove("border-blue-600");
          r.closest("label").classList.add("hover:border-blue-400");
        }
      });
    });
  });

  paymentRadios.forEach((r) => {
    const label = r.closest("label");
    if (r.checked) {
      label.classList.add("border-blue-600");
      label.classList.remove("hover:border-blue-400");
    } else {
      label.classList.remove("border-blue-600");
      label.classList.add("hover:border-blue-400");
    }
  });
});

// document.addEventListener("DOMContentLoaded", () => {
//   const toggleBtnFlonita = document.getElementById("toggle-btn-flonita");
//   const optionsContainerFlonita = document.getElementById("options-container-flonita");
//   const searchInputFlonita = document.getElementById("search-input-flonita");
//   const optionsListFlonita = document.getElementById("options-list-flonita");
//   const selectedValueFlonita = document.getElementById("selected-value-flonita");
//   const itemsFlonita = Array.from(document.querySelectorAll(".option-item-flonita"));

//   // toggleBtnFlonita.addEventListener("click", () => {
//   toggleBtnFlonita.addEventListener("click", (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     optionsContainerFlonita.classList.toggle("hidden");
//     searchInputFlonita.value = "";
//     filterOptionsFlonita("");
//     if (!optionsContainerFlonita.classList.contains("hidden")) {
//       searchInputFlonita.focus();
//     }
//   });

//   itemsFlonita.forEach((itemFlonita) => {
//     itemFlonita.addEventListener("click", () => {
//       selectedValueFlonita.textContent = itemFlonita.textContent;
//       optionsContainerFlonita.classList.add("hidden");
//     });
//   });

//   searchInputFlonita.addEventListener("input", (e) => {
//     filterOptionsFlonita(e.target.value);
//   });

//   function filterOptionsFlonita(queryFlonita) {
//     const lowerQFlonita = queryFlonita.trim().toLowerCase();
//     itemsFlonita.forEach((itemFlonita) => {
//       const textFlonita = itemFlonita.textContent.toLowerCase();
//       itemFlonita.classList.toggle("hidden", !textFlonita.includes(lowerQFlonita));
//     });
//   }

//   document.addEventListener("click", (e) => {
//     if (!document.getElementById("custom-select-flonita").contains(e.target)) {
//       optionsContainerFlonita.classList.add("hidden");
//     }
//   });

//   const stateMap = {
//     a: ["CityA1", "CityA2", "CityA3"],
//     b: ["CityB1", "CityB2", "CityB3"],
//     c: ["CityC1", "CityC2"],
//   };

//   const selectedCitySpan = document.getElementById("selected-state");
//   const cityOptionsList = document.getElementById("state-options-list");
//   const cityOptionsContainer = document.getElementById("state-options-container");
//   const cityToggleBtn = document.getElementById("toggle-btn-city");

//   toggleBtnFlonita.addEventListener("click", () => {
//     cityOptionsContainer.classList.add("hidden"); // hide city until country is selected
//   });

//   itemsFlonita.forEach((itemFlonita) => {
//     itemFlonita.addEventListener("click", () => {
//       selectedValueFlonita.textContent = itemFlonita.textContent;
//       optionsContainerFlonita.classList.add("hidden");
//       const cities = stateMap[itemFlonita.textContent.toLowerCase()] || [];
//       cityOptionsList.innerHTML = "";
//       cities.forEach((city) => {
//         const li = document.createElement("li");
//         li.textContent = city;
//         li.className = "city-option px-3 py-2 hover:bg-gray-100 cursor-pointer";
//         li.addEventListener("click", () => {
//           selectedCitySpan.textContent = city;
//           cityOptionsContainer.classList.add("hidden");
//         });
//         cityOptionsList.appendChild(li);
//       });
//     });
//   });

//   // cityToggleBtn.addEventListener("click", () => {
//   cityToggleBtn.addEventListener("click", (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     cityOptionsContainer.classList.toggle("hidden");
//   });

//   // -------------------------------------------------------

//   itemsFlonita.forEach((itemFlonita) => {
//     itemFlonita.addEventListener("click", () => {
//       selectedValueFlonita.textContent = itemFlonita.textContent;
//       optionsContainerFlonita.classList.add("hidden");

//       // فعال‌سازی شهر
//       document.getElementById("toggle-btn-city").disabled = false;

//       // اعتبارسنجی باکس State پس از انتخاب کشور
//       document.getElementById("id_city").setAttribute("required", true);

//       // تنظیم شهرها بر اساس کشور انتخاب‌شده
//       const cities = stateMap[itemFlonita.textContent.toLowerCase()] || [];
//       cityOptionsList.innerHTML = "";
//       cities.forEach((city) => {
//         const li = document.createElement("li");
//         li.textContent = city;
//         li.className = "city-option px-3 py-2 hover:bg-gray-100 cursor-pointer";
//         li.addEventListener("click", () => {
//           selectedCitySpan.textContent = city;
//           cityOptionsContainer.classList.add("hidden");
//         });
//         cityOptionsList.appendChild(li);
//       });
//     });
//   });

//   document.getElementById("toggle-btn-city").disabled = true;

//   toggleBtnFlonita.addEventListener("click", (e) => {
//     e.preventDefault(); // جلوگیری از submit اتفاقی
//     optionsContainerFlonita.classList.toggle("hidden");
//     searchInputFlonita.value = "";
//     filterOptionsFlonita("");
//     if (!optionsContainerFlonita.classList.contains("hidden")) {
//       searchInputFlonita.focus();
//     }
//   });
// });

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const form = document.getElementById("billingPaymentForm");

  // Country custom select
  const countryBtn = document.getElementById("toggle-btn-flonita");
  const countryMenu = document.getElementById("options-container-flonita");
  const countrySearch = document.getElementById("search-input-flonita");
  const countryList = document.getElementById("options-list-flonita");
  const countryItems = Array.from(countryList.querySelectorAll(".option-item-flonita"));
  const countrySelectedSpan = document.getElementById("selected-value-flonita");
  const countryHidden = document.getElementById("id_country");

  // City custom select
  const stateBtn = document.getElementById("toggle-btn-state");
  const stateMenu = document.getElementById("state-options-container");
  const stateList = document.getElementById("state-options-list");
  const stateSelectedSpan = document.getElementById("selected-state");
  const stateHidden = document.getElementById("id_StateCounty");

  // Other fields
  const cityInput = document.getElementById("id_city");
  const zipInput = document.getElementById("id_zip");
  const addressInput = document.getElementById("id_address");
  const companyInput = document.getElementById("id_companyName");
  const vatInput = document.getElementById("id_vatNumber");
  const addPaymentMethodBtn = document.getElementById("addPaymentMethodBtn");
  const cancelBtn = document.getElementById("cancelBtn");

  // Toggles
  const billingToggle = document.getElementById("billingToggle");
  const shippingToggle = document.getElementById("shippingToggle");
  const paymentToggle = document.getElementById("paymentToggle");
  const purchaseToggle = document.getElementById("purchaseToggle");

  // Payment radios
  const paymentRadios = Array.from(document.querySelectorAll('input[name="paymentMethod"]'));

  // Country -> City map
  const stateMap = {
    // a: ["CityA1", "CityA2", "CityA3"],
    // b: ["CityB1", "CityB2", "CityB3"],
    // c: ["CityC1", "CityC2"],
    a: ["stateA1", "stateA2", "stateA3"],
    b: ["stateB1", "stateB2", "stateB3", "stateB4"],
    c: ["stateC1", "stateC2"],
  };

  // ---------- Initialization ----------
  // Defaults (no visual change)
  companyInput.value = companyInput.value || "Flowbite LLC";
  vatInput.value = vatInput.value || "DE42313253";

  // City should be required, but validated via hidden input after selection
  stateHidden.required = true;

  // Payment highlight init
  const updatePaymentBorders = () => {
    paymentRadios.forEach((r) => {
      const label = r.closest("label");
      if (!label) return;
      if (r.checked) {
        label.classList.add("border-blue-600");
        label.classList.remove("hover:border-blue-400");
      } else {
        label.classList.remove("border-blue-600");
        label.classList.add("hover:border-blue-400");
      }
    });
  };
  updatePaymentBorders();

  paymentRadios.forEach((r) => {
    r.addEventListener("change", updatePaymentBorders);
  });

  // ---------- Country custom select ----------
  // Prevent focus/blur glitches
  countryBtn.addEventListener("mousedown", (e) => e.preventDefault());
  countryBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Close city menu if open
    stateMenu.classList.add("hidden");
    // Toggle country menu
    countryMenu.classList.toggle("hidden");
    if (!countryMenu.classList.contains("hidden")) {
      countrySearch.value = "";
      filterCountries("");
      countrySearch.focus({ preventScroll: true });
    }
  });

  function filterCountries(query) {
    const q = query.trim().toLowerCase();
    countryItems.forEach((item) => {
      const t = item.textContent.toLowerCase();
      item.classList.toggle("hidden", !t.includes(q));
    });
  }

  countrySearch.addEventListener("input", (e) => filterCountries(e.target.value));

  // Selecting a country
  countryItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const value = item.textContent.trim();
      countrySelectedSpan.textContent = value;
      countryHidden.value = value; // set hidden required
      countryMenu.classList.add("hidden");

      // Enable city select, reset previous city
      enableCitySelect();
      populateCities(value.toLowerCase());
    });
  });

  function enableCitySelect() {
    stateBtn.disabled = false;
    // stateSelectedSpan.textContent = "Choose a city";
    stateSelectedSpan.textContent = "Choose a state";
    stateHidden.value = "";
    stateMenu.classList.add("hidden");
    stateList.innerHTML = "";
  }

  function populateCities(countryKey) {
    const cities = stateMap[countryKey] || [];
    stateList.innerHTML = "";
    cities.forEach((city) => {
      const li = document.createElement("li");
      li.textContent = city;
      li.className = "city-option px-3 py-2 hover:bg-gray-100 cursor-pointer";
      li.addEventListener("click", (e) => {
        e.stopPropagation();
        stateSelectedSpan.textContent = city;
        stateHidden.value = city; // set hidden required
        stateMenu.classList.add("hidden");
      });
      stateList.appendChild(li);
    });
  }

  // Close country menu on outside click
  document.addEventListener("click", (e) => {
    if (!document.getElementById("custom-select-flonita").contains(e.target)) {
      countryMenu.classList.add("hidden");
    }
  });

  // ---------- City custom select ----------
  stateBtn.addEventListener("mousedown", (e) => e.preventDefault());
  stateBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (stateBtn.disabled) return;
    // Close country menu if open
    countryMenu.classList.add("hidden");
    stateMenu.classList.toggle("hidden");
  });

  // Close city menu on outside click
  document.addEventListener("click", (e) => {
    if (!document.getElementById("custom-state-select").contains(e.target)) {
      stateMenu.classList.add("hidden");
    }
  });

  // ---------- Buttons ----------
  addPaymentMethodBtn.addEventListener("click", () => {
    alert("Add new payment method functionality not implemented in this demo.");
  });

  cancelBtn.addEventListener("click", () => {
    if (!confirm("Are you sure you want to cancel and reset the form?")) return;

    form.reset();

    // Reset custom selects
    countrySelectedSpan.textContent = "Choose a country";
    countryHidden.value = "";
    countryMenu.classList.add("hidden");

    stateBtn.disabled = true;
    stateSelectedSpan.textContent = "Choose a city";
    stateHidden.value = "";
    stateMenu.classList.add("hidden");
    stateList.innerHTML = "";

    // Reset toggles
    billingToggle.checked = true;
    shippingToggle.checked = true;
    paymentToggle.checked = false;
    purchaseToggle.checked = true;

    // Reset payment highlight (visa default)
    paymentRadios.forEach((r) => (r.checked = r.value === "visa"));
    updatePaymentBorders();

    // Keep defaults
    companyInput.value = "Flowbite LLC";
    vatInput.value = "DE42313253";
  });

  // ---------- Submit ----------
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate custom selects (country + city) via hidden inputs
    if (!countryHidden.value) {
      alert("Please select a country.");
      // Open country menu to guide user
      countryMenu.classList.remove("hidden");
      countrySearch.focus({ preventScroll: true });
      return;
    }
    if (!stateHidden.value) {
      alert("Please select a city.");
      // Open city menu to guide user
      if (!stateBtn.disabled) stateMenu.classList.remove("hidden");
      return;
    }

    // HTML5 validation for native fields
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Gather data
    const data = {
      country: countryHidden.value,
      state: cityInput.value,
      town: stateHidden.value,
      zip: zipInput.value,
      address: addressInput.value,
      streetNumber: document.getElementById("id_streetNumber").value,
      recipient: document.getElementById("id_recipient").value,
      companyName: companyInput.value,
      vatNumber: vatInput.value,
      additionalInfo: document.getElementById("additionalInfo").value,
      billingAddressVerification: billingToggle.checked,
      shippingAddressVerification: shippingToggle.checked,
      paymentMethodDefault: paymentToggle.checked,
      purchaseVerification: purchaseToggle.checked,
      paymentMethod: (paymentRadios.find((r) => r.checked) || {}).value || "",
    };

    console.log("Form submission data:", data);
    alert("Entries saved successfully.");
  });
});

// document.addEventListener("DOMContentLoaded", () => {
//   const formInputs = Array.from(document.querySelectorAll("input"));

//   formInputs.forEach((input) => {
//     input.addEventListener("blur", () => {
//       if (input.required && input.value.trim() === "") {
//         input.reportValidity(); // نمایش warning
//       }
//     });
//   });
// });
document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll("input");

  inputs.forEach((input) => {
    input.addEventListener("blur", () => {
      if (input.value.trim() === "") {
        // input.classList.add("border", "border-red-500");
        // input.classList.add("border-red-500");
        // input.classList.remove("border-gray-300");
        input.classList.add("warning");
      } else {
        // input.classList.remove("border-red-500");
        // input.classList.add("border-gray-300");
        if (input.id == "id_zip") return;
        input.classList.remove("warning");
      }
    });
  });
});

//ظ
// کدپستی
document.addEventListener("DOMContentLoaded", () => {
  // نقشه فرمت‌های کد پستی برای هر کشور
  const postalCodeFormats = {
    usa: /^\d{5}(-\d{4})?$/, // کد پستی ایالات متحده به صورت 5 رقمی یا 9 رقمی
    iran: /^\d{5}-\d{5}$/, // کد پستی ایران به صورت 5-5
    germany: /^\d{5}$/, // کد پستی آلمان به صورت 5 رقمی
    a: /^\d{5}$/, // کد پستی آلمان به صورت 5 رقمی
    b: /^\d{5}$/, // کد پستی آلمان به صورت 5 رقمی
    c: /^\d{5}$/, // کد پستی آلمان به صورت 5 رقمی
  };

  // دریافت فرم و فیلدهای آن
  const countrySelect = document.getElementById("id_country"); // انتخاب کشور
  const zipCodeInput = document.getElementById("id_zip"); // فیلد کد پستی
  // // const warningMessage = document.createElement("div"); // پیغام هشدار
  // const warningMessage = zipCodeInput; // پیغام هشدار

  // // اضافه کردن هشدار به صفحه
  // warningMessage.style.color = "red";
  // warningMessage.style.display = "none";
  // warningMessage.innerText = "Invalid zip code for the selected country.";
  // zipCodeInput.parentElement.appendChild(warningMessage);

  // افزودن رویداد تغییر به کشور
  countrySelect.addEventListener("change", validateZipCode);

  // افزودن رویداد هنگام وارد کردن کد پستی
  zipCodeInput.addEventListener("input", validateZipCode);

  // تابع برای بررسی کد پستی
  function validateZipCode() {
    const country = countrySelect.value; // کشور انتخابی
    const zipCode = zipCodeInput.value; // کد پستی وارد شده

    // بررسی اینکه آیا کد پستی وارد شده با فرمت کشور انتخاب شده مطابقت دارد یا نه
    const isValid = postalCodeFormats[country] && postalCodeFormats[country].test(zipCode);

    // نمایش یا مخفی کردن هشدار
    if (isValid) {
      console.log("isValid");
      // warningMessage.style.display = "none";
      zipCodeInput.classList.add("border-gray-300");
      zipCodeInput.classList.remove("border-primary", "warning");
      // zipCodeInput.classList.remove("warning");
    } else {
      console.log("not isValid");
      // warningMessage.style.display = "block";
      zipCodeInput.classList.remove("border-gray-300");
      zipCodeInput.classList.add("border-primary", "warning");
      // zipCodeInput.classList.add("warning");
    }
  }
});
// border-gray-300
