(() => {
  "use strict";
  const chapters = [...document.querySelectorAll(".chapter[data-chapter]")];
  const progress = document.getElementById("progress-bar");
  const railFill = document.getElementById("rail-fill");
  const railCurrent = document.getElementById("rail-current");
  const motionToggle = document.querySelector(".motion-toggle");
  const dialog = document.getElementById("case-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogCopy = document.getElementById("dialog-copy");
  const dialogTools = document.getElementById("dialog-tools");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let motionOff = reducedMotion;

  function setActive(chapter) {
    chapters.forEach(section => section.classList.toggle("is-active", section === chapter));
    if (chapter) {
      railCurrent.textContent = chapter.dataset.chapter;
      railFill.style.height = (Number(chapter.dataset.chapter) / chapters.length * 100) + "%";
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target);
    }, {threshold:[0.18,0.35,0.55,0.72],rootMargin:"-12% 0px -12% 0px"});
    chapters.forEach(section => observer.observe(section));
  } else {
    chapters.forEach(section => section.classList.add("is-active"));
  }

  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.width = (ratio * 100) + "%";
  }
  window.addEventListener("scroll", updateProgress, {passive:true});
  window.addEventListener("resize", updateProgress);
  updateProgress();

  if (motionToggle) {
    motionToggle.setAttribute("aria-pressed", String(motionOff));
    if (motionOff) document.body.classList.add("motion-off");
    motionToggle.addEventListener("click", () => {
      motionOff = !motionOff;
      document.body.classList.toggle("motion-off", motionOff);
      motionToggle.setAttribute("aria-pressed", String(motionOff));
    });
  }

  document.querySelectorAll(".archive-grid button[data-title]").forEach(card => {
    card.addEventListener("click", () => {
      dialogTitle.textContent = card.dataset.title || "Project";
      dialogCopy.textContent = card.dataset.copy || "Project details";
      dialogTools.textContent = card.dataset.tools || "Analytics project";
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  });
  document.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && dialog?.open) dialog.close();
  });

  // Pointer parallax is deliberately subtle and disabled for touch/reduced-motion.
  if (!reducedMotion && !("ontouchstart" in window)) {
    const hero = document.querySelector(".hero-photo img");
    window.addEventListener("pointermove", event => {
      if (!hero || document.body.classList.contains("motion-off")) return;
      const x = (event.clientX / window.innerWidth - .5) * 5;
      const y = (event.clientY / window.innerHeight - .5) * 4;
      hero.style.transform = "scale(1.05) translate(" + x + "px," + y + "px)";
    }, {passive:true});
  }
})();