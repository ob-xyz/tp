import { useEffect, useRef, useState } from "react";

/** A whole campaign in a card, clickable through to the full page. */
export default function FeaturedCard({ id }: { id: number }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const observerRef = useRef<ResizeObserver>();
  const [height, setHeight] = useState(400);
  const [failed, setFailed] = useState(false);

  const connect = () => {
    const doc = frameRef.current?.contentDocument;
    // Still blank: wait for onLoad
    if (!doc?.body || doc.URL === "about:blank" || doc.readyState !== "complete") return;
    // A 404 / 503 is plain text with no storyboard: hide the card
    const story = doc.querySelector(".storyboard");
    if (!story) return setFailed(true);

    // Strip the email's own top line: on the first story, everything wrapping
    // it, and the first element at each level inside it
    const top: Element[] = [];
    for (let el: Element | null = story; el; el = el.parentElement) top.push(el);
    for (let el = story.firstElementChild; el; el = el.firstElementChild) top.push(el);
    top.forEach((el) => {
      const { style } = el as HTMLElement;
      style.setProperty("border-top", "none", "important");
      style.setProperty("border-top-left-radius", "0", "important");
      style.setProperty("border-top-right-radius", "0", "important");
    });

    // Keep the card as tall as its content, including late images and resizes
    observerRef.current?.disconnect();
    observerRef.current = new ResizeObserver(() => setHeight(doc.body.scrollHeight));
    observerRef.current.observe(doc.body);
  };

  useEffect(() => {
    connect(); // the iframe may have loaded before React hydrated
    return () => observerRef.current?.disconnect();
  }, []);

  if (failed) return null;

  return (
    <div className="feed-featured-card">
      <iframe
        ref={frameRef}
        src={`/feeds/${id}`}
        title="Featured issue"
        onLoad={connect}
        scrolling="no"
        tabIndex={-1}
        style={{ height }}
      />

      {/* Plain <a>: /feeds/:id returns raw HTML, so it needs a full page load */}
      <a
        className="feed-featured-link"
        href={`/feeds/${id}`}
        aria-label="Read the featured issue"
      />
    </div>
  );
}