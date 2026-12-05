(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const menuToggle = $("#menuToggle");
  const siteNav = $("#siteNav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    $$("a", siteNav).forEach(link => link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const filters = $$(".filter-tab");
  const projectCards = $$(".project-card[data-category]");
  filters.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  }));

  const copyButton = $("#copyEmail");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email || "bhupendrasinghdeora24@gmail.com";
      const status = $("#copyStatus");
      try {
        await navigator.clipboard.writeText(email);
        if (status) status.textContent = "Copied!";
        copyButton.setAttribute("aria-label", "Email address copied");
      } catch {
        if (status) status.textContent = email;
      }
    });
  }

  const progress = $("#readingProgress");
  const backTop = $("#backTop");
  let ticking = false;
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = percent + "%";
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 520);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });
  updateScrollUI();
  if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Keep page motion subtle and disable it for visitors who prefer reduced motion.
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$(".project-card, .tool-card, .journey-list article, .metrics-band > div").forEach(item => {
      item.classList.add("reveal-ready");
      observer.observe(item);
    });
  }

  // Accessible gallery lightbox used by the project case studies.
  const galleryButtons = $$(".gallery-slide");
  const lightbox = $("#lightbox");
  if (galleryButtons.length && lightbox) {
    let activeGalleryIndex = 0;
    const title = $("#lightboxTitle");
    const caption = $("#lightboxCaption");
    const visual = $("#lightboxVisual");
    const renderGallery = () => {
      const item = galleryButtons[activeGalleryIndex];
      if (title) title.textContent = item.dataset.title || "Project screenshot";
      if (caption) caption.textContent = item.dataset.caption || "";
      if (visual) visual.innerHTML = "<b>SCREENSHOT PLACEHOLDER</b>";
    };
    const closeGallery = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };
    const openGallery = index => {
      activeGalleryIndex = index;
      renderGallery();
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $("#lightboxClose")?.focus();
    };
    galleryButtons.forEach((button, index) => button.addEventListener("click", () => openGallery(index)));
    $("#lightboxClose")?.addEventListener("click", closeGallery);
    $("#lightboxPrev")?.addEventListener("click", () => {
      activeGalleryIndex = (activeGalleryIndex - 1 + galleryButtons.length) % galleryButtons.length;
      renderGallery();
    });
    $("#lightboxNext")?.addEventListener("click", () => {
      activeGalleryIndex = (activeGalleryIndex + 1) % galleryButtons.length;
      renderGallery();
    });
    lightbox.addEventListener("click", event => { if (event.target === lightbox) closeGallery(); });
    document.addEventListener("keydown", event => {
      if (!lightbox.classList.contains("open")) return;
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft") $("#lightboxPrev")?.click();
      if (event.key === "ArrowRight") $("#lightboxNext")?.click();
    });
  }

})();
