"use client";

import { useEffect } from "react";
import hubIndex from "./hub-index-init";
import m1 from "./m1-init";
import m2 from "./m2-init";

const INIT = { "hub-index": hubIndex, m1, m2 };

/* Learning Hub pages are driven by the redesign's own page scripts, which build their plan cards,
   previews and instruments straight into the DOM. They run once per page load; links between these
   pages are plain anchors, so every visit is a fresh document. */
export default function HubScripts({ page }) {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.hubInit === page || !window.REWIRE) return;
    root.dataset.hubInit = page;
    INIT[page]();
  }, [page]);

  return null;
}
