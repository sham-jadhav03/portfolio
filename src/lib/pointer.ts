import { gsap } from "gsap";

export function connectNameLight(signal: AbortSignal) {
  const name = document.querySelector<HTMLElement>("#name")!;
  const lines = Array.from(name.querySelectorAll<HTMLElement>(".name-line"));
  for (const line of lines) line.dataset.ink = line.textContent;

  function shine(event: PointerEvent) {
    if (document.documentElement.dataset.intro) return;
    if (event.pointerType === "mouse" && event.buttons) return dim();
    // Each line has its own scroll transform. Read both before writing styles.
    const bounds = lines.map(line => line.getBoundingClientRect());
    lines.forEach((line, i) => {
      line.style.setProperty("--light-x", event.clientX - bounds[i].left + "px");
      line.style.setProperty("--light-y", event.clientY - bounds[i].top + "px");
    });
    if (!name.hasAttribute("data-glow")) name.dataset.glow = "";
  }
  function dim() {
    delete name.dataset.glow;
  }
  name.addEventListener("pointermove", shine, { signal, passive: true });
  name.addEventListener("pointerdown", shine, { signal, passive: true });
  name.addEventListener("pointerup", (event) => {
    if (event.pointerType === "touch") dim();
  }, { signal });
  name.addEventListener("pointerleave", dim, { signal });
  name.addEventListener("pointercancel", dim, { signal });
  window.addEventListener("blur", dim, { signal });
  window.addEventListener("scroll", dim, { signal, passive: true });
  signal.addEventListener("abort", () => {
    dim();
    for (const line of lines) {
      delete line.dataset.ink;
      line.style.removeProperty("--light-x");
      line.style.removeProperty("--light-y");
    }
  });
}

// The actual pointer is a CSS cursor. Only the decorative ring trails the mouse.
export function connectPointer(signal: AbortSignal) {
  const ring = document.createElement("span");
  ring.className = "cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  document.body.append(ring);
  const followX = gsap.quickTo(ring, "x", { duration: 0.21, ease: "power3.out" });
  const followY = gsap.quickTo(ring, "y", { duration: 0.21, ease: "power3.out" });

  function hide() {
    delete ring.dataset.zone;
    delete ring.dataset.pressed;
  }
  function move(event: PointerEvent) {
    const target = event.target;
    if (event.pointerType !== "mouse" || !(target instanceof Element) ||
        target.closest("input, textarea, dialog, #boot, .stack-window, [contenteditable]")) {
      hide();
      return;
    }

    const { clientX: x, clientY: y } = event;
    const firstMove = !ring.dataset.zone;
    const zone = target.closest("#name") ? "name" : target.closest("a, button") ? "link" : "page";
    if (ring.dataset.zone !== zone) ring.dataset.zone = zone;
    followX(x, firstMove ? x : undefined);
    followY(y, firstMove ? y : undefined);
  }

  window.addEventListener("pointermove", move, { signal, passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") ring.dataset.pressed = "";
    else hide();
  }, { signal });
  window.addEventListener("pointerup", () => delete ring.dataset.pressed, { signal });
  window.addEventListener("pointercancel", hide, { signal });
  document.documentElement.addEventListener("pointerleave", hide, { signal });
  window.addEventListener("blur", hide, { signal });
  window.addEventListener("keydown", hide, { signal });
  window.addEventListener("scroll", hide, { signal, passive: true });
  signal.addEventListener("abort", () => ring.remove());
}
