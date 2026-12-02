import { afterEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AudioControls } from "@/components/arabic/AudioControls";
import { SLOW_RATE, type AudioSource } from "./types";
import { setAudioSource } from "./useSpeech";

function fakeSource(): AudioSource & { speak: ReturnType<typeof vi.fn> } {
  return {
    speak: vi.fn().mockResolvedValue(undefined),
    stop: vi.fn(),
    status: () => "ready",
    onStatusChange: () => () => {},
  };
}

afterEach(() => setAudioSource(null));

describe("AudioControls with a working voice", () => {
  test("plays at natural speed and slowly", async () => {
    const source = fakeSource();
    setAudioSource(source);
    const onPlay = vi.fn();
    render(<AudioControls text="مَرْحَبًا" onPlay={onPlay} />);
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    await userEvent.click(screen.getByRole("button", { name: "Play slowly" }));
    expect(source.speak).toHaveBeenNthCalledWith(1, "مَرْحَبًا", { rate: 1 });
    expect(source.speak).toHaveBeenNthCalledWith(2, "مَرْحَبًا", { rate: SLOW_RATE });
    expect(onPlay).toHaveBeenCalledTimes(2);
  });

  test("compact controls keep accessible names", () => {
    setAudioSource(fakeSource());
    render(<AudioControls text="شُكْرًا" compact />);
    expect(screen.getByRole("button", { name: "Play: listen" })).toBeInTheDocument();
  });
});
