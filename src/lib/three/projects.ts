import { MathUtils, MeshStandardMaterial, SphereGeometry, TorusGeometry, type Group } from "three";
import { blue, cream, gold, group, ink, mint, Studio, texture, type Frame } from "./studio";

function folder(s: Studio, model: Group) {
  s.box(model, [0, -0.28, -0.5], [4.4, 2.82, 0.22], "#283dcc", 0.1);
  s.box(model, [-1.29, 1.1, -0.5], [1.81, 0.76, 0.21], "#283dcc", 0.1);
  const pages = [-1, 0, 1].map(i => {
    const page = group(model, [0.46 * i, 0, i * 0.23]);
    page.rotation.z = -i * 0.18;
    s.box(page, [0, 0, 0], [2.48, 2.71, 0.11], i === 1 ? cream : "#eef5ff");
    for (let j = 0; j < 4; j++) {
      s.box(page, [j ? 0 : -0.35, 1.02 - 0.29 * j, 0.056], [j ? 1.92 : 1.22, 0.095, 0.02],
        j ? "#aaafcb" : blue);
    }
    return page;
  });
  const front = group(model, [0, -1.65, 0.4]);
  s.box(front, [0, 1.08, 0], [4.4, 2.28, 0.24], blue, 0.12);
  const bubble = group(front, [1.3, 1.2, 0.27]);
  s.box(bubble, [0, 0, 0], [1.86, 1.1, 0.36], mint, 0.18);
  s.box(bubble, [-0.48, -0.46, -0.02], [0.43, 0.45, 0.25], mint).rotation.z = 0.2;
  const dots = [-1, 0, 1].map(i => s.mesh(bubble, new SphereGeometry(0.113, 16, 10), ink, [i * 0.42, 0, 0.185]));
  return ({ time, active, enter }: Frame) => {
    front.rotation.x = 0.14 + active * 0.13 + (1 - enter) * 0.44;
    pages.forEach((page, i) => {
      const slide = MathUtils.smoothstep(enter, i * 0.1, 0.72 + i * 0.12);
      page.rotation.z = (1 - i) * (0.18 + (1 - slide) * 0.35);
      page.position.y = 0.22 + 0.08 * Math.sin(time * 1.9 + i) + active * slide * 0.42 + (1 - slide) * 0.86;
    });
    bubble.scale.setScalar(MathUtils.smoothstep(enter, 0.42, 0.9));
    dots.forEach((dot, i) => { dot.position.y = 0.13 * Math.max(0, Math.sin(time * 3.5 - i * 0.95)) ** 4; });
  };
}

function editor(s: Studio, model: Group) {
  s.box(model, [0, 0, 0], [4.66, 3.2, 0.44], "#9c3925", 0.22);
  s.box(model, [0, 0, 0.15], [4.63, 3.17, 0.28], "#ff7446", 0.14);
  s.box(model, [0, -0.23, 0.26], [4.33, 2.42, 0.17], ink, 0.08);
  [cream, gold, mint].forEach((color, i) =>
    s.mesh(model, new SphereGeometry(0.105, 16, 12), color, [-1.88 + i * 0.34, 1.25, 0.29]));
  const lines = [
    [1.08, 0.77, 0.43], [0.68, 1.26], [1.32, 0.5], [0.93, 0.64], [0.56],
  ];
  const colors = ["#ff9065", "#ffdc66", "#96ceff", mint, "#bc95ff"];
  const rows = lines.map((line, i) => {
    const row = group(model, [-1.76, 0.57 - i * 0.38, 0.36]);
    let left = i > 0 && i < 4 ? -1.34 : -1.76;
    line.forEach((width, j) => {
      s.box(row, [left + 1.76 + width / 2, 0, 0], [width, 0.119, 0.06], colors[(i+j) % 5]);
      left += width + 0.18;
    });
    return row;
  });
  const caret = s.box(model, [-1.04, -0.96, 0.37], [0.09, 0.25, 0.05], cream);
  const terminal = group(model, [1.6, -0.91, 0.8]);
  s.box(terminal, [0, 0, 0], [1.68, 1.44, 0.37], blue, 0.18);
  for (const i of [-1, 1]) {
    s.box(terminal, [-0.27, 0.13 * i, 0.2], [0.456, 0.132, 0.08], cream).rotation.z = -0.72 * i;
  }
  s.box(terminal, [0.295, -0.26, 0.2], [0.5, 0.132, 0.08], cream);
  return ({ time, active, enter }: Frame) => {
    rows.forEach((row, i) => { row.scale.x = MathUtils.smoothstep(enter, 0.12 + i * 0.12, 0.4 + i * 0.12); });
    caret.visible = enter > 0.87 && time % 1.15 < 0.67;
    terminal.rotation.z = -0.11 + 0.065 * Math.cos(time * 2) + active * 0.2 - (1 - enter) * 1.3;
    terminal.scale.setScalar(MathUtils.smoothstep(enter, 0.33, 0.87));
    terminal.position.y = -0.91 + Math.sin(time * 2) * 0.11;
    terminal.position.z = 0.8 + active * 0.49;
  };
}

function globe(s: Studio, model: Group) {
  const { ctx, map } = texture(768, 384);
  ctx.fillStyle = "#2646ef";
  ctx.fillRect(0, 0, 768, 384);
  ctx.strokeStyle = "#94e0ff88";
  ctx.lineWidth = 2;
  for (let x = 0; x < 768; x += 48) {
    for (let y = 0; y < 384; y += 48) ctx.strokeRect(x, y, 48, 48);
  }
  // Pixel continents keep the globe in the same visual language as the CRT.
  const land = [
    "  ###### ###      ##  ######### ",
    " ####### ##     ##############  ",
    "  #####        ##### ########   ",
    "   ##           ######## ###    ",
    "    ##        ####### ##  #     ",
    "      ###     ######   #   #    ",
    "       ####     ###      ## ##  ",
    "        ###     ###        ###  ",
    "        ##       #        ##### ",
    "        #                    #  ",
  ];
  ctx.fillStyle = mint;
  land.forEach((row, y) => [...row].forEach((cell, x) => {
    if (cell === "#") ctx.fillRect(x * 24, y * 24 + 49, 24, 24);
  }));
  const earth = s.mesh(model, new SphereGeometry(1.64, 56, 36), new MeshStandardMaterial({ map }), [0, 0, 0]);
  const orbit = group(model);
  orbit.rotation.set(1.18, -0.36, 0);
  s.mesh(orbit, new TorusGeometry(2.24, 0.032, 8, 84), cream, [0,0,0]);
  const satellite = group(orbit);
  s.mesh(satellite, new SphereGeometry(0.215, 24, 12), gold, [2.24, 0, 0]);
  return ({ time, active, scroll }: Frame) => {
    earth.rotation.y = time * 0.31 + active * 0.75 + scroll * 2.6;
    orbit.rotation.z = scroll * 1.08;
    satellite.rotation.z = -time * 0.96 - active * 0.75 - scroll * 2.6;
  };
}

function server(s: Studio, model: Group) {
  const drives = [-1, 0, 1].map(i => {
    const unit = group(model);
    s.box(unit, [0, 0, 0], [3.95, 0.88, 1.94], i === 1 ? "#d0bcff" : "#9481ee", 0.17);
    s.box(unit, [0, 0, 0.963], [3.59, 0.57, 0.1], ink, 0.05);
    for (let j = 0; j < 5; j++) s.box(unit, [-1.53 + 0.196 * j, 0, 1.023], [0.082, 0.25, 0.05], "#807ac3");
    for (let j = 0; j < 2; j++) s.mesh(unit, new SphereGeometry(0.083, 12, 8), j ? mint : gold, [1.19 + j*0.3,0,1.033]);
    return unit;
  });
  const lock = group(model, [0.56, -0.11, 1.43]);
  s.tube(lock, [[-0.38,0.29,0],[-0.38,0.7,0],[0,1,0],[0.38,0.7,0],[0.38,0.29,0]], 0.116, "#fffbea");
  s.box(lock, [0, -0.11, 0], [1.39, 1.13, 0.39], gold, 0.18);
  s.mesh(lock, new SphereGeometry(0.14, 24, 12), ink, [0, 0, 0.157]);
  s.box(lock, [0, -0.18, 0.195], [0.123, 0.238, 0.068], ink);
  return ({ time, active, enter }: Frame) => {
    drives.forEach((unit, i) => {
      const slide = 1 - MathUtils.smoothstep(enter, i * 0.15, 0.54 + i * 0.15);
      unit.position.x = slide * (i === 1 ? 2.35 : -2.35);
      unit.rotation.y = slide * 0.65;
      unit.position.y = (i - 1) * (1.02 + active * 0.23) + Math.sin(time * 2.5 + i) * 0.045;
    });
    lock.scale.setScalar(MathUtils.smoothstep(enter, 0.58, 0.97));
    lock.rotation.z = Math.sin(time * 1.9) * 0.105;
    lock.position.x = 0.56 + active * 0.44;
  };
}

export const projects = { folder, editor, globe, server };

export function project(key: keyof typeof projects) {
  const s = new Studio();
  s.height = 5.75;
  const model = group(s.root);
  const animate = projects[key](s, model);
  const star = s.sparkle(s.root, [2.91, 1.12, 0], 0.245, ink);
  s.sparkle(s.root, [-2.87, -0.64, 0], 0.165, ink);
  const shadow = s.shadow(s.root, [0, -1.97, -0.22], 5.45, 1.65);
  shadow.rotation.x = -1.03;
  s.animate = frame => {
    const { x, y, time, active, scroll, enter } = frame;
    const arrival = 1 - MathUtils.smoothstep(enter, 0, 0.92);
    const turn = -0.32 + x * 0.34 + Math.sin(time * 0.89) * 0.095;
    model.rotation.set(0.22 + y * 0.14 + scroll * 0.075, turn - arrival * 0.64, 0.04);
    model.position.y = Math.sin(time * 1.75) * 0.092 + active * 0.098;
    model.scale.setScalar(1 + active * 0.05 - arrival * 0.37);
    shadow.scale.x = 1 - arrival * 0.63;
    star.rotation.y = time * 1.67;
    animate(frame);
  };
  return s;
}
