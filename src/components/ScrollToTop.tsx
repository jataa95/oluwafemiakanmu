"use client";

import { useLayoutEffect } from "react";

/**
 * Artwork pages share one layout, so moving between them (next/previous arrows, "More works")
 * keeps the old scroll position. Reset to the top and move focus to the new title instead.
 */
export function ScrollToTop({ id, focusId }: { id: string; focusId?: string }) {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (focusId) document.getElementById(focusId)?.focus({ preventScroll: true });
  }, [id, focusId]);
  return null;
}
