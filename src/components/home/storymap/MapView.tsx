"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import { CONTEXT_LINES, RIVER_LINES, ZONE_GEOMETRY, type ZoneId } from "@/content/map/arabWorld";
import { REGIONS } from "@/content/regions";
import { IDENTITY, applyView, focusView, type View } from "@/lib/map/view";
import styles from "./storymap.module.css";

/** Phone map: a portrait-ish viewport that zooms to the active zone. */
const PHONE_VIEW = { width: 600, height: 520 };
const RING_R = 45;
const RING_TEXT = "DISCOVER STORIES · DISCOVER STORIES · ";
const LIST_LINE = 45;
const HOME_COORDS = "HOME · MUSCAT · 23° 35′ N · 58° 25′ E";

const geometry = (id: ZoneId) => ZONE_GEOMETRY.find((z) => z.id === id)!;

interface MapViewProps {
  active: ZoneId;
  onActivate: (id: ZoneId) => void;
  onOpen: (id: ZoneId) => void;
  phone: boolean;
  /** Section is near the viewport: load the photos. */
  near: boolean;
  /** Section has been seen: draw the lines in. */
  drawn: boolean;
  open: boolean;
  registerButton: (id: ZoneId, el: HTMLButtonElement | null) => void;
}

export function MapView({ active, onActivate, onOpen, phone, near, drawn, open, registerButton }: MapViewProps) {
  const uid = useId().replace(/:/g, "");
  const chipsRef = useRef<HTMLUListElement>(null);
  const activeIndex = REGIONS.findIndex((r) => r.id === active);
  const view: View = phone ? focusView(geometry(active).bbox, PHONE_VIEW.width, PHONE_VIEW.height) : IDENTITY;
  const viewBox = phone ? `0 0 ${PHONE_VIEW.width} ${PHONE_VIEW.height}` : "0 0 1440 810";
  const zoomStyle = { transform: `translate(${view.tx}px, ${view.ty}px) scale(${view.s})` } as CSSProperties;

  // Phones: keep the active chip in view by scrolling the chip row only (never the page).
  useEffect(() => {
    const row = chipsRef.current;
    if (!phone || !row) return;
    const chip = row.children[activeIndex] as HTMLElement | undefined;
    if (chip) row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [phone, activeIndex]);

  const hoverProps = (id: ZoneId) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") onActivate(id);
    },
    onClick: () => onOpen(id),
  });

  return (
    <div className={styles.mapLayer} data-drawn={drawn} inert={open}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>
          <span lang="ar">قصص عين</span>
          <span lang="en">Ain stories</span>
        </p>
        <h2 id="map-heading" className={styles.headline}>
          <span lang="ar">
            اكتشف <em>العربية</em> حيث تُعاش
          </span>
          <span lang="en" className={styles.headlineEn}>
            Discover Arabic where it&apos;s lived
          </span>
        </h2>
        <p lang="en" className={styles.lede}>
          Five places, five ways to ask &ldquo;How are you?&rdquo;. Pick a zone to look closer, then open the story
          behind it.
        </p>
      </header>

      <p className={styles.coords} aria-hidden="true">
        <span>{geometry(active).latLong}</span>
        <span>{HOME_COORDS}</span>
      </p>

      <nav className={styles.zones} aria-label="Choose a zone">
        <p className={styles.zonesTitle} aria-hidden="true">
          <span lang="ar">اختر منطقة</span> <span lang="en">Choose zone</span>
        </p>
        <div className={styles.zonesBody}>
          <span className={styles.ruler} aria-hidden="true">
            <span className={styles.rulerMark} style={{ "--y": `${activeIndex * LIST_LINE}px` } as CSSProperties} />
          </span>
          <ul ref={chipsRef} className={styles.zoneList}>
            {REGIONS.map((r) => (
              <li key={r.id}>
                <button
                  ref={(el) => registerButton(r.id, el)}
                  type="button"
                  className={styles.zoneButton}
                  aria-current={r.id === active ? "true" : undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && onActivate(r.id)}
                  onFocus={() => onActivate(r.id)}
                  onClick={() => onOpen(r.id)}
                >
                  <span lang="ar">{r.nameAr}</span> <span lang="en">{r.nameEn}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <svg className={styles.map} viewBox={viewBox} aria-hidden="true" focusable="false">
        <defs>
          {ZONE_GEOMETRY.map((z) => (
            <clipPath key={z.id} id={`${uid}-${z.id}`}>
              <path d={z.shape} />
            </clipPath>
          ))}
        </defs>
        <g className={styles.zoom} style={zoomStyle}>
          {near &&
            ZONE_GEOMETRY.map((z) => {
              const [x0, y0, x1, y1] = z.bbox;
              return (
                <image
                  key={z.id}
                  href={`/map/${z.id}-800.webp`}
                  x={x0 - 8}
                  y={y0 - 8}
                  width={x1 - x0 + 16}
                  height={y1 - y0 + 16}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#${uid}-${z.id})`}
                  className={styles.photo}
                  data-active={z.id === active}
                />
              );
            })}
          <path d={RIVER_LINES} className={styles.river} pathLength={1} />
          <path d={CONTEXT_LINES} className={`${styles.line} ${styles.context}`} pathLength={1} />
          {ZONE_GEOMETRY.map((z, i) => (
            <path
              key={z.id}
              d={z.lines}
              className={styles.line}
              pathLength={1}
              style={{ "--delay": `${120 + i * 120}ms` } as CSSProperties}
            />
          ))}
          {ZONE_GEOMETRY.map((z) => (
            <path key={z.id} d={z.shape} className={styles.hit} {...hoverProps(z.id)} />
          ))}
        </g>

        {ZONE_GEOMETRY.map((z) => {
          const [x, y] = applyView(view, z.dot[0], z.dot[1]);
          return (
            <g
              key={z.id}
              className={styles.dot}
              data-active={z.id === active}
              style={{ transform: `translate(${x}px, ${y}px)` } as CSSProperties}
              {...hoverProps(z.id)}
            >
              <circle r={16} className={styles.halo} />
              <circle r={8} className={styles.core} />
            </g>
          );
        })}

        <ActiveRing view={view} active={active} uid={uid} />
      </svg>
    </div>
  );
}

function ActiveRing({ view, active, uid }: { view: View; active: ZoneId; uid: string }) {
  const [x, y] = applyView(view, ...geometry(active).dot);
  const circle = `M ${-RING_R} 0 a ${RING_R} ${RING_R} 0 1 1 ${RING_R * 2} 0 a ${RING_R} ${RING_R} 0 1 1 ${-RING_R * 2} 0`;
  return (
    <g className={styles.ringAt} style={{ transform: `translate(${x}px, ${y}px)` } as CSSProperties}>
      <g key={active} className={styles.ring}>
        <g className={styles.ringSpin}>
          <path id={`${uid}-ring`} d={circle} fill="none" />
          <text className={styles.ringText}>
            <textPath href={`#${uid}-ring`} textLength={2 * Math.PI * RING_R - 2} lengthAdjust="spacing">
              {RING_TEXT}
            </textPath>
          </text>
        </g>
        <circle r={31} className={styles.disc} />
        <path d="M -8 0 H 8 M 0 -8 V 8" className={styles.plus} />
      </g>
    </g>
  );
}
