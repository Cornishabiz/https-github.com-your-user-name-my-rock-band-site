"use strict";

// 1. BAND PHOTO SLIDESHOW (Cycles through your 4 uploaded stage photos)
const bandSlides = [
  {
    src: "Spiked Mask.jpg",
    alt: "flyABBI Lead Performer in Spiked Visor",
    caption: "Persona 1: Spiked Mask"
  },
  {
    src: "NeonMask.jpg",
    alt: "flyABBI Neon LED Helmet with Braids",
    caption: "Persona 2: Neon Mask"
  },
  {
    src: "boltEyes.jpg",
    alt: "flyABBI Metallic Chainmail Mask",
    caption: "Persona 3: Bolt Eyes"
  },
  {
    src: "GoldHair.jpg",
    alt: "flyABBI Black and Gold Feline Mask",
    caption: "Persona 4: Gold Crown"
  }
];

let currentSlide = 0;

function showSlide(index) {
  const slideImg = document.getElementById("hero-slide-img");
  const slideCaption = document.getElementById("hero-slide-caption");
  if (!slideImg) return;

  if (index >= bandSlides.length) currentSlide = 0;
  else if (index < 0) currentSlide = bandSlides.length - 1;
  else currentSlide = index;

  slideImg.src = bandSlides[currentSlide].src;
  slideImg.alt = bandSlides[currentSlide].alt;
  if (slideCaption) {
    slideCaption.textContent = bandSlides[currentSlide].caption;
  }
}

function changeSlide(step) {
  showSlide(currentSlide + step);
}

window.changeSlide = changeSlide;

// Automatically cycle to the next photo every 3.5 seconds
setInterval(function () {
  changeSlide(1);
}, 3500);

// 2. INTERACTIVE FAQ ACCORDION
const accordionButtons = document.querySelectorAll(".faq-question");
accordionButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const answer = this.nextElementSibling;
    const isOpen = answer.style.display === "block";
    answer.style.display = isOpen ? "none" : "block";
    this.classList.toggle("open", !isOpen);
  });
});

// 3. FORM VALIDATION + LOCAL STORAGE
const fanForm = document.getElementById("vip-fan-form");
const formStatus = document.getElementById("form-status");
const savedBanner = document.getElementById("saved-fan-banner");

function loadSavedFan() {
  const savedName = localStorage.getItem("flyabbi_fan_name");
  const savedCity = localStorage.getItem("flyabbi_fan_city");
  if (savedName && savedBanner) {
    savedBanner.style.display = "block";
    savedBanner.textContent = "Welcome back, " + savedName + (savedCity ? " from " + savedCity : "") + "! Your VIP Tour Pass is active.";
  }
}

if (fanForm) {
  fanForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("fan-name").value.trim();
    const emailInput = document.getElementById("fan-email").value.trim();
    const cityInput = document.getElementById("fan-city").value.trim();

    if (nameInput === "" || emailInput === "" || cityInput === "") {
      formStatus.style.color = "#ff5a79";
      formStatus.textContent = "Please fill out your name, email, and city before submitting.";
      return;
    }

    if (!emailInput.includes("@") || !emailInput.includes(".")) {
      formStatus.style.color = "#ff5a79";
      formStatus.textContent = "Please enter a valid email address (example: fan@email.com).";
      return;
    }

    localStorage.setItem("flyabbi_fan_name", nameInput);
    localStorage.setItem("flyabbi_fan_city", cityInput);

    formStatus.style.color = "#4cc9f0";
    formStatus.textContent = "Success! You are registered for VIP updates and song voting.";
    loadSavedFan();
    fanForm.reset();
  });
}

// 4. BACK TO TOP BUTTON
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  // 4. BACK TO TOP BUTTON & STORM PARALLAX
const backToTopBtn = document.getElementById("back-to-top");
const stormBg = document.querySelector(".storm-parallax-bg");

window.addEventListener("scroll", function () {
  if (backToTopBtn) {
    if (window.scrollY > 250) {
      backToTopBtn.style.display = "block";
    } else {
      backToTopBtn.style.display = "none";
    }
  }

  if (stormBg) {
    stormBg.style.top = -(window.scrollY * 0.15) + "px";
  }
});

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

loadSavedFan();
});
}

loadSavedFan();
