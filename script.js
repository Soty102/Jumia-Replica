const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const flashTime = document.querySelector("#flash-time");
const menuToggle = document.querySelector("#menu-toggle");
const categoryMenu = document.querySelector(".category-menu");
const menuClose = document.querySelector("#menu-close-btn");

let activeSlide = 0;
let sliderInterval;

function renderSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  activeSlide = (activeSlide + 1) % slides.length;
  renderSlide(activeSlide);
}

function startSlider() {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(nextSlide, 4200);
}

function wireSlider() {
  if (!slides.length || !dots.length) return;

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      activeSlide = Number(dot.dataset.slide);
      renderSlide(activeSlide);
      startSlider();
    });
  });

  renderSlide(activeSlide);
  startSlider();
}

function nextFlashDeadline() {
  const now = new Date();
  const end = new Date(now);
  end.setMinutes(0, 0, 0);

  const nextHourBlock = now.getHours() % 2 === 0 ? 2 : 1;
  end.setHours(now.getHours() + nextHourBlock);
  return end;
}

let flashDeadline = nextFlashDeadline();

function updateFlashTimer() {
  if (!flashTime) return;

  const now = new Date();
  if (now >= flashDeadline) {
    flashDeadline = nextFlashDeadline();
  }

  const diffMs = flashDeadline - now;
  const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
    2,
    "0",
  );
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  flashTime.textContent = `Time Left: ${hours}h : ${minutes}m : ${seconds}s`;
}

wireSlider();
updateFlashTimer();
setInterval(updateFlashTimer, 1000);

// Mobile Menu Toggle
if (menuToggle && categoryMenu) {
  menuToggle.addEventListener("click", () => {
    categoryMenu.classList.toggle("active");
  });

  if (menuClose) {
    menuClose.addEventListener("click", () => {
      categoryMenu.classList.remove("active");
    });
  }
}

// Card Slider Navigation
const sliders = document.querySelectorAll('.slider-container');

sliders.forEach(container => {
  const track = container.querySelector('.card-slider');
  const prevBtn = container.querySelector('.prev-arrow');
  const nextBtn = container.querySelector('.next-arrow');

  if (track && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -500, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: 500, behavior: 'smooth' });
    });
  }
});
