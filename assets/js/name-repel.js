// Letters of the name slide away from the pointer and spring back on leave.
(() => {
  const svg = document.querySelector(".tag-name");
  if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const RADIUS = 260; // SVG units
  const PUSH = 75;
  const letters = [...svg.querySelectorAll(":scope > g > path")].map((el) => {
    const b = el.getBBox();
    return { el, x: b.x + b.width / 2, y: b.y + b.height / 2 };
  });

  const repel = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    for (const { el, x, y } of letters) {
      const dx = x - p.x;
      const dy = y - p.y;
      const dist = Math.hypot(dx, dy) || 1;
      const force = Math.max(0, 1 - dist / RADIUS) * PUSH;
      const tx = (dx / dist) * force;
      const ty = (dy / dist) * force;
      el.style.transition = "transform 0.18s ease-out";
      el.style.transform = `translate(${tx}px, ${ty}px) rotate(${tx / 5}deg)`;
    }
  };
  const settle = () => {
    for (const { el } of letters) {
      el.style.transition = "transform 0.6s cubic-bezier(0.2, 1.6, 0.4, 1)";
      el.style.transform = "none";
    }
  };

  svg.addEventListener("pointerdown", repel);
  svg.addEventListener("pointermove", repel);
  svg.addEventListener("pointerleave", settle);
  svg.addEventListener("pointercancel", settle);
})();
