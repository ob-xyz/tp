import { useEffect, useRef, useState } from "react";
import { Link } from "@remix-run/react";
import type {
  HeadersFunction,
  LinksFunction,
  MetaFunction,
} from "@remix-run/node";

import Altcha from "../components/altcha";
// import FeaturedCard from "../components/featured-card";
import FeedTabs from "../components/feed-tabs";

export const meta: MetaFunction = () => {
  return {
    title: "thepoast",
  };
};

export const links: LinksFunction = () => [
  {
    rel: "preconnect",
    href: "https://img.thepoast.com",
  },
  {
    rel: "dns-prefetch",
    href: "https://img.thepoast.com",
  },
];

export const headers: HeadersFunction = () => ({
  "Cache-Control":
    "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
});

/** Shows /feeds/4 under the tabs while the address bar stays on /news */
export default function News() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [forced, setForced] = useState(false);

  const bannerVisible = forced;

  // Put the cursor in the email field as soon as the form appears
  useEffect(() => {
    if (expanded) emailRef.current?.focus({ preventScroll: true });
  }, [expanded]);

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
        /* Start below the topbar, then scroll up behind its glass */
        body { padding-top: 3rem !important; }
      `;
      doc.head.appendChild(style);

      frame.style.opacity = "1"; // reveal, with the scrollbar already gone
    };

    frame.addEventListener("load", setup);
    setup(); // in case it loaded before React did

    return () => frame.removeEventListener("load", setup);
  }, []);

  // Wheel/trackpad scrolling outside the iframe (sides, tabs, banner) scrolls the news
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // leave pinch / ctrl+wheel zoom alone

      // Some mice report lines or pages instead of pixels
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;

      frameRef.current?.contentWindow?.scrollBy({
        top: e.deltaY * unit,
        behavior: "instant", // smooth scrolling would lag behind a trackpad
      });
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="feed-page news-page">
      <FeedTabs />

      <main className="feed-stream">
        <aside className="feed-featured" aria-label="Featured story">
          <div className="feed-side-subscribe">
            <h3 className="feed-side-subscribe-title">Subscribe for free</h3>
            <p className="feed-side-subscribe-text">
Join over 20,000 people using thepoast to get caught up. Free, every day. Curated by a human, unfortunately.
            </p>
            <button
              type="button"
              className="feed-side-subscribe-btn"
              onClick={() => {
                setForced(true);
                setExpanded(true);
              }}
            >
              Subscribe
            </button>
          </div>
          {/* <FeaturedCard id={5} /> */}
        </aside>

        <iframe
          ref={frameRef}
          className="news-frame"
          style={{ opacity: 0 }}
          src="/feeds/4"
          title="Today's news"
        />

        {/* Bottom sheet banner, slides up when Subscribe is clicked */}
        <aside
          className={`feed-banner${bannerVisible ? " is-visible" : ""}`}
          aria-label="Subscribe to thepoast"
          aria-hidden={!bannerVisible}
        >
          <div className="feed-banner-inner">
            <div className="feed-banner-title">
              Subscribe for free
              <p className="feed-side-subscribe-text">
Get thepoast in your inbox.
              </p>
            </div>
            {!expanded ? (
              <button
                type="button"
                className="feed-banner-btn"
                onClick={() => setExpanded(true)}
              >
                Subscribe
              </button>
            ) : (
              <form
                method="post"
                action="https://app.thepoast.com/subscription/form"
                className="feed-banner-form"
              >
                <div className="feed-input-bar">
                  <input
                    className="feed-input email-input"
                    type="email"
                    name="email"
                    required
                    ref={emailRef}
                    placeholder="Email Address *"
                  />

                  <button className="feed-submit" type="submit">
                    Subscribe
                  </button>
                </div>

                {/* Fixed two-column row: the legal text never shifts when
                    the checkbox flips to "Verified" */}
                <div className="feed-verify-row">
                  <div className="feed-altcha-wrap">
                    <Altcha />
                  </div>

                  <div className="feed-legal">
                    By submitting, you agree to our{" "}
                    <Link to="/policies/terms">terms</Link> &amp;{" "}
                    <Link to="/policies/privacy">privacy</Link>
                  </div>
                </div>

                <input
                  id="6d48f"
                  type="hidden"
                  name="l"
                  value="6d48fffe-7d37-4c14-b317-3e4cda33a647"
                />

                <input type="hidden" name="nonce" />
              </form>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}