import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function animateTechStrip() {
  const band = document.querySelector<HTMLElement>(".stack-band")!;
  const viewport = band.querySelector<HTMLElement>(".stack-window")!;
  const track = band.querySelector<HTMLElement>(".stack-track")!;
  const toggle = band.querySelector<HTMLButtonElement>(".stack-toggle");
  const list = track.querySelector("ul")!;
  const events = new AbortController();
  const { signal } = events;

  // Two identical lengths keep the seam aligned when the font or window changes.
  const copy = list.cloneNode(true) as HTMLElement;
  copy.setAttribute("aria-hidden", "true");
  track.append(copy);
  band.dataset.loop = "";
  const loop = gsap.to(track, { xPercent: -50, duration: 32, repeat: -1, ease: "none", paused: true });
  const coast = gsap.to(loop, { timeScale: 1, duration: 0.85, ease: "power2.out", paused: true });
  let paused = false;
  let hovering = false;
  let drag: { id: number; x: number; progress: number; width: number } | undefined;

  const visibility = ScrollTrigger.create({
    trigger: band, start: "top bottom", end: "bottom top",
    onToggle: (self) => sync(self.isActive),
    onUpdate(self) {
      if (loop.paused()) return;
      const speed = Math.min(3, 1 + Math.abs(self.getVelocity()) / 850);
      if (speed > loop.timeScale()) {
        loop.timeScale(speed);
        coast.invalidate().restart();
      }
    },
  });
  function sync(visible = visibility.isActive) {
    loop.paused(!visible || paused || hovering || !!drag || viewport.matches(":focus-visible"));
  }
  sync();
  toggle?.addEventListener("click", () => {
    paused = !paused;
    band.toggleAttribute("data-paused", paused);
    toggle.setAttribute("aria-label", paused ? "Play technology strip" : "Pause technology strip");
    sync();
  }, { signal });

  const wrap = gsap.utils.wrap(0, 1);
  viewport.addEventListener("pointerenter", (event) => {
    hovering = event.pointerType === "mouse";
    sync();
  }, { signal });
  viewport.addEventListener("pointerleave", () => {
    hovering = false;
    sync();
  }, { signal });
  viewport.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, progress: loop.progress(), width: list.offsetWidth };
    viewport.setPointerCapture(event.pointerId);
    sync();
  }, { signal });
  viewport.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    loop.progress(wrap(drag.progress + (drag.x - event.clientX) / drag.width));
  }, { signal });
  viewport.addEventListener("lostpointercapture", () => {
    drag = undefined;
    sync();
  }, { signal });
  viewport.addEventListener("focus", () => sync(), { signal });
  viewport.addEventListener("blur", () => sync(), { signal });
  viewport.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    sync();
    const step = (event.key === "ArrowRight" ? 1 : -1) / list.children.length;
    loop.progress(wrap(loop.progress() + step));
  }, { signal });

  return () => {
    events.abort();
    copy.remove();
    delete band.dataset.loop;
    delete band.dataset.paused;
    toggle?.setAttribute("aria-label", "Pause technology strip");
  };
}
