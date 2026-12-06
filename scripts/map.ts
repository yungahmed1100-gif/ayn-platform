/**
 * Builds the story map's vector geography from public data (never traced).
 * Run with: npm run map:build  → writes src/content/map/arabWorld.ts
 *
 * Sources: world-atlas countries-10m (Natural Earth), Natural Earth 50m rivers.
 * Each zone is a merged set of countries: no border is drawn inside a zone, and no
 * country is labelled, so the map takes no position on contested internal lines.
 */
import { createRequire } from "node:module";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { feature, merge, mesh } from "topojson-client";
import { geoConicConformal, type GeoProjection } from "d3-geo";
import type { GeometryCollection, Topology } from "topojson-specification";
import type { Feature, MultiLineString, MultiPolygon, Position } from "geojson";

const require = createRequire(import.meta.url);
const topo = require("world-atlas/countries-10m.json") as Topology<{ countries: GeometryCollection<{ name: string }> }>;

const W = 1440;
const H = 810;
/** Where the five zones are fitted (neighbouring outlines may bleed past the frame). */
const FIT: [[number, number], [number, number]] = [
  [36, 322],
  [1336, 800],
];
/** Text areas the zones must stay clear of (RTL: intro top-right, zone list top-left). */
const KEEP_CLEAR = {
  intro: [960, 50, 1400, 322],
  list: [50, 50, 440, 322],
} as const;
const SIMPLIFY_PX = 0.35;
const MIN_ISLAND_PX = 1.6;
const RIVERS_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_rivers_lake_centerlines.geojson";
const RIVERS = new Set(["Nile", "Tigris", "Euphrates", "Blue Nile", "White Nile"]);

const ZONES = {
  oman: ["Oman"],
  gulf: ["Saudi Arabia", "United Arab Emirates", "Qatar", "Bahrain", "Kuwait"],
  levant: ["Syria", "Lebanon", "Jordan", "Palestine", "Israel"],
  egypt: ["Egypt"],
  maghreb: ["Morocco", "W. Sahara", "Algeria", "Tunisia"],
} as const;
type ZoneId = keyof typeof ZONES;
const ORDER: readonly (ZoneId | "context")[] = ["oman", "gulf", "levant", "egypt", "maghreb", "context"];
const CONTEXT = ["Iraq", "Yemen", "Libya", "Sudan", "Mauritania"];

const CITIES: Record<ZoneId, [number, number]> = {
  oman: [58.41, 23.59],
  gulf: [51.53, 25.29],
  levant: [35.5, 33.89],
  egypt: [31.24, 30.04],
  maghreb: [-5.0, 34.03],
};

const zoneByName = new Map<string, ZoneId | "context">();
for (const [zone, names] of Object.entries(ZONES)) for (const n of names) zoneByName.set(n, zone as ZoneId);
for (const n of CONTEXT) zoneByName.set(n, "context");

const nameOf = (g: { properties?: unknown }) => ((g.properties ?? {}) as { name?: string }).name ?? "";
const all = topo.objects.countries.geometries.filter((g) => zoneByName.has(nameOf(g)));
const subset: GeometryCollection<{ name: string }> = { type: "GeometryCollection", geometries: all };
const zoneOf = (g: { properties?: unknown }) => zoneByName.get(nameOf(g)) ?? "context";
const rank = (z: string) => ORDER.indexOf(z as ZoneId);

const projection: GeoProjection = geoConicConformal()
  .parallels([15, 33])
  .rotate([-25, 0])
  .fitExtent(FIT, feature(topo, { type: "GeometryCollection", geometries: all.filter((g) => zoneOf(g) !== "context") }));

type Pt = [number, number];

function project(line: Position[]): Pt[] {
  return line.map((p) => projection(p as [number, number])!).map(([x, y]) => [x, y]);
}

/** Douglas–Peucker in projected pixels. */
function simplify(points: Pt[], tol: number): Pt[] {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack: Array<[number, number]> = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const [ax, ay] = points[a];
    const [bx, by] = points[b];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    let worst = -1;
    let at = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - points[i][1]) - (ax - points[i][0]) * (by - ay)) / len;
      if (d > worst) {
        worst = d;
        at = i;
      }
    }
    if (worst > tol) {
      keep[at] = 1;
      stack.push([a, at], [at, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

/** Closed rings break plain Douglas–Peucker (zero-length baseline): split at the farthest point. */
function simplifyAny(points: Pt[], tol: number): Pt[] {
  const [fx, fy] = points[0];
  const [lx, ly] = points[points.length - 1];
  if (points.length < 4 || Math.hypot(lx - fx, ly - fy) > 1e-9) return simplify(points, tol);
  let far = 1;
  let best = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = Math.hypot(points[i][0] - fx, points[i][1] - fy);
    if (d > best) {
      best = d;
      far = i;
    }
  }
  const first = simplify(points.slice(0, far + 1), tol);
  const second = simplify(points.slice(far), tol);
  return [...first, ...second.slice(1)];
}

const extent = (pts: Pt[]) => {
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
};

const r1 = (n: number) => Math.round(n * 10) / 10;
const toPath = (lines: Pt[][], close = false) =>
  lines.map((l) => "M" + l.map(([x, y]) => `${r1(x)},${r1(y)}`).join("L") + (close ? "Z" : "")).join("");

function cleanLines(lines: Position[][]): Pt[][] {
  return lines
    .map((l) => simplifyAny(project(l), SIMPLIFY_PX))
    .filter((l) => l.length > 1 && extent(l) >= MIN_ISLAND_PX);
}

/** Lines for one zone: its coast plus the borders it owns (shared borders go to the earlier zone). */
function zoneLines(zone: ZoneId | "context"): string {
  const ml = mesh(topo, subset, (a, b) => {
    const za = zoneOf(a);
    const zb = zoneOf(b);
    if (a === b) return za === zone;
    if (za === zb) return false;
    return (rank(za) < rank(zb) ? za : zb) === zone;
  }) as MultiLineString;
  return toPath(cleanLines(ml.coordinates));
}

function zoneShape(zone: ZoneId): { px: Pt[][]; bbox: [number, number, number, number] } {
  const geoms = all.filter((g) => zoneOf(g) === zone);
  const mp = merge(topo, geoms as Parameters<typeof merge>[1]) as MultiPolygon;
  const rings = mp.coordinates.flatMap((poly) => poly).map((r) => simplifyAny(project(r), SIMPLIFY_PX));
  const px = rings.filter((r) => r.length > 3 && extent(r) >= MIN_ISLAND_PX * 2);
  const pts = px.flat();
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  return { px, bbox: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(r1) as [number, number, number, number] };
}

function dms(value: number, pos: string, neg: string): string {
  const v = Math.abs(value);
  const d = Math.floor(v);
  const m = Math.round((v - d) * 60);
  return `${d}° ${String(m).padStart(2, "0")}′ ${value >= 0 ? pos : neg}`;
}

async function rivers(): Promise<string> {
  try {
    const res = await fetch(RIVERS_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const fc = (await res.json()) as { features: Feature[] };
    const lines: Position[][] = [];
    for (const f of fc.features) {
      if (!RIVERS.has(String(f.properties?.name ?? ""))) continue;
      const g = f.geometry;
      if (g.type === "LineString") lines.push(g.coordinates);
      if (g.type === "MultiLineString") lines.push(...g.coordinates);
    }
    const inside = cleanLines(lines).map((l) => l.filter(([x, y]) => x > -20 && x < W + 20 && y > -20 && y < H + 20));
    return toPath(inside.filter((l) => l.length > 1));
  } catch (err) {
    console.warn("Rivers skipped:", err instanceof Error ? err.message : err);
    return "";
  }
}

async function main() {
  const zones = (Object.keys(ZONES) as ZoneId[]).map((id) => {
    const shape = zoneShape(id);
    const [x, y] = projection(CITIES[id])!;
    const [lon, lat] = CITIES[id];
    return {
      id,
      lines: zoneLines(id),
      shape: toPath(shape.px, true),
      bbox: shape.bbox,
      dot: [Math.round(x), Math.round(y)] as [number, number],
      latLong: `${dms(lat, "N", "S")} · ${dms(lon, "E", "W")}`,
    };
  });

  const out = `/* Generated by scripts/map.ts from world-atlas countries-10m and Natural Earth 50m rivers.
 * Do not edit by hand: run \`npm run map:build\`. Lambert conformal conic (15°, 33°; 25°E), 1440×810. */

export type ZoneId = ${(Object.keys(ZONES) as ZoneId[]).map((z) => `"${z}"`).join(" | ")};

export interface ZoneGeometry {
  id: ZoneId;
  /** Coast and the borders this zone owns, in frame pixels. */
  lines: string;
  /** Filled shape in frame pixels: photo clip, hit area, card outline. */
  shape: string;
  bbox: [number, number, number, number];
  dot: [number, number];
  latLong: string;
}

export const MAP_FRAME = { width: ${W}, height: ${H} } as const;

export const ZONE_GEOMETRY: readonly ZoneGeometry[] = ${JSON.stringify(zones, null, 2)};

/** Neighbouring Arab countries, drawn as plain outlines (not interactive). */
export const CONTEXT_LINES = ${JSON.stringify(zoneLines("context"))};

export const RIVER_LINES = ${JSON.stringify(await rivers())};
`;
  for (const z of zones) {
    for (const [name, [x0, y0, x1, y1]] of Object.entries(KEEP_CLEAR)) {
      const [bx0, by0, bx1, by1] = z.bbox;
      if (bx0 < x1 && bx1 > x0 && by0 < y1 && by1 > y0) throw new Error(`Zone ${z.id} runs under the ${name} text area`);
    }
  }
  const file = path.join(process.cwd(), "src/content/map/arabWorld.ts");
  await writeFile(file, out);
  console.log(`Wrote ${file} (${(out.length / 1024).toFixed(0)} KB)`);
  for (const z of zones) console.log(z.id.padEnd(8), "dot", z.dot, "bbox", z.bbox);
}

void main();
