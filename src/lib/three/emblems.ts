import { BoxGeometry, CylinderGeometry, MeshBasicMaterial, SphereGeometry } from "three";
import { blue, cream, gold, group, ink, mint, Studio } from "./studio";

export function emblem(key: string) {
  const s = new Studio();
  s.height = 3.45;
  const item = group(s.root);
  const detail = group(item);
  switch (key) {
    case "work":
      s.box(item, [0, 0.03, 0], [2.52, 2.02, 0.64], blue, 0.23);
      s.box(item, [0, 0.17, 0.3], [2.06, 1.32, 0.14], ink);
      for (const i of [-1, 1]) {
        s.box(item, [-0.4, 0.17 + i*0.16, 0.4], [0.51, 0.175, 0.1], mint).rotation.z = -i * 0.72;
      }
      s.box(detail, [0.37, -0.12, 0.4], [0.54, 0.17, 0.1], cream);
      break;
    case "experience":
      s.box(item, [0, 0.7, 0], [1.25, 0.98, 0.46], ink, 0.16);
      s.box(item, [0, 0.71, 0], [0.73, 0.54, 0.48], cream);
      s.box(item, [0, -0.22, 0], [2.52, 1.82, 1.08], blue, 0.19);
      s.box(detail, [0, 0.16, 0.51], [2.51, 0.98, 0.22], "#7794ff", 0.1);
      s.box(detail, [0, -0.26, 0.66], [0.49, 0.51, 0.19], gold, 0.08);
      break;
    case "skills":
      for (const y of [-0.51, 0.51]) for (const x of [-0.51, 0.51]) for (const z of [-0.51, 0.51]) {
        s.box(y > 0 ? detail : item, [x, y, z], [0.96, 0.96, 0.96], x*z > 0 ? blue : y > 0 ? mint : gold, 0.14);
      }
      break;
    case "about":
      s.mesh(item, new CylinderGeometry(0.88, 0.79, 0.96, 24), blue, [0, -0.28, 0]);
      s.mesh(item, new BoxGeometry(2.07, 0.235, 2.07), ink, [0, 0.27, 0]).rotation.y = 1.1;
      s.tube(detail, [[0,0.43,0],[1.16,0.43,0.46],[1.31,0.23,0.46],[1.31,-0.32,0.46]], 0.071, gold);
      s.mesh(detail, new SphereGeometry(0.162), gold, [1.31, -0.41, 0.46]);
      break;
    case "contact": {
      s.height = 4.3;
      s.box(item, [0, -0.39, -0.18], [3.1, 1.95, 0.24], "#1936ad", 0.12);
      s.box(detail, [0, 0.27, 0.02], [2.42, 1.94, 0.09], cream);
      const heart = new MeshBasicMaterial({ color: "#ff514e" });
      for (const side of [-1, 1]) {
        s.box(detail, [side * 0.17, 0.62, 0.09], [0.47, 0.83, 0.096], heart).rotation.z = -side * 0.76;
        s.mesh(detail, new CylinderGeometry(0.235, 0.235, 0.096, 16), heart, [side * 0.456, 0.92, 0.09]).rotation.x = Math.PI / 2;
      }
      s.box(item, [0, -0.65, 0.22], [3.09, 1.45, 0.23], blue, 0.11);
      for (const side of [-1, 1]) {
        s.box(item, [side * 0.72,-0.36,0.34], [1.56,0.066,0.035], "#abcaff").rotation.z = side * 0.47;
      }
      break;
    }
  }
  s.animate = ({ active, time, scroll, x, enter }) => {
    const turn = -0.28 + 0.21 * Math.sin(time * 1.5) + x * 0.19 + scroll * 0.55;
    item.rotation.set(key === "about" ? 0.46 : 0.26, turn, -0.09);
    item.position.y = Math.sin(time * 2.04) * 0.096;
    if (key === "skills") detail.rotation.y = Math.sin(time * 1.5) * 0.62 + active * Math.PI / 2;
    if (key === "work") detail.visible = time % 1.2 < 0.77;
    if (key === "experience") detail.rotation.x = -active * 0.28;
    if (key === "about") detail.rotation.z = Math.sin(time * 3) * 0.056;
    if (key === "contact") {
      item.rotation.z += (1 - enter) * 0.64;
      detail.position.y = 0.085 * Math.sin(time * 2.9) + active * 0.32 - (1 - enter) * 0.55;
    }
  };
  return s;
}
