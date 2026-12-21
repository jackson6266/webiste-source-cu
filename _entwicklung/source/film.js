import * as T from "three";
import { createDrive } from "./drive.js";

const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (t, a, b) => T.MathUtils.smoothstep(t, a, b);
const mix = T.MathUtils.lerp;
const imageSize = [1672, 941];
const aspectRatio = imageSize[0] / imageSize[1];

// Time in seconds, photograph, framing for a narrow screen, start/end zoom, dolly vector.
const cuts = [
  [2.65, "01", 0.582, 0.556, 1.04, 1.08, -0.067, 0.014, 0.134],
  [4.38, "02", 0.386, 0.44, 1.08, 1.036, 0.058, -0.014, -0.055],
  [5.74, "03", 0.4, 0.51, 1.034, 1.07, -0.04, 0, 0.06],
  [6.82, "04"],
  [9.58, "07", 0.47, 0.515, 1.095, 1.032, -0.054, -0.02, -0.07],
  [11.27, "08", 0.428, 0.443, 1.035, 1.068, 0.068, -0.01, 0.07],
  [12.6, "09", 0.516, 0.514, 1.04, 1.12, -0.036, 0, 0.168],
  [14.08, "10", 0.515, 0.495, 1.04, 1.15, 0.04, -0.026, 0.144],
  [15.39, "11", 0.44, 0.392, 1.047, 1.104, 0.057, 0.006, 0.136, "12"],
  [18.06, "13", 0.474, 0.59, 1.06, 1.092, 0.047, 0.015, 0.065],
  [19.42, "14", 0.504, 0.632, 1.092, 1.044, -0.054, -0.006, -0.028],
  [20.83, "15", 0.424, 0.54, 1.12, 1.04, -0.067, 0.012, -0.072, "16"],
  [24.5],
];
const names = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
];
const cutIndex = (seconds) => Math.max(0, cuts.findIndex((next) => seconds < next[0]) - 1);
const startTime = cuts[0][0];
export const titleAt = (seconds) => {
  const chapters = [
    [2.72, 5.68, "01 / Vorbereitung", "Alles dabei."],
    [5.85, 9.52, "02 / Anfahrt", "Unterwegs zum Einsatz."],
    [9.62, 14.01, "03 / Auf der Baustelle", "Ein Haus. Sechs Wohnungen."],
    [14.13, 18.02, "04 / Innenausbau", "Vom Rohbau zum Raum."],
    [18.09, 19.37, "05 / Bauvorbereitung", "Leitungswege."],
    [19.45, 21.88, "06 / Trockenbau", "Platte für Platte."],
    [22.08, 26, "07 / Die fertige Wohnung", "Einziehen und ankommen."],
  ];
  return chapters.find((row) => seconds >= row[0] && seconds <= row[1]);
};

// Reconstruct a surface for each photograph by back-projecting the estimated
// inverse depths through a pinhole camera. Keep the frames' actual perspective.
const columns = 320,
  rows = 180;
const projection = Math.tan(T.MathUtils.degToRad(23));
function project(geometry, depth) {
  const pos = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const d = 1 / (0.196 + (0.562 * depth[i]) / 255);
    pos.setXYZ(
      i,
      (uv.getX(i) * 2 - 1) * projection * aspectRatio * d,
      (uv.getY(i) * 2 - 1) * projection * d,
      -d,
    );
  }
  pos.needsUpdate = true;
}
// A pass through the room reveals the next construction stage along the walls.
const material = () =>
  new T.ShaderMaterial({
    uniforms: { photo: { value: null }, later: { value: null }, wipe: { value: -1 } },
    vertexShader: `
    varying vec2 coord;
    varying float distanceToLens;
    void main() {
      coord=uv;
      distanceToLens=-position.z;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    uniform sampler2D photo;
    uniform sampler2D later;
    uniform float wipe;
    varying vec2 coord;
    varying float distanceToLens;
    void main(){
      vec4 c=texture2D(photo,coord);
      if(wipe>-.5){
        float edge=coord.x+.06*(distanceToLens-2.5);
        float mask=1.-smoothstep(wipe-.018,wipe+.018,edge);
        c=mix(c,texture2D(later,coord),mask);
        c.rgb+=vec3(.18,.09,.04)*exp(-abs(edge-wipe)*100.);
      }
      gl_FragColor=vec4(c.rgb,1.);
      #include <colorspace_fragment>
    }`,
    side: T.DoubleSide,
  });

export function createFilm(renderer, request, onError, logo) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(46, aspectRatio, 0.08, 15);
  const surface = new T.Mesh(new T.PlaneGeometry(1, 1, columns, rows), material());
  surface.frustumCulled = false;
  scene.add(surface);
  const frames = new Map();
  const pending = new Set();
  let activeImage,
    drive,
    view = -1;
  let localPromise;
  const local = location.protocol === "file:";
  function fromDisk() {
    if (!localPromise)
      localPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "_entwicklung/lokal.js";
        script.onload = () => resolve(window.cuFilmLocal);
        script.onerror = reject;
        document.head.append(script);
      });
    return localPromise;
  }
  async function load(name) {
    if (!name || frames.has(name) || pending.has(name)) return;
    pending.add(name);
    try {
      const data = local ? (await fromDisk())[name] : null;
      const image = new Image();
      image.decoding = "async";
      image.src = data?.image || "images/film/" + name + ".webp";
      let depth;
      if (name !== "04" && name !== "05") {
        if (data) depth = Uint8Array.from(atob(data.depth), (c) => c.charCodeAt(0));
        else {
          const r = await fetch("assets/mesh/" + name + ".bin");
          if (!r.ok) throw Error("Missing depth " + name);
          depth = new Uint8Array(await r.arrayBuffer());
        }
        if (depth.length !== (columns + 1) * (rows + 1)) throw Error("Invalid mesh");
      }
      await image.decode();
      const tex = new T.Texture(image);
      tex.colorSpace = T.SRGBColorSpace;
      tex.minFilter = T.LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      frames.set(name, { tex, depth });
      request();
    } catch (error) {
      onError(error);
    } finally {
      pending.delete(name);
    }
  }
  function prepare(i) {
    const row = cuts[i];
    if (!row || !row[1]) return;
    const id = row[1];
    if (id === "04") load("05");
    if (row[9]) load(row[9]);
    load(id);
  }
  function render(p, aspect) {
    const secs = Math.min(24.4999, p * 24.5);
    if (secs < startTime) {
      if (p > 0.002) {
        prepare(0);
        prepare(1);
      }
      return false;
    }
    const i = cutIndex(secs);
    if (view !== i) {
      view = i;
      prepare(i);
      prepare(i + 1);
      prepare(i - 1);
      prepare(i + 2);
      // Release distant GPU textures. The browser keeps their compressed files cached.
      const here = names.indexOf(cuts[i][1]);
      for (const [name, frame] of frames) {
        if (Math.abs(names.indexOf(name) - here) > 4) {
          frame.tex.dispose();
          frames.delete(name);
          if (name === "04" || name === "05") {
            drive?.dispose();
            drive = null;
          }
        }
      }
    }
    const [begin, id, cx, ex, zoom0, zoom1, pan, lift, push, next] = cuts[i];
    const t = clamp((secs - begin) / (cuts[i + 1][0] - begin));
    const u = t * 0.64 + 0.36 * ease(t, 0, 1);
    const src = frames.get(id);
    if (!src) return null;
    if (id === "04") {
      const bg = frames.get("05");
      if (!bg) return null;
      drive ??= createDrive(src.tex, bg.tex, logo);
      drive.render(renderer, aspect, t);
      return true;
    }
    if (src !== activeImage) {
      activeImage = src;
      project(surface.geometry, src.depth);
      surface.material.uniforms.photo.value = src.tex;
    }
    const alt = frames.get(next);
    surface.material.uniforms.later.value = alt?.tex || src.tex;
    const step = id === "15" ? ease(t, 0.15, 0.46) : ease(t, 0.29, 0.7);
    surface.material.uniforms.wipe.value = alt ? mix(-0.27, 1.28, step) : -1;
    const zoom = mix(zoom0, zoom1, u);
    const cropW = Math.min(1, aspect / aspectRatio) / zoom;
    const cropH = Math.min(1, aspectRatio / aspect) / zoom;
    const focus = mix(0.5, mix(cx, ex, u), clamp((aspectRatio - aspect) / 1.15));
    const x = (focus - cropW / 2) * imageSize[0];
    const y = (0.5 - cropH / 2) * imageSize[1];
    camera.setViewOffset(...imageSize, x, y, cropW * imageSize[0], cropH * imageSize[1]);
    camera.position.set(pan * (u - 0.5), lift * (u - 0.5), -push * u);
    renderer.render(scene, camera);
    return true;
  }
  return { render, prepare };
}
