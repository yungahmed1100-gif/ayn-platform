import type { Label } from "@/lib/uiText";
import { Bi } from "./Bi";

interface HelpButtonProps {
  label: Label;
  onClick: () => void;
}

/** The blue "get support" button: show text, show answer, show meanings, pronunciation. */
export function HelpButton({ label, onClick }: HelpButtonProps) {
  return (
    <button type="button" data-variant="help" onClick={onClick}>
      <Bi t={label} layout="inline" />
    </button>
  );
}
