(() => {
  const canvas = document.querySelector("[data-hero-network]");
  const hero = canvas?.closest(".hero");
  if (!canvas || !hero) return;

  const context = canvas.getContext("2d", { alpha: true });
  if (!context) {
    console.warn("The ambient hero network could not initialize its canvas.");
    return;
  }

  const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  const compactViewport = window.matchMedia("(max-width: 640px)");
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let particles = [];
  let frameRequest = null;
  let lastFrame = 0;
  let heroVisible = true;
  let networkColor = "93, 111, 118";

  function createParticles() {
    const compact = compactViewport.matches;
    const areaPerParticle = compact ? 23000 : 26000;
    const minimum = compact ? 9 : 24;
    const maximum = compact ? 18 : 48;
    const count = Math.min(
      maximum,
      Math.max(minimum, Math.round((width * height) / areaPerParticle)),
    );

    return Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 5,
      vy: (Math.random() - 0.5) * 5,
    }));
  }

  function drawFrame(deltaSeconds = 0) {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      particle.x += particle.vx * deltaSeconds;
      particle.y += particle.vy * deltaSeconds;

      if (particle.x < -8) particle.x = width + 8;
      else if (particle.x > width + 8) particle.x = -8;
      if (particle.y < -8) particle.y = height + 8;
      else if (particle.y > height + 8) particle.y = -8;
    });

    const maxDistance = compactViewport.matches ? 98 : 142;
    const maxDistanceSquared = maxDistance * maxDistance;

    context.lineWidth = 0.65;
    for (let index = 0; index < particles.length; index += 1) {
      const first = particles[index];
      for (
        let neighborIndex = index + 1;
        neighborIndex < particles.length;
        neighborIndex += 1
      ) {
        const second = particles[neighborIndex];
        const dx = first.x - second.x;
        const dy = first.y - second.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared >= maxDistanceSquared) continue;

        const opacity = (1 - Math.sqrt(distanceSquared) / maxDistance) * 0.13;
        context.strokeStyle = `rgba(${networkColor}, ${opacity})`;
        context.beginPath();
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.stroke();
      }
    }

    context.fillStyle = `rgba(${networkColor}, 0.34)`;
    particles.forEach(({ x, y }) => {
      context.beginPath();
      context.arc(x, y, 1.15, 0, Math.PI * 2);
      context.fill();
    });
  }

  function updateNetworkColor() {
    networkColor =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--ambient-network")
        .trim() || "93, 111, 118";
  }

  function resize() {
    const bounds = hero.getBoundingClientRect();
    const nextWidth = bounds.width;
    const nextHeight = bounds.height;
    const nextPixelRatio = Math.min(
      window.devicePixelRatio || 1,
      compactViewport.matches ? 1.25 : 1.5,
    );
    if (
      nextWidth === width &&
      nextHeight === height &&
      nextPixelRatio === pixelRatio
    ) {
      return;
    }

    width = nextWidth;
    height = nextHeight;
    pixelRatio = nextPixelRatio;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    particles = createParticles();
    drawFrame();
  }

  function canAnimate() {
    return (
      !motionPreference.matches &&
      !document.hidden &&
      heroVisible &&
      width > 0 &&
      height > 0
    );
  }

  function animate(timestamp) {
    if (!canAnimate()) {
      frameRequest = null;
      return;
    }

    if (!lastFrame || timestamp - lastFrame >= 1000 / 30) {
      const deltaSeconds = lastFrame
        ? Math.min((timestamp - lastFrame) / 1000, 0.08)
        : 0;
      lastFrame = timestamp;
      drawFrame(deltaSeconds);
    }

    frameRequest = window.requestAnimationFrame(animate);
  }

  function start() {
    if (frameRequest !== null || !canAnimate()) return;
    lastFrame = 0;
    frameRequest = window.requestAnimationFrame(animate);
  }

  function stop() {
    if (frameRequest !== null) {
      window.cancelAnimationFrame(frameRequest);
      frameRequest = null;
    }
    lastFrame = 0;
  }

  function handleMotionChange() {
    if (motionPreference.matches) {
      stop();
      drawFrame();
    } else {
      start();
    }
  }

  function handleVisibilityChange() {
    if (document.hidden) stop();
    else start();
  }

  updateNetworkColor();
  resize();
  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(hero);
  } else {
    window.addEventListener("resize", resize, { passive: true });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (heroVisible) start();
      else stop();
    }).observe(hero);
  }

  motionPreference.addEventListener?.("change", handleMotionChange);
  compactViewport.addEventListener?.("change", resize);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  new MutationObserver(() => {
    updateNetworkColor();
    if (motionPreference.matches) drawFrame();
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  start();
})();
