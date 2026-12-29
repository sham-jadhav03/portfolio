import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { connectIntro, highlightBio, revealHeading } from "./lettering";
import { animateTechStrip } from "./techStrip";
import { connectInteractions } from "./interactions";
import { connectPointer } from "./pointer";
import { connectArtwork } from "./artwork";
import { connectKeys } from "./keypad";

gsap.registerPlugin(ScrollTrigger);

function animateReading() {
  // Move the ink across the page as the two lines pass under the masthead.
  gsap.to("#name", {
    "--separation": 1, "--retract": "100%", ease: "power1.in",
    scrollTrigger: { trigger: "#name", start: 0, end: "bottom top+=80", scrub: 0.25 },
  });

  // Let each row light up near the reading line, in either scroll direction.
  for (const row of document.querySelectorAll(".role, .skill, .project")) {
    gsap.fromTo(row, { "--read": 0 }, {
      "--read": 1, ease: "sine.inOut", repeat: 1, yoyo: true,
      scrollTrigger: { trigger: row, start: "top 60%", end: "bottom 46%", scrub: 0.2 },
    });
  }

  for (const entry of document.querySelectorAll(".role")) {
    gsap.fromTo(entry, { "--timeline": "0%" }, {
      "--timeline": "100%", ease: "none",
      scrollTrigger: { trigger: entry, start: "top 64%", end: "bottom 54%", scrub: 0.23 },
    });
  }
  gsap.fromTo(".bio em", { "--mark": "0%" }, {
    "--mark": "100%", ease: "power1.out",
    scrollTrigger: { trigger: ".bio", start: "top 77%", end: "top 52%", scrub: 0.3 },
  });
}

// Use the SVG's own coordinates so the envelope follows the ink at any width.
function flyLetter() {
  const path = document.querySelector<SVGPathElement>(".mail-flight path")!;
  const letter = document.querySelector<HTMLElement>(".letter")!;
  if (!path.getTotalLength) return;
  const length = path.getTotalLength();
  const flight = { progress: 0 };
  function position() {
    const { progress } = flight;
    const point = path.getPointAtLength(progress * length);
    const next = path.getPointAtLength(progress * length + 2);
    const tilt = Math.atan2(next.y - point.y, next.x - point.x);
    letter.style.left = point.x / 10 + "%";
    letter.style.top = point.y + "%";
    letter.style.rotate = Math.sin(tilt) * (1 - progress) * 55 + "deg";
    path.style.strokeDasharray = progress + " 2";
    path.style.opacity = String(0.8 * (1 - progress ** 5));
  }
  gsap.to(flight, {
    progress: 1, ease: "power1.out", onUpdate: position,
    scrollTrigger: { trigger: ".contact", start: "top 98%", end: "clamp(top 48%)", scrub: 0.38 },
  });
  position();
  return () => {
    letter.removeAttribute("style");
    path.removeAttribute("style");
  };
}

function animateArtwork() {
  gsap.to(".computer", {
    "--drift": "9%", ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.35 },
  });
  // Keep the hit area still while animating each cover.
  for (const project of document.querySelectorAll(".project.tile")) {
    gsap.timeline({
      scrollTrigger: { trigger: project, start: "top bottom", end: "center top", scrub: 0.32 },
    })
      .fromTo(project, { "--art-y": "9%" }, { "--art-y": "-9%", ease: "none", duration: 1 }, 0)
      .fromTo(project, { "--pitch": "14deg", "--zoom": 0.92 }, {
        "--pitch": "0deg", "--zoom": 1, duration: 0.38, ease: "power1.out",
      }, 0)
      .to(project, { "--pitch": "-10deg", "--zoom": 0.96, duration: 0.28, ease: "power1.in" }, 0.72);
  }
}

export function mountScroll() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference) and (forced-colors: none)", connectArtwork);
  media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const events = new AbortController();
    if (!matchMedia("(forced-colors: active)").matches) connectPointer(events.signal);
    for (const project of document.querySelectorAll<HTMLElement>(".project")) {
      project.addEventListener("pointermove", (event) => {
        const cover = project.querySelector<HTMLElement>(".cover");
        if (!cover || event.pointerType !== "mouse" || !project.classList.contains("tile")) return;
        const rect = cover.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        cover.style.setProperty("--cue-x", x + "px");
        cover.style.setProperty("--cue-y", y + "px");
        cover.style.setProperty("--tilt-x", (0.5 - y / rect.height) * 9 + "deg");
        cover.style.setProperty("--tilt-y", (x / rect.width - 0.5) * 11 + "deg");
        cover.toggleAttribute("data-pointed", y >= 0 && y <= rect.height);
      }, { signal: events.signal });
      project.addEventListener("pointerleave", () => {
        project.querySelector(".cover")?.removeAttribute("data-pointed");
      }, { signal: events.signal });
    }
    return () => events.abort();
  });
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const disconnectIntro = connectIntro();
    const disconnectInteractions = connectInteractions();
    const stopStrip = animateTechStrip();
    const stopKeys = connectKeys();
    const stopLetter = flyLetter();
    highlightBio();
    animateReading();
    animateArtwork();

    // Draw the connections between milestones, then lead the eye to the email.
    for (const entry of document.querySelectorAll(".milestones article:not(:last-child)")) {
      gsap.from(entry, {
        "--trace": 0, ease: "none",
        scrollTrigger: { trigger: entry, start: "top 78%", end: "bottom 60%", scrub: 0.3 },
      });
    }
    for (const milestone of document.querySelectorAll(".milestones article")) {
      gsap.fromTo(milestone, { "--pulse": 0 }, {
        "--pulse": 1, ease: "sine.inOut", repeat: 1, yoyo: true,
        scrollTrigger: { trigger: milestone, start: "top 72%", end: "bottom 48%", scrub: 0.22 },
      });
    }
    gsap.timeline({
      scrollTrigger: { trigger: ".contact", start: "top 86%", end: "clamp(top 44%)", scrub: 0.32 },
    })
      .from(".contact-arrow path:first-child", { strokeDashoffset: 1, ease: "none", duration: 0.8 })
      .from(".contact-arrow path:last-child", { strokeDashoffset: 1, ease: "none", duration: 0.2 });
    gsap.to(".scroll-progress", {
      "--progress": 1, ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });

    for (const heading of document.querySelectorAll(".section-heading")) {
      gsap.to(heading.querySelector("svg"), {
        rotation: 115, ease: "none",
        scrollTrigger: { trigger: heading, start: "top bottom", end: "top top", scrub: 0.25 },
      });
    }

    // Only animate new arrivals. Keep restored scroll positions and deep links readable.
    const rows = ".section-heading, .project, .role, .skill, .milestones article, .contact h2";
    for (const row of document.querySelectorAll(rows)) {
      if (row.getBoundingClientRect().top < window.innerHeight) continue;
      const sequence = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.62 },
        scrollTrigger: { trigger: row, start: "top bottom", once: true, fastScrollEnd: true },
      });
      if (row.matches(".section-heading, .contact h2")) {
        revealHeading(row, sequence);
      } else if (row.matches(".tile")) {
        sequence.from(row, { "--crop": "88%", duration: 0.85 })
          .from(row.querySelector(".project-body"), {
            opacity: 0, y: 18, clearProps: "transform,opacity",
          }, 0.12);
      } else if (row.matches(".role")) {
        sequence.from(row, { "--rule-width": "0%", duration: 0.75 })
          .from(row.querySelectorAll("h3, .mono, h4, p:not(.mono)"), {
            opacity: 0, y: 17, stagger: 0.065, clearProps: "transform,opacity",
          }, 0.06);
        for (const link of row.querySelectorAll(".contributions a")) {
          gsap.from(link, {
            y: 12, duration: 0.45, ease: "power3.out", clearProps: "transform",
            scrollTrigger: { trigger: link, start: "top 96%", once: true },
          });
        }
      } else if (row.matches(".skill")) {
        sequence.from(row.querySelectorAll("h3, li"), {
          y: 14, opacity: 0, stagger: 0.035, clearProps: "transform,opacity",
        });
      } else if (row.closest(".milestones")) {
        sequence.from(row.querySelector("svg"), { scale: 0.4, rotation: -25, ease: "back.out(2)" })
          .from(row.querySelectorAll("h3, p"), { opacity: 0, x: 18, stagger: 0.07, clearProps: "transform,opacity" }, 0);
      } else {
        sequence.from(row, { y: 26, opacity: 0, clearProps: "transform,opacity" });
      }
    }

    // The grid/list control changes the position of every section after Work.
    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(document.getElementById("work")!);
    return () => {
      observer.disconnect();
      stopStrip();
      stopKeys();
      stopLetter?.();
      disconnectIntro();
      disconnectInteractions();
    };
  });
  return () => media.revert();
}
