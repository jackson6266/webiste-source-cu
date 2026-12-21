import originalLogo from "../../images/brand/cu-mainwerk-transparent.webp";
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createCrane } from "./crane.js";
import { createFilm, titleAt } from "./film.js";
const one = (selector) => document.querySelector(selector);
const header = one(".site-header");
const hero = one(".hero");
const stage = one(".stage");
const canvas = one("#construction");
const play = one(".play-story");
const playLabel = one(".play-label");
const identity = one(".identity");

const curtain = one(".shutter");
const stripe = one(".progress");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (x) => Math.min(1, Math.max(0, x));
const mix = T.MathUtils.lerp;
const range = (v, a, b) => clamp((v - a) / (b - a));
const ease = (v, a, b) => T.MathUtils.smoothstep(v, a, b);
const chapter = one(".scene-text");
const chapterIndex = one(".scene-text span");
const chapterTitle = one(".scene-text p");

function createWorld(logo) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36.86, 1, 0.035, 240);
  const pmrem = new T.PMREMGenerator(renderer);
  const studio = new RoomEnvironment();
  scene.environment = pmrem.fromScene(studio, 0.037).texture;
  studio.dispose();
  pmrem.dispose();
  const sky = new T.HemisphereLight(0xfffefe, 0x939ca3, 1.9);
  const sun = new T.DirectionalLight(0xfff2e4, 2.4);
  sun.position.set(-5, 9, 7);
  const rim = new T.DirectionalLight(0xd0e3ff, 1.45);
  rim.position.set(6, 5, -4);
  scene.add(sky, sun, rim);
  const crane = createCrane(logo);
  scene.add(crane.group);
  scene.environmentIntensity = 0.47;
  const film = createFilm(renderer, request, fallback, logo);
  let aspect, portrait;
  function size(w, h) {
    aspect = w / h;
    portrait = aspect <= 1;
    const dpr = Math.min(devicePixelRatio, portrait ? 1.85 : 1.45, Math.sqrt(2350000 / (w * h)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = aspect;
  }
  function frame(x, y, z, tx, ty, tz, fov = 36.86) {
    camera.fov = fov;
    camera.position.set(x, y, z);
    camera.lookAt(tx, ty, tz);
    camera.updateProjectionMatrix();
  }
  const beginning = performance.now();
  function render(p, t) {
    const imageReady = film.render(p, aspect);
    if (imageReady === null) curtain.style.opacity = 1;
    if (imageReady !== false) return false;
    const time = Math.max(0, t - beginning);
    const sway = Math.sin(time * 0.00115) * (1 - ease(p, 0, 0.07)) * (1 - ease(time, 1600, 4500));
    const introHeight = portrait ? Math.max(14.5 / aspect, 22) : Math.max(32 / aspect, 18);
    const width = introHeight * aspect;
    const base = portrait ? -0.478 * width : -0.485 * width;
    const offset = portrait ? 0.58 : 0;
    const dx = offset - base;
    const zoom = ease(p, 0.005, 0.112);
    const x = offset * (1 - zoom);
    const targetY = mix(portrait ? -introHeight * 0.06 : 0.2, -1.7, zoom);
    const zoomLimit = portrait ? Math.max(17.25 / aspect, 21) : Math.max(24.4 / aspect, 13.2);
    const distance = Math.exp(mix(Math.log(introHeight * 1.5), Math.log(zoomLimit), zoom));
    frame(0, targetY + 0.9 * (1 - zoom), distance, 0, targetY, 0);
    crane.group.position.set(x, 0, 0);
    crane.tower.scale.x = Math.hypot(dx, 5) / Math.hypot(12.3, 5);
    crane.tower.rotation.y = -Math.atan2(5, dx);
    crane.tower.position.set(-dx, portrait ? -1.55 : -1.85, -5);
    crane.load.scale.setScalar(portrait ? 0.725 : 1);
    crane.update(
      sway * 0.06,
      -1.7 * zoom,
      0,
      mix(portrait ? -0.058 : -0.037, 0, zoom) + sway * 0.025,
    );
    renderer.render(scene, camera);
    return p < 0.057 && time < 4500;
  }
  return { size, render, prepare: film.prepare };
}

function caption(el, alpha) {
  el.hidden = alpha < 0.005;
  if (!el.hidden) {
    el.style.opacity = alpha;
    el.style.transform = "translateY(" + (1 - alpha) * 24 + "px)";
  }
}

let world;
let height = 1,
  travel = 1;
let active = false,
  playing = false,
  raf = 0,
  clock = 0,
  progress = 0;
let orientation,
  anchor,
  wasAtAnchor = false;
function trackAnchor() {
  anchor = document.getElementById(location.hash.slice(1));
  if (anchor) {
    const gap = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    wasAtAnchor = Math.abs(anchor.getBoundingClientRect().top - gap) < 40;
  } else wasAtAnchor = false;
}
function refreshPlay() {
  play.classList.toggle("playing", playing);
  const label = playing
    ? "Pause"
    : progress > 0.997
      ? "Noch einmal"
      : progress > 0.01
        ? "Weiter abspielen"
        : "Film abspielen";
  if (playLabel.textContent !== label) playLabel.textContent = label;
}
function stop() {
  playing = false;
  refreshPlay();
}
function request() {
  if (!raf) raf = requestAnimationFrame(draw);
}
function resize() {
  const w = stage.clientWidth;
  height = stage.clientHeight;
  const portrait = w <= height;
  const rotated = orientation !== undefined && portrait !== orientation;
  orientation = portrait;
  const restore = rotated && wasAtAnchor && anchor;
  const inFilm = rotated && active && progress > 0 && progress < 1;
  travel = Math.max(1, hero.offsetHeight - height);
  if (world && active) world.size(w, height);
  if (restore) restore.scrollIntoView({ block: "start" });
  else if (inFilm) window.scrollTo(0, progress * travel);
  request();
}
function draw(t) {
  raf = 0;
  if (playing) {
    const value = clamp((t - clock) / 24500);
    window.scrollTo(0, value * travel);
    if (value >= 1) stop();
  }
  progress = active ? clamp(scrollY / travel) : 0;
  const p = progress;
  const solid = scrollY > travel + 5;
  if (!playing) trackAnchor();
  header.classList.toggle("solid", solid);
  const seconds = p * 24.5;
  const dark = seconds >= 2.45;
  header.classList.toggle("inverse", dark && !solid);
  if (!active || scrollY > travel + height + 80 || document.hidden) return;
  stage.classList.toggle("dark", dark);
  identity.style.opacity = 1 - ease(p, 0, 0.024);
  identity.style.transform = "translateY(" + 2.2 * ease(p, 0, 0.024) + "%)";
  curtain.style.opacity = ease(seconds, 2.24, 2.64) - ease(seconds, 2.66, 2.93);
  const marker = titleAt(seconds);
  if (marker) {
    const [a, b, name, title] = marker;
    if (chapterTitle.textContent !== title) {
      chapterIndex.textContent = name + " · Visualisierung";
      chapterTitle.textContent = title;
    }
    caption(chapter, ease(seconds, a, a + 0.17) - ease(seconds, b - 0.17, b));
  } else chapter.hidden = true;
  stripe.style.transform = "scaleX(" + p + ")";
  refreshPlay();
  try {
    const swinging = world.render(p, t);
    if (playing || swinging) request();
  } catch (err) {
    fallback(err);
  }
}
function fallback(error) {
  if (error) console.warn("3D-Vorschau nicht verfügbar.", error);
  active = false;
  stop();
  play.hidden = true;
  hero.classList.remove("has-motion");
  canvas.hidden = true;
  [curtain, identity, stripe].forEach((el) => el.removeAttribute("style"));
  chapter.hidden = true;
  stage.classList.remove("dark");
  resize();
}
async function start() {
  if (motion.matches || !window.WebGL2RenderingContext) {
    fallback();
    return;
  }
  try {
    await document.fonts.load("800 64px Manrope");
    if (motion.matches) return;
    const previous = hero.offsetHeight;
    const below = scrollY >= previous;
    const oldY = scrollY;
    if (!world) {
      const texture = await new T.TextureLoader().loadAsync(originalLogo);
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = 4;
      if (motion.matches) return;
      world = createWorld(texture);
    }
    active = true;
    canvas.hidden = false;
    hero.classList.add("has-motion");
    play.hidden = false;
    resize();
    if (below) window.scrollTo(0, oldY + hero.offsetHeight - previous);
    // Load only the establishing shot in idle time. Other chapters load on approach.
    if (!navigator.connection?.saveData)
      setTimeout(() => {
        if (active && scrollY < height) world.prepare(0);
      }, 400);
  } catch (err) {
    fallback(err);
  }
}
play.addEventListener("click", () => {
  if (playing) {
    stop();
    return;
  }
  playing = true;
  clock = performance.now() - (progress > 0.997 ? 0 : progress) * 24500;
  refreshPlay();
  request();
});
addEventListener("wheel", stop, { passive: true });
addEventListener("pointerdown", (e) => {
  if (!play.contains(e.target)) stop();
});
addEventListener("keydown", (e) => {
  if (!play.contains(e.target) || e.key === "Escape") stop();
});
addEventListener("scroll", request, { passive: true });
addEventListener("resize", resize);
addEventListener("hashchange", stop);
document.addEventListener("visibilitychange", () => {
  stop();
  request();
});
canvas.addEventListener("webglcontextlost", () => fallback());
motion.addEventListener("change", start);
resize();
start();
