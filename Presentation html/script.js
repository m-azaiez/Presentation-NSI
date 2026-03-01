const slides = Array.from(document.querySelectorAll(".slide"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const slideCounter = document.getElementById("slideCounter");

let currentSlide = 0;
let touchStartX = 0;

function clampIndex(index) {
  if (index < 0) return 0;
  if (index >= slides.length) return slides.length - 1;
  return index;
}

function updateSlide(targetIndex) {
  currentSlide = clampIndex(targetIndex);
  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentSlide);
  });

  slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
  const progress = ((currentSlide + 1) / slides.length) * 100;
  progressBar.style.width = `${progress}%`;
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    updateSlide(currentSlide + 1);
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    updateSlide(currentSlide - 1);
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") {
    event.preventDefault();
    nextSlide();
    return;
  }

  if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    event.preventDefault();
    prevSlide();
    return;
  }

  if (event.key === "Home") {
    event.preventDefault();
    updateSlide(0);
    return;
  }

  if (event.key === "End") {
    event.preventDefault();
    updateSlide(slides.length - 1);
    return;
  }
});

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

document.addEventListener(
  "touchstart",
  (event) => {
    touchStartX = event.changedTouches[0].clientX;
  },
  { passive: true }
);

document.addEventListener(
  "touchend",
  (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const delta = touchEndX - touchStartX;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) nextSlide();
    if (delta > 0) prevSlide();
  },
  { passive: true }
);

updateSlide(0);
