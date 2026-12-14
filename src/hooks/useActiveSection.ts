"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section ID is currently active in the viewport for sticky nav highlighting.
 */
export function useActiveSection(sectionIds: string[], defaultId = "hero"): string {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 140) {
        setActiveId(defaultId);
        return;
      }

      const viewportBottom = scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (viewportBottom >= docHeight - 48) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const triggerLine = scrollY + 180;
      let current = defaultId;
      for (const el of elements) {
        if (el.offsetTop <= triggerLine) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionIds, defaultId]);

  return activeId;
}
