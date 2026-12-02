import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LESSONS } from "@/content";
import type { Exercise, Roleplay } from "@/content/schema";
import { ChooseExercise } from "./ChooseExercise";
import { ListenChoose } from "./ListenChoose";
import { MatchPairs } from "./MatchPairs";
import { BuildSentence } from "./BuildSentence";
import { TypeArabic } from "./TypeArabic";
import { SpeakAloud } from "./SpeakAloud";
import { TraceLetter } from "./TraceLetter";
import { PersonalFrame } from "./PersonalFrame";
import { RolePlay } from "./RolePlay";

type Of<T extends Exercise["type"]> = Extract<Exercise, { type: T }>;

function findExercise<T extends Exercise["type"]>(type: T): Of<T> {
  for (const lesson of LESSONS) {
    for (const step of lesson.steps) {
      if (step.kind === "exercise" && step.exercise.type === type) return step.exercise as Of<T>;
    }
  }
  throw new Error(`no ${type} exercise in content`);
}

const choose: Of<"choose"> = {
  type: "choose",
  prompt: "Which is a greeting?",
  options: [
    { label: "مَرْحَبًا", arabic: true, translit: "marḥaban" },
    { label: "شُكْرًا", arabic: true, translit: "shukran", why: "That means thank you." },
  ],
  answer: 0,
  itemIds: ["marhaban"],
  hint: "It's the all-purpose hello.",
  hideTranslit: false,
};

describe("ChooseExercise", () => {
  test("a first-try correct answer completes with first-try", async () => {
    const onComplete = vi.fn();
    render(<ChooseExercise exercise={choose} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: /مَرْحَبًا/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "first-try", itemIds: ["marhaban"] });
    expect(screen.getByText("Correct")).toBeInTheDocument();
  });

  test("a wrong pick explains why and rules the option out", async () => {
    const onComplete = vi.fn();
    render(<ChooseExercise exercise={choose} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: /شُكْرًا/ }));
    expect(screen.getByText("That means thank you.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /شُكْرًا/ })).toHaveAttribute("aria-disabled", "true");
    expect(onComplete).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: /مَرْحَبًا/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "with-support", itemIds: ["marhaban"] });
  });

  test("the learner can ask for the answer after a miss", async () => {
    const onComplete = vi.fn();
    render(<ChooseExercise exercise={choose} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: /شُكْرًا/ }));
    await userEvent.click(screen.getByRole("button", { name: /Show answer/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "shown", itemIds: ["marhaban"] });
  });

  test("renders an Arabic stimulus", () => {
    render(
      <ChooseExercise exercise={{ ...choose, stimulus: { ar: "صَبَاحُ الْخَيْرِ", translit: "ṣabāḥu l-khayr" } }} onComplete={vi.fn()} />,
    );
    expect(screen.getByText("صَبَاحُ الْخَيْرِ")).toHaveAttribute("lang", "ar");
  });
});

describe("ListenChoose", () => {
  const exercise = findExercise("listen-choose");

  test("says plainly when no Arabic voice is available, and offers the text instead", async () => {
    render(<ListenChoose exercise={exercise} onComplete={vi.fn()} />);
    expect(screen.getByRole("note")).toHaveTextContent(/No Arabic voice/);
    await userEvent.click(screen.getByRole("button", { name: /Show text/ }));
    expect(screen.getByText("مَرْحَبًا")).toBeInTheDocument();
  });

  test("showing the text counts as support", async () => {
    const onComplete = vi.fn();
    render(<ListenChoose exercise={exercise} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: /Show text/ }));
    await userEvent.click(screen.getByRole("button", { name: exercise.options[exercise.answer] }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "with-support", itemIds: ["marhaban"] });
  });

  test("a miss shows the hint, then the answer can be revealed", async () => {
    const onComplete = vi.fn();
    render(<ListenChoose exercise={exercise} onComplete={onComplete} />);
    const wrong = exercise.options.find((_, i) => i !== exercise.answer)!;
    await userEvent.click(screen.getByRole("button", { name: wrong }));
    expect(screen.getByText(exercise.hint)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Show answer/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "shown", itemIds: ["marhaban"] });
  });
});

describe("MatchPairs", () => {
  const exercise = findExercise("match");

  test("native selects: a wrong pick marks only that item as needing support", async () => {
    const onComplete = vi.fn();
    render(<MatchPairs exercise={exercise} onComplete={onComplete} />);
    const answers: Record<string, string> = {
      "مَرْحَبًا": "marhaban",
      "صَبَاحُ الْخَيْرِ": "sabah-al-khayr",
      "صَبَاحُ النُّورِ": "sabah-an-nur",
      "السَّلَامُ عَلَيْكُمْ": "as-salamu-alaykum",
    };
    // First check: swap one answer.
    for (const [ar, id] of Object.entries(answers)) {
      await userEvent.selectOptions(screen.getByLabelText(ar), ar === "مَرْحَبًا" ? "sabah-al-khayr" : id);
    }
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    expect(screen.getByText(/3 of 4 right/)).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();
    await userEvent.selectOptions(screen.getByLabelText("مَرْحَبًا"), "marhaban");
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    const result = onComplete.mock.calls[0][0];
    expect(result.outcome).toBe("with-support");
    expect(result.perItem).toMatchObject({ marhaban: "with-support", "sabah-al-khayr": "first-try" });
  });

  test("answers can be shown after a miss", async () => {
    const onComplete = vi.fn();
    render(<MatchPairs exercise={exercise} onComplete={onComplete} />);
    for (const select of screen.getAllByRole("combobox")) await userEvent.selectOptions(select, "marhaban");
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    await userEvent.click(screen.getByRole("button", { name: /Show answer/ }));
    expect(onComplete.mock.calls[0][0].outcome).toBe("shown");
  });
});

describe("BuildSentence", () => {
  const exercise: Of<"build"> = {
    type: "build",
    prompt: "Build the reply",
    answer: ["وَعَلَيْكُمُ", "السَّلَامُ"],
    distractors: ["الْخَيْرِ"],
    itemIds: ["wa-alaykum-as-salam"],
    hint: "Start with wa-.",
  };

  test("builds the sentence in order", async () => {
    const onComplete = vi.fn();
    render(<BuildSentence exercise={exercise} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: "وَعَلَيْكُمُ" }));
    await userEvent.click(screen.getByRole("button", { name: "السَّلَامُ" }));
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "first-try", itemIds: ["wa-alaykum-as-salam"] });
  });

  test("placed words can be removed; after a second miss correct opening words stay in place", async () => {
    const onComplete = vi.fn();
    render(<BuildSentence exercise={exercise} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: "الْخَيْرِ" }));
    await userEvent.click(screen.getByRole("button", { name: "الْخَيْرِ: remove" }));
    await userEvent.click(screen.getByRole("button", { name: "وَعَلَيْكُمُ" }));
    await userEvent.click(screen.getByRole("button", { name: "الْخَيْرِ" }));
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    expect(screen.getByText("Start with wa-.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    expect(screen.getByRole("button", { name: "وَعَلَيْكُمُ: remove" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "الْخَيْرِ: remove" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Show answer/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "shown", itemIds: ["wa-alaykum-as-salam"] });
  });
});

describe("TypeArabic", () => {
  const exercise = findExercise("type-arabic");

  test("accepts input from the on-screen keyboard", async () => {
    const onComplete = vi.fn();
    render(<TypeArabic exercise={exercise} onComplete={onComplete} />);
    for (const key of ["ب", "ا", "ب"]) await userEvent.click(screen.getByRole("button", { name: key }));
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "first-try", itemIds: ["bab"] });
  });

  test("backspace, a miss with a hint, then the answer", async () => {
    const onComplete = vi.fn();
    render(<TypeArabic exercise={exercise} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: "ت" }));
    await userEvent.click(screen.getByRole("button", { name: /Space/ }));
    await userEvent.click(screen.getByRole("button", { name: "Delete last letter" }));
    expect(screen.getByLabelText(/Answer/)).toHaveValue("ت");
    await userEvent.click(screen.getByRole("button", { name: /Check/ }));
    expect(screen.getByText(/b \+ ā \+ b/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Show answer/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "shown", itemIds: ["bab"] });
  });

  test("accepts typing on a physical keyboard", async () => {
    const onComplete = vi.fn();
    render(<TypeArabic exercise={exercise} onComplete={onComplete} />);
    await userEvent.type(screen.getByLabelText(/Answer/), "بَاب{Enter}");
    expect(onComplete).toHaveBeenCalledWith({ outcome: "first-try", itemIds: ["bab"] });
  });
});

describe("SpeakAloud", () => {
  const exercise = findExercise("speak");

  test("never auto-grades: the learner rates their own attempt", async () => {
    const onComplete = vi.fn();
    render(<SpeakAloud exercise={exercise} onComplete={onComplete} />);
    expect(screen.getByText(/Recording isn't available/)).toBeInTheDocument();
    expect(screen.getByText(/not a score/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Need more practice/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "with-support", itemIds: [exercise.itemId] });
  });
});

describe("TraceLetter", () => {
  test("offers a keyboard-friendly alternative to tracing", async () => {
    const onComplete = vi.fn();
    render(<TraceLetter exercise={findExercise("trace")} onComplete={onComplete} />);
    expect(screen.getByRole("button", { name: /Done/ })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: /practise on paper/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "first-try", itemIds: [] });
  });
});

describe("PersonalFrame", () => {
  test("puts the learner's own name and country into the Arabic frame", async () => {
    const onComplete = vi.fn();
    render(<PersonalFrame exercise={findExercise("personal-frame")} onComplete={onComplete} />);
    await userEvent.type(screen.getByLabelText(/Your name/), "Maya");
    await userEvent.selectOptions(screen.getByLabelText(/From/), "كَنَدَا");
    expect(screen.getByText(/My name is Maya\. I'm from Canada\./)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /I said it aloud/ }));
    expect(onComplete).toHaveBeenCalledWith({ outcome: "first-try", itemIds: ["ismi", "ana-min"] });
  });

  test("supports places that aren't in the list", async () => {
    render(<PersonalFrame exercise={findExercise("personal-frame")} onComplete={vi.fn()} />);
    await userEvent.type(screen.getByLabelText(/Your name/), "Ana");
    await userEvent.selectOptions(screen.getByLabelText(/From/), "other");
    await userEvent.type(screen.getByLabelText(/Place/), "Lima");
    expect(screen.getByText(/I'm from Lima/)).toBeInTheDocument();
  });
});

describe("RolePlay", () => {
  const roleplay = LESSONS[0].steps.find((s) => s.kind === "roleplay")!;
  const scene = (roleplay as { roleplay: Roleplay }).roleplay;

  test("keeps meaning first on a misfire and completes with support", async () => {
    const onComplete = vi.fn();
    render(<RolePlay roleplay={scene} onComplete={onComplete} />);
    await userEvent.click(screen.getByRole("button", { name: /وَعَلَيْكُمُ السَّلَامُ/ }));
    expect(screen.getByText(/would be understood/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /صَبَاحُ النُّورِ!/ }));
    await userEvent.click(screen.getByRole("button", { name: /Show meanings/ }));
    await userEvent.click(screen.getByRole("button", { name: /وَعَلَيْكُمُ السَّلَامُ/ }));
    expect(screen.getByText("Got it")).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledWith({ outcome: "with-support", itemIds: scene.itemIds });
  });
});

describe("TraceLetter drawing", () => {
  test("draws strokes with the pointer, can clear, then compare", async () => {
    const onComplete = vi.fn();
    const { container } = render(<TraceLetter exercise={findExercise("trace")} onComplete={onComplete} />);
    const svg = container.querySelector("svg[role=img]") as SVGSVGElement;
    svg.getBoundingClientRect = () => ({ left: 0, top: 0, width: 320, height: 320, right: 320, bottom: 320, x: 0, y: 0, toJSON: () => ({}) });
    (svg as unknown as { setPointerCapture: () => void }).setPointerCapture = () => {};
    const { fireEvent } = await import("@testing-library/react");
    fireEvent.pointerDown(svg, { clientX: 200, clientY: 150, pointerId: 1 });
    fireEvent.pointerMove(svg, { clientX: 160, clientY: 190, pointerId: 1 });
    fireEvent.pointerUp(svg, { pointerId: 1 });
    expect(container.querySelectorAll("path").length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole("button", { name: /Clear/ }));
    expect(screen.getByRole("button", { name: /Done/ })).toBeDisabled();
    fireEvent.pointerDown(svg, { clientX: 200, clientY: 150, pointerId: 1 });
    fireEvent.pointerUp(svg, { pointerId: 1 });
    await userEvent.click(screen.getByRole("button", { name: /Done/ }));
    expect(screen.getByText(/Compare the shape/)).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledOnce();
  });
});
