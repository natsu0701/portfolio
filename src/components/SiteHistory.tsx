"use client";

import { useEffect } from "react";

const KEY = "portfolio-depth";

export function SiteHistory() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor || anchor.target === "_blank") return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return;
      const depth = Number(sessionStorage.getItem(KEY) || "0");
      sessionStorage.setItem(KEY, String(depth + 1));
    }

    function onPop() {
      const depth = Number(sessionStorage.getItem(KEY) || "0");
      sessionStorage.setItem(KEY, String(Math.max(0, depth - 1)));
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return null;
}

export function canGoBack() {
  return Number(sessionStorage.getItem(KEY) || "0") > 0;
}
