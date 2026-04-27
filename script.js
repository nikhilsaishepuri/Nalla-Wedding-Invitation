document.addEventListener("DOMContentLoaded", () => {
  const doorOverlay = document.getElementById("doorOverlay");
  const openBtn = document.getElementById("openBtn");
  const mainContent = document.getElementById("mainContent");
  const ganesha = document.querySelector(".ganesha-icon");
  const bgMusic = document.getElementById("bgMusic");

  // --- 1. Language Toggle Content ---
  const translations = {
    en: {
      nalla: "Nalla's <br>Wedding Invitation",
      tap: "Tap on Ganesh",
      invite:
        "We solicit your gracious presence with family and friends on the auspicious occasion of the marriage of our second son.<br><strong>Smt. Nalla Lakshmi - Sri. Krishna</strong><br>cordially invite you...",
      sumu: "SUMUHURTHAM",
      date: "On Wednesday, April 29th, 2026",
      venue: "VENUE",
      lunch: "Lunch Follows",
      map: "LOCATION",
      await: "Awaiting the Auspicious Day",
      regards:
        "With love and regards,<br><strong>Smt. Nalla Lakshmi - Sri. Krishna</strong>",
    },
    te: {
      nalla: "నల్లా వారి <br>వివాహ ఆహ్వాన శుభలేఖ",
      tap: "గణపతిని తాకండి",
      invite:
        "మా ద్వితీయ కుమారుని వివాహ మహోత్సవమునకు మీ కుటుంబ సమేతంగా విచ్చేసి నూతన వధూవరులను ఆశీర్వదించవలసిందిగా ప్రార్థిస్తున్నాము.<br><strong>శ్రీమతి నల్లా లక్ష్మి - శ్రీ కృష్ణ</strong><br>మీకు సాదర ఆహ్వానం పలుకుతున్నారు...",
      sumu: "సుముహూర్తం",
      date: "బుధవారం, 29 ఏప్రిల్, 2026",
      venue: "కళ్యాణ వేదిక",
      lunch: "భోజనము కలదు",
      map: "చిరునామా",
      await: "శుభ ముహూర్తం కోసం ఎదురుచూస్తున్నాము",
      regards:
        "ఆహ్వానించువారు:<br><strong>శ్రీమతి నల్లా లక్ష్మి - శ్రీ కృష్ణ</strong>",
    },
  };

  document.querySelectorAll(".btn-lang").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // Don't trigger door opening
      const lang = btn.id === "btn-en" ? "en" : "te";

      // UI Toggle
      document
        .querySelectorAll(".btn-lang")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Apply translations
      document.getElementById("txt-nalla").innerHTML = translations[lang].nalla;
      document.getElementById("txt-tap").innerText = translations[lang].tap;
      document.getElementById("txt-invite").innerHTML =
        translations[lang].invite;
      document.getElementById("txt-sumu-title").innerText =
        translations[lang].sumu;
      document.getElementById("txt-date").innerText = translations[lang].date;
      document.getElementById("txt-venue-title").innerText =
        translations[lang].venue;
      document.getElementById("txt-lunch").innerText = translations[lang].lunch;
      document.getElementById("txt-map-title").innerText =
        translations[lang].map;
      document.getElementById("txt-await").innerText = translations[lang].await;
      document.getElementById("txt-regards").innerHTML =
        translations[lang].regards;
    });
  });

  // --- 2. Handle Door Opening ---
  openBtn.addEventListener("click", () => {
    if (bgMusic) bgMusic.play().catch(() => console.log("Audio play blocked"));
    doorOverlay.classList.add("doors-open");
    mainContent.style.display = "block";
    setTimeout(() => {
      mainContent.classList.add("ready");
      document.body.style.overflowY = "auto";
    }, 50);
    setTimeout(() => doorOverlay.classList.add("doors-hide"), 1600);
  });

  // --- 3. Scroll Reveal ---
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

  // --- 4. Ganesha Dynamic Resizing ---
  window.addEventListener("scroll", () => {
    if (!mainContent.classList.contains("ready")) return;
    const scrolled = window.scrollY;
    const progress = Math.min(scrolled / 300, 1);
    ganesha.style.width = 300 - progress * 180 + "px";
    ganesha.style.opacity = 1 - progress * 0.3;
  });

  // --- 5. Countdown Timer ---
  const target = new Date(2026, 3, 29, 10, 26, 0).getTime();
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
