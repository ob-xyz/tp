import type { LinksFunction, MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";

import bookStyles from "../style/scss/custom/custom.css";

export const meta: MetaFunction = () => ({
  title: "Request Received / thepoast",
  robots: "noindex",
});

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: bookStyles },
];

export default function ThankYou() {
  return (
    <div className="feed-page bk">
      <header
        className="feed-topbar"
        style={{ borderLeft: "none", borderRight: "none" }}
      >
        <Link className="feed-mark" to="/" aria-label="Back to thepoast homepage">
          <img src="/img/tp3.png" alt="thepoast" decoding="async" />
        </Link>
      </header>

      <main className="feed-stream bk-main">
        {/* Keeps the success styles without the old page's outer spacing */}
        <div
          className="ad-booking-page"
          style={{ minHeight: 0, margin: 0, padding: 0, background: "transparent" }}
        >
          <div className="ad-booking-card ad-success-card" style={{ margin: "0 auto" }}>
            <div className="ad-success-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <div className="ad-booking-header">
              <h1 className="ad-booking-title">Request received</h1>
              <p className="ad-booking-sub">
                Thanks for your interest in advertising with thepoast.
              </p>
            </div>

            <div className="ad-success-steps">
              <div className="step-item">
                <div className="step-content">
                  <strong>We’ll review your submission shortly</strong>
                  <p>Our team looks at every inquiry and responds within 24 hours.</p>
                </div>
              </div>
            </div>

            <Link to="/" className="back-btn ad-success-btn">
              ← Back to thepoast
            </Link>
          </div>
        </div>
      </main>

      <footer className="feed-footer">
        <p className="feed-copyright">thepoast © 2027</p>
      </footer>
    </div>
  );
}