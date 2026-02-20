/*GLOBAL SELECTORS*/

const header = document.querySelector(".header");
const floating = document.querySelector(".floating-title");

const heroSection = document.querySelector(".hero");
const newSection = document.querySelector("#new");

const newTitle = document.getElementById("newTitle");
const bestsellerTitle = document.getElementById("bestsellerTitle");


/*MOBILE MENU*/

const menuToggle = document.querySelector(".menu-toggle");
const headerNav = document.querySelector(".header-nav");

if (menuToggle && headerNav) {
  menuToggle.addEventListener("click", () => {
    headerNav.classList.toggle("active");
  });
}


/*FAQ CATEGORY SWITCH*/

const faqButtons = document.querySelectorAll(".faq-btn");
const faqGroups = document.querySelectorAll(".faq-group");

faqButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    faqButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    faqGroups.forEach(group => group.classList.remove("active"));

    const target = document.querySelector(`.faq-group[data-category="${category}"]`);
    if (target) target.classList.add("active");
  });
});


/*FAQ ACCORDION*/

document.querySelectorAll(".faq-question").forEach(question => {
  question.addEventListener("click", () => {
    const item = question.parentElement;
    const answer = item.querySelector(".faq-answer");

    if (!answer) return;

    if (item.classList.contains("active")) {
      answer.style.height = "0px";
      item.classList.remove("active");
    } else {
      item.classList.add("active");
      answer.style.height = answer.scrollHeight + "px";
    }
  });
});


/*HEADER SHADOW ON SCROLL*/

window.addEventListener("scroll", () => {
  if (!header) return;

  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


/*CURRENCY DROPDOWN*/

const currencyBtn = document.querySelector(".currency-btn");
const currencyDropdown = document.querySelector(".currency-dropdown");
const currencyOptions = document.querySelectorAll(".currency-option");
const selectedCurrency = document.getElementById("selectedCurrency");

if (currencyBtn && currencyDropdown) {

  currencyBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currencyDropdown.classList.toggle("active");
  });

  currencyOptions.forEach(option => {
    option.addEventListener("click", () => {
      if (selectedCurrency) {
        selectedCurrency.textContent = option.dataset.value;
      }
      currencyDropdown.classList.remove("active");
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".currency-wrapper")) {
      currencyDropdown.classList.remove("active");
    }
  });
}


/*COLLECTION VIDEO HOVER*/

document.querySelectorAll(".collection-media-wrapper").forEach(wrapper => {

  const video = wrapper.querySelector(".collection-video");
  if (!video) return;

  wrapper.addEventListener("mouseenter", () => {
    video.currentTime = 0;
    video.play();
  });

  wrapper.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });

});


/*FLOATING TITLE COLOR SWITCH */

function updateFloatingMode() {

  if (!floating || !newSection) return;

  const floatingRect = floating.getBoundingClientRect();
  const newRect = newSection.getBoundingClientRect();

  const isOverWhite =
    floatingRect.bottom > newRect.top &&
    floatingRect.top < newRect.bottom;

  if (isOverWhite) {
    floating.classList.add("white-mode");
    floating.classList.remove("video-mode");
  } else {
    floating.classList.add("video-mode");
    floating.classList.remove("white-mode");
  }
}

window.addEventListener("scroll", updateFloatingMode);
window.addEventListener("resize", updateFloatingMode);


/* SMOOTH PUSH SYSTEM*/

let newCurrent = 0;
let bestCurrent = 0;

function calculateTarget(title) {

  if (!floating || !title) return 0;

  const floatingRect = floating.getBoundingClientRect();
  const titleRect = title.getBoundingClientRect();
  const parentRect = title.parentElement.getBoundingClientRect();

  let overlap = floatingRect.bottom - titleRect.top;
  if (overlap < 0) overlap = 0;

  const maxPush = parentRect.bottom - titleRect.top - titleRect.height;

  return Math.min(overlap, maxPush);
}

function animate() {

  if (newTitle) {
    const newTarget = calculateTarget(newTitle);
    newCurrent += (newTarget - newCurrent) * 0.18;
    newTitle.style.transform = `translateY(${newCurrent}px)`;
  }

  if (bestsellerTitle) {
    const bestTarget = calculateTarget(bestsellerTitle);
    bestCurrent += (bestTarget - bestCurrent) * 0.18;
    bestsellerTitle.style.transform = `translateY(${bestCurrent}px)`;
  }

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);