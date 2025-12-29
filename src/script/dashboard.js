document.addEventListener("DOMContentLoaded", () => {
  const dashboardItems = document.querySelectorAll(".dashboard-item");

  dashboardItems?.forEach((item) => {
    item?.addEventListener("click", (event) => {
      // همیشه والد نزدیک با کلاس .dashboard-item را دریافت می‌کنیم
      const dashboardItem = event.target?.closest(".dashboard-item");
      if (!dashboardItem) return;

      // حذف کلاس active از تمام اعضای container
      const container = dashboardItem?.parentElement;
      container?.querySelectorAll(".dashboard-item.active")?.forEach((activeItem) => {
        // if (activeItem != dashboardItem) {
        //   activeItem.classList.remove("active");
        // }
        activeItem.classList.remove("active");
      });
      document?.querySelectorAll(".dashboard-item-menu.active")?.forEach((activeItem) => {
        if (activeItem != dashboardItem.nextElementSibling) {
          activeItem.classList.remove("active");
          activeItem.previousElementSibling.lastElementChild.lastElementChild.classList.add(
            "rotate-180"
          );
        }
        // activeItem.classList.remove("active");
      });

      // افزودن کلاس active به dashboardItem کلی
      dashboardItem.classList.add("active");
      // // dashboardItem.classList.toggle("active");
      // if (dashboardItem != Summary_of_activities && dashboardItem != Notification_Content) {
      //   lastClickNotificationBack = dashboardItem;
      // }
      if (dashboardItem != lastClickNotificationBack[0]) {
        lastClickNotificationBack[1] = lastClickNotificationBack[0];
        lastClickNotificationBack[0] = dashboardItem;
      }

      console.log("lastClickNotificationBack change", lastClickNotificationBack);
      // console.log(dashboardItem.nextElementSibling.classList.contains("dashboard-item-menu"));
      if (dashboardItem?.nextElementSibling?.classList?.contains("dashboard-item-menu")) {
        dashboardItem.nextElementSibling.classList.toggle("active");
        dashboardItem.lastElementChild.firstElementChild.classList.toggle("rotate-180");
        // dashboardItem.nextElementSibling
        //   .querySelector(`.dashboard-item[data-item-label="${dashboardItem.dataset.itemLabel}"]`)
        //   .classList.toggle("active");
      }

      if (dashboardItem?.parentElement?.classList?.contains("dashboard-item-menu")) {
        dashboardItem.parentElement.classList.add("active");
        // dashboardItem.parentElement.previousElementSibling.dataset.itemLabel =
        //   dashboardItem.dataset.itemLabel;
      }

      // دریافت label از data attribute
      const selectedLabel = dashboardItem.dataset.itemLabel;

      // به‌روزرسانی نمایش dashboard-contentها بر اساس تطابق data attribute
      document.querySelectorAll("main .dashboard-content")?.forEach((content) => {
        content.classList.toggle("hidden", content.dataset.contentLabel !== selectedLabel);
        // content.classList.toggle("active", content.dataset.contentLabel !== selectedLabel);
      });
    });
  });

  const OrderStatus = document.querySelectorAll(".Order-status");
  OrderStatus?.forEach((item) => {
    item.addEventListener("click", (event) => {
      // همیشه والد نزدیک با کلاس .dashboard-item را دریافت می‌کنیم
      const statusItem = event.target.closest(".Order-status");
      if (!statusItem) return;

      // حذف کلاس active از تمام اعضای container
      const container = statusItem.parentElement;
      container?.querySelectorAll(".Order-status.active")?.forEach((activeItem) => {
        activeItem.classList.remove("active");
      });

      statusItem.classList.add("active");
    });
  });

  // let lastClickNotificationBack = null
  const Summary_of_activities = document.querySelector(
    `.dashboard-item[data-item-label="Summary of activities"]`
  );
  const Notification_Content = document.querySelector(
    `.dashboard-item[data-item-label="Notification"]`
  );
  // let lastClickNotificationBack = Summary_of_activities;
  // const NotificationBack = document.getElementById("NotificationBack");
  // NotificationBack?.addEventListener("click", () => {
  //   lastClickNotificationBack.click();
  //   // if (lastClickNotificationBack) {
  //   //   lastClickNotificationBack.click();
  //   // } else {
  //   // }
  // });

  // let lastClickNotificationBack = Summary_of_activities;
  let lastClickNotificationBack = [Summary_of_activities, Summary_of_activities];
  const backToPreviousDashboards = [...document.querySelectorAll(".backToPreviousDashboard")];
  backToPreviousDashboards?.forEach((backToPreviousDashboard) => {
    backToPreviousDashboard?.addEventListener("click", () => {
      console.log("lastClickNotificationBack", lastClickNotificationBack);
      // lastClickNotificationBack.click();
      lastClickNotificationBack[1].click();
    });
  });
});

// const dashboardItems = document.querySelectorAll(".dashboard-item");
// dashboardItems.forEach((item) => {
//   item.addEventListener("click", (e) => {
//     item.parentElement.querySelector(".active").classList.remove("active");

//     if (e.target.classList.contains("dashboard-item")) {
//       e.target.classList.add("active");
//       document
//         .querySelector("main")
//         .querySelectorAll(".dashboard-content")
//         .forEach((content) => {
//         //   console.log(content.dataset.contentLabel === e.target.dataset.itemLabel);
//           if (content.dataset.contentLabel === e.target.dataset.itemLabel) {
//             content.classList.remove("hidden");
//           } else {
//             content.classList.add("hidden");
//           }
//         });
//     } else if (e.target.parentElement.classList.contains("dashboard-item")) {
//       e.target.parentElement.classList.add("active");
//       document
//         .querySelector("main")
//         .querySelectorAll(".dashboard-content")
//         .forEach((content) => {
//         //   console.log(content.dataset.contentLabel === e.target.dataset.itemLabel);
//           if (content.dataset.contentLabel === e.target.dataset.itemLabel) {
//             content.classList.remove("hidden");
//           } else {
//             content.classList.add("hidden");
//           }
//         });
//     }
//   });
// });

// // انتخاب عنصر با استفاده از ترکیب کلاس و attribute
// const ordersElement = document.querySelector('.dashboard-item[data-item-label="Orders"]');
// // شبیه‌سازی کلیک روی عنصر انتخاب شده
// ordersElement.click();

document.querySelectorAll(".dashboard-item")?.forEach((item) => {
  if (!item?.nextElementSibling?.classList?.contains("dashboard-item-menu")) {
    item?.addEventListener("click", (e) => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  // item?.addEventListener("click", (e) => {
  //   window.scrollTo({ top: 0, behavior: "smooth" });
  // });
});

document.querySelectorAll(".account-information-change")?.forEach((item) => {
  item.addEventListener("click", (e) => {
    // document
    //   .querySelector(`.account-information-modal[data-item-modal="${item.dataset.itemModal}"]`)
    //   ?.classList.add("active");
    // document.body.classList.add("max-h-[100vh]");
    // document.body.classList.add("overflow-hidden");

    item?.firstElementChild?.classList.toggle("hidden");
    item?.lastElementChild?.classList.toggle("hidden");
    const editInformationInputHandler = document.querySelector(
      `.editInformationInputHandler[data-item-modal="${item.dataset.itemModal}"]`
    );
    editInformationInputHandler?.classList.toggle("hidden");
    editInformationInputHandler?.previousElementSibling?.classList.toggle("hidden");
    editInformationInputHandler?.parentElement?.classList.toggle("gap-1");
    editInformationInputHandler?.parentElement?.classList.toggle("gap-0.5");
    if (
      item.dataset.itemModal !== "Phone Number" &&
      item.dataset.itemModal !== "Password" &&
      item.dataset.itemModal !== "Type of disability"
    ) {
      editInformationInputHandler.lastElementChild.value =
        // editInformationInputHandler.previousElementSibling.lastElementChild.innerText;
        editInformationInputHandler.previousElementSibling.innerText;
    }
    if (item.dataset.itemModal == "Type of disability") {
      editInformationInputHandler.lastElementChild.value =
        // editInformationInputHandler.previousElementSibling.lastElementChild.value;
        editInformationInputHandler.previousElementSibling.innerText;
    }
    if (
      e.target.classList.contains("cancel") &&
      item.dataset.itemModal !== "Name and surname" &&
      item.dataset.itemModal !== "Phone Number" &&
      editInformationInputHandler.previousElementSibling.innerText !== "Not defined"
    ) {
      editInformationInputHandler.firstElementChild.value =
        editInformationInputHandler.previousElementSibling.innerText;
    }
    if (e.target.classList.contains("confirm")) {
      const passwordInput = document.getElementById("PasswordInput");
      const password = passwordInput.value.trim();
      const errors = validatePassword(password);

      if (errors.length > 0) {
        // نمایش هر خطا در یک خط جدید
        // alert("خطا:\n" + errors.join("\n"));
        // console.log(errors.join("\n"));
        alert("Error:\n" + errors.join("\n"));
      } else {
        // alert("موفقیت‌آمیز بود!");
        alert("Successful!");
      }
      // let message = "";
      // const PasswordInput = document.getElementById("PasswordInput");
      // if (PasswordInput.value.length < 8)
      //   message += "lenght of password must be greater than 8 charachters \n";
      // if (PasswordInput.value.length < 8)
      //   message += "password at least must be contains of a letter \n";
      // if (PasswordInput.value.length < 8)
      //   message += "password at least must be contains of a Captial letter \n";
      // if (PasswordInput.value.length < 8)
      //   message += "password at least must be contains of a number \n";
      // if (message) {
      //   alert("error : " + message);
      // } else {
      //   alert("successfull");
      // }
    }
    // console.log(
    //   item.dataset.itemModal,
    //   document.querySelector(
    //     `.account-information-modal[data-item-modal="${item.dataset.itemModal}"]`
    //   )
    // );
  });
});

const phoneNationChange = document.getElementById("phoneNationChange");
phoneNationChange?.addEventListener("change", (e) => {
  let message = "";
  console.log(e.target);
  console.log(phoneNationChange.parentElement.previousElementSibling.firstElementChild);
  if (e.target.value == "En") {
    message = "+13";
  } else if (e.target.value == "Ir") {
    message = "+98";
  } else if (e.target.value == "Ar") {
    message = "+64";
  }
  phoneNationChange.parentElement.previousElementSibling.firstElementChild.innerText = message;
});
// // تابع اعتبارسنجی
// function validatePassword(password) {
//   const errors = [];

//   if (password.length < 8) {
//     // errors.push("طول گذرواژه باید حداقل ۸ کاراکتر باشد.");
//     errors.push("Password length must be at least 8 characters.");
//   }
//   if (!/[a-z]/.test(password)) {
//     // errors.push("گذرواژه باید حداقل یک حرف کوچک داشته باشد.");
//     errors.push("Password must contain at least one lowercase letter.");
//   }
//   if (!/[A-Z]/.test(password)) {
//     // errors.push("گذرواژه باید حداقل یک حرف بزرگ داشته باشد.");
//     errors.push("Password must contain at least one uppercase letter.");
//   }
//   if (!/[0-9]/.test(password)) {
//     // errors.push("گذرواژه باید حداقل یک عدد داشته باشد.");
//     errors.push("Password must contain at least one number.");
//   }

//   return errors;
// }
function validatePassword(password) {
  const errors = [];

  if (password.length < 8) {
    errors.push("Password length must be at least 8 characters.");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter.");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter.");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Password must contain at least one number.");
  }
  // چک کردن کاراکترهای غیرانگلیسی
  // رنج چاپ‌شدنی ASCII: از فاصله (32) تا تیلد (~ 126)
  if (/[^ -~]/.test(password)) {
    errors.push("Password must be typed using an English keyboard layout.");
  }
  return errors;
}

document.querySelectorAll(`.account-information-modal`)?.forEach((item) => {
  item.addEventListener("click", (e) => {
    const tar = e.target.classList;
    if (
      tar.contains("modal_container") ||
      tar.contains("close-btn") ||
      tar.contains("toast-close-box")
    ) {
      item.classList.remove("active");

      document.body.classList.remove("max-h-[100vh]");
      document.body.classList.remove("overflow-hidden");

      item.querySelectorAll(".dateClass").forEach((item) => {
        item.classList.add("hidden");
      });
    } else if (!e.target.closest(".dateInputs")) {
      document.querySelectorAll(".dateClass").forEach((item) => {
        item.classList.add("hidden");
      });
    }

    // console.log("e.target?.closest(dateClass)", e.target?.closest(".dateClass"));
    // if (tar.contains("dateClass")) {
    //   tar.toggle("hidden");
    // }
    // else if (e.target?.closest(".dateClass")) {
    //   e.target.closest(".dateClass").classList.toggle("hidden");
    // }
  });
});

//circle select bulk actions
// document.querySelectorAll(".circle-select").forEach((item) => {
//   item.addEventListener("click", (e) => {
//     e.preventDefault();
//     // item.classList.toggle("bg-primary");
//     console.log(item.previousElementSibling.checked);
//     item.previousElementSibling.checked = !item.previousElementSibling.checked;
//     if (bulk_circle_select.previousElementSibling.checked) {
//       bulk_circle_select.previousElementSibling.checked = false;
//     }
//     // item.previousElementSibling.value = item.previousElementSibling.value == "1" ? "0" : "1";
//   });
// });
// const bulk_circle_select = document.querySelector(".bulk-circle-select");
const bulk_circle_select_all = document.querySelectorAll(".bulk-circle-select");
// bulk_circle_select?.addEventListener("click", (e) => {
//   e.preventDefault();
//   console.log(bulk_circle_select.previousElementSibling.checked);
//   // if (bulk_circle_select.classList.contains("bg-primary")) {
//   if (bulk_circle_select.previousElementSibling.checked) {
//     // bulk_circle_select.classList.remove("bg-primary");
//     bulk_circle_select.previousElementSibling.checked =
//       !bulk_circle_select.previousElementSibling.checked;
//     document.querySelectorAll(".circle-select")?.forEach((item) => {
//       // item.classList.remove("bg-primary");
//       item.previousElementSibling.checked = false;
//     });
//   } else {
//     // bulk_circle_select.classList.add("bg-primary");
//     bulk_circle_select.previousElementSibling.checked = true;
//     document.querySelectorAll(".circle-select")?.forEach((item) => {
//       // item.classList.add("bg-primary");
//       item.previousElementSibling.checked = true;
//     });
//   }
// });

document.querySelectorAll(".circle-select").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    // item.classList.toggle("bg-primary");
    console.log(item.previousElementSibling.checked);
    item.previousElementSibling.checked = !item.previousElementSibling.checked;
    const closest = item.closest("form")?.querySelector(".bulk-circle-select");
    if (closest?.previousElementSibling.checked) {
      closest.previousElementSibling.checked = false;
    }
    // item.previousElementSibling.value = item.previousElementSibling.value == "1" ? "0" : "1";
  });
});

bulk_circle_select_all.forEach((bulk_circle_select) => {
  bulk_circle_select?.addEventListener("click", (e) => {
    e.preventDefault();
    console.log(bulk_circle_select.previousElementSibling.checked);
    // if (bulk_circle_select.classList.contains("bg-primary")) {
    if (bulk_circle_select.previousElementSibling.checked) {
      // bulk_circle_select.classList.remove("bg-primary");
      bulk_circle_select.previousElementSibling.checked =
        !bulk_circle_select.previousElementSibling.checked;

      bulk_circle_select
        .closest("form")
        .querySelectorAll(".circle-select")
        ?.forEach((item) => {
          // item.classList.remove("bg-primary");
          item.previousElementSibling.checked = false;
        });
    } else {
      // bulk_circle_select.classList.add("bg-primary");
      bulk_circle_select.previousElementSibling.checked = true;
      bulk_circle_select
        .closest("form")
        ?.querySelectorAll(".circle-select")
        ?.forEach((item) => {
          // item.classList.add("bg-primary");
          item.previousElementSibling.checked = true;
        });
    }
  });
});

//select action btn
const bulkaction = document.getElementById("bulkaction");
const bulkaction_items = document.getElementById("bulkaction-items");
bulkaction?.addEventListener("click", (e) => {
  // bulkaction?.nextElementSibling?.classList.toggle("hidden");
  bulkaction_items?.classList.toggle("hidden");
  // console.log(e.target);
  // if (e.target?.id == "bulkaction") {
  //   bulkaction?.nextElementSibling?.classList.toggle("hidden");
  // } else if (e.target.classList.contains("bulkaction-item")) {
  //   // const text = e.target.innerText
  //   bulkaction.innerText = e.target.innerText;
  //   bulkaction?.nextElementSibling?.classList.toggle("hidden");
  // }
});

bulkaction_items?.addEventListener("click", (e) => {
  if (e.target.classList.contains("bulkaction-item")) {
    // const text = e.target.innerText
    bulkaction.innerHTML = e.target.innerText + `<span class="absolute right-1">&#11167;</span>`;
    // bulkaction.innerText = e.target.innerText;
    bulkaction_items?.classList.toggle("hidden");
  }
});

// const monthInput = document.getElementById("monthInput");
// monthInput.querySelectorAll("li").forEach((item) => {
//   item.addEventListener("click", (e) => {
//     monthInput.parentElement.querySelector(`input[type="text"]`).value = item.innerText;
//     monthInput.classList.add("hidden");
//   });
// });

// //dateInputs
// const dateInputs = document.querySelectorAll(".dateInputs");
// dateInputs?.forEach((item) => {
//   item.addEventListener("click", (e) => {
//     // console.log(e);
//     if (e.target.nodeName == "INPUT") {
//       // console.log(item.lastElementChild);
//       item.lastElementChild.classList.toggle("hidden");
//     } else if (e.target.nodeName == "DIV") {
//       item.lastElementChild.classList.toggle("hidden");
//     } else if (e.target.nodeName == "LI") {
//       item.firstElementChild.value = e.target.innerText;
//       item.lastElementChild.classList.toggle("hidden");
//     }
//   });
// });

// const dateInputs_inputs = document.querySelectorAll(".dateInputs input");
// // dateInputs_inputs?.forEach((item) => {
// //   item.addEventListener("input", (e) => {
// //     e.target.value = e.target.value.replace(/[^\d۰۱۲۳۴۵۶۷۸۹]/g, "");
// //     const num = Number(e.target.value);
// //     if (e.target.placeholder == "day") {
// //       if (num > 31) {
// //         e.target.value = 31;
// //       }
// //     } else if (e.target.placeholder == "month") {
// //       if (num > 31) {
// //         e.target.value = 31;
// //       }
// //     } else if (e.target.placeholder == "year") {
// //       if (num < 1950) {
// //         e.target.value = 1950;
// //       } else if (num > Date.now().year()) {
// //         e.target.value = Date.now().year();
// //       }
// //     }
// //   });
// // });

// dateInputs_inputs.forEach((item) => {
//   item.addEventListener("input", (e) => {
//     e.target.value = e.target.value.replace(/[^\d۰۱۲۳۴۵۶۷۸۹]/g, "");
//     const num = parseInt(e.target.value, 10) || 0; // جلوگیری از مقدار NaN

//     if (e.target.placeholder === "day") {
//       if (num > 31) {
//         e.target.value = 31;
//       }
//     } else if (e.target.placeholder === "month") {
//       if (num > 12) {
//         // اصلاح مقدار مجاز ماه
//         e.target.value = 12;
//       }
//     } else if (e.target.placeholder === "year") {
//       const currentYear = new Date().getFullYear();
//       if (e.target.value.length >= 4 && num < 1950) {
//         e.target.value = 1950;
//       } else if (num > currentYear) {
//         e.target.value = currentYear;
//       }
//     }
//   });
//   if (item.placeholder === "day") {
//   }
// });

//-----------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------
// const dateInputs = document.querySelectorAll(".dateInputs");

// dateInputs.forEach((item) => {
//   item.addEventListener("click", (e) => {
//     const dropdown = item.querySelector("ul");

//     if (e.target.tagName === "INPUT" || e.target.tagName === "DIV") {
//       dropdown.classList.toggle("hidden");
//     } else if (e.target.tagName === "LI") {
//       item.querySelector("input").value = e.target.innerText;
//       dropdown.classList.add("hidden");
//     }
//   });
// });

// const dateInputs_inputs = document.querySelectorAll(".dateInputs input");

// dateInputs_inputs.forEach((input) => {
//   input.addEventListener("input", (e) => {
//     e.target.value = e.target.value.replace(/[^\d۰۱۲۳۴۵۶۷۸۹]/g, "");
//     const num = parseInt(e.target.value, 10);

//     if (e.target.getAttribute("data-name") === "day" && num > 31) {
//       console.log("day");
//       e.target.value = 31;
//     } else if (e.target.getAttribute("data-name") === "month" && num > 12) {
//       console.log("month");
//       e.target.value = 12;
//     } else if (e.target.getAttribute("data-name") === "year") {
//       const currentYear = new Date().getFullYear();
//       if (num < 1950) {
//         e.target.value = 1950;
//       } else if (num > currentYear) {
//         e.target.value = currentYear;
//       }
//     }
//   });
// });

const dateInputs = document.querySelectorAll(".dateInputs");

dateInputs.forEach((item) => {
  const inputElement = item.querySelector("input");
  const dropdown = item.querySelector("ul");
  const dataName = inputElement.getAttribute("data-name");

  // مقداردهی اولیه
  const fullList = (() => {
    let list = [];
    if (dataName === "day") {
      for (let i = 1; i <= 31; i++) list.push(i.toString().padStart(2, "0"));
    } else if (dataName === "month") {
      for (let i = 1; i <= 12; i++) list.push(i.toString().padStart(2, "0"));
    } else if (dataName === "year") {
      const currentYear = new Date().getFullYear();
      for (let i = 1950; i <= currentYear; i++) list.push(i.toString());
    }
    return list;
  })();

  function populateList(searchTerm = "") {
    dropdown.innerHTML = "";

    const filteredItems = fullList.filter((itemText) => itemText.includes(searchTerm));

    filteredItems.forEach((listItemText) => {
      const li = document.createElement("li");
      li.textContent = listItemText;
      li.classList.add("px-2", "py-1", "hover:bg-gray-200"); // ظاهر بهتر
      li.addEventListener("mousedown", (e) => {
        e.preventDefault(); // جلوگیری از blur قبل از انتخاب
        inputElement.value = listItemText;
        dropdown.classList.add("hidden");
      });
      dropdown.appendChild(li);
    });

    // if (filteredItems.length > 0) {
    //   dropdown.classList.remove("hidden");
    // } else {
    //   dropdown.classList.add("hidden");
    // }
  }

  // نمایش لیست هنگام کلیک روی input یا فلش
  item.addEventListener("click", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "DIV") {
      dropdown.classList.toggle("hidden");
      populateList(inputElement.value);
    }
  });

  // هنگام تایپ، لیست جستجو شود و آیتم‌ها قابل انتخاب باقی بمانند
  inputElement.addEventListener("input", (e) => {
    let val = e.target.value;
    val = val.replace(/[^\d۰-۹]/g, ""); // فقط اعداد
    e.target.value = val;

    const num = parseInt(val, 10);
    if (dataName === "day" && num > 31) e.target.value = "31";
    else if (dataName === "month" && num > 12) e.target.value = "12";
    else if (dataName === "year" && val.length === 4) {
      const currentYear = new Date().getFullYear();
      if (num < 1950) e.target.value = "1950";
      else if (num > currentYear) e.target.value = currentYear.toString();
    }

    populateList(e.target.value);
  });

  // بستن لیست با تاخیر کوچک که اجازه انتخاب آیتم را بدهد
  inputElement.addEventListener("blur", () => {
    setTimeout(() => {
      dropdown.classList.add("hidden");
    }, 150);
  });

  // مقدار اولیه لیست
  // populateList();
});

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

// document.addEventListener("click", (e) => {
//   if (!e.target.closest("#bulkaction")) {
//     document.getElementById("bulkaction-items").classList.add("hidden");
//   }
// });

const select = document.getElementById("bulkAction");
const btn = document.querySelector('button[type="submit"]');
select.addEventListener("change", () => {
  btn.disabled = select.value === "";
  btn.classList.toggle("opacity-50", btn.disabled);
  btn.classList.toggle("cursor-not-allowed", btn.disabled);
});

let capsLockOn = false;
// const underInputWarning = document.getElementById("login_underInputWarning");
//password check
const inputHandler = (event) => {
  let inputVal = phoneOrEmailInput?.value.trim();
  // // const englishLetters = new RegExp(/^[A-Za-z0-9@!=_#$%^&*()/`\-]+$/);
  // const englishLetters = new RegExp(/^[A-Za-z0-9@_+/`\-]+$/);
  // if (!englishLetters.test(inputVal) && inputVal.trim() !== "") {
  //   underInputWarning.innerHTML = "keyborad language should be English";
  // } else {
  //   if (inputVal.trim() === "" && capsLockOn) {
  //     // underInputWarning.innerHTML = `Please fill out this field
  //     // (caps lock is on)`;
  //     underInputWarning.innerHTML = "Please fill out this field";
  //   } else if (!inputVal.trim()) {
  //     // console.log(inputVal);
  //     underInputWarning.innerHTML = "Please fill out this field";
  //   } else if (capsLockOn) {
  //     underInputWarning.innerHTML = "Warning : caps lock is on";
  //   } else {
  //     underInputWarning.innerHTML = " ";
  //   }
  // }
  // // const loginTooltip = document.querySelector(".login-tooltip");

  if (inputVal.length) {
    // if (!loginTooltipDown.classList.contains("active")) {
    loginTooltipDown.classList.add("active");
    // }
    // console.log(loginTooltip.dataset.tooltip);
    // loginTooltip.dataset.tooltip = `password must include: \n8-20Characters`;
    const hasUpperCase = /[A-Z]/.test(inputVal);
    const hasNumber = /\d/.test(inputVal);
    const hasEnKeyboard = /[^ -~]/.test(inputVal);
    const isValidLength = inputVal.length >= 8;
    if (hasNumber) {
      numberContainer?.classList.remove("text-red-600");
      numberContainer?.classList.add("text-green-600");
      numberContainer?.firstElementChild.firstElementChild.classList.add("hidden");
      numberContainer?.firstElementChild.lastElementChild.classList.remove("hidden");
    } else {
      numberContainer?.classList.add("text-red-600");
      numberContainer?.classList.remove("text-green-600");
      numberContainer?.firstElementChild.firstElementChild.classList.remove("hidden");
      numberContainer?.firstElementChild.lastElementChild.classList.add("hidden");
    }
    if (hasUpperCase) {
      upperCaseContainer?.classList.remove("text-red-600");
      upperCaseContainer?.classList.add("text-green-600");
      upperCaseContainer?.firstElementChild.firstElementChild.classList.add("hidden");
      upperCaseContainer?.firstElementChild.lastElementChild.classList.remove("hidden");
    } else {
      upperCaseContainer?.classList.add("text-red-600");
      upperCaseContainer?.classList.remove("text-green-600");
      upperCaseContainer?.firstElementChild.firstElementChild.classList.remove("hidden");
      upperCaseContainer?.firstElementChild.lastElementChild.classList.add("hidden");
    }
    if (isValidLength) {
      validLenContainer?.classList.remove("text-red-600");
      validLenContainer?.classList.add("text-green-600");
      validLenContainer?.firstElementChild.firstElementChild.classList.add("hidden");
      validLenContainer?.firstElementChild.lastElementChild.classList.remove("hidden");
    } else {
      validLenContainer?.classList.add("text-red-600");
      validLenContainer?.classList.remove("text-green-600");
      validLenContainer?.firstElementChild.firstElementChild.classList.remove("hidden");
      validLenContainer?.firstElementChild.lastElementChild.classList.add("hidden");
    }
    if (!hasEnKeyboard) {
      keyboardLanContainer?.classList.remove("text-red-600");
      keyboardLanContainer?.classList.add("text-green-600");
      keyboardLanContainer?.firstElementChild.firstElementChild.classList.add("hidden");
      keyboardLanContainer?.firstElementChild.lastElementChild.classList.remove("hidden");
    } else {
      keyboardLanContainer?.classList.add("text-red-600");
      keyboardLanContainer?.classList.remove("text-green-600");
      keyboardLanContainer?.firstElementChild.firstElementChild.classList.remove("hidden");
      keyboardLanContainer?.firstElementChild.lastElementChild.classList.add("hidden");
    }
    if (hasNumber && hasUpperCase && isValidLength) {
      loginTooltipDown?.classList.remove("active");
      // loginTooltip?.classList.add("bg-green-500");
    } else {
      // loginTooltip?.classList.remove("bg-green-500");
    }
  } else {
    loginTooltipDown?.classList.remove("active");
  }
};

const phoneOrEmailInput = document.getElementById("PasswordInput");
const showOrHiddenPass = document.getElementById("showOrHiddenPass");
showOrHiddenPass?.addEventListener("click", () => {
  if (showOrHiddenPass?.firstElementChild?.classList.contains("hidden")) {
    showOrHiddenPass?.firstElementChild?.classList.remove("hidden");
    showOrHiddenPass?.lastElementChild?.classList.add("hidden");
    showOrHiddenPass.previousElementSibling.type = "text";
  } else {
    showOrHiddenPass?.firstElementChild?.classList.add("hidden");
    showOrHiddenPass?.lastElementChild?.classList.remove("hidden");
    showOrHiddenPass.previousElementSibling.type = "password";
  }
});
const loginTooltipDown = document.querySelector(".login-tooltip-down");
const content = loginTooltipDown?.querySelector(".content");
const keyboardLanContainer = content?.lastElementChild;
const numberContainer = content?.lastElementChild?.previousElementSibling;
const upperCaseContainer =
  content?.lastElementChild?.previousElementSibling?.previousElementSibling;
const validLenContainer =
  content?.lastElementChild?.previousElementSibling?.previousElementSibling?.previousElementSibling;
phoneOrEmailInput?.addEventListener("blur", function (event) {
  loginTooltipDown?.classList.remove("active");
});
phoneOrEmailInput?.addEventListener("focus", function (event) {
  loginTooltipDown?.classList.add("active");
});
phoneOrEmailInput?.addEventListener("input", inputHandler);

const changePicture3pointOptionsContainer = document.getElementById(
  "changePicture3pointOptionsContainer"
);
const changePicture3pointOptionsContainerFunction = (e) => {
  e.preventDefault();
  // console.log("changePicture3pointOptionsContainerFunction");
  const next = e.target.lastElementChild;
  // console.log("next", next);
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

// const edit_Addresses_btns = [...document.querySelectorAll(".edit_Addresses_btn")];
// // console.log("edit_Addresses_btns", edit_Addresses_btns);
// edit_Addresses_btns?.forEach((edit_Addresses_btn) => {
//   edit_Addresses_btn.addEventListener("click", (e) => {
//     // console.log("edit_Addresses_btn", e.target);
//     const form = edit_Addresses_btn.closest(".AddressContainer")?.querySelector("form");
//     const ShowElements = [...form.querySelectorAll(".show")];
//     const EditElements = [...form.querySelectorAll(".edit")];
//     const checkBoxElements = [...form.querySelectorAll("input[type='checkbox']")];
//     const submitBtn = form.querySelector("button[type='submit']");
//     console.log("checkBoxElements", checkBoxElements);
//     if (ShowElements[0].classList.contains("hidden")) {
//       ShowElements.forEach((item, index) => {
//         item.classList.remove("hidden");
//         item.innerText = EditElements[index].value;
//       });
//       EditElements.forEach((item) => {
//         item.classList.add("hidden");
//       });
//       checkBoxElements.forEach((item) => {
//         item.disabled = true;
//       });
//       submitBtn.classList.add("hidden");
//     } else {
//       ShowElements.forEach((item) => {
//         item.classList.add("hidden");
//       });
//       EditElements.forEach((item, index) => {
//         item.classList.remove("hidden");
//         item.value = ShowElements[index].innerText;
//       });
//       checkBoxElements.forEach((item) => {
//         item.disabled = false;
//       });
//       submitBtn.classList.remove("hidden");
//     }
//   });
// });

const BillingAddressInput = document.getElementById("id_BillingAddressInput");
BillingAddressInput?.addEventListener("change", function () {
  const selectedOption = this.options[this.selectedIndex].text;
  const paragraph = BillingAddressInput.parentElement.previousElementSibling;
  paragraph.textContent = selectedOption;
});

const dashboardItemSignout = document.querySelector(".dashboard-item-signout");
const SignOutToast = document.getElementById("SignOutToast");
dashboardItemSignout?.addEventListener("click", () => {
  SignOutToast?.classList.toggle("active");
});
SignOutToast?.addEventListener("click", (e) => {
  const tar = e.target.classList;
  if (
    tar.contains("toast_container") ||
    tar.contains("close-btn") ||
    tar.contains("toast-close-box")
  ) {
    SignOutToastHandler();
  }
});
function SignOutToastHandler() {
  SignOutToast?.classList.remove("active");
  // singinOoverlayContainer?.classList.add("active");
  // singinOoverlayContainer?.classList.add("activeAnimation");
  // singinOoverlayContainer?.classList.add("activeAnimation-singin-overlay-box");
}
