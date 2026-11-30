// Smooth navigation for "SWIPE IT UP!", side dots, and keyboard arrows
document.addEventListener("DOMContentLoaded", () => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dots = Array.from(document.querySelectorAll(".slide-dot"));
  const swipeUpBtn = document.getElementById("swipe-up-btn");

  const scrollToSlide = (index) => {
    const target = slides[index];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (swipeUpBtn) {
    swipeUpBtn.addEventListener("click", () => {
      scrollToSlide(1);
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => scrollToSlide(idx));
  });

  // Update active dot on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = slides.indexOf(entry.target);
          dots.forEach((d, i) => d.classList.toggle("active", i === idx));
        }
      });
    },
    { threshold: 0.45 }
  );

  slides.forEach((slide) => observer.observe(slide));

  // Keyboard arrow navigation between slides
  window.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const activeIdx = dots.findIndex((d) => d.classList.contains("active"));
    if (activeIdx === -1) return;

    if (e.key === "ArrowDown" && activeIdx < slides.length - 1) {
      e.preventDefault();
      scrollToSlide(activeIdx + 1);
    } else if (e.key === "ArrowUp" && activeIdx > 0) {
      e.preventDefault();
      scrollToSlide(activeIdx - 1);
    }
  });
});
