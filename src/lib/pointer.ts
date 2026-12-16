import { gsap } from "gsap";

export function connectNameHover(signal: AbortSignal) {
  const name = document.querySelector<HTMLElement>("#name")!;
  const letters = Array.from(name.querySelectorAll<HTMLElement>(".name-letter"));
  let release: number | undefined;

  function reset() {
    clearTimeout(release);
    if (!name.hasAttribute("data-lit")) return;
    delete name.dataset.lit;
    letters.forEach(letter => letter.style.removeProperty("--lift"));
  }
  function illuminate(event: PointerEvent) {
    if (document.documentElement.dataset.intro || (event.pointerType === "mouse" && event.buttons)) return reset();
    const line = event.target instanceof Element && event.target.closest(".name-line");
    if (!line) return reset();
    clearTimeout(release);

    // Only lift the hovered word. Measure horizontal distances so vertical
    // movement can never feed back into the shape of the wave.
    const radius = line.getBoundingClientRect().height * 1.12;
    if (!radius) return;
    const weight = letters.map(letter => {
      if (!line.contains(letter)) return 0;
      const { left, width } = letter.getBoundingClientRect();
      const distance = (event.clientX - left - width / 2) / radius;
      return Math.max(0, 1 - distance * distance) ** 2;
    });
    name.toggleAttribute("data-lit", true);
    letters.forEach((letter, i) => {
      if (weight[i]) letter.style.setProperty("--lift", weight[i].toFixed(3));
      else letter.style.removeProperty("--lift");
    });
  }
  name.addEventListener("pointermove", illuminate, { signal, passive: true });
  name.addEventListener("pointerdown", illuminate, { signal, passive: true });
  name.addEventListener("pointerup", (event) => {
    if (event.pointerType === "touch") release = window.setTimeout(reset, 260);
  }, { signal });
  name.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch") reset();
  }, { signal });
  name.addEventListener("pointercancel", reset, { signal });
  window.addEventListener("blur", reset, { signal });
  window.addEventListener("scroll", reset, { signal, passive: true });
  window.addEventListener("portfolio:reveal", reset, { signal });
  signal.addEventListener("abort", reset);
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
        target.closest("#name, input, textarea, dialog, #boot, .stack-window, [contenteditable]")) {
      hide();
      return;
    }

    const { clientX: x, clientY: y } = event;
    const firstMove = !ring.dataset.zone;
    const zone = target.closest("a, button") ? "link" : "page";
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
