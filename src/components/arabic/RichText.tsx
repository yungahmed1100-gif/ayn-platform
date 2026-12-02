import { Fragment } from "react";
import { Ar } from "./Ar";

const ARABIC_RUN = /([؀-ۿ](?:[؀-ۿً-ٰٟ\s…]*[؀-ۿً-ٰٟ…])?)/g;

/** English text with embedded Arabic isolated and set in the reading font. */
export function RichText({ text }: { text: string }) {
  return (
    <span lang="en">
      {text.split(ARABIC_RUN).map((part, i) => (i % 2 === 1 ? <Ar key={i}>{part}</Ar> : <Fragment key={i}>{part}</Fragment>))}
    </span>
  );
}
