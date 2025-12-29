const b = `<div class="singin-overlay-box overflow-y-hidden dark:text-neutral-100 dark:bg-neutral-800">
  <div class="singin-overlay-child-close-btn">×</div>
  <div class="singin-overlay-child flex flex-col scale-y-100 mb-3">
    <div class="singin-overlay-child-element rounded-lg overflow-hidden">
      <div
        class="w-5 h-5 min-h-5 min-w-5 rounded-full border-2 border-primary flex justify-center items-center"
      >
        <div class="w-3 h-3 rounded-full border-0 bg-primary"></div>
      </div>
      <div class="grow py-2 ps-3 pe-4 flex justify-between" id="selectLanguageShow">
        <div class="capitalize">english</div>
        <div class="uppercase">en</div>
      </div>
      <div class="plus bg-gray-200">+</div>
    </div>
    <div class="singin-overlay-child-accordion max-h-0">
      <div class="singin-overlay-child-fixed_first flex justify-center">
        <a href="#" class="" aria-label="save language">Save</a>
      </div>
      <div class="border-t-2 my-2 border-gray-300 w-full"></div>
      <div class="hidden">
        <input
          id="searchLanguageInput"
          type="text"
          class="grow my-1 ms-1 rounded-s-md p-2 focus:outline-none outline-none h-10"
          placeholder="Search..."
          autocomplete="off"
        />

        <div class="text-secondary bg-white flex justify-center items-center w-10 h-10 my-1 me-1">
          <svg
            class="w-4 h-4 rotate-90 text-inherit mr-[2px] font-bold"
            xmlns="http://www.w3.org/2000/svg"
          >
            <use
              class="w-[16px] h-[16px] font-bold"
              width="16px"
              height="16px"
              xlink:href="/__spritemap#sprite-search"
            ></use>
          </svg>
        </div>
      </div>
      <!-- overflow-y-auto -->
      <div class="flex flex-col w-full mt-4" id="languagesList">
        <div class="singin-overlay-child-accordion-items">
          <div class="circle"></div>
          <div class="grow showName">Persian</div>
          <div class="mr-2 showCode">FA</div>
        </div>
        <div class="singin-overlay-child-accordion-items">
          <div class="circle"></div>
          <div class="grow showName">Arabic</div>
          <div class="mr-2 showCode">AR</div>
        </div>
        <div class="singin-overlay-child-accordion-items hideitem">
          <div class="circle"></div>
          <div class="grow showName">English</div>
          <div class="mr-2 showCode">EN</div>
        </div>
        <div class="singin-overlay-child-accordion-items">
          <div class="circle"></div>
          <div class="grow showName">United States English</div>
          <div class="mr-2 showCode">US</div>
        </div>
        <div
          class="my-3 mx-6 p-2 cursor-pointer text-center bg-secondary4 text-white hover:bg-lightblue"
          id="seemoreLan"
        >
          see more +
        </div>
        <div class="h-96"></div>
      </div>
    </div>
  </div>

  <div class="singin-overlay-child flex flex-col scale-y-100 mb-3">
    <div class="singin-overlay-child-element rounded-lg overflow-hidden">
      <div
        class="w-5 h-5 min-h-5 min-w-5 rounded-full border-2 border-primary flex justify-center items-center"
      >
        <div class="w-3 h-3 rounded-full border-0 bg-primary"></div>
      </div>
      <div class="grow py-2 ps-3 pe-4 flex justify-between" id="selectCurrencyShow">
        <div>United States Dollar</div>
        <div class="uppercase">usd</div>
      </div>
      <div class="plus bg-gray-200">+</div>
    </div>
    <div class="singin-overlay-child-accordion max-h-0">
      <div class="singin-overlay-child-fixed_first flex justify-center">
        <a href="#" class="" aria-label="Scroll to our latest products section">Save</a>
      </div>
      <div class="border-t-2 my-2 border-gray-300 w-full"></div>
      <div class="hidden">
        <input
          type="text"
          class="grow my-1 ms-1 rounded-s-lg p-2 focus:outline-none outline-none h-10"
          placeholder="Search..."
          id="searchCurrencyInput"
          autocomplete="off"
        />
        <div
          class="bg-white text-secondary h-10 flex justify-center items-center w-10 min-w-10 my-1 me-1"
        >
          <svg
            class="w-4 h-4 rotate-90 text-inherit mr-[2px] font-bold"
            xmlns="http://www.w3.org/2000/svg"
          >
            <use
              class="w-[16px] h-[16px] font-bold"
              width="16px"
              height="16px"
              xlink:href="/__spritemap#sprite-search"
            ></use>
          </svg>
        </div>
      </div>
      <!-- overflow-y-auto -->
      <div class="flex flex-col w-full mt-4" id="CurrencyList">
        <div class="singin-overlay-child-accordion-items">
          <div class="circle"></div>
          <div class="grow showName">British pound sterling</div>
          <div class="mr-2 showCode">GBP</div>
        </div>
        <div class="singin-overlay-child-accordion-items">
          <div class="circle"></div>
          <div class="grow showName">Iranian rial</div>
          <div class="mr-2 showCode">IRR</div>
        </div>
        <div class="singin-overlay-child-accordion-items">
          <div class="circle"></div>
          <div class="grow showName">United Arab Emirates Dirham</div>
          <div class="mr-2 showCode">AED</div>
        </div>
        <div class="singin-overlay-child-accordion-items hideitem">
          <div class="circle"></div>
          <div class="grow showName">United States Dollar</div>
          <div class="mr-2 showCode">USD</div>
        </div>
        <div
          class="my-3 mx-6 p-2 cursor-pointer text-center bg-secondary4 text-white hover:bg-lightblue"
          id="seemoreCur"
        >
          see more +
        </div>
        <div class="h-96"></div>
      </div>
    </div>
  </div>

  <div class="singin-overlay-child-fixed text-lg font-semibold">
    <div class="border-t-2 mx-6 my-4"></div>

    <a
      class="singin-overlay-child-fixed_first flex justify-center"
      href="/dashboard.html"
      aria-label="My profile"
    >
      My profile
    </a>
    <div class="singin-overlay-child-fixed_second">

        <div class="relative w-full mx-auto">
        <img
          loading="lazy"
          class="rounded-full mx-auto"
          width="100px"
          height="100px"
          data-src="/assets/images/comment-profile-desktop.webp"
          alt="logo"
        />
        <div
          class="absolute bottom-0 right-1/3 w-8 h-8 bg-white rounded-full overflow-hidden flex items-center justify-center cursor-pointer  hover:bg-lightblue"
          onclick="document.getElementById('ProfileImageToast').classList.toggle('active')"
        >
          <svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
            <use
              class="w-6 h-6"
              width="24px"
              height="24px"
              xlink:href="/__spritemap#sprite-camera"
            ></use>
          </svg>
        </div>
      </div>

      <div class="iconItemLink-login mt-1">
        <div class="uppercase">hello hamed</div>
        <div>We're delighted to have you</div>
      </div>
      <div class="iconItemLink-login text-primary mt-5">
        <div class="uppercase text-primary">contact us</div>
        <div class="text-primary">We're always happy to connect</div>
      </div>
      <div class="iconItemLink-login text-primary">
        <div class="w-3/4 flex flex-row justify-around items-center">
          <svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg">
            <use
              class="w-[20px] h-[20px]"
              width="20px"
              height="20px"
              xlink:href="/__spritemap#sprite-facebookIcon"
            ></use>
          </svg>
          <svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg">
            <use
              class="w-[20px] h-[20px]"
              width="20px"
              height="20px"
              xlink:href="/__spritemap#sprite-twitterIcon"
            ></use>
          </svg>
          <svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg">
            <use
              class="w-[20px] h-[20px]"
              width="20px"
              height="20px"
              xlink:href="/__spritemap#sprite-LinkedInIcon"
            ></use>
          </svg>
          <svg class="iconItemSvg" xmlns="http://www.w3.org/2000/svg">
            <use
              class="w-[20px] h-[20px]"
              width="20px"
              height="20px"
              xlink:href="/__spritemap#sprite-instagram"
            ></use>
          </svg>
        </div>
        <div class="iconItemLink-login mt-5">
          <div class="text-primary text-2xl font-base hover:text-lightblue cursor-pointer">
            Sign out
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;

const a = document.createElement("div");
a.classList.add("signin-overlay-container");
a.setAttribute("id", "signin-overlay-container");
a.innerHTML = b;
document.body.appendChild(a);
