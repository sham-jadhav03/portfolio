import { WebGLRenderer } from "three";
import { computer } from "./computer";
import { emblem } from "./emblems";
import { project, projects } from "./projects";
import { wave } from "./wave";
import type { Frame, Studio } from "./studio";

interface Slot {
  canvas: HTMLCanvasElement;
  target: HTMLElement;
  output: CanvasRenderingContext2D;
  model?: Studio;
  frame: Frame;
}

function createModel(canvas: HTMLCanvasElement) {
  const key = canvas.dataset.model!;
  if (key === "wave") return wave(canvas);
  if (key === "computer") return computer(document.querySelector<HTMLCanvasElement>(".screen-rain")!);
  if (key in projects) return project(key as keyof typeof projects);
  return emblem(canvas.closest("section")!.id);
}

const clamp = (x: number) => Math.max(-1, Math.min(1, x));

export function renderArtwork(context: WebGL2RenderingContext, events: AbortController) {
  const { signal } = events;
  const buffer = context.canvas as HTMLCanvasElement;
  const renderer = new WebGLRenderer({ context, canvas: buffer, alpha: true, antialias: true });
  renderer.setScissorTest(true);
  const root = document.documentElement;
  const slots = new Map<Element, Slot>();
  const visible = new Set<Slot>();
  let lost = context.isContextLost();
  let last = 0;
  let request = 0;
  let pointer: { x: number; y: number } | undefined;

  // All visible views share one WebGL context. A local canvas follows each
  // card's clipping, perspective, stacking order and native scroll position.
  function draw(slot: Slot, dt: number) {
    const { canvas, output, frame, target } = slot;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const scene = slot.model ??= createModel(canvas);
    const wave = canvas.dataset.model === "wave";
    const ratio = Math.min(window.devicePixelRatio, wave ? 1.25 : 2, wave ? 1280 / width : 950 / width, 800 / height);
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (w !== canvas.width || h !== canvas.height || !canvas.hasAttribute("data-ready")) {
      canvas.width = w;
      canvas.height = h;
      output.globalCompositeOperation = "copy";
      scene.resize(w / h);
      if (w > buffer.width || h > buffer.height) {
        renderer.setSize(Math.max(buffer.width, w), Math.max(buffer.height, h), false);
      }
    }
    const rect = canvas.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const range = canvas.dataset.model === "computer" ? window.innerWidth : Math.max(rect.width, 160);
    const ease = canvas.hasAttribute("data-ready") ? 1 - Math.exp(-dt * 8) : 1;
    const hot = (pointer && target.matches(":hover")) || target.matches(":focus-visible, :focus-within");
    frame.x += ((pointer ? clamp(2 * (pointer.x - cx) / range) : 0) - frame.x) * ease;
    frame.y += ((pointer ? clamp(2 * (pointer.y - cy) / range) : 0) - frame.y) * ease;
    frame.active += (Number(hot) - frame.active) * ease;
    frame.scroll += (clamp(1 - 2 * cy / window.innerHeight) - frame.scroll) * ease;
    const travel = Math.min(rect.height * 1.35, window.innerHeight * 0.55);
    const enter = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / Math.max(1, travel)));
    frame.enter += (enter - frame.enter) * ease;
    frame.dark = root.dataset.theme === "dark";
    frame.time += dt;
    scene.animate(frame);
    renderer.setViewport(0, 0, w, h);
    renderer.setScissor(0, 0, w, h);
    renderer.render(scene.scene, scene.camera);
    output.drawImage(buffer, 0, buffer.height - h, w, h, 0, 0, w, h);
    if (!canvas.hasAttribute("data-ready")) canvas.dataset.ready = "";
  }

  function paint(now: number) {
    request = requestAnimationFrame(paint);
    if (now - last < 1000 / 30 - 1 || document.querySelector("dialog[open]")) return;
    const dt = Math.min(0.08, (now - last) / 1000);
    last = now;
    try {
      for (const slot of visible) draw(slot, dt);
    } catch {
      // Even a mid-session driver failure must leave every control usable.
      events.abort();
    }
  }

  function sync() {
    if (signal.aborted) return;
    if (root.dataset.art === "3d" && !lost && !document.hidden && visible.size) {
      if (!request) request = requestAnimationFrame(paint);
    } else {
      cancelAnimationFrame(request);
      request = 0;
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const slot = slots.get(entry.target)!;
      if (entry.isIntersecting) visible.add(slot);
      else visible.delete(slot);
    }
    sync();
  });
  for (const canvas of document.querySelectorAll<HTMLCanvasElement>("[data-model]")) {
    const output = canvas.getContext("2d");
    if (!output) continue;
    slots.set(canvas, {
      canvas, output, target: canvas.closest<HTMLElement>(".computer, .project, section")!,
      frame: { time: 0, x: 0, y: 0, scroll: 0, enter: 0, active: 0, dark: false },
    });
    observer.observe(canvas);
  }
  window.addEventListener("pointermove", e => {
    pointer = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : undefined;
  }, { signal, passive: true });
  document.documentElement.addEventListener("pointerleave", () => { pointer = undefined; }, { signal });
  document.addEventListener("visibilitychange", sync, { signal });
  buffer.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    lost = true;
    for (const { canvas } of slots.values()) delete canvas.dataset.ready;
    sync();
  }, { signal });
  buffer.addEventListener("webglcontextrestored", () => {
    renderer.setScissorTest(true);
    lost = false;
    sync();
  }, { signal });
  function stop() {
    cancelAnimationFrame(request);
    observer.disconnect();
    for (const { model, canvas } of slots.values()) {
      model?.dispose();
      delete canvas.dataset.ready;
      canvas.width = canvas.height = 1;
    }
    renderer.dispose();
    renderer.forceContextLoss();
  }
  signal.addEventListener("abort", stop, { once: true });
  return sync;
}
