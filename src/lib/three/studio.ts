import {
  BoxGeometry, BufferGeometry, CanvasTexture, CatmullRomCurve3, DirectionalLight,
  ExtrudeGeometry, Group, HemisphereLight, Material, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, OrthographicCamera, PlaneGeometry, Points, Scene, Shape,
  SRGBColorSpace, TubeGeometry, Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];
type Finish = string | Material;
export type Frame = {
  time: number;
  x: number;
  y: number;
  scroll: number;
  enter: number;
  active: number;
  dark: boolean;
};

export const ink = "#202039";
export const blue = "#334aff";
export const cream = "#fff4d9";
export const mint = "#59f8c0";
export const gold = "#ffbc38";

export function group(parent: Object3D, position: Point = [0, 0, 0]) {
  const node = new Group();
  node.position.set(...position);
  parent.add(node);
  return node;
}

export function texture(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return { ctx, map };
}

// Each model owns its resources. Repeated elements such as keys share geometry.
export class Studio {
  readonly scene = new Scene();
  readonly camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
  readonly root = group(this.scene);
  private readonly finishes = new Map<string, MeshStandardMaterial>();
  private readonly boxes = new Map<string, BufferGeometry>();
  height = 5;
  animate: (frame: Frame) => void = () => {};

  constructor() {
    this.camera.position.z = 15;
    const key = new DirectionalLight(0xfff3e2, 2.15);
    key.position.set(-4, 6, 4);
    const rim = new DirectionalLight(0xc3d4ff, 2.6);
    rim.position.set(3, 4, -5);
    this.scene.add(new HemisphereLight(0xfffcff, 0x9b99c5, 1.85), key, rim);
  }

  resize(aspect: number) {
    const { camera, height } = this;
    camera.top = height / 2;
    camera.bottom = -camera.top;
    camera.right = camera.top * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
  }

  paint(color: string) {
    let material = this.finishes.get(color);
    if (!material) {
      material = new MeshStandardMaterial({ color, roughness: 0.59 });
      this.finishes.set(color, material);
    }
    return material;
  }

  mesh(parent: Object3D, geometry: BufferGeometry, finish: Finish, position: Point) {
    const item = new Mesh(geometry, typeof finish === "string" ? this.paint(finish) : finish);
    item.position.set(...position);
    parent.add(item);
    return item;
  }

  box(parent: Object3D, position: Point, size: Point, finish: Finish, radius = 0.04) {
    const key = [...size, radius].join(",");
    let geometry = this.boxes.get(key);
    if (!geometry) {
      geometry = radius
        ? new RoundedBoxGeometry(...size, radius > 0.1 ? 4 : 1, radius)
        : new BoxGeometry(...size);
      this.boxes.set(key, geometry);
    }
    return this.mesh(parent, geometry, finish, position);
  }

  tube(parent: Object3D, points: Point[], radius: number, finish: Finish) {
    const curve = new CatmullRomCurve3(points.map(p => new Vector3(...p)));
    return this.mesh(parent, new TubeGeometry(curve, points.length * 6, radius, 8), finish, [0, 0, 0]);
  }

  // Contact shadows stay attached to the desk as the camera turns.
  shadow(parent: Object3D, position: Point, width: number, depth: number, opacity = 0.32) {
    const { ctx, map } = texture(96, 96);
    const gradient = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
    gradient.addColorStop(0, "#171540");
    gradient.addColorStop(0.45, "#171540a0");
    gradient.addColorStop(1, "#17154000");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 96, 96);
    const material = new MeshBasicMaterial({ map, opacity, transparent: true, depthWrite: false });
    const plane = this.mesh(parent, new PlaneGeometry(width, depth), material, position);
    plane.rotation.x = -Math.PI / 2;
    return plane;
  }

  sparkle(parent: Object3D, position: Point, radius: number, finish: Finish) {
    const shape = new Shape();
    shape.moveTo(0, 1);
    shape.quadraticCurveTo(0.1, 0.13, 0.85, 0);
    shape.quadraticCurveTo(0.1, -0.13, 0, -1);
    shape.quadraticCurveTo(-0.1, -0.13, -0.85, 0);
    shape.quadraticCurveTo(-0.1, 0.13, 0, 1);
    const geo = new ExtrudeGeometry(shape, {
      depth: 0.14, bevelThickness: 0.06, bevelSize: 0.04, bevelSegments: 2, curveSegments: 6,
    });
    const spark = this.mesh(parent, geo, finish, position);
    spark.scale.setScalar(radius);
    return spark;
  }

  dispose() {
    const materials = new Set<Material>();
    const geometries = new Set<BufferGeometry>();
    this.scene.traverse(node => {
      if (node instanceof Mesh || node instanceof Points) {
        geometries.add(node.geometry);
        materials.add(node.material);
      }
    });
    for (const material of materials) {
      if (material instanceof MeshBasicMaterial || material instanceof MeshStandardMaterial) material.map?.dispose();
      material.dispose();
    }
    geometries.forEach(geometry => geometry.dispose());
  }
}
