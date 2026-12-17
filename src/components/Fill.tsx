import { Fragment } from "react";
import { isProduction } from "@/content/content";

// Matches "[ISI]" and "[ISI: …]" placeholders, including ones in the middle of a sentence.
const PLACEHOLDER = /(\[ISI[^\]]*\])/g;

export function stripPlaceholders(text: string): string {
  return text
    .replace(PLACEHOLDER, "")
    .replace(/[,;:]+\s*([.!?])/g, "$1")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .replace(/[\s,;:–—-]+$/g, "")
    .trim();
}

/** Renders text, highlighting any unfilled [ISI: …] placeholder in dev and stripping it in production. */
export function Fill({ text }: { text: string }) {
  if (!text.includes("[ISI")) return <>{text}</>;

  if (isProduction) {
    const cleaned = stripPlaceholders(text);
    return cleaned ? <>{cleaned}</> : null;
  }

  return (
    <>
      {text.split(PLACEHOLDER).map((part, i) =>
        part.startsWith("[ISI") ? (
          <mark key={i} className="rounded bg-fill-bg px-1.5 py-0.5 text-fill-fg">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
