// ===== Rowell Mendoza Quibrantos — Portfolio Interactions =====
(() => {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  // Mobile menu
  const setMenu = (open) => {
    links.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Active nav highlight
  const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
  const sections = navAnchors.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // Lazy-load heavy Student Management System preview on button click
  document.querySelectorAll("[data-toggle-iframe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const iframe = document.getElementById(btn.dataset.toggleIframe);
      const wrap = iframe.closest(".app-frame-wrap");
      const opening = wrap.hidden;
      wrap.hidden = !opening;
      if (opening && !iframe.src) iframe.src = iframe.dataset.src;
      btn.textContent = opening ? "Hide Live Preview" : "Load Live Preview";
    });
  });

  // Animated Gallery Carousel (horizontal thumb scroll only — never jumps the page)
  const track = document.getElementById("carTrack");
  const slides = [...track.querySelectorAll(".carousel__slide")];
  const thumbsWrap = document.getElementById("carThumbs");
  const countEl = document.getElementById("carCount");
  const barEl = document.getElementById("carBar");
  const carouselEl = document.getElementById("carousel");
  const INTERVAL = 4500;
  let index = 0;
  let elapsed = 0;
  let paused = false;
  let ticker = null;

  slides.forEach((slide, i) => {
    const img = slide.querySelector("img");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "carousel__thumb";
    btn.setAttribute("aria-label", `View photo ${i + 1}`);
    btn.innerHTML = `<img src="${img.getAttribute("src")}" alt="" loading="lazy" />`;
    btn.addEventListener("click", () => { go(i); resetProgress(); });
    thumbsWrap.appendChild(btn);
  });
  const thumbs = [...thumbsWrap.querySelectorAll(".carousel__thumb")];

  function go(n) {
    index = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    thumbs.forEach((t, i) => t.classList.toggle("is-active", i === index));
    countEl.textContent = `${index + 1} / ${slides.length}`;
    const activeThumb = thumbs[index];
    if (activeThumb) {
      const targetLeft = activeThumb.offsetLeft - (thumbsWrap.clientWidth - activeThumb.clientWidth) / 2;
      thumbsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }

  function resetProgress() {
    elapsed = 0;
    barEl.style.width = "0%";
  }

  function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (ticker) clearInterval(ticker);
    ticker = setInterval(() => {
      if (paused) return;
      elapsed += 100;
      barEl.style.width = `${Math.min(100, (elapsed / INTERVAL) * 100)}%`;
      if (elapsed >= INTERVAL) {
        go(index + 1);
        resetProgress();
      }
    }, 100);
  }

  document.getElementById("carPrev").addEventListener("click", () => { go(index - 1); resetProgress(); });
  document.getElementById("carNext").addEventListener("click", () => { go(index + 1); resetProgress(); });
  carouselEl.addEventListener("mouseenter", () => (paused = true));
  carouselEl.addEventListener("mouseleave", () => (paused = false));

  let startX = 0;
  track.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; paused = true; }, { passive: true });
  track.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); resetProgress(); }
    paused = false;
  });

  go(0);
  startAuto();

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  let lbIdx = 0;

  const showLb = (i) => {
    lbIdx = (i + slides.length) % slides.length;
    const img = slides[lbIdx].querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = slides[lbIdx].querySelector("figcaption span")?.textContent || "";
  };
  const openLb = (i) => {
    paused = true;
    showLb(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  };
  const closeLb = () => {
    lb.hidden = true;
    document.body.style.overflow = "";
    paused = false;
  };

  slides.forEach((slide, i) => slide.addEventListener("click", () => openLb(i)));
  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", () => showLb(lbIdx - 1));
  document.getElementById("lbNext").addEventListener("click", () => showLb(lbIdx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("open")) setMenu(false);
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbIdx - 1);
    if (e.key === "ArrowRight") showLb(lbIdx + 1);
  });

  // Google Analytics event tracking
  document.querySelectorAll("a[download]").forEach((el) => {
    el.addEventListener("click", () => {
      if (typeof gtag === "function") gtag("event", "cv_download", { file_name: "Rowell-Quibrantos-CV.pdf" });
    });
  });
  document.querySelectorAll('a[href^="mailto:"], a[href^="https://wa.me/"]').forEach((el) => {
    el.addEventListener("click", () => {
      if (typeof gtag === "function") {
        gtag("event", "contact_click", { contact_channel: el.href.startsWith("mailto:") ? "email" : "whatsapp" });
      }
    });
  });
})();
