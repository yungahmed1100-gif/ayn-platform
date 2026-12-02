import type { Label } from "@/lib/uiText";

interface BiProps {
  t: Label;
  /** inline: "عربي · English" on one line; stacked: English on a smaller second line. */
  layout?: "stacked" | "inline";
}

/** A bilingual label: Arabic first, English for beginners. */
export function Bi({ t, layout = "stacked" }: BiProps) {
  return (
    <span className={layout === "stacked" ? "bi" : "bi bi-inline"}>
      <span lang="ar">{t.ar}</span>{" "}
      <span lang="en" dir="ltr" className="bi-en">
        {t.en}
      </span>
    </span>
  );
}
