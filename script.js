document.addEventListener("DOMContentLoaded", () => {
  const doorOverlay = document.getElementById("doorOverlay");
  const openBtn = document.getElementById("openBtn");
  const mainContent = document.getElementById("mainContent");
  const ganesha = document.querySelector(".ganesha-icon");
  const coupleWrapper = document.querySelector(".couple-wrapper");
  const bgMusic = document.getElementById("bgMusic");

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      bgMusic.pause();
    }
  });
  window.addEventListener("blur", () => {
    bgMusic.pause();
  });

  window.addEventListener("focus", () => {
    bgMusic.play().catch(() => {});
  });
  // --- 1. Handle Door Opening ---
  openBtn.addEventListener("click", () => {
    if (bgMusic) {
      bgMusic.currentTime = 0;
      bgMusic.play().catch(() => {});
    }

    doorOverlay.classList.add("doors-open");
    mainContent.style.display = "block";

    setTimeout(() => {
      mainContent.classList.add("ready");
      document.body.style.overflowY = "auto";
    }, 50);

    // Completely remove doors after animation to free up scroll
    setTimeout(() => {
      doorOverlay.classList.add("doors-hide");
    }, 1600);
  });

  // --- 2. Scroll Reveal Animation ---
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.1 },
  );

  document
    .querySelectorAll(".animate-up")
    .forEach((el) => observer.observe(el));

  // --- 3. Dynamic Ganesha Resizing ---
  window.addEventListener("scroll", () => {
    if (!mainContent.classList.contains("ready")) return;
    const scrolled = window.scrollY;
    const progress = Math.min(scrolled / 300, 1);

    const currentWidth = 300 - progress * 180;
    ganesha.style.width = currentWidth + "px";
    ganesha.style.opacity = 1 - progress * 0.3;
  });

  // --- 4. Countdown Timer ---
  const target = new Date(2026, 3, 29, 10, 26, 0).getTime(); // April is 3 (0-indexed)

  const updateTimer = () => {
    const now = new Date().getTime();
    const diff = target - now;
    if (diff <= 0) return;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = d.toString().padStart(2, "0");
    document.getElementById("hours").innerText = h.toString().padStart(2, "0");
    document.getElementById("mins").innerText = m.toString().padStart(2, "0");
    document.getElementById("secs").innerText = s.toString().padStart(2, "0");
  };

  setInterval(updateTimer, 1000);
  updateTimer();
});
