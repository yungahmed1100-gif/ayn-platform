/** Fitting a zone's bounding box into a viewport, for the phone map that follows the active zone. */

export interface View {
  s: number;
  tx: number;
  ty: number;
}

export const IDENTITY: View = { s: 1, tx: 0, ty: 0 };

/** Scale and offset that centre `bbox` ([x0, y0, x1, y1]) in a `width`×`height` viewport. */
export function focusView(
  bbox: readonly [number, number, number, number],
  width: number,
  height: number,
  pad = 40,
  maxScale = 2.4,
): View {
  const [x0, y0, x1, y1] = bbox;
  const bw = Math.max(1, x1 - x0 + pad * 2);
  const bh = Math.max(1, y1 - y0 + pad * 2);
  const s = Math.min(maxScale, width / bw, height / bh);
  return { s, tx: width / 2 - ((x0 + x1) / 2) * s, ty: height / 2 - ((y0 + y1) / 2) * s };
}

/** Where a frame point lands under `view`. */
export function applyView(view: View, x: number, y: number): [number, number] {
  return [x * view.s + view.tx, y * view.s + view.ty];
}
