import {
  CylinderGeometry, LinearFilter, MeshBasicMaterial, PlaneGeometry, SphereGeometry,
  TorusGeometry, type Group,
} from "three";
import { blue, cream, gold, group, ink, mint, Studio, texture, type Frame } from "./studio";

function monitor(studio: Studio, body: Group, rain: HTMLCanvasElement) {
  const { ctx, map } = texture(448, 320);
  map.generateMipmaps = false;
  map.minFilter = LinearFilter;
  const glass = new PlaneGeometry(2.95, 2.1, 30, 22);
  const vertices = glass.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i) / 1.475;
    const y = vertices.getY(i) / 1.05;
    vertices.setXYZ(i, x * (1.475 - 0.047 * y * y), y * (1.05 - 0.04 * x * x), 0.1 * (1 - x*x) * (1 - y*y));
  }
  studio.mesh(body, glass, new MeshBasicMaterial({ map, alphaTest: 0.5 }), [0, 0.32, 1.272]);
  const glow = ctx.createRadialGradient(198, 150, 4, 220, 160, 249);
  glow.addColorStop(0, "#497bff");
  glow.addColorStop(0.67, "#1a3cff");
  glow.addColorStop(1, "#0a1579");
  ctx.beginPath();
  ctx.roundRect(0, 0, 448, 320, 42);
  ctx.clip();

  return ({ time, x, y, scroll }: Frame) => {
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 448, 320);
    ctx.fillStyle = "#071a812b";
    for (let i = 0; i < 320; i += 5) ctx.fillRect(0, i, 448, 1.5);
    ctx.save();
    ctx.fillStyle = "white";
    ctx.shadowColor = "#a0ffff";
    ctx.shadowBlur = 13;
    if (rain.hasAttribute("data-active")) {
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 0.62;
      ctx.drawImage(rain, 0, 0, 448, 320);
      ctx.globalAlpha = 1;
      ctx.font = "700 108px monospace";
      ctx.fillText(time % 0.84 < 0.52 ? ">_" : ">", 155, 192);
    } else {
      // The same pixel proportions as the boot smile, with a short eyelid blink.
      ctx.translate(123 + x * 27, 88 + y * 16 + Math.sin(time * 1.9) * 3 + Math.max(0, scroll) * 28);
      const blink = Math.min(1, Math.abs(time % 4.6 - 3.75) * 9);
      for (const eye of [43, 141]) ctx.fillRect(eye, 17 * (1 - blink), 21, 8 + 35 * blink);
      for (let i = 0; i < 3; i++) {
        ctx.fillRect(i * 20, 70 + i * 17, 20, 18);
        ctx.fillRect(180 - i * 20, 70 + i * 17, 20, 18);
      }
      ctx.fillRect(60, 121, 80, 18);
    }
    ctx.restore();
    ctx.fillStyle = "#ffffff20";
    ctx.beginPath();
    ctx.ellipse(96, 24, 167, 33, -0.23, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffffaf";
    ctx.beginPath();
    ctx.ellipse(46, 27, 24, 5, -0.4, 0, Math.PI * 2);
    ctx.fill();
    map.needsUpdate = true;
  };
}

function keyboard(studio: Studio, desk: Group) {
  const board = group(desk, [0.12, -1.52, 2.49]);
  board.rotation.x = 0.09;
  studio.box(board, [0, 0, 0], [3.93, 0.23, 1.54], cream, 0.11);
  studio.box(board, [0, 0.11, 0], [3.73, 0.07, 1.32], "#696880");
  const rows = [
    [1,1,1,1,1,1,1,1,1,1,1,1],
    [1.5,1,1,1,1,1,1,1,1,1,1.5],
    [1.8,1,1,1,1,1,1,1,1,2.2],
    [1.2,1.2,1.2,4.8,1.2,1.2,1.2],
  ];
  const keys = rows.flatMap((row, r) => {
    let left = -1.8;
    return row.map((units, i) => {
      const color = !r && !i ? "#ff6444" : (i === row.length - 1 && r === 2) || units > 3 ? blue :
        units > 1 ? "#bcbcc8" : "#fffdf0";
      const key = studio.box(board, [left + units * 0.15, 0.207, (r - 1.5) * 0.32],
        [units * 0.3 - 0.034, 0.16, 0.276], color, 0.035);
      left += 0.3 * units;
      return key;
    });
  });
  return (time: number, active: number) => {
    const beat = time * 7;
    const index = Math.floor(beat) * 13 % keys.length;
    keys.forEach((key, i) => {
      key.position.y = 0.207 - (index === i ? active * 0.083 * Math.sin(Math.PI * (beat % 1)) : 0);
    });
  };
}

export function computer(rain: HTMLCanvasElement) {
  const s = new Studio();
  s.height = 6.08;
  const desk = s.root;
  const body = group(desk, [0.18, 0.58, -0.35]);
  s.shadow(desk, [0.22, -1.73, -0.2], 6.15, 4.5, 0.5);
  s.shadow(desk, [0, -1.74, 2.44], 5.3, 2.25);
  s.shadow(desk, [-2.2, -1.74, 1.4], 1.7, 1.5);
  s.shadow(desk, [2.62, -1.74, 2.2], 1.5, 1.9);
  s.box(desk, [0.18, -1.49, -0.33], [3.48, 0.43, 2.05], "#a6a1a0", 0.14);
  s.box(desk, [0.18, -1.28, -0.33], [3.58, 0.17, 2.13], ink, 0.08);

  // Back shell, seam, front bezel and the recessed glass.
  s.box(body, [0, 0, -0.38], [3.84, 3.68, 1.69], "#e5d9c1", 0.34);
  s.box(body, [0, 0, 0.43], [3.82, 3.65, 0.16], "#878299", 0.08);
  s.box(body, [0, 0, 0.8], [3.91, 3.72, 0.77], cream, 0.29);
  s.box(body, [0, 0.32, 1.116], [3.39, 2.58, 0.29], "#bab3ac", 0.145);
  s.box(body, [0, 0.32, 1.109], [3.13, 2.31, 0.32], ink, 0.16);
  const drawFace = monitor(s, body, rain);
  for (let i = 0; i < 8; i++) {
    s.box(body, [1.914, -0.52, -0.91 + i * 0.16], [0.048, 1.36, 0.073], ink, 0.022);
    s.box(body, [-0.25 + i * 0.192, 1.839, -0.34], [0.091, 0.017, 0.88], ink, 0.008);
  }
  s.box(body, [0.84, -1.35, 1.19], [1.53, 0.155, 0.04], ink);
  s.box(body, [1.29, -1.39, 1.22], [0.34, 0.119, 0.085], "#bab3ac");
  s.box(body, [-1.38, -1.35, 1.19], [0.37, 0.36, 0.08], blue, 0.04);
  s.box(body, [-1.38, -1.35, 1.24], [0.14, 0.035, 0.015], new MeshBasicMaterial({ color: mint }));
  for (let i = 0; i < 4; i++) s.box(body, [-0.64, -1.49 + i * 0.093, 1.184], [0.72, 0.05, 0.025], ink);

  const type = keyboard(s, desk);
  const mouse = group(desk, [2.63, -1.53, 2.17]);
  mouse.rotation.y = -0.16;
  s.box(mouse, [0, 0, 0], [0.78, 0.38, 1.18], cream, 0.19);
  s.box(mouse, [0, 0.19, -0.14], [0.116, 0.088, 0.25], blue);
  s.tube(desk, [[1.74,-1.42,-0.6],[2.87,-1.48,-0.25],[3.1,-1.6,0.46],
    [2.45,-1.66,1.03],[2.72,-1.49,1.64]], 0.042, ink);

  const mug = group(desk, [-2.16, -1.21, 1.29]);
  s.mesh(mug, new CylinderGeometry(0.425, 0.39, 1, 36), blue, [0, 0, 0]);
  s.mesh(mug, new TorusGeometry(0.255, 0.08, 8, 28), blue, [-0.42, 0, 0]);
  s.mesh(mug, new TorusGeometry(0.4, 0.04, 10, 36), "#708fff", [0, 0.5, 0]).rotation.x = Math.PI / 2;
  s.mesh(mug, new CylinderGeometry(0.37, 0.37, 0.01, 36), "#442328", [0, 0.501, 0]);
  const print = new MeshBasicMaterial({ color: "#fff9de" });
  for (const side of [-1, 1]) {
    for (const sign of [-1, 1]) {
      s.box(mug, [side * 0.176, sign * 0.046, 0.379], [0.145, 0.042, 0.044], print).rotation.z = -side * sign * 0.77;
    }
  }
  s.box(mug, [0, 0, 0.419], [0.04, 0.31, 0.04], print).rotation.z = -0.25;
  const steam = [0, 1, 2].map(() => s.mesh(mug, new SphereGeometry(0.1, 12, 8),
    new MeshBasicMaterial({ color: "#939fff", transparent: true, depthWrite: false }), [0, 1, 0]));
  const stars = [
    s.sparkle(desk, [-2.48, 1.72, 0], 0.31, blue),
    s.sparkle(desk, [2.82, 1.43, 0.22], 0.35, gold),
    s.sparkle(desk, [3.14, 0.96, 0.6], 0.16, blue),
  ];
  s.animate = frame => {
    const { time, x, y, scroll, active, dark } = frame;
    desk.rotation.set(0.245 + 0.047 * y, -0.29 + x * 0.115 + Math.sin(time * 0.72) * 0.038 + scroll * 0.24, 0);
    body.rotation.x = -active * 0.038;
    stars.forEach((star, i) => {
      star.rotation.y = time * (i + 2) * 0.58;
      star.rotation.z = 0.14 * Math.sin(time * 2 + i);
    });
    steam.forEach((puff, i) => {
      const phase = (time * 0.38 + i / 3) % 1;
      puff.position.set(Math.sin(phase * 6) * 0.11, 0.62 + phase * 0.98, 0.04);
      puff.scale.setScalar(0.44 + 1.07 * phase);
      puff.material.opacity = (dark ? 0.53 : 0.41) * Math.sin(phase * Math.PI);
    });
    type(time, active);
    drawFace(frame);
  };
  return s;
}
