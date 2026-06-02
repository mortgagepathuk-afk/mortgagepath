import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On every route change:
 *   - If the URL has a hash (e.g. /guide#conveyancing) — scroll to that element
 *   - Otherwise — scroll the window to the top
 *
 * Uses a tiny rAF + timeout combo so the target element has time to mount
 * before we try to scroll to it.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // Defer until the target element is in the DOM
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, left: 0 });
        }
      };
      requestAnimationFrame(() => setTimeout(tryScroll, 0));
      return;
    }
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
