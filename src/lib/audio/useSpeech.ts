"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import type { AudioSource, AudioStatus, SpeakOptions } from "./types";
import { createWebSpeechSource } from "./webSpeech";

let shared: AudioSource | null = null;

function source(): AudioSource {
  shared ??= createWebSpeechSource();
  return shared;
}

/** For tests: replace the audio source with a fake. */
export function setAudioSource(next: AudioSource | null): void {
  shared = next;
}

const subscribe = (listener: () => void) => source().onStatusChange(listener);
const getStatus = (): AudioStatus => source().status();
const getServerStatus = (): AudioStatus => "checking";

export interface Speech {
  status: AudioStatus;
  speaking: boolean;
  speak: (text: string, options?: SpeakOptions) => Promise<void>;
  stop: () => void;
}

export function useSpeech(): Speech {
  const status = useSyncExternalStore(subscribe, getStatus, getServerStatus);
  const [speaking, setSpeaking] = useState(false);

  const speak = useCallback(async (text: string, options?: SpeakOptions) => {
    setSpeaking(true);
    try {
      await source().speak(text, options);
    } finally {
      setSpeaking(false);
    }
  }, []);

  const stop = useCallback(() => {
    source().stop();
    setSpeaking(false);
  }, []);

  return { status, speaking, speak, stop };
}
