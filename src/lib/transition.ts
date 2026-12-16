export function transition(kind: "theme" | "layout", update: () => void) {
  const root = document.documentElement;
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  if (root.dataset.transition) return;
  root.dataset.transition = kind;
  const change = document.startViewTransition(update);
  change.finished.finally(() => { delete root.dataset.transition; });
}
