"use client";

import { useEffect } from "react";
import { playTick } from "@/lib/sound";

// Plays the tick for every click on a link or button anywhere on the site.
export default function ClickSounds() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button, [data-sound]");
      if (el && !el.hasAttribute("data-silent")) playTick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
