// The overlay sits outside React so it can paint while the main bundle loads.
export function playIntro() {
  const root = document.documentElement;
  const boot = document.querySelector<HTMLButtonElement>("#boot")!;
  const screen = document.querySelector<HTMLElement>(".screen-hint")!;
  const computer = document.querySelector<HTMLImageElement>(".computer img")!;
  const face = boot.querySelector<SVGElement>(".boot-face")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;

  function finish() {
    events.abort();
    delete root.dataset.intro;
    window.dispatchEvent(new Event("portfolio:intro-end"));
  }

  if (motion.matches || window.scrollY > 0) {
    finish();
    return;
  }

  root.dataset.intro = "loading";
  boot.addEventListener("click", finish, { signal });
  window.addEventListener("keydown", finish, { signal });
  window.addEventListener("wheel", finish, { signal, passive: true });
  window.addEventListener("touchmove", finish, { signal, passive: true });
  window.addEventListener("pagehide", finish, { signal });
  motion.addEventListener("change", finish, { signal });

  // Wait briefly for the real screen and fonts. A slow asset mustn't hold the page.
  const meter = boot.querySelector(".boot-meter")!.getAnimations()[0];
  const ready = Promise.allSettled([computer.decode(), document.fonts.ready, meter?.finished]);
  const limit = new Promise((resolve) => setTimeout(resolve, 1300));
  Promise.race([ready, limit]).then(() => {
    if (signal.aborted) return;
    if (root.dataset.intro !== "loading" || window.scrollY > 0) return finish();
    // Measure the screen on the rendered illustration, including mobile sizing.
    const target = screen.getBoundingClientRect();
    if (!target.width || target.top >= window.innerHeight) return finish();
    const x = target.left + target.width / 2 - boot.clientWidth / 2;
    const y = target.top + target.height / 2 - boot.clientHeight / 2;
    boot.style.setProperty("--screen-x", x + "px");
    boot.style.setProperty("--screen-y", y + "px");
    boot.style.setProperty("--screen-width", String(target.width * 1.35 / boot.clientWidth));
    boot.style.setProperty("--screen-height", String(target.height * 1.45 / boot.clientHeight));
    boot.style.setProperty("--smile-size", String(target.width * 0.59 / face.getBoundingClientRect().width));
    root.dataset.intro = "reveal";
    window.dispatchEvent(new Event("portfolio:reveal"));
    const end = window.setTimeout(finish, 1150);
    signal.addEventListener("abort", () => clearTimeout(end));
  });
  return () => events.abort();
}

export function replayIntro() {
  if (document.documentElement.dataset.intro) return;
  history.replaceState(history.state, "", location.pathname + location.search);
  window.scrollTo({ top: 0, behavior: "instant" });
  document.querySelector<HTMLElement>(".wordmark")?.focus({ preventScroll: true });
  playIntro();
}
