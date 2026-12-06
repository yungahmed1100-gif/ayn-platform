"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ZoneId } from "@/content/map/arabWorld";
import { PHOTO_CREDITS } from "@/content/map/photoCredits";
import { REGIONS } from "@/content/regions";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MapView } from "./MapView";
import { StorySlider } from "./StorySlider";
import styles from "./storymap.module.css";

const FRAME = { width: 1440, height: 810 };
/** Share of the viewport height the frame may take. */
const MAX_VIEWPORT = 0.94;
/** Phones, portrait tablets and landscape touch tablets: the scaled frame would shrink tap targets. */
const PHONE_QUERY = "(max-width: 820px), (orientation: portrait) and (max-width: 1100px), (pointer: coarse) and (max-width: 1280px)";

/**
 * "Ain stories": an ink-line map of Oman and the Arab world. Hover a zone to fill it with its
 * landscape, open it to slide through five stories: a city, its "How are you?", one custom.
 */
export function StoryMap() {
  const sectionRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const scaleRef = useRef(1);
  const buttons = useRef(new Map<ZoneId, HTMLButtonElement>());
  /** Zone whose button takes focus once the map is interactive again (it is inert while open). */
  const returnFocus = useRef<ZoneId | null>(null);
  const phone = useMediaQuery(PHONE_QUERY);
  const [active, setActive] = useState<ZoneId>("oman");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  /** The story the layer opened on: it plays the entrance. */
  const [enterIndex, setEnterIndex] = useState(0);
  const [near, setNear] = useState(false);
  const [drawn, setDrawn] = useState(false);

  // Load the photos as the section approaches; draw the lines once it is really in view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const approach = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && setDrawn(true), { threshold: 0.25 });
    approach.observe(el);
    seen.observe(el);
    return () => {
      approach.disconnect();
      seen.disconnect();
    };
  }, []);

  // Desktop: scale the 1440×810 frame to fit, and tell the layers how far to bleed past it.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || phone) return;
    const fit = () => {
      const w = el.clientWidth;
      const s = Math.min(w / FRAME.width, (window.innerHeight * MAX_VIEWPORT) / FRAME.height);
      scaleRef.current = s;
      el.style.setProperty("--s", String(s));
      el.style.setProperty("--bleed", `${Math.max(0, (w - FRAME.width * s) / 2 / s)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [phone]);

  const openStory = useCallback((id: ZoneId) => {
    const i = REGIONS.findIndex((r) => r.id === id);
    setActive(id);
    setIndex(i);
    setEnterIndex(i);
    setOpen(true);
  }, []);

  const back = useCallback(() => {
    returnFocus.current = REGIONS[index].id;
    setOpen(false);
  }, [index]);

  const goTo = useCallback((i: number) => {
    const next = Math.max(0, Math.min(REGIONS.length - 1, i));
    setIndex(next);
    setActive(REGIONS[next].id);
  }, []);

  useEffect(() => {
    if (open) {
      backRef.current?.focus({ preventScroll: true });
      return;
    }
    if (returnFocus.current) buttons.current.get(returnFocus.current)?.focus({ preventScroll: true });
    returnFocus.current = null;
  }, [open]);

  // Story keys. RTL: the next story sits to the left.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") back();
      else if (e.key === "ArrowLeft") goTo(index + 1);
      else if (e.key === "ArrowRight") goTo(index - 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, back, goTo]);

  const registerButton = useCallback((id: ZoneId, el: HTMLButtonElement | null) => {
    if (el) buttons.current.set(id, el);
    else buttons.current.delete(id);
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} data-open={open} aria-labelledby="map-heading">
      <div className={styles.frame}>
        <MapView
          active={active}
          onActivate={setActive}
          onOpen={openStory}
          phone={phone}
          near={near}
          drawn={drawn}
          open={open}
          registerButton={registerButton}
        />
        <StorySlider
          open={open}
          index={index}
          enterIndex={enterIndex}
          onIndexChange={goTo}
          onBack={back}
          scaleRef={scaleRef}
          backRef={backRef}
          phone={phone}
        />
      </div>
      <p className={styles.credits}>
        <span lang="en">Photos via Wikimedia Commons, cropped:</span>{" "}
        {REGIONS.map((r, i) => {
          const c = PHOTO_CREDITS[r.id];
          return (
            <span key={r.id} lang="en">
              <a href={c.source} target="_blank" rel="noreferrer">
                {r.nameEn}
              </a>{" "}
              by {c.author} (
              <a href={c.licenseUrl} target="_blank" rel="noreferrer">
                {c.license}
              </a>
              ){i < REGIONS.length - 1 ? " · " : "."}
            </span>
          );
        })}
      </p>
    </section>
  );
}
