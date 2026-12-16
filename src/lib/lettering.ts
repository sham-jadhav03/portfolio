import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

// The opening still has a CSS fallback if the optional motion chunk arrives late.
export function connectIntro() {
  let entrance: gsap.Context | undefined;
  const root = document.documentElement;
  // Share one set of letters between the entrance, replay and hover effects.
  const lines = Array.from(document.querySelectorAll(".name-text"), line =>
    SplitText.create(line, { type: "chars", tag: "span", charsClass: "name-letter", aria: "hidden" }).chars,
  );

  function reveal() {
    entrance = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      lines.forEach((chars, index) => {
        timeline.from(chars, {
          yPercent: 105, rotation: 8, opacity: 0, duration: 0.53, stagger: 0.033,
          transformOrigin: "0% 100%",
        }, 0.24 + index * 0.14);
      });
      timeline.from(".surname .period", {
        scale: 0, yPercent: -48, ease: "back.out(2.4)", duration: 0.36,
      }, 0.65);
      root.dataset.lettering = "";
    });
  }

  function reset() {
    entrance?.revert();
    entrance = undefined;
    delete root.dataset.lettering;
  }

  window.addEventListener("portfolio:reveal", reveal);
  window.addEventListener("portfolio:intro-end", reset);
  return () => {
    window.removeEventListener("portfolio:reveal", reveal);
    window.removeEventListener("portfolio:intro-end", reset);
    reset();
  };
}

export function revealHeading(heading: Element, timeline: gsap.core.Timeline) {
  const text = heading.querySelector(".heading-text")!;
  const { chars } = SplitText.create(text, {
    type: "words,chars", tag: "span", mask: "words", wordsClass: "title-word",
  });
  timeline.from(chars, {
    yPercent: 115, rotation: 6, opacity: 0, duration: 0.6, stagger: { amount: 0.31 },
    transformOrigin: "bottom left", ease: "power4.out", clearProps: "transform,opacity",
  });
  if (heading.closest(".contact")) {
    timeline.from(heading.querySelector(".period"), {
      yPercent: -65, scale: 0, duration: 0.48, ease: "back.out(2.5)",
    }, 0.48);
    timeline.from(".contact-links a", {
      y: 16, opacity: 0, stagger: 0.055, duration: 0.42, clearProps: "transform,opacity",
    }, 0.34);
  }
}

export function highlightBio() {
  const sentence = document.querySelector(".bio p")!;
  const { words } = SplitText.create(sentence, { type: "words", tag: "span" });
  gsap.from(words, {
    opacity: 0.56, stagger: 0.09, ease: "none", duration: 0.36,
    scrollTrigger: { trigger: sentence, start: "top 88%", end: "bottom 60%", scrub: 0.25 },
  });
}

export function animateDialog(dialog: HTMLDialogElement) {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const prompt = dialog.querySelector("#terminal-title span");
    if (prompt) {
      const { chars } = SplitText.create(prompt, { type: "chars", tag: "span" });
      gsap.from(chars, { opacity: 0, duration: 0.03, stagger: 0.023, delay: 0.06 });
    } else {
      const { words } = SplitText.create(dialog.querySelector("h2")!, {
        tag: "span", type: "words", mask: "words", wordsClass: "title-word",
      });
      gsap.from(words, { yPercent: 110, stagger: 0.045, duration: 0.48, ease: "power3.out" });
      gsap.from(dialog.querySelectorAll("h3, h3 + p, .tags"), {
        opacity: 0, y: 12, stagger: 0.045, duration: 0.38, ease: "power2.out",
      });
    }
  });
  return () => media.revert();
}
