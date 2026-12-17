import { isPlaceholder, isProduction } from "@/content/content";

/** Renders text, highlighting an unfilled [ISI: …] placeholder in dev and omitting it in production. */
export function Fill({ text }: { text: string }) {
  if (isPlaceholder(text)) {
    if (isProduction) return null;
    return <mark className="rounded bg-fill-bg px-1.5 py-0.5 text-fill-fg">{text}</mark>;
  }

  return <>{text}</>;
}
