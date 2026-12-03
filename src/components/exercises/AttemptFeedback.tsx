import type { ReactNode } from "react";
import { UI } from "@/lib/uiText";
import { RichText } from "@/components/arabic/RichText";
import { HelpButton } from "@/components/ui/HelpButton";
import { Feedback, LiveRegion } from "./Feedback";
import type { AttemptState } from "./useAttempts";

interface AttemptFeedbackProps {
  state: AttemptState;
  misses: number;
  /** One short fix, shown after a miss. */
  hint: string;
  /** The model answer, shown when solved or revealed. */
  answer?: ReactNode;
  /** Set false when the correct option is already marked on screen. */
  answerOnSuccess?: boolean;
}

/** The support ladder's words: a hint after a miss, the model when solved or revealed. */
export function AttemptFeedback({ state, misses, hint, answer, answerOnSuccess = true }: AttemptFeedbackProps) {
  return (
    <LiveRegion>
      {state === "retry" ? (
        <Feedback tone="retry">
          <p>
            <RichText text={hint} />
          </p>
        </Feedback>
      ) : null}
      {state === "solved" ? (
        <Feedback tone="success" title={misses > 0 ? UI.gotIt : UI.correct}>
          {answerOnSuccess ? answer : null}
        </Feedback>
      ) : null}
      {state === "shown" ? <Feedback tone="shown">{answer}</Feedback> : null}
    </LiveRegion>
  );
}

/** Offered only after a miss: never the first thing a learner sees. */
export function ShowAnswer({ state, onClick }: { state: AttemptState; onClick: () => void }) {
  return state === "retry" ? <HelpButton label={UI.showAnswer} onClick={onClick} /> : null;
}
