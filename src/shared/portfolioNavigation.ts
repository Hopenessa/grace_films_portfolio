import type { MouseEvent } from "react";

export const screenplayExcerptEvent = "portfolio:show-screenplay-excerpt";

export function isPlainLinkActivation(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

export function goToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (!isPlainLinkActivation(event)) return;
  const section = document.getElementById(id);
  if (!section) return;
  event.preventDefault();
  section.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  section.scrollIntoView({ block: "start" });
}
