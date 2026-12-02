"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

export type RecorderState = "idle" | "requesting" | "recording" | "recorded" | "denied" | "unsupported";

const MAX_RECORDING_MS = 8000;

const noopSubscribe = () => () => {};
const isSupported = () => Boolean(navigator.mediaDevices?.getUserMedia) && "MediaRecorder" in window;

function stopTracks(stream: MediaStream | null): void {
  stream?.getTracks().forEach((track) => track.stop());
}

/**
 * Records a short clip so the learner can compare it with the model.
 * The microphone is always released: on stop, on error, and when the step unmounts.
 */
export function useRecorder() {
  const supported = useSyncExternalStore(noopSubscribe, isSupported, () => true);
  const [recState, setState] = useState<RecorderState>("idle");
  const [url, setUrl] = useState<string | null>(null);
  const state: RecorderState = supported ? recState : "unsupported";

  const mounted = useRef(true);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<number | null>(null);
  const urlRef = useRef<string | null>(null);

  const release = useCallback(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    stopTracks(stream.current);
    stream.current = null;
  }, []);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (recorder.current && recorder.current.state !== "inactive") {
        recorder.current.onstop = null;
        recorder.current.stop();
      }
      release();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, [release]);

  const stop = useCallback(() => {
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
  }, []);

  const start = useCallback(async () => {
    setState("requesting");
    let media: MediaStream | null = null;
    try {
      media = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) {
        stopTracks(media);
        return;
      }
      stream.current = media;
      const chunks: Blob[] = [];
      const rec = new MediaRecorder(media);
      rec.ondataavailable = (event) => chunks.push(event.data);
      rec.onstop = () => {
        release();
        if (!mounted.current) return;
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        urlRef.current = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }));
        setUrl(urlRef.current);
        setState("recorded");
      };
      recorder.current = rec;
      rec.start();
      setState("recording");
      timer.current = window.setTimeout(() => rec.state !== "inactive" && rec.stop(), MAX_RECORDING_MS);
    } catch {
      stopTracks(media);
      stream.current = null;
      if (mounted.current) setState("denied");
    }
  }, [release]);

  return { state, url, start, stop };
}
