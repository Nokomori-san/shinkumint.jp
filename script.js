const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "メニューを開く");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


/*
 * Gentle desktop wheel scrolling.
 * This adds eased momentum to mouse-wheel scrolling rather than only
 * smoothing anchor links. Touch scrolling and reduced-motion settings
 * remain native.
 */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  if (reduceMotion.matches || !finePointer.matches) return;

  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let frame = 0;

  const maxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const animate = () => {
    currentY += (targetY - currentY) * 0.085;

    if (Math.abs(targetY - currentY) < 0.7) {
      currentY = targetY;
      window.scrollTo(0, currentY);
      frame = 0;
      return;
    }

    window.scrollTo(0, currentY);
    frame = window.requestAnimationFrame(animate);
  };

  window.addEventListener("wheel", (event) => {
    // Preserve browser zoom and native horizontal scrolling.
    if (event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;

    event.preventDefault();

    // Normalize line/page wheel deltas while keeping trackpad movement gentle.
    let delta = event.deltaY;
    if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16;
    if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) delta *= window.innerHeight;

    targetY = Math.max(0, Math.min(maxScroll(), targetY + delta));
    if (!frame) {
      currentY = window.scrollY;
      frame = window.requestAnimationFrame(animate);
    }
  }, { passive: false });

  // Keep the animation target in sync with keyboard, scrollbar and other
  // native scrolling when the wheel animation is not running.
  window.addEventListener("scroll", () => {
    if (!frame) {
      targetY = window.scrollY;
      currentY = window.scrollY;
    }
  }, { passive: true });

  // Anchor navigation still uses the CSS smooth-scroll behavior.
  window.addEventListener("resize", () => {
    targetY = Math.min(targetY, maxScroll());
    currentY = Math.min(currentY, maxScroll());
  });
})();
