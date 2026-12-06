"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { ZONE_GEOMETRY } from "@/content/map/arabWorld";
import { REGIONS } from "@/content/regions";
import { releaseTarget, rubberBand } from "@/lib/map/slider";
import styles from "./slider.module.css";

const DRAG_THRESHOLD = 6;
const BADGE_R = 34;
const BADGE_TEXT = "DISCOVER STORIES · DISCOVER STORIES · ";

interface StorySliderProps {
  open: boolean;
  index: number;
  enterIndex: number;
  onIndexChange: (index: number) => void;
  onBack: () => void;
  /** Current frame scale (desktop), to turn screen pixels into track pixels. */
  scaleRef: RefObject<number>;
  backRef: RefObject<HTMLButtonElement | null>;
  phone: boolean;
}

interface Drag {
  startX: number;
  startOffset: number;
  lastX: number;
  lastT: number;
  velocity: number;
  from: number;
  moved: boolean;
}

export function StorySlider({ open, index, enterIndex, onIndexChange, onBack, scaleRef, backRef, phone }: StorySliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const drag = useRef<Drag | null>(null);
  const wasOpen = useRef(false);

  const storyWidth = useCallback(() => (trackRef.current?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1, []);
  const stops = useCallback(() => REGIONS.map((_, i) => i * storyWidth()), [storyWidth]);

  const apply = useCallback(
    (value: number, animate: boolean) => {
      const track = trackRef.current;
      if (!track) return;
      offset.current = value;
      track.dataset.snapping = String(animate);
      track.style.setProperty("--offset", `${value}px`);
      track.style.setProperty("--story-w", `${storyWidth()}px`);
    },
    [storyWidth],
  );

  // Follow the index: jump when the layer opens (it slides in anyway), glide afterwards.
  useEffect(() => {
    if (drag.current?.moved) return;
    apply(stops()[index], open && wasOpen.current);
    wasOpen.current = open;
  }, [index, open, apply, stops]);

  useEffect(() => {
    const onResize = () => apply(stops()[index], false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index, apply, stops]);

  const scale = () => (phone ? 1 : scaleRef.current || 1);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { startX: e.clientX, startOffset: offset.current, lastX: e.clientX, lastT: e.timeStamp, velocity: 0, from: index, moved: false };
    trackRef.current?.parentElement?.setAttribute("data-pressed", "true");
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    moveCursor(e);
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.startX) / scale();
    if (!d.moved && Math.abs(dx) < DRAG_THRESHOLD) return;
    if (!d.moved) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const all = stops();
    // RTL track: dragging right brings the next story in from the left.
    apply(rubberBand(d.startOffset + dx, 0, all[all.length - 1]), false);
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.velocity = (e.clientX - d.lastX) / scale() / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };

  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    trackRef.current?.parentElement?.removeAttribute("data-pressed");
    if (!d?.moved) return;
    const target = releaseTarget(offset.current, d.velocity, stops(), d.from);
    if (target === index) apply(stops()[index], true);
    else onIndexChange(target);
  };

  const moveCursor = (e: React.PointerEvent<HTMLDivElement>) => {
    const cursor = cursorRef.current;
    if (!cursor || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const s = scale();
    cursor.style.transform = `translate(${(e.clientX - r.left) / s}px, ${(e.clientY - r.top) / s}px)`;
  };

  return (
    <div className={styles.layer} data-open={open} inert={!open}>
      <div className={styles.strip}>
        <button ref={backRef} type="button" className={styles.back} onClick={onBack}>
          <span aria-hidden="true">›</span> <span lang="ar">رجوع</span> <span lang="en">Back</span>
        </button>
      </div>

      <div
        className={styles.viewport}
        role="region"
        aria-roledescription="carousel"
        aria-label="Stories"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className={styles.track}>
          {REGIONS.map((r, i) => (
            <Story key={r.id} index={i} current={i === index} enter={i === enterIndex} />
          ))}
        </div>
        <div ref={cursorRef} className={styles.cursor} aria-hidden="true">
          <span>‹ اسحب · DRAG ›</span>
        </div>
      </div>
    </div>
  );
}

function Story({ index, current, enter }: { index: number; current: boolean; enter: boolean }) {
  const r = REGIONS[index];
  const geo = ZONE_GEOMETRY.find((z) => z.id === r.id)!;
  const [x0, y0, x1, y1] = geo.bbox;
  const total = String(REGIONS.length).padStart(2, "0");
  const circle = `M ${-BADGE_R} 0 a ${BADGE_R} ${BADGE_R} 0 1 1 ${BADGE_R * 2} 0 a ${BADGE_R} ${BADGE_R} 0 1 1 ${-BADGE_R * 2} 0`;

  return (
    <article
      className={styles.story}
      data-tone={r.tone}
      data-current={current}
      data-enter={enter}
      aria-labelledby={`story-${r.id}`}
      aria-hidden={!current}
      style={{ "--i": index } as CSSProperties}
    >
      <div className={styles.panel}>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, sized by CSS, lazy */}
        <img src={`/map/${r.id}-1600.webp`} alt="" loading="lazy" decoding="async" className={styles.panelImg} draggable={false} />
      </div>
      <div className={styles.card}>
        <p className={styles.counter} aria-hidden="true">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className={styles.progress} style={{ "--p": (index + 1) / REGIONS.length } as CSSProperties} />
          <span>{total}</span>
        </p>
        <p className={styles.eyebrow}>
          <span lang="ar">صوتٌ وعادة</span> <span lang="en">A voice and a custom</span>
        </p>
        <h3 id={`story-${r.id}`} className={styles.city}>
          <span lang="ar">{r.cityAr}</span>
          <span lang="en">
            {r.cityEn} · {r.nameEn}
          </span>
        </h3>
        <p className={styles.greeting}>
          <span lang="ar">{r.greeting.ar}</span>
          <span lang="en">
            {r.greeting.translit} · &ldquo;How are you?&rdquo; in {r.greeting.label}
          </span>
        </p>
        <p lang="ar" className={styles.noteAr}>
          {r.note.ar}
        </p>
        <p lang="en" className={styles.noteEn}>
          {r.note.en}
        </p>
        <Link href="/learn" className={styles.learn} tabIndex={current ? 0 : -1}>
          <span lang="ar">ابدأ التعلّم</span> <span lang="en">Start learning</span>
        </Link>

        <svg className={styles.outline} viewBox={`${x0 - 4} ${y0 - 4} ${x1 - x0 + 8} ${y1 - y0 + 8}`} aria-hidden="true">
          <path d={geo.shape} />
        </svg>
        <svg className={styles.badge} viewBox="-50 -50 100 100" aria-hidden="true">
          <g className={styles.badgeSpin}>
            <path id={`badge-${r.id}`} d={circle} fill="none" />
            <text>
              <textPath href={`#badge-${r.id}`} textLength={2 * Math.PI * BADGE_R - 2} lengthAdjust="spacing">
                {BADGE_TEXT}
              </textPath>
            </text>
          </g>
          <circle r={22} className={styles.badgeDisc} />
          <path d="M -6 0 H 6 M 0 -6 V 6" className={styles.badgePlus} />
        </svg>
      </div>
    </article>
  );
}
