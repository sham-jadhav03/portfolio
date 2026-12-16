const glyphs = "01{}[]/|+*#:$%?!<>ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

// Sized once per short burst. Each column advances independently on a fixed grid.
export function startMatrix(canvas: HTMLCanvasElement, compact = false) {
  const ctx = canvas.getContext("2d");
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!ctx || !width || !height) return () => {};

  const ratio = Math.min(window.devicePixelRatio, compact ? 2 : 1.5, 2400 / width);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.scale(ratio, ratio);
  const size = compact ? 9 : Math.max(14, Math.round(width / 96));
  const step = size * 1.2;
  const rows = Math.ceil(height / step);
  const columns = Array.from({ length: Math.ceil(width / size) }, () => ({
    // Stagger the heads across the full cycle, including the offscreen tail.
    start: Math.random(),
    speed: (compact ? 7 : 15) * (0.7 + Math.random()),
    length: Math.round((compact ? 6 : 16) * (0.6 + Math.random())),
  }));
  ctx.font = `500 ${size}px "Geist Mono", monospace`;
  ctx.textBaseline = "top";
  const start = performance.now();
  let frame = 0;
  let lastPaint = -Infinity;

  const draw = () => {
    const now = performance.now();
    const time = (now - start) / 1000;
    if (time > (compact ? 3.6 : 2)) return;
    frame = requestAnimationFrame(draw);
    if (now - lastPaint < 1000 / 24) return;
    lastPaint = now;
    ctx.clearRect(0, 0, width, height);
    columns.forEach(({ start, speed, length }, column) => {
      const cycle = rows + length;
      const head = Math.floor((start * cycle + time * speed) % cycle);
      for (let i = 0; i < length; i++) {
        const row = head - i;
        if (row < 0 || row >= rows) continue;
        const seed = column * 67 + row * 31 + Math.floor(time * (i === 0 ? 16 : 3)) * 13;
        ctx.globalAlpha = i === 0 ? 0.94 : 0.58 * (1 - i / length) ** 2;
        ctx.fillStyle = i === 0 ? "#efffff" : i < 4 ? "#70ffed" : "#9bd5ff";
        ctx.fillText(glyphs[seed % glyphs.length], column * size, row * step);
      }
    });
  };
  draw();
  return () => {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    // Release the backing buffer while the screen is hidden.
    canvas.width = canvas.height = 1;
  };
}
