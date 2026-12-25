(() => {
  const root = document.documentElement;
  const storageKey = "jg-cinematic-intro-seen";
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  function loadGsap() {
    if (window.gsap) return Promise.resolve(window.gsap);

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timeout = window.setTimeout(() => {
        script.remove();
        reject(new Error("The GSAP CDN request timed out."));
      }, 1400);

      script.src = "./assets/js/vendor/gsap.min.js";
      script.async = true;
      script.onload = () => {
        window.clearTimeout(timeout);
        if (window.gsap) resolve(window.gsap);
        else reject(new Error("GSAP loaded without its animation API."));
      };
      script.onerror = () => {
        window.clearTimeout(timeout);
        script.remove();
        reject(new Error("Unable to load GSAP."));
      };
      document.head.appendChild(script);
    });
  }

  try {
    if (
      motionPreference.matches ||
      window.location.hash ||
      window.scrollY > 0 ||
      localStorage.getItem(storageKey) === "true"
    ) {
      return;
    }
  } catch (error) {
    console.warn("Unable to read the intro preference; skipping the intro.", error);
    return;
  }

  root.classList.add("intro-pending");
  const introStartedAt = performance.now();
  const gsapPromise = loadGsap()
    .then((gsap) => ({ gsap }))
    .catch((error) => ({ error }));

  function initializeIntro() {
    if (root.dataset.introInitialized === "true") return;
    root.dataset.introInitialized = "true";
    if (window.location.hash || window.scrollY > 0 || motionPreference.matches) {
      root.classList.remove("intro-pending");
      return;
    }

    const intro = document.getElementById("cinematic-intro");
    const skipButton = document.getElementById("cinematic-intro-skip");
    if (!intro || !skipButton) {
      root.classList.remove("intro-pending");
      return;
    }

    let timeline;
    let watchdog;
    let finished = false;

    function rememberIntro() {
      try {
        localStorage.setItem(storageKey, "true");
      } catch (error) {
        console.warn("Unable to save the intro preference.", error);
      }
    }

    function cleanup() {
      window.clearTimeout(watchdog);
      document.removeEventListener("pointerdown", handlePointerInteraction, true);
      document.removeEventListener("wheel", finish);
      document.removeEventListener("keydown", handleKeydown, true);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", finish);
      motionPreference.removeEventListener?.("change", handleMotionChange);
    }

    function finish({ remember = true } = {}) {
      if (finished) return;
      finished = true;
      timeline?.kill();
      cleanup();

      const focusedSkip = document.activeElement === skipButton;
      const animatedElements = [
        intro,
        document.querySelector(".cinematic-intro-monogram"),
        document.querySelector(".cinematic-intro-rule"),
        document.querySelector(".cinematic-intro-name"),
        ...document.querySelectorAll(".cinematic-intro-line span"),
        document.querySelector(".cinematic-intro-descriptor"),
        ...document.querySelectorAll(
          ".header-inner > .brand, .desktop-nav, .header-actions, .hero-copy > .eyebrow, .hero-title, .hero-description, .hero-actions, .hero-proofline, .hero-portrait",
        ),
      ].filter(Boolean);

      if (window.gsap) {
        window.gsap.set(animatedElements, {
          clearProps: "clipPath,opacity,transform,transformOrigin,visibility",
        });
      }

      intro.hidden = true;
      skipButton.hidden = true;
      root.classList.remove("intro-pending");
      if (remember) rememberIntro();

      if (focusedSkip) {
        const heroTitle = document.querySelector(".hero-title");
        heroTitle?.setAttribute("tabindex", "-1");
        heroTitle?.focus({ preventScroll: true });
      }
    }

    function handleKeydown(event) {
      if (event.key === "Escape") {
        finish();
      } else if (
        (event.key === "Enter" || event.key === " ") &&
        !skipButton.contains(event.target)
      ) {
        finish();
      }
    }

    function handlePointerInteraction(event) {
      if (!skipButton.contains(event.target)) finish();
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") finish();
    }

    function handleMotionChange(event) {
      if (event.matches) finish();
    }

    function cubicBezier(x1, y1, x2, y2) {
      const sample = (a, b, t) =>
        3 * a * (1 - t) ** 2 * t + 3 * b * (1 - t) * t ** 2 + t ** 3;

      return (x) => {
        let low = 0;
        let high = 1;
        let t = x;

        for (let index = 0; index < 8; index += 1) {
          const estimate = sample(x1, x2, t);
          if (Math.abs(estimate - x) < 0.001) break;
          if (estimate < x) low = t;
          else high = t;
          t = (low + high) / 2;
        }

        return sample(y1, y2, t);
      };
    }

    function playIntro(gsap) {
      if (finished) return;

      rememberIntro();

      const monogram = document.querySelector(".cinematic-intro-monogram");
      const rule = document.querySelector(".cinematic-intro-rule");
      const name = document.querySelector(".cinematic-intro-name");
      const storyLines = [
        ...document.querySelectorAll(".cinematic-intro-line span"),
      ];
      const descriptor = document.querySelector(".cinematic-intro-descriptor");
      const headerItems = [
        ...document.querySelectorAll(
          ".header-inner > .brand, .desktop-nav, .header-actions",
        ),
      ];
      const heroEyebrow = document.querySelector(".hero-copy > .eyebrow");
      const heroTitle = document.querySelector(".hero-title");
      const heroDescription = document.querySelector(".hero-description");
      const heroActions = document.querySelector(".hero-actions");
      const heroProofline = document.querySelector(".hero-proofline");
      const heroPortrait = document.querySelector(".hero-portrait");
      const heroItems = [
        heroEyebrow,
        heroTitle,
        heroDescription,
        heroActions,
        heroProofline,
        heroPortrait,
      ].filter(Boolean);

      gsap.set([monogram, rule, name, ...storyLines, descriptor], {
        force3D: true,
      });
      gsap.set(headerItems, { autoAlpha: 0, y: 12 });
      gsap.set(heroItems, { autoAlpha: 0, y: 18 });
      gsap.set(heroPortrait, { autoAlpha: 0, y: 20, scale: 1.025 });

      timeline = gsap.timeline({
        defaults: { ease: cubicBezier(0.22, 1, 0.36, 1) },
        onComplete: finish,
      });

      timeline
        .to(monogram, { autoAlpha: 1, scale: 1, y: 0, duration: 0.55 }, 0.1)
        .to(rule, { autoAlpha: 1, scaleX: 1, duration: 0.48 }, 0.38)
        .to(name, { autoAlpha: 1, y: 0, duration: 0.42 }, 0.52)
        .to(
          storyLines[0],
          { autoAlpha: 1, yPercent: 0, duration: 0.56 },
          0.82,
        )
        .to(
          storyLines[1],
          { autoAlpha: 1, yPercent: 0, duration: 0.56 },
          1.04,
        )
        .to(descriptor, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.26)
        .to(
          intro,
          { clipPath: "inset(100% 0% 0% 0%)", duration: 0.84 },
          2.26,
        )
        .to(heroPortrait, { autoAlpha: 1, scale: 1, y: 0, duration: 0.95 }, 2.84)
        .to(heroEyebrow, { autoAlpha: 1, y: 0, duration: 0.45 }, 2.9)
        .to(heroTitle, { autoAlpha: 1, y: 0, duration: 0.68 }, 3.02)
        .to(
          heroDescription,
          { autoAlpha: 1, y: 0, duration: 0.52 },
          3.2,
        )
        .to(
          headerItems,
          { autoAlpha: 1, y: 0, duration: 0.46, stagger: 0.07 },
          3.55,
        )
        .to(heroActions, { autoAlpha: 1, y: 0, duration: 0.48 }, 3.86)
        .to(heroProofline, { autoAlpha: 1, y: 0, duration: 0.5 }, 4.48);
    }

    skipButton.addEventListener("click", finish);
    document.addEventListener("pointerdown", handlePointerInteraction, true);
    document.addEventListener("wheel", finish, { once: true, passive: true });
    document.addEventListener("keydown", handleKeydown, true);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", finish, { once: true });
    motionPreference.addEventListener?.("change", handleMotionChange);

    const maxIntroDuration = 5500;
    watchdog = window.setTimeout(
      () => finish({ remember: false }),
      Math.max(0, maxIntroDuration - (performance.now() - introStartedAt)),
    );

    gsapPromise
      .then(({ gsap, error }) => {
        if (finished) return;
        if (error) throw error;
        playIntro(gsap);
      })
      .catch((error) => {
        if (!finished) {
          console.warn("The intro was skipped because GSAP is unavailable.", error);
          finish({ remember: false });
        }
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeIntro, {
      once: true,
    });
  } else {
    initializeIntro();
  }
})();
