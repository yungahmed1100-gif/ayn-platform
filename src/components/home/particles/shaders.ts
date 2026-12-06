import { SPAN, STAGGER } from "@/lib/particles/glyphPoints";

/**
 * Word particles. Each particle flies from aFrom to aTo on its own staggered clock
 * (same curve as staggerProgress), lifting off the page mid-flight, and steps aside for the pointer.
 */
export const WORD_VERTEX = /* glsl */ `
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec4 aSeed; // x: stagger, y: size, z: phase, w: tint

uniform float uProgress;
uniform float uTime;
uniform vec2 uAnchor;
uniform float uScale;
uniform vec3 uPointer; // xy in world units, z = strength 0..1
uniform float uPixelRatio;
uniform float uSize;

varying float vTint;
varying float vAlpha;

void main() {
  float t = clamp((uProgress - aSeed.x * ${STAGGER.toFixed(2)}) / ${SPAN.toFixed(2)}, 0.0, 1.0);
  float p = t * t * (3.0 - 2.0 * t);
  vec3 pos = mix(aFrom, aTo, p);

  float flight = sin(p * 3.14159265);
  float ang = aSeed.z * 6.2831853;
  pos += vec3(cos(ang), sin(ang), 1.4) * flight * 0.16 * (0.5 + aSeed.y);
  pos.xy += vec2(sin(uTime * 0.9 + aSeed.z * 20.0), cos(uTime * 0.7 + aSeed.z * 17.0)) * 0.0035;

  vec3 world = vec3(pos.xy * uScale + uAnchor, pos.z * uScale);

  vec2 away = world.xy - uPointer.xy;
  float push = uPointer.z * smoothstep(0.9, 0.0, length(away));
  world.xy += normalize(away + 1e-5) * push * 0.32;
  world.z += push * 0.7;

  vec4 mv = modelViewMatrix * vec4(world, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.55 + aSeed.y * 0.9) * (1.0 + flight * 0.7) * uPixelRatio * (10.0 / -mv.z);

  vTint = aSeed.w;
  vAlpha = 0.75 + 0.25 * (1.0 - flight * 0.6);
}
`;

/** Gold dust drifting upwards far behind the word: the back layer. */
export const DUST_VERTEX = /* glsl */ `
attribute float aSeed;

uniform float uTime;
uniform float uPixelRatio;
uniform vec2 uSpan;

varying float vTint;
varying float vAlpha;

void main() {
  vec3 p = position;
  p.y = mod(p.y + uTime * 0.05 * (0.3 + aSeed) + uSpan.y * 0.5, uSpan.y) - uSpan.y * 0.5;
  p.x += sin(uTime * 0.2 + aSeed * 30.0) * 0.1;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (1.2 + aSeed * 2.4) * uPixelRatio * (10.0 / -mv.z) * 1.5;

  vTint = aSeed;
  vAlpha = 0.18 + aSeed * 0.32;
}
`;

/** Soft round glow, gold to pale gold. Shared by both layers. */
export const GLOW_FRAGMENT = /* glsl */ `
uniform vec3 uGold;
uniform vec3 uPale;

varying float vTint;
varying float vAlpha;

void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  float glow = pow(smoothstep(0.5, 0.0, r), 2.0);
  vec3 color = mix(uGold, uPale, vTint * 0.55 + glow * 0.45);
  gl_FragColor = vec4(color, glow * vAlpha);
  #include <colorspace_fragment>
}
`;
