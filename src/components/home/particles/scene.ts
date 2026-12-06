import type * as ThreeModule from "three";
import { blendPositions, mulberry32, scatterPoints } from "@/lib/particles/glyphPoints";
import { DUST_VERTEX, GLOW_FRAGMENT, WORD_VERTEX } from "./shaders";
import { wordPoints } from "./rasterize";

type Three = typeof ThreeModule;

/** Canvas size and where the word sits on it, all in CSS pixels relative to the canvas. */
export interface Layout {
  width: number;
  height: number;
  anchorX: number;
  anchorY: number;
  wordWidth: number;
}

export interface SceneOptions {
  count: number;
  layout: Layout;
  animate: boolean;
  onWord?: (index: number) => void;
  onReady?: () => void;
}

export interface ParticleScene {
  layout(next: Layout): void;
  /** Pointer in canvas pixels, or null when it leaves. */
  pointer(x: number | null, y?: number): void;
  /** Hold a specific text (a tapped letter); null resumes the word cycle. */
  focus(text: string | null): void;
  setAnimate(on: boolean): void;
  dispose(): void;
}

const MORPH_MS = 2400;
const HOLD_MS = 3800;
const FOV = 35;
const CAMERA_Z = 10;
const DUST_COUNT = 420;
const DUST_SPAN = { x: 30, y: 20 };
const GOLD = "#d9a928";
const PALE = "#f1d98b";

function makeSeeds(count: number): { seeds: Float32Array; stagger: Float32Array } {
  const rng = mulberry32(11);
  const seeds = new Float32Array(count * 4);
  const stagger = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    for (let k = 0; k < 4; k++) seeds[i * 4 + k] = rng();
    stagger[i] = seeds[i * 4];
  }
  return { seeds, stagger };
}

function makeDust(THREE: Three, material: ThreeModule.ShaderMaterial): ThreeModule.Points {
  const rng = mulberry32(5);
  const pos = new Float32Array(DUST_COUNT * 3);
  const seed = new Float32Array(DUST_COUNT);
  for (let i = 0; i < DUST_COUNT; i++) {
    pos[i * 3] = (rng() - 0.5) * DUST_SPAN.x;
    pos[i * 3 + 1] = (rng() - 0.5) * DUST_SPAN.y;
    pos[i * 3 + 2] = -1 - rng() * 7;
    seed[i] = rng();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const points = new THREE.Points(geo, material);
  points.frustumCulled = false;
  return points;
}

export async function createParticleScene(
  THREE: Three,
  canvas: HTMLCanvasElement,
  words: readonly string[],
  opts: SceneOptions,
): Promise<ParticleScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  camera.position.z = CAMERA_Z;

  const colors = { uGold: { value: new THREE.Color(GOLD) }, uPale: { value: new THREE.Color(PALE) } };
  const blend = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  const pixelRatio = { value: renderer.getPixelRatio() };
  const time = { value: 0 };

  const { count } = opts;
  const { seeds, stagger } = makeSeeds(count);
  const from = scatterPoints(count, mulberry32(3), 0.9);
  const to = from.slice();
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  const fromAttr = new THREE.BufferAttribute(from, 3);
  const toAttr = new THREE.BufferAttribute(to, 3);
  geo.setAttribute("aFrom", fromAttr);
  geo.setAttribute("aTo", toAttr);
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));

  const wordUniforms = {
    ...colors,
    uTime: time,
    uPixelRatio: pixelRatio,
    uProgress: { value: 0 },
    uAnchor: { value: new THREE.Vector2() },
    uScale: { value: 4 },
    uPointer: { value: new THREE.Vector3(0, 0, 0) },
    uSize: { value: 2.6 },
  };
  const wordMaterial = new THREE.ShaderMaterial({ ...blend, uniforms: wordUniforms, vertexShader: WORD_VERTEX, fragmentShader: GLOW_FRAGMENT });
  const word = new THREE.Points(geo, wordMaterial);
  word.frustumCulled = false;

  const dustMaterial = new THREE.ShaderMaterial({
    ...blend,
    uniforms: { ...colors, uTime: time, uPixelRatio: pixelRatio, uSpan: { value: new THREE.Vector2(DUST_SPAN.x, DUST_SPAN.y) } },
    vertexShader: DUST_VERTEX,
    fragmentShader: GLOW_FRAGMENT,
  });
  const dust = makeDust(THREE, dustMaterial);
  scene.add(dust, word);

  const cache = new Map<string, Promise<Float32Array>>();
  const pointsFor = (text: string) => {
    if (!cache.has(text)) cache.set(text, wordPoints(text, count, text.length * 31 + 7));
    return cache.get(text)!;
  };

  let animate = opts.animate;
  let frame = 0;
  let disposed = false;
  let ready = false;
  let waiting = true; // new targets are loading: hold the current frame
  let token = 0;
  let index = 0;
  let focused: string | null = null;
  let morphStart = performance.now();
  let pxToWorld = 0.01;
  const pointerTarget = { x: 0, y: 0, on: 0 };
  const cameraTarget = { x: 0, y: 0 };
  const t0 = performance.now();

  const render = () => {
    renderer.render(scene, camera);
    if (!ready && !waiting) {
      ready = true;
      opts.onReady?.();
    }
  };

  /** Start flying from wherever every particle is now towards `text`. */
  async function morphTo(text: string, onStart?: () => void) {
    const mine = ++token;
    const target = await pointsFor(text);
    if (disposed || mine !== token) return;
    from.set(blendPositions(from, to, stagger, wordUniforms.uProgress.value));
    to.set(target);
    fromAttr.needsUpdate = true;
    toAttr.needsUpdate = true;
    morphStart = performance.now();
    waiting = false;
    onStart?.();
    wordUniforms.uProgress.value = animate ? 0 : 1;
    if (!animate) render();
  }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    time.value = (now - t0) / 1000;
    if (!waiting) {
      wordUniforms.uProgress.value = Math.min(1, (now - morphStart) / MORPH_MS);
      if (focused === null && now - morphStart > MORPH_MS + HOLD_MS) {
        const next = (index + 1) % words.length;
        index = next;
        waiting = true;
        void morphTo(words[next], () => opts.onWord?.(next));
      }
    }

    const p = wordUniforms.uPointer.value;
    p.x += (pointerTarget.x - p.x) * 0.12;
    p.y += (pointerTarget.y - p.y) * 0.12;
    p.z += (pointerTarget.on - p.z) * 0.06;
    camera.position.x += (cameraTarget.x - camera.position.x) * 0.04;
    camera.position.y += (cameraTarget.y - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    render();
  };

  const toWorld = (x: number, y: number, w: number, h: number) => ({
    x: (x - w / 2) * pxToWorld,
    y: -(y - h / 2) * pxToWorld,
  });
  let size = { w: 1, h: 1 };

  const api: ParticleScene = {
    layout({ width, height, anchorX, anchorY, wordWidth }) {
      size = { w: width, h: height };
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      pxToWorld = (2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360)) / height;
      const a = toWorld(anchorX, anchorY, width, height);
      wordUniforms.uAnchor.value.set(a.x, a.y);
      wordUniforms.uScale.value = wordWidth * pxToWorld;
      wordUniforms.uSize.value = Math.min(3.8, Math.max(2.1, wordWidth / 135));
      if (!animate) render();
    },
    pointer(x, y = 0) {
      if (x === null) {
        pointerTarget.on = 0;
        cameraTarget.x = cameraTarget.y = 0;
        return;
      }
      const w = toWorld(x, y, size.w, size.h);
      pointerTarget.x = w.x;
      pointerTarget.y = w.y;
      pointerTarget.on = 1;
      cameraTarget.x = (x / size.w - 0.5) * 0.6;
      cameraTarget.y = -(y / size.h - 0.5) * 0.4;
    },
    focus(text) {
      focused = text;
      waiting = true;
      void morphTo(text ?? words[index]);
    },
    setAnimate(on) {
      if (on === animate) return;
      animate = on;
      cancelAnimationFrame(frame);
      if (on) {
        morphStart = performance.now() - MORPH_MS;
        frame = requestAnimationFrame(tick);
      } else {
        wordUniforms.uProgress.value = 1;
        render();
      }
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      geo.dispose();
      dust.geometry.dispose();
      wordMaterial.dispose();
      dustMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };

  api.layout(opts.layout);
  await morphTo(words[0]);
  if (animate) frame = requestAnimationFrame(tick);
  return api;
}
