import type { AudioSource, AudioStatus, SpeakOptions } from "./types";

/** Preferred voices for Modern Standard Arabic, most suitable first. */
const PREFERRED_LANGS = ["ar-SA", "ar-001", "ar-AE", "ar-EG", "ar-JO"];

function pickArabicVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const arabic = voices.filter((voice) => voice.lang.toLowerCase().startsWith("ar"));
  for (const lang of PREFERRED_LANGS) {
    const match = arabic.find((voice) => voice.lang.toLowerCase() === lang.toLowerCase());
    if (match) return match;
  }
  return arabic[0];
}

export function createWebSpeechSource(): AudioSource {
  const listeners = new Set<() => void>();
  const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
  let voice: SpeechSynthesisVoice | undefined;
  let current: AudioStatus = synth ? "checking" : "no-api";

  const update = () => {
    if (!synth) return;
    voice = pickArabicVoice(synth.getVoices());
    const next: AudioStatus = voice ? "ready" : synth.getVoices().length > 0 ? "no-arabic-voice" : "checking";
    if (next !== current) {
      current = next;
      listeners.forEach((listener) => listener());
    }
  };

  if (synth) {
    update();
    synth.addEventListener("voiceschanged", update);
    // Some browsers never fire voiceschanged when no voices exist.
    window.setTimeout(() => {
      if (current === "checking") {
        current = "no-arabic-voice";
        listeners.forEach((listener) => listener());
      }
    }, 2500);
  }

  return {
    speak(text: string, options?: SpeakOptions) {
      if (!synth || !voice) return Promise.resolve();
      synth.cancel();
      return new Promise<void>((resolve) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = voice ?? null;
        utterance.lang = voice?.lang ?? "ar";
        utterance.rate = options?.rate ?? 1;
        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();
        synth.speak(utterance);
      });
    },
    stop() {
      synth?.cancel();
    },
    status: () => current,
    onStatusChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
