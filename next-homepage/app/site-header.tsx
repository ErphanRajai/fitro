"use client";

import { useEffect, useState, type ReactNode } from "react";

export function SiteHeader({ children }: { children: ReactNode }) {
  const [chromeHidden, setChromeHidden] = useState(false);

  useEffect(() => {
    const threshold = 8;
    let previous = Math.max(0, window.scrollY);

    function followScroll() {
      const current = Math.max(0, window.scrollY);
      const delta = current - previous;

      if (current <= threshold) {
        setChromeHidden(false);
      } else if (Math.abs(delta) >= threshold) {
        setChromeHidden(delta > 0);
      } else {
        return;
      }

      previous = current;
    }

    window.addEventListener("scroll", followScroll, { passive: true });
    return () => window.removeEventListener("scroll", followScroll);
  }, []);

  return <header className="site-header" data-chrome-hidden={chromeHidden}>{children}</header>;
}

