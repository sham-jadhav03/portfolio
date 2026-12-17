import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function connectKeys() {
  const keys = Array.from(document.querySelectorAll<HTMLAnchorElement>(".keys a"));
  const display = document.querySelector<HTMLElement>(".key-display span")!;
  const initial = display.textContent;
  const rows = keys.map(key => document.getElementById(key.hash.slice(1))!);
  const events = new AbortController();
  const { signal } = events;
  let reading = -1;
  let shown = -1;

  function show(index: number) {
    if (index < 0 || index === shown) return;
    rows[shown]?.removeAttribute("data-highlight");
    shown = index;
    rows[index].dataset.highlight = "";
    display.textContent = keys[index].getAttribute("aria-label");
  }

  function followScroll() {
    const center = window.innerHeight / 2;
    const next = rows.findIndex(row => row.getBoundingClientRect().bottom > center);
    const current = next < 0 ? rows.length - 1 : next;
    if (current !== reading) {
      keys[reading]?.removeAttribute("aria-current");
      reading = current;
      keys[reading].setAttribute("aria-current", "location");
    }
    show(reading);
  }

  keys.forEach((key, index) => {
    key.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") show(index);
    }, { signal });
    key.addEventListener("focus", () => show(index), { signal });
    key.addEventListener("blur", () => show(reading), { signal });
    key.addEventListener("pointerleave", () => show(reading), { signal });
  });
  ScrollTrigger.create({
    trigger: ".skills", start: "top center", end: "bottom center",
    onUpdate: followScroll, onRefresh: followScroll,
  });
  gsap.fromTo(".keypad", { "--approach": 1 }, {
    "--approach": 0, ease: "power2.out",
    scrollTrigger: { trigger: "#skills", start: "top 90%", end: "top 38%", scrub: 0.3 },
  });
  return () => {
    events.abort();
    keys.forEach(key => key.removeAttribute("aria-current"));
    rows[shown]?.removeAttribute("data-highlight");
    display.textContent = initial;
  };
}
