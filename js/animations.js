(function () {
  const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  let lenis = null;
  let initialized = false;

  function initLenis() {
    if (prefersReduced() || !window.Lenis) return;

    lenis = new window.Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.85
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);
  }

  function splitDisplayText() {
    qsa("[data-split]").forEach((element) => {
      if (element.dataset.splitDone) return;
      const text = element.textContent.trim();
      if (!text) return;

      element.setAttribute("aria-label", text);
      element.innerHTML = text
        .split(/\s+/)
        .map((word) => `<span class="word-mask" aria-hidden="true"><span>${escapeHTML(word)}</span></span>`)
        .join(" ");
      element.dataset.splitDone = "true";
    });
  }

  function initGsap() {
    if (prefersReduced() || !window.gsap) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    splitDisplayText();

    qsa(".word-mask span").forEach((word) => {
      gsap.fromTo(word, {
        yPercent: 110,
        rotate: 4,
        opacity: 0
      }, {
        yPercent: 0,
        rotate: 0,
        opacity: 1,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.04,
        scrollTrigger: ScrollTrigger ? {
          trigger: word.closest("[data-split]") || word,
          start: "top 86%",
          once: true
        } : undefined
      });
    });

    qsa("[data-reveal]").forEach((element) => {
      gsap.fromTo(element, {
        autoAlpha: 0,
        y: 32,
        clipPath: "inset(0 0 12% 0)"
      }, {
        autoAlpha: 1,
        y: 0,
        clipPath: "inset(0 0 0% 0)",
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: ScrollTrigger ? {
          trigger: element,
          start: "top 88%",
          once: true
        } : undefined
      });
    });

    qsa("[data-counter]").forEach((element) => {
      const target = Number(element.dataset.counter);
      const original = element.textContent.trim();
      const suffix = original.replace(/[0-9.,]/g, "");
      const state = { value: 0 };

      gsap.to(state, {
        value: target,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: ScrollTrigger ? {
          trigger: element,
          start: "top 90%",
          once: true
        } : undefined,
        onUpdate: () => {
          const value = Math.round(state.value);
          element.textContent = `${value.toLocaleString("pt-BR")}${suffix}`;
        },
        onComplete: () => {
          element.textContent = original;
        }
      });
    });
  }

  function initCursor() {
    const cursor = document.querySelector(".cursor");
    if (!cursor || prefersReduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.documentElement.classList.add("has-custom-cursor");

    let x = 0;
    let y = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (x - currentX) * 0.22;
      currentY += (y - currentY) * 0.22;
      cursor.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", (event) => {
      x = event.clientX;
      y = event.clientY;
      cursor.classList.add("is-visible");
    });

    window.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));

    document.addEventListener("mouseover", (event) => {
      if (event.target.closest("a, button, [role='button']")) cursor.classList.add("is-active");
    });

    document.addEventListener("mouseout", (event) => {
      if (event.target.closest("a, button, [role='button']")) cursor.classList.remove("is-active");
    });

    requestAnimationFrame(tick);
  }

  function init() {
    if (initialized) return;
    initialized = true;
    initLenis();
    initGsap();
    initCursor();
  }

  function refresh() {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  window.SiteAnimations = { init, refresh };
})();
