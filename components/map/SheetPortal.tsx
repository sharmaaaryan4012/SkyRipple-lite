"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Below the lg breakpoint the map sits in its own fixed layer under the
 * bottom drawer, so a detail sheet rendered inside the map would slide
 * under the drawer. On those screens the sheet is moved to <body> so it
 * sits above the drawer; on desktop it stays docked inside the map.
 */
export function SheetPortal({ children }: { children: ReactNode }) {
  const [belowLg, setBelowLg] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023.98px)");
    const update = () => setBelowLg(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return belowLg ? createPortal(children, document.body) : <>{children}</>;
}
