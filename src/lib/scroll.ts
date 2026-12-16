import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function mountScroll() {
  const media = gsap.matchMedia();
  media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const events = new AbortController();
    for (const project of document.querySelectorAll<HTMLElement>(".project")) {
      project.addEventListener("pointermove", (event) => {
        const cover = project.querySelector<HTMLElement>(".cover");
        if (!cover || event.pointerType !== "mouse") return;
        const rect = cover.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        cover.style.setProperty("--cue-x", x + "px");
        cover.style.setProperty("--cue-y", y + "px");
        cover.toggleAttribute("data-pointed", y >= 0 && y <= rect.height);
      }, { signal: events.signal });
      project.addEventListener("pointerleave", () => {
        project.querySelector(".cover")?.removeAttribute("data-pointed");
      }, { signal: events.signal });
    }
    return () => events.abort();
  });
  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.to(".scroll-progress", {
      "--progress": 1, ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });

    // Animate the artwork separately from the text and the card's hit area.
    gsap.to(".computer", {
      "--drift": "9%", ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.35 },
    });
    for (const project of document.querySelectorAll(".project.tile")) {
      gsap.fromTo(project, { "--art-y": "9%" }, {
        "--art-y": "-9%", ease: "none",
        scrollTrigger: { trigger: project, start: "top bottom", end: "bottom top", scrub: 0.3 },
      });
    }
    for (const heading of document.querySelectorAll(".section-heading")) {
      gsap.to(heading.querySelector("svg"), {
        rotation: 115, ease: "none",
        scrollTrigger: { trigger: heading, start: "top bottom", end: "top top", scrub: 0.25 },
      });
    }

    // Only animate new arrivals. Keep restored scroll positions and deep links readable.
    const rows = ".section-heading, .project, .role, .skill, .bio, .milestones article, .contact h2";
    for (const row of document.querySelectorAll(rows)) {
      if (row.getBoundingClientRect().top < window.innerHeight) continue;
      const sequence = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.62 },
        scrollTrigger: { trigger: row, start: "top bottom", once: true, fastScrollEnd: true },
      });
      if (row.matches(".tile")) {
        sequence.from(row, { "--crop": "68%", duration: 0.82 });
      } else if (row.matches(".skill")) {
        sequence.from(row.querySelectorAll("h3, li"), {
          y: 14, opacity: 0, stagger: 0.035, clearProps: "transform,opacity",
        });
      } else {
        sequence.from(row, { y: 26, opacity: 0, clearProps: "transform,opacity" });
      }
    }

    // The grid/list control changes the position of every section after Work.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(document.getElementById("work")!);
    return () => observer.disconnect();
  });
  return () => media.revert();
}
