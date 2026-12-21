import * as THREE from "three";

const orange = 0xfa581b;
const enamel = 0xff722c;
const primer = 0xb73b14;
const graphite = 0x22272b;
const rubber = 0x11151a;
const zinc = 0xb5b6b4;
const iron = 0x52575a;
const steel = 0x83898a;
const pi = Math.PI;
const signs = [-1, 1];
const up = new THREE.Vector3(0, 1, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);

function between(a, b, radius) {
  const delta = b.clone().sub(a);
  return new THREE.Matrix4().compose(
    a.clone().lerp(b, 0.5),
    new THREE.Quaternion().setFromUnitVectors(up, delta.clone().normalize()),
    v(radius, delta.length(), radius),
  );
}

// Each rigid assembly uses just two instanced draws for all its tubes and plates.
function fabrication(parent, shapes, material) {
  const plates = [];
  const tubes = [];
  function box(x, y, z, width, height, depth, color, tilt = 0) {
    plates.push([
      new THREE.Matrix4().compose(
        v(x, y, z),
        new THREE.Quaternion().setFromAxisAngle(v(0, 0, 1), tilt),
        v(width, height, depth),
      ),
      color,
    ]);
  }
  function pipe(x, y, z, a, b, c, radius, color) {
    tubes.push([between(v(x, y, z), v(a, b, c), radius), color]);
  }
  function finish() {
    for (const [parts, geometry] of [
      [plates, shapes.plate],
      [tubes, shapes.pipe],
    ]) {
      if (!parts.length) continue;
      const mesh = new THREE.InstancedMesh(geometry, material, parts.length);
      parts.forEach(([matrix, color], i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, new THREE.Color(color));
      });
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
  }
  return { box, pipe, finish };
}

function buildTower(parent, shapes, material) {
  const { box, pipe, finish } = fabrication(parent, shapes, material);
  // Local X follows the boom. A single rotation places its trolley over the origin.
  parent.position.set(-12.3, 0, -5);
  parent.rotation.y = -Math.atan2(5, 12.3);
  const arm = Math.hypot(12.3, 5);
  const jib = (x) => 5.8 + (5 * x) / arm;
  const half = 0.67;
  const floor = 4.65;
  function guard(start, end, y, z, height = 0.72, color = orange) {
    const n = Math.ceil((end - start) / 1.15);
    for (let i = 0; i <= n; i++) {
      const x = start + ((end - start) * i) / n;
      pipe(x, y, z, x, y + height, z, 0.022, color);
    }
    for (const h of [height * 0.5, height]) pipe(start, y + h, z, end, y + h, z, 0.024, color);
  }
  // Modular square lattice, internal ladder and maintenance platforms.
  for (const side of signs) {
    for (const edge of signs) {
      box(side * half, -13.6, edge * half, 0.118, 37, 0.118, orange);
      box(side * (half + 0.055), -13.6, edge * half, 0.027, 37, 0.154, enamel);
    }
    pipe(side * 0.18, floor, -0.22, side * 0.18, -32, -0.22, 0.022, primer);
    pipe(side * 0.53, floor, -0.34, side * 0.53, -32, -0.34, 0.014, iron);
  }
  for (let i = 0; i < 104; i++) box(0, floor - i * 0.35, -0.22, 0.4, 0.031, 0.036, primer);
  for (let i = 0; i < 22; i++) {
    const step = 1.68;
    const y = floor - i * step;
    const h = (i % 2 ? -1 : 1) * half;
    for (const s of signs) {
      const d = s * half;
      pipe(h, y, d, -h, y - step, d, 0.052, s === 1 ? orange : primer);
      pipe(d, y, -h, d, y - step, h, 0.052, s === -1 ? orange : primer);
      pipe(-half, y, d, half, y, d, 0.039, orange);
      pipe(d, y, -half, d, y, half, 0.039, orange);
      for (const t of signs) {
        box(d, y, half * t, 0.174, 0.25, 0.175, orange);
        if (i % 4 === 0) {
          box(d, y, half * t, 0.206, 0.094, 0.209, primer);
          box(d, y + 0.04, half * t, 0.216, 0.032, 0.21, zinc);
        }
      }
    }
    if (i % 4 === 0) {
      box(0, y, 0, 1.75, 0.135, 1.75, graphite);
      box(0, y + 0.05, 0, 1.79, 0.064, 1.79, steel);
      guard(-0.88, 0.88, y, 0.88, 0.54, iron);
      for (const z of signs) {
        pipe(0.88 * z, y, -0.88, 0.88 * z, y + 0.54, -0.88, 0.022, iron);
        for (const h of [0.27, 0.54])
          pipe(0.88 * z, y + h, -0.88, 0.88 * z, y + h, 0.88, 0.024, iron);
        box(0.83 * z, y + 0.62, 0.81, 0.136, 0.172, 0.064, graphite);
        box(0.83 * z, y + 0.62, 0.85, 0.086, 0.104, 0.025, zinc);
      }
    }
  }
  // Slewing ring, support frame, cabin and counterweight deck.
  box(0, 4.79, 0, 2.45, 0.2, 2.38, primer);
  pipe(0, 4.88, 0, 0, 5.14, 0, 1.06, graphite);
  pipe(0, 4.97, 0, 0, 5.01, 0, 1.08, steel);
  box(-2.2, 5.27, 0, 7.38, 0.37, 1.99, orange);
  for (const s of signs) {
    box(-2.2, 5.14, s, 7.4, 0.08, 0.09, primer);
    box(-2.2, 5.46, s, 7.4, 0.08, 0.09, enamel);
    guard(-5.83, 0.2, 5.45, s, 0.72, iron);
    pipe(-5.45, 5.46, s * 0.76, 0.31, 9.94, s * 0.36, 0.032, iron);
    pipe(-1.07, 5.46, s * 0.61, 0.31, 9.94, s * 0.36, 0.098, orange);
    pipe(1.09, 5.53, s * 0.61, 0.31, 9.94, s * 0.36, 0.082, orange);
    pipe(0.31, 9.94, s * 0.36, 9.9, jib(9.9) + 1.14, 0, 0.036, iron);
    pipe(-0.53, 7.24, s * 0.51, 0.81, 7.24, s * 0.51, 0.047, primer);
    pipe(-0.53, 7.24, s * 0.51, 0.52, 8.67, s * 0.44, 0.041, orange);
    pipe(0.52, 8.67, s * 0.44, -0.09, 8.67, s * 0.44, 0.041, orange);
    pipe(0.12, 6.56, 0, -0.57, 7.23, s * 0.51, 0.046, primer);
    pipe(-5.55, 5.5, s * 0.54, 0.28, 9.91, s * 0.21, 0.019, graphite);
    pipe(-0.53, 7.24, s * 0.51, 0, 7.08, 0, 0.052, primer);
  }
  pipe(0.31, 9.94, -0.49, 0.31, 9.94, 0.49, 0.14, iron);
  pipe(-0.53, 7.24, 0.51, -0.53, 7.24, -0.51, 0.061, enamel);
  for (let i = 0; i < 4; i++) {
    const x = -5.59 + i * 0.48;
    box(x, 5.23, 0, 0.435, 2.6, 1.85, i % 2 ? 0x6d6c6d : 0x74767a);
    box(x, 5.23, 0, 0.477, 2.55, 1.76, iron);
    box(x, 6.565, 0, 0.13, 0.1, 0.48, iron);
    box(x, 6.46, 0, 0.45, 0.12, 1.9, graphite);
    box(x, 4.67, 0.93, 0.413, 0.49, 0.01, 0x555752);
    box(x, 4.71, 0.947, 0.144, 0.5, 0.02, 0xe9e9d8, -0.47);
    box(x, 3.98, 0, 0.444, 0.1, 1.86, iron);
  }
  box(-2.56, 6.05, 0, 2.06, 1.2, 1.6, graphite);
  box(-2.56, 6.67, 0, 2.17, 0.1, 1.66, iron);
  for (let i = 0; i < 8; i++) box(-2.69, 5.65 + i * 0.105, 0.81, 1.18, 0.033, 0.035, steel);
  box(-2.16, 5.0, 0, 2.44, 0.182, 0.75, graphite);
  for (const s of signs) {
    pipe(-3.56, 4.91, s * 0.45, -1.15, 4.91, s * 0.45, 0.045, iron);
    pipe(-3.46, 4.89, s * 0.72, -2.52, 4.89, s * 0.72, 0.093, graphite);
    for (const x of [-3.34, -2.63]) box(x, 5.007, s * 0.62, 0.094, 0.273, 0.39, primer);
    box(-1.98, 6.74, s * 0.39, 0.48, 0.092, 0.3, steel);
    box(-3.46, 6.21, s * 0.811, 0.182, 0.236, 0.025, enamel);
  }
  box(-1.87, 6.14, 0.81, 0.29, 0.41, 0.034, 0x484f55);
  box(-1.87, 6.22, 0.83, 0.198, 0.076, 0.02, zinc);
  pipe(-3.5, 6.75, 0, -3.5, 7.03, 0, 0.04, steel);
  pipe(-3.5, 6.95, 0, -3.5, 7.13, 0, 0.077, 0xd01c0b);
  pipe(-3.5, 7.05, 0, -3.5, 7.12, 0, 0.078, 0xff6945);
  box(0.6, 5.15, 1.43, 2.69, 0.15, 1.18, primer);
  box(0.81, 5.42, 1.56, 1.42, 0.49, 0.99, graphite);
  box(0.78, 6.04, 1.54, 1.38, 1.18, 0.96, 0x172025);
  box(0.77, 6.27, 2.025, 1.35, 0.63, 0.018, 0x314552);
  box(0.77, 6.37, 2.036, 1.35, 0.18, 0.008, 0x40545f);
  box(1.48, 6.27, 1.55, 0.016, 0.57, 0.91, 0x2a414b);
  box(1.495, 6.478, 1.55, 0.025, 0.1, 0.91, 0x394f59);
  box(0.78, 5.91, 2.041, 1.38, 0.042, 0.037, graphite);
  box(0.78, 6.575, 2.041, 1.38, 0.056, 0.037, rubber);
  box(1.0, 5.645, 2.054, 1.052, 0.22, 0.038, rubber);
  box(0.6, 5.67, 2.08, 0.107, 0.035, 0.026, steel);
  pipe(1.14, 5.89, 2.07, 1.33, 6.331, 2.07, 0.015, rubber);
  pipe(1.219, 6.034, 2.081, 1.219, 6.46, 2.081, 0.017, graphite);
  pipe(1.5, 5.89, 1.61, 1.53, 6.247, 1.21, 0.018, rubber);
  pipe(1.535, 6.418, 1.37, 1.535, 6.05, 1.12, 0.018, rubber);
  for (const x of [0.08, 0.44, 1.49]) box(x, 6.013, 2.04, 0.056, 1.26, 0.051, graphite);
  box(0.77, 6.69, 1.54, 1.65, 0.16, 1.16, orange);
  box(0.81, 5.35, 2.07, 1.44, 0.13, 0.03, orange);
  box(0.81, 5.19, 2.073, 1.44, 0.069, 0.039, iron);
  box(0.7, 5.04, 1.597, 1.33, 0.225, 0.96, graphite);
  box(0.72, 6.84, 1.58, 0.96, 0.156, 0.62, iron);
  box(0.72, 6.936, 1.58, 1.0, 0.04, 0.68, graphite);
  pipe(0.015, 6.77, 1.14, -0.13, 7.37, 1.14, 0.017, graphite);
  for (const x of [0.18, 1.37]) {
    box(x, 5.122, 2.07, 0.21, 0.098, 0.08, graphite);
    box(x, 5.124, 2.116, 0.163, 0.064, 0.018, 0xf6e8c8);
  }
  guard(-0.73, 0.07, 5.22, 1.97, 0.78, steel);

  // Three-chord lattice jib. Darker rear trusses give depth even without shadows.
  const segments = 17;
  const step = 1.3;
  const length = segments * step;
  for (const s of signs) {
    pipe(0, jib(0), s * 0.58, length, jib(length), s * 0.58, 0.097, orange);
    pipe(0, jib(0) - 0.105, s * 0.58, length, jib(length) - 0.105, s * 0.58, 0.037, primer);
  }
  pipe(0, jib(0) + 1.28, 0, length, jib(length) + 1.28, 0, 0.093, enamel);
  for (let i = 0; i < segments; i++) {
    const x = i * step;
    const y = jib(x);
    const z = i % 2 ? 0.58 : -0.58;
    pipe(x, y, z, x + step, jib(x + step), -z, 0.043, primer);
    pipe(x, y, -0.58, x, y, 0.58, 0.047, orange);
    for (const s of signs) {
      const end = s * 0.58;
      const mid = x + step / 2;
      pipe(x, y, end, mid, jib(mid) + 1.28, 0, 0.048, s > 0 ? orange : primer);
      pipe(mid, jib(mid) + 1.28, 0, x + step, jib(x + step), end, 0.048, orange);
      if (i % 3 === 0) box(x, y, end, 0.23, 0.24, 0.22, enamel, 0.386);
    }
  }
  box(arm, 10.77, 0, 1.34, 0.39, 1.33, orange);
  box(arm, 10.56, 0, 1.4, 0.11, 1.4, primer);
  for (const s of signs)
    pipe(arm + s * 0.37, 10.53, -0.36, arm + s * 0.37, 10.53, 0.36, 0.258, iron);
  finish();
}

function buildHook(parent, shapes, material) {
  const { box, pipe, finish } = fabrication(parent, shapes, material);
  // Hoist block with exposed sheaves, warning stripes and a forged hook.
  for (const z of [-0.17, 0.17]) pipe(0, 5.975, z - 0.07, 0, 5.975, z + 0.07, 0.377, graphite);
  for (const s of signs) {
    const z = s * 0.274;
    box(0, 5.902, z, 0.932, 0.713, 0.084, orange);
    box(0, 6.25, z, 0.96, 0.074, 0.12, enamel);
    box(0, 5.59, z, 0.95, 0.058, 0.109, primer);
    for (let i = -2; i < 3; i++)
      box(i * 0.176, 6.128, z + s * 0.045, 0.09, 0.21, 0.012, graphite, -0.48);
    pipe(0, 5.878, z, 0, 5.878, z + s * 0.089, 0.155, primer);
    pipe(0, 5.878, z, 0, 5.878, z + s * 0.108, 0.112, steel);
    pipe(0, 5.878, z, 0, 5.878, z + s * 0.117, 0.076, graphite);
    for (const t of signs) {
      pipe(s * 0.38, 5.63, t * 0.26, s * 0.15, 5.29, t * 0.13, 0.081, primer);
      pipe(t * 0.34, 5.735, z, t * 0.34, 5.735, z + s * 0.058, 0.057, primer);
      pipe(t * 0.34, 5.735, z, t * 0.34, 5.735, z + s * 0.067, 0.039, zinc);
    }
  }
  pipe(0, 5.195, 0, 0, 5.47, 0, 0.218, iron);
  pipe(0, 5.25, 0, 0, 5.34, 0, 0.25, orange);
  pipe(0, 5.095, 0, 0, 5.25, 0, 0.139, graphite);
  pipe(0.24, 4.84, 0, 0.003, 5.139, 0, 0.024, steel);
  finish();
  const profile = new THREE.Shape();
  profile.moveTo(-0.11, 5.15);
  profile.bezierCurveTo(-0.09, 5.01, -0.4, 5.027, -0.4, 4.69);
  profile.bezierCurveTo(-0.4, 4.17, 0.46, 4.16, 0.312, 4.84);
  profile.lineTo(0.269, 4.84);
  profile.bezierCurveTo(0.22, 4.49, -0.182, 4.489, -0.182, 4.711);
  profile.bezierCurveTo(-0.182, 4.92, 0.098, 4.924, 0.104, 5.15);
  profile.closePath();
  const geometry = new THREE.ExtrudeGeometry(profile, {
    depth: 0.1,
    bevelSize: 0.04,
    bevelThickness: 0.052,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geometry.translate(0, 0, -0.05);
  const hook = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      color: 0x25282a,
      metalness: 0.61,
      roughness: 0.37,
    }),
  );
  hook.castShadow = true;
  parent.add(hook);
  const shackle = new THREE.Mesh(
    new THREE.TorusGeometry(0.21, 0.053, 8, 24),
    new THREE.MeshStandardMaterial({ color: iron, roughness: 0.46, metalness: 0.52 }),
  );
  shackle.scale.y = 1.34;
  shackle.position.set(-0.003, 4.342, 0);
  shackle.rotation.y = Math.PI / 2;
  parent.add(shackle);
}

// A rigid sign in a powder-coated aluminium frame. The print is the
// unmodified CU MainWerk artwork, including the three symbols and tagline.
function buildLoad(parent, shapes, material, logo) {
  const { box, pipe, finish } = fabrication(parent, shapes, material);
  const W = 14.75,
    H = 6.7;
  box(0, 0, 0, W, H, 0.28, graphite);
  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(W - 0.22, H - 0.22),
    new THREE.MeshBasicMaterial({ color: 0xfafaf8 }),
  );
  board.position.z = 0.151;
  parent.add(board);
  const size = 12.96;
  const print = new THREE.Mesh(
    new THREE.PlaneGeometry(size, (size * 386) / 886),
    new THREE.MeshBasicMaterial({ map: logo, transparent: true, depthWrite: false }),
  );
  print.position.z = 0.162;
  parent.add(print);
  for (const s of signs) {
    box(0, s * (H / 2 - 0.055), 0.153, W, 0.105, 0.07, iron);
    box(s * (W / 2 - 0.06), 0, 0.153, 0.103, H, 0.07, iron);
    box(0, s * (H / 2 - 0.025), 0.196, W, 0.028, 0.02, zinc);
    box(s * (W / 2 - 0.02), 0, 0.196, 0.03, H, 0.02, zinc);
    for (const dy of signs) {
      pipe(
        s * (W / 2 - 0.29),
        dy * (H / 2 - 0.29),
        0.14,
        s * (W / 2 - 0.29),
        dy * (H / 2 - 0.29),
        0.18,
        0.06,
        iron,
      );
      pipe(
        s * (W / 2 - 0.29),
        dy * (H / 2 - 0.29),
        0.18,
        s * (W / 2 - 0.29),
        dy * (H / 2 - 0.29),
        0.196,
        0.044,
        zinc,
      );
    }
    const a = v(s * 4.86, H / 2 + 0.18, 0),
      b = v(s * 0.015, 5.55, 0);
    box(a.x, H / 2 + 0.035, 0, 0.49, 0.098, 0.28, iron);
    const eye = new THREE.Mesh(
      new THREE.TorusGeometry(0.144, 0.049, 8, 24),
      new THREE.MeshStandardMaterial({ color: steel, metalness: 0.65, roughness: 0.43 }),
    );
    eye.position.copy(a);
    parent.add(eye);
    const wire = (u, v, r, color) => {
      const x = a.clone().lerp(b, u),
        y = a.clone().lerp(b, v);
      pipe(x.x, x.y, x.z, y.x, y.y, y.z, r, color);
    };
    wire(0, 1, 0.038, graphite);
    wire(0.02, 0.13, 0.06, iron);
    wire(0.06, 0.09, 0.067, zinc);
    wire(0.86, 0.95, 0.056, iron);
    wire(0.89, 0.915, 0.064, zinc);
  }
  finish();
}

// A narrow band of scuffed enamel and grime at the ends of the steel sections.
function enamelFinish() {
  const c = document.createElement("canvas");
  c.width = c.height = 192;
  const ctx = c.getContext("2d");
  const shade = ctx.createLinearGradient(0, 0, 0, c.height);
  for (const [k, color] of [
    [0, "#acacac"],
    [0.026, "#dadada"],
    [0.077, "#fefefe"],
    [0.66, "#fafafa"],
    [0.945, "#ededed"],
    [1, "#aaaaaa"],
  ])
    shade.addColorStop(k, color);
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, c.width, c.height);
  let seed = 193;
  const random = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = i % 2 ? "#280d0020" : "#37373717";
    const y = i < 650 ? random() * 192 : i % 2 ? random() * 12 : 180 + random() * 12;
    ctx.fillRect(random() * 192, y, random() * 1.8, 0.45 + random() * 2.7);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function createCrane(logo) {
  const group = new THREE.Group();
  const tower = new THREE.Group();
  const block = new THREE.Group();
  const load = new THREE.Group();
  const shapes = {
    plate: new THREE.BoxGeometry(),
    pipe: new THREE.CylinderGeometry(1, 1, 1, 10),
  };
  const material = new THREE.MeshStandardMaterial({
    map: enamelFinish(),
    metalness: 0.29,
    roughness: 0.53,
  });
  buildTower(tower, shapes, material);
  buildHook(block, shapes, material);
  buildLoad(load, shapes, material, logo);
  const cables = new THREE.InstancedMesh(shapes.pipe, material, 4);
  cables.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  cables.frustumCulled = false;
  block.rotation.y = -0.21;
  const anchors = [];
  for (const s of signs) {
    for (const t of signs) {
      const point = v(s * 0.349, 5.972, t * 0.169).applyQuaternion(block.quaternion);
      cables.setColorAt(anchors.length, new THREE.Color(t > 0 ? graphite : iron));
      anchors.push({ top: v(point.x * 1.32, 10.655, point.z * 1.32), point });
    }
  }
  group.add(tower, cables, block, load);
  function update(x = 0, y = 0, z = 0, angle = 0) {
    block.position.set(x, y + 5.55 * load.scale.y - 4.09, z);
    load.position.set(x, y, z);
    load.rotation.y = angle;
    anchors.forEach(({ top, point }, i) => {
      top.y = 10.655 + tower.position.y;
      const bottom = point.clone().add(block.position);
      cables.setMatrixAt(i, between(top, bottom, 0.021));
    });
    cables.instanceMatrix.needsUpdate = true;
  }
  update();
  return { group, update, tower, block, load, cables };
}
