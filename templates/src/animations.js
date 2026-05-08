const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export async function initAnimations(root = document) {
  if (prefersReducedMotion) return;

  if (root.querySelector("[data-animate='fade-up']")) {
    const { animate, inView } = await import("motion");
    inView("[data-animate='fade-up']", (element) => {
      animate(element, { opacity: [0, 1], y: [16, 0] }, { duration: 0.45, easing: "ease-out" });
    });
  }

  if (root.querySelector("[data-smooth-scroll]")) {
    const Lenis = (await import("lenis")).default;
    const lenis = new Lenis();
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
}
