const slides = Array.from(document.querySelectorAll(".slide"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const notesBtn = document.getElementById("notesBtn");
const closeNotesBtn = document.getElementById("closeNotesBtn");
const notesPanel = document.getElementById("notesPanel");
const notesText = document.getElementById("notesText");
const progressBar = document.getElementById("progressBar");
const slideCounter = document.getElementById("slideCounter");

let currentSlide = 0;
let notesVisible = false;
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

  const activeNotes = slides[currentSlide].dataset.notes || "";
  notesText.textContent = activeNotes;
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

function toggleNotes(forceOpen) {
  notesVisible = typeof forceOpen === "boolean" ? forceOpen : !notesVisible;
  notesPanel.classList.toggle("visible", notesVisible);
  notesPanel.setAttribute("aria-hidden", String(!notesVisible));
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

  if (event.key.toLowerCase() === "n") {
    event.preventDefault();
    toggleNotes();
  }
});

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);
notesBtn.addEventListener("click", () => toggleNotes());
closeNotesBtn.addEventListener("click", () => toggleNotes(false));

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
