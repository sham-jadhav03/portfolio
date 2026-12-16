import { gsap } from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { startMatrix } from "./matrix";
import { connectNameLight } from "./pointer";

gsap.registerPlugin(ScrambleTextPlugin);

function connectLabel(label: HTMLElement, signal: AbortSignal) {
  // Keep the accessible label and its dimensions intact throughout the scramble.
  const target = label.closest("a") ?? label;
  const text = label.firstElementChild!.textContent!;
  const overlay = label.lastElementChild!;
  let tween: gsap.core.Tween | undefined;
  let pending = false;

  function reset() {
    pending = false;
    tween?.kill();
    tween = undefined;
    overlay.textContent = "";
    delete label.dataset.decoding;
  }
  function decode(delay = 0) {
    if (tween || pending) return;
    // Let the timeline catch up after idle time before measuring this short effect.
    pending = true;
    gsap.ticker.add(() => {
      if (!pending) return;
      pending = false;
      overlay.textContent = text;
      tween = gsap.to(overlay, {
        delay, duration: 0.43, ease: "none",
        scrambleText: { text, chars: "01/#{}+=*%_$", speed: 0.7, oldClass: "cipher-code" },
        onStart: () => { label.dataset.decoding = ""; },
        onComplete: reset,
      });
    }, true);
  }
  target.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") decode();
  }, { signal });
  target.addEventListener("focus", () => {
    if (target.matches(":focus-visible")) decode();
  }, { signal });
  if (label.closest(".hero-status")) {
    window.addEventListener("portfolio:reveal", () => decode(0.38), { signal });
    window.addEventListener("portfolio:intro-end", reset, { signal });
  }
  signal.addEventListener("abort", reset);
}

export function connectInteractions() {
  const events = new AbortController();
  const { signal } = events;
  connectNameLight(signal);
  document.querySelectorAll<HTMLElement>(".matrix-label").forEach((label) => connectLabel(label, signal));

  const computer = document.querySelector<HTMLButtonElement>(".computer")!;
  const canvas = computer.querySelector<HTMLCanvasElement>(".screen-rain")!;
  let stop: (() => void) | undefined;
  function wake() {
    if (stop) return;
    stop = startMatrix(canvas, true);
    canvas.dataset.active = "";
  }
  function sleep() {
    stop?.();
    stop = undefined;
    delete canvas.dataset.active;
  }
  computer.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") wake();
  }, { signal });
  computer.addEventListener("pointerleave", sleep, { signal });
  computer.addEventListener("focus", () => {
    if (computer.matches(":focus-visible")) wake();
  }, { signal });
  computer.addEventListener("blur", sleep, { signal });
  // Bring the screen to life once on touch devices without requiring a tap.
  if (matchMedia("(hover: none)").matches && computer.getBoundingClientRect().bottom > 0) {
    ScrollTrigger.create({
      trigger: computer, start: "center 75%", once: true,
      onEnter: (self) => { if (self.isActive) wake(); },
      onLeave: sleep,
    });
  }
  canvas.addEventListener("animationend", sleep, { signal });
  signal.addEventListener("abort", sleep);
  return () => events.abort();
}
