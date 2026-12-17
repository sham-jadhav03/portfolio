const preference = "portfolio.art";

// Leave the illustrations in place until the corresponding canvas has painted.
export function connectArtwork() {
  if (!window.WebGL2RenderingContext || !window.IntersectionObserver) return;
  const events = new AbortController();
  const { signal } = events;
  const root = document.documentElement;
  const buttons = document.querySelectorAll<HTMLButtonElement>(".art-toggle button");
  let started = false;
  let sync: (() => void) | undefined;

  async function start() {
    started = true;
    const context = document.createElement("canvas").getContext("webgl2", {
      alpha: true, antialias: true, powerPreference: "low-power",
    });
    if (!context) return events.abort();
    const { renderArtwork } = await import("./three/render");
    if (signal.aborted) return;
    sync = renderArtwork(context, events);
    sync();
  }

  function select(view: string) {
    root.dataset.art = view;
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.view === view));
    if (!started && view === "3d") void start().catch(() => events.abort());
    else sync?.();
  }
  signal.addEventListener("abort", () => { delete root.dataset.art; }, { once: true });
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const view = button.dataset.view!;
      if (view === root.dataset.art) return;
      select(view);
      try {
        localStorage.setItem(preference, view);
      } catch { /* Storage is optional. */ }
    }, { signal });
  }
  let sketch = false;
  try {
    sketch = localStorage.getItem(preference) === "sketch";
  } catch { /* Use the default view when storage is unavailable. */ }
  select(sketch ? "sketch" : "3d");
  return () => events.abort();
}
