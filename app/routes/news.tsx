import { useEffect, useRef } from "react";
import type { HeadersFunction, MetaFunction } from "@remix-run/node";

import FeedTabs from "../components/feed-tabs";

export const meta: MetaFunction = () => {
  return {
    title: "Today's News",
  };
};

export const headers: HeadersFunction = () => ({
  "Cache-Control":
    "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
});

/** Shows /feeds/3 under the tabs while the address bar stays on /news */
export default function News() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    // Stories open in this browser tab, replacing the News page
    const setup = () => {
      const doc = frame.contentDocument;
      // Wait for the real page, not the blank or half-loaded one
      if (!doc?.head || doc.URL === "about:blank") return;
      if (doc.readyState !== "complete") return;

      doc.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => {
        link.target = "_top";
      });

      // Hide the scrollbar; wheel, trackpad and touch scrolling still work
      const style = doc.createElement("style");
      style.textContent = `
        * { scrollbar-width: none !important; }
        *::-webkit-scrollbar { display: none !important; }
      `;
      doc.head.appendChild(style);

      frame.style.opacity = "1"; // reveal, with the scrollbar already gone
    };

    frame.addEventListener("load", setup);
    setup(); // in case it loaded before React did

    return () => frame.removeEventListener("load", setup);
  }, []);

  return (
    <div className="feed-page news-page">
      <FeedTabs />
      <main className="feed-stream">
        <iframe
          ref={frameRef}
          className="news-frame"
          style={{ opacity: 0 }}
          src="/feeds/4"
          title="Today's news"
        />
      </main>
    </div>
  );
}