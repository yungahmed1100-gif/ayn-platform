export type AudioStatus = "checking" | "ready" | "no-api" | "no-arabic-voice";

export interface SpeakOptions {
  /** 1 is natural speed; slower values help beginners hear each sound. */
  readonly rate?: number;
}

/**
 * Anything that can voice Arabic text. The browser's speech engine implements it now;
 * recorded native-speaker audio can implement the same interface later.
 */
export interface AudioSource {
  speak(text: string, options?: SpeakOptions): Promise<void>;
  stop(): void;
  status(): AudioStatus;
  onStatusChange(listener: () => void): () => void;
}

export const SLOW_RATE = 0.7;
