import { Fragment } from "react";
import { Ar } from "./Ar";

/** An Arabic run: Arabic letters, marks and spaces/punctuation between them. */
const ARABIC_RUN = /([؀-ۿ](?:[؀-ۿً-ٰٟ\s…]*[؀-ۿً-ٰٟ…])?)/g;

/** Renders English text with any embedded Arabic isolated and set in the reading font. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(ARABIC_RUN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <Ar key={i}>{part}</Ar> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
