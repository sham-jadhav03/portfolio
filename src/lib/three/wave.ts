import { PlaneGeometry, Points, ShaderMaterial, Vector2 } from "three";
import { Studio } from "./studio";

// Bend a sheet of pixels in the vertex shader. Only the uniforms change per frame.
export function wave(canvas: HTMLCanvasElement) {
  const studio = new Studio();
  const grid = new PlaneGeometry(2, 2, canvas.clientWidth < 600 ? 80 : 140, 28);
  grid.setIndex(null);
  const uniforms = {
    phase: { value: 0 },
    scroll: { value: 0 },
    pointer: { value: new Vector2() },
    night: { value: 0 },
    size: { value: 1 },
  };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float phase, scroll, size;
      uniform vec2 pointer;
      varying float alpha, pulse;
      void main() {
        float u = position.x, v = position.y;
        float t = phase + scroll * 3.0;
        float x = u * 1.16 + 0.055 * v;
        float height = 0.29 * sin(4.4 * u - t + v * 1.42)
                     + 0.15 * cos(6.2 * u + t * 0.52 - v * 0.9);
        float depth = v * 0.40 - 0.22 * height;
        float perspective = 1.0 / (1.0 + 0.35 * depth);
        vec2 p = vec2(x, height + v * 0.24 + scroll * 0.22) * perspective;
        vec2 delta = p - pointer;
        p += delta * 0.55 * exp(-6.0 * dot(delta, delta));
        gl_Position = vec4(p, depth, 1.0);
        pulse = pow(0.5 + 0.5 * cos(9.0 * u - 2.7 * t + v * 1.9), 12.0);
        alpha = (0.46 + 0.35 * pulse) * (1.0 - smoothstep(0.25, 1.0, abs(v)))
              * (1.0 - smoothstep(0.68, 1.0, abs(p.y)));
        gl_PointSize = max(1.0, size * (1.0 + 0.65 * pulse) * perspective);
      }
    `,
    fragmentShader: `
      uniform float night;
      varying float alpha, pulse;
      void main() {
        float dotMask = 1.0 - smoothstep(0.22, 0.50, length(gl_PointCoord - 0.5));
        vec3 ink = mix(vec3(0.12, 0.24, 0.95), vec3(0.42, 0.54, 1.0), night);
        vec3 light = mix(vec3(0.04, 0.52, 0.86), vec3(0.29, 0.94, 0.86), night);
        gl_FragColor = vec4(mix(ink, light, pulse), alpha * dotMask);
      }
    `,
  });
  studio.root.add(new Points(grid, material));
  studio.animate = ({ time, x, y, dark, scroll }) => {
    uniforms.phase.value = time * 0.56;
    uniforms.pointer.value.set(x, -y);
    uniforms.night.value = Number(dark);
    uniforms.scroll.value = scroll;
    uniforms.size.value = Math.min(3.5, Math.max(1.7, canvas.width / 355));
  };
  return studio;
}
