import * as T from "three";

// World coordinates use the projected scale of the near side of the vehicle.
// The two photos share a lens, horizon and principal point.
const width = 1672;
const height = 941;
const cx = width / 2;
const cy = height / 2;
const focal = 4350;
const axleY = 676.5;
const axles = [450.3, 1235.2];
const radius = 100.6;
const roadY = cy - axleY - radius;
const distance = 9680;
const smooth = T.MathUtils.smoothstep;

// Sampled bodywork boundaries. The lower rail continues through both dark
// wheelhouses. The rims and tyres are built separately around their own axles.
const bonnet = [
  [224, 608],
  [226, 590],
  [230, 584],
  [238, 577],
  [247, 572],
  [248, 570],
  [241, 566],
  [242, 555],
  [247, 537],
  [256, 518],
  [263, 509],
  [276, 499],
  [305, 486],
  [342, 473],
  [373, 463],
  [409, 454],
  [453, 443],
  [473, 439],
  [490, 437],
  [547, 395],
  [599, 357],
  [647, 327],
  [691, 300],
  [723, 284],
  [751, 272],
  [778, 264],
  [821, 255],
  [858, 250],
  [900, 247],
  [971, 242],
  [1031, 240],
  [1127, 240],
  [1202, 242],
  [1272, 246],
  [1314, 249],
  [1338, 253],
  [1348, 257],
  [1355, 264],
  [1362, 277],
  [1371, 301],
  [1381, 337],
  [1392, 384],
  [1402, 432],
  [1408, 464],
  [1414, 540],
  [1415, 607],
  [1427, 618],
  [1434, 625],
  [1436, 630],
];
const sill = [
  [224, 624],
  [227, 640],
  [233, 646],
  [236, 662],
  [239, 671],
  [227, 676],
  [224, 681],
  [227, 687],
  [246, 698],
  [289, 705],
  [331, 712],
  [334, 720],
  [337, 720],
  [339, 715],
  [530, 715],
  [567, 713],
  [570, 716],
  [608, 716],
  [661, 712],
  [959, 710],
  [1089, 708],
  [1152, 706],
  [1304, 702],
  [1365, 695],
  [1408, 688],
  [1423, 682],
  [1433, 670],
  [1436, 657],
];

function lineAt(x, path) {
  for (let i = 1; i < path.length; i++) {
    const [xa, ya] = path[i - 1];
    const [xb, yb] = path[i];
    if (x <= xb) return T.MathUtils.lerp(ya, yb, (x - xa) / (xb - xa));
  }
  return path.at(-1)[1];
}

function grid(cols, rows, point) {
  const coords = [],
    uvs = [],
    indices = [];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= cols; j++) {
      const [x, y, z, px, py] = point(j, i);
      coords.push(x, y, z);
      uvs.push(px / width, 1 - py / height);
      if (i && j) {
        const k = i * (cols + 1) + j;
        const a = k - cols - 2;
        indices.push(a, k - 1, k, a, k, a + 1);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function sidePanel() {
  // The fabrication curves include the rounded nose, roof, recessed glazing,
  // flared arches and the swept-in bumpers. Project the texture along lens rays.
  const columns = new Set(bonnet.map(([x]) => x));
  for (let x = 225; x < 1436; x += 8) columns.add(x);
  for (const [x] of sill) if (x >= 240) columns.add(x);
  const xs = [...columns].sort((a, b) => a - b);
  const top = xs.map((x) => lineAt(x, bonnet));
  const bottom = xs.map((x) => (x < 240 ? lineAt(x, sill.slice(0, 5)) : lineAt(x, sill.slice(8))));
  const rows = 54;
  return grid(xs.length - 1, rows, (col, row) => {
    const x = xs[col];
    const y = T.MathUtils.lerp(top[col], bottom[col], row / rows);
    const wheel = Math.hypot(Math.min(Math.abs(x - axles[0]), Math.abs(x - axles[1])), y - axleY);
    const mirror = Math.hypot((x - 632) / 37, (y - 429) / 31);
    let z = -155 * (1 - smooth(x, 215, 355)) - 95 * smooth(x, 1342, 1440);
    z -= 77 * (1 - smooth(y - top[col], 0, 59));
    z -= 36 * smooth(y, 642, 724);
    z -= 29 * (1 - smooth(y, 403, 474));
    z += 13 * Math.exp(-(((y - 576) / 18) ** 2));
    z += 59 * (1 - smooth(mirror, 0.63, 1.05));
    z += 22 * Math.exp(-(((wheel - 139) / 25) ** 2));
    z -= 95 * (1 - smooth(wheel, 105, 127));
    const k = 1 - z / focal;
    return [(x - cx) * k, (cy - y) * k, z, x, y];
  });
}

function wheelGeometry(x) {
  // Radius and depth through the hub, recessed rim, sidewall and tread.
  const profile = [
    [0, 32],
    [10, 32],
    [15, 26],
    [22, 23],
    [44, 13],
    [64, 15],
    [68, 23],
    [70, 23],
    [79, 24],
    [89, 21],
    [95, 14],
    [99, 5],
    [radius, -3],
    [radius, -58],
    [96, -68],
  ];
  return grid(80, profile.length - 1, (j, i) => {
    const phi = (j / 80) * 2 * Math.PI;
    const [r, z] = profile[i];
    const cos = Math.cos(phi);
    const sin = Math.sin(phi);
    return [r * cos, r * sin, z, x + Math.min(r, 97) * cos, axleY - Math.min(r * 1.02, 98) * sin];
  });
}

const vertexShader = `
  varying vec2 uv0;
  varying vec3 world;
  varying vec3 norm;
  void main() {
    uv0 = uv;
    world = (modelMatrix * vec4(position, 1.)).xyz;
    norm = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
  }
`;

const common = `
  varying vec2 uv0;
  varying vec3 world;
  varying vec3 norm;
  uniform float travel;
  uniform sampler2D vehicle;
  uniform sampler2D landscape;
  uniform sampler2D logo;
  const vec2 size = vec2(1672., 941.);
  vec3 plate(vec2 p) {
    return texture2D(landscape, vec2(p.x, 1. - p.y)).rgb;
  }
  // Close the road loop in the featureless margin, keeping the dash cadence.
  vec3 loopRoad(vec2 p) {
    float x = fract(p.x) * .947;
    vec3 a = plate(vec2(x, p.y));
    if (x < .053) {
      a = mix(plate(vec2(x+.947, p.y)), a, smoothstep(.0,.053,x));
    }
    return a;
  }
  float lightBands(vec2 p) {
    float s = (p.x + .33*p.y - travel) * .0035;
    return .96 + .049 * sin(s) + .038 * sin(s*2.35) + .019 * sin(s*3.23);
  }
`;

const background = `
  vec2 p = vec2(uv0.x, 1. - uv0.y);
  // A telephoto view. Ground cover slips past the receding ridge line.
  float horizon = smoothstep(.38, .56, p.y);
  float x = p.x - (travel - 3680.) * (.000018 + horizon*.000006);
  vec3 farField = plate(vec2(x, p.y));
  float y = p.y * size.y;
  float boundary = 569. + 9. * sin(p.x*26.) - 7.*sin(p.x*51.);
  vec3 col = farField;
  if (y > boundary - 18.) {
    vec2 verge = vec2(p.x - travel*.000397, p.y);
    vec3 grass = plate(verge) * .48 + .26 * (plate(verge + vec2(.006, 0.)) + plate(verge - vec2(.006, 0.)));
    col = mix(col, grass, smoothstep(boundary-18., boundary+42., y));
  }
  gl_FragColor = vec4(col, 1.);
`;

const asphalt = `
  // Perspective projection from road coordinates. The wheels roll by exactly
  // the distance travelled over this plane, independent of the tracking lens.
  float y = 470.5 + 306.1 * 4350. / (4350. - world.z);
  vec2 p = vec2((world.x - travel) / 1672. + .5, y / 941.);
  vec2 spread = vec2(.006, 0.);
  vec3 col = loopRoad(p)*.4 + .3*(loopRoad(p+spread) + loopRoad(p-spread));
  vec2 q = vec2(world.x, y - 776.);
  float shadow = length((q - vec2(57.,-19.)) / vec2(758., 57.));
  float under = length((q - vec2(-19.,-27.)) / vec2(604., 30.));
  float contact = length(vec2(min(abs(q.x + 386.),abs(q.x - 399.)),q.y+4.) / vec2(117.,10.));
  col *= 0.22 + 0.78*smoothstep(.55, 1.1, shadow);
  col *= 0.085 + 0.915*smoothstep(.60, 1.25, under);
  col *= 0.025 + 0.975*smoothstep(.23, 1.45, contact);
  gl_FragColor = vec4(col, 1.);
`;

const paint = `
  vec2 p = vec2(uv0.x, 1. - uv0.y) * size;
  vec3 col = texture2D(vehicle, uv0).rgb;
  float arch = length(vec2(min(abs(p.x - 450.), abs(p.x - 1235.)), p.y-676.5));
  // The panel ends at the wheel well. Keep the inside well dark through the
  // entire travel of the independent body suspension.
  if (arch < 105.) col = vec3(.0026, .0021, .0016);
  float cabinMask = smoothstep(283.,319.,p.y)*(1.-smoothstep(421.,467.,p.y));
  float glass = cabinMask * smoothstep(580.,724.,p.x)*(1.-smoothstep(848.,890.,p.x));
  vec3 n = normalize(norm);
  vec2 reflection = vec2(.65 + p.x / 1412. - travel*.000132 + .059*n.x, .27 + .19*n.y);
  vec3 moving = plate(reflection);
  float paintZone = smoothstep(423.,486.,p.y)*(1.-smoothstep(607.,682.,p.y))*smoothstep(116.,148.,arch);
  float protect = 1. - smoothstep(.05,.4,max(max(col.r,col.g),col.b));
  col += moving * (.052 * glass + .036 * paintZone + .016 * cabinMask) * protect;
  col *= mix(lightBands(p),1.,.52*glass);
  // The charcoal paint follows all four edges of the recessed panel. Artwork
  // is sampled directly, with its native 886:386 proportions and transparency.
  if (p.x > 912. && p.x < 1335. && p.y > 292. && p.y < 443.) {
    float across = (p.x - 929.) / 383.;
    float down = (p.y - 304. + across*1.6) / (133. - 2.4*across);
    across = (p.x - 929. + 4.*down) / (383. + 18.*down);
    vec2 local = (vec2(across,down)-.5) * vec2(392.,132.);
    vec2 edge = abs(local) - vec2(189.,59.);
    float sd = length(max(edge,0.)) + min(max(edge.x,edge.y),0.) - 7.;
    float aa = max(.54,.65*fwidth(sd));
    vec2 artwork = vec2(.5)+(local * vec2(1.,-1.)) / vec2(122.*886./386.,122.);
    vec4 ink = texture2D(logo,clamp(artwork, 0., 1.));
    if (max(abs(artwork.x-.5),abs(artwork.y-.5))>.5) ink.a=0.;
    vec3 plateColor = mix(vec3(.036,.039,.052), vec3(.017,.016,.018), down);
    plateColor += .16 * texture2D(vehicle, vec2(uv0.x,1.-(460.+down*30.)/size.y)).rgb;
    vec3 foil = ink.rgb;
    if(max(abs(foil.r-foil.b),abs(foil.r-foil.g)) < .105) {
      foil = min(vec3(.95),.12+foil*1.72);
    }
    vec3 sign = mix(plateColor,foil,ink.a);
    sign *= .91 + .105*lightBands(p);
    sign += moving * .044;
    col = mix(col,sign,1.-smoothstep(-3.*aa,3.*aa,sd));
  }
  vec2 highlight = (p-vec2(387.+.007*travel,461.-.0017*travel))/vec2(32.,6.);
  col += vec3(.94,.50,.23)*exp(-dot(highlight,highlight));
  gl_FragColor = vec4(col, 1.);
`;

const tyre = `
  vec2 p = vec2(uv0.x, 1. - uv0.y) * size;
  vec2 center = vec2(p.x < 850. ? 450.3 : 1235.2, 676.5);
  vec2 radial = p - center;
  vec2 tangent = vec2(-radial.y,radial.x)/size * vec2(1.,-1.);
  // Integrate over a short shutter interval to avoid wheel aliasing on scroll.
  vec3 col = texture2D(vehicle, uv0).rgb * .42;
  for (int i = 1; i <= 2; i++) {
    float angle = .092*float(i);
    vec2 correction = (uv0-vec2(center.x/size.x,1.-center.y/size.y))*(cos(angle)-1.);
    col += .145 * (texture2D(vehicle, uv0+correction+tangent*sin(angle)).rgb
                 + texture2D(vehicle, uv0+correction-tangent*sin(angle)).rgb);
  }
  col *= (.7 + .30*smoothstep(-298.,-203.,world.y)) * lightBands(world.xy);
  col *= 1. - .62*smoothstep(-170.,-92.,world.y);
  gl_FragColor = vec4(col,1.);
`;

export function createDrive(vehicleTexture, roadTexture, logoTexture) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(12, 1, 300, 24000);
  roadTexture.wrapS = T.MirroredRepeatWrapping;
  roadTexture.needsUpdate = true;
  logoTexture.generateMipmaps = true;
  logoTexture.minFilter = T.LinearMipmapLinearFilter;
  logoTexture.needsUpdate = true;
  const uniforms = {
    vehicle: { value: vehicleTexture },
    landscape: { value: roadTexture },
    logo: { value: logoTexture },
    travel: { value: 0 },
  };
  function add(geometry, fragment) {
    const material = new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader:
        common + "\nvoid main(){\n" + fragment + "\n#include <colorspace_fragment>\n}",
      side: T.DoubleSide,
      toneMapped: false,
    });
    const mesh = new T.Mesh(geometry, material);
    scene.add(mesh);
    return mesh;
  }
  // Distant scenery at three times the van distance. Its foot meets the
  // receding roadway at the far shoulder, precisely 699 px from the top.
  const backdrop = new T.PlaneGeometry(width * 6, height * 6);
  const uv = backdrop.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 - 0.5, uv.getY(i) * 2 - 0.5);
  add(backdrop, background).position.z = -focal * 2;
  const farZ = focal * (1 - -roadY / (699.5 - cy));
  const road = new T.PlaneGeometry(6700, 2350 - farZ);
  road.rotateX(-Math.PI / 2);
  add(road, asphalt).position.set(0, roadY, (2350 + farZ) / 2);
  const body = add(sidePanel(), paint);
  // The opposite wheels are seen in the sliver of shade below the chassis.
  const inner = new T.CylinderGeometry(radius, radius, 60, 48);
  inner.rotateX(Math.PI / 2);
  const farTyres = new T.InstancedMesh(inner, new T.MeshBasicMaterial({ color: 0x100e0b }), 2);
  axles.forEach((x, i) => {
    farTyres.setMatrixAt(i, new T.Matrix4().makeTranslation(x - cx, cy - axleY, -434));
  });
  scene.add(farTyres);
  const wheels = axles.map((x) => {
    const wheel = add(wheelGeometry(x), tyre);
    wheel.position.set(x - cx, cy - axleY, 0);
    return wheel;
  });
  function render(renderer, aspect, u) {
    const offset = u * distance;
    uniforms.travel.value = offset;
    const portrait = 1 - smooth(aspect, 0.6, 1.5);
    const turn = T.MathUtils.lerp(
      u * 0.64 + smooth(u, 0, 1) * 0.36,
      u * 0.27 + smooth(u, 0.08, 0.93) * 0.73,
      portrait,
    );
    const end = T.MathUtils.clamp(518 - 434 * aspect, 54, 290);
    const pan = T.MathUtils.lerp(T.MathUtils.lerp(-63, -87, portrait), end, turn);
    const horizontal = Math.min(912, 1705 / aspect);
    const zoom = 1 - 0.047 * u - 0.019 * Math.sin(u * Math.PI);
    const rise = Math.min(37, Math.max(0, (aspect - 1.88) * 66));
    camera.aspect = aspect;
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan((horizontal * zoom) / (2 * focal)));
    camera.position.set(pan, -rise + Math.sin(u * 10) * 2, focal);
    camera.updateProjectionMatrix();
    body.position.y = 0.77 * Math.sin(u * 23) + 0.32 * Math.sin(u * 62);
    body.rotation.z = 0.00135 * Math.sin(u * 15);
    for (const wheel of wheels) wheel.rotation.z = offset / radius;
    renderer.render(scene, camera);
  }
  function dispose() {
    scene.traverse((part) => {
      if (!part.isMesh) return;
      part.geometry.dispose();
      part.material.dispose();
      if (part.isInstancedMesh) part.dispose();
    });
  }
  return { render, dispose };
}
