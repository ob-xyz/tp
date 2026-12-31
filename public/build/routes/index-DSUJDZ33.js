import {
  FeedTabs
} from "/build/_shared/chunk-2MQRIIJJ.js";
import {
  feed_embed_default
} from "/build/_shared/chunk-AMI6PLCF.js";
import {
  AltchaWrapper
} from "/build/_shared/chunk-6P5TTDZL.js";
import {
  Link,
  require_jsx_dev_runtime,
  require_react
} from "/build/_shared/chunk-I5TPZFEA.js";
import {
  __toESM
} from "/build/_shared/chunk-IU43IUTG.js";

// app/routes/index.tsx
var import_react2 = __toESM(require_react());

// app/components/featured-card.tsx
var import_react = __toESM(require_react());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
function FeaturedCard({ id }) {
  const frameRef = (0, import_react.useRef)(null);
  const observerRef = (0, import_react.useRef)();
  const [height, setHeight] = (0, import_react.useState)(400);
  const [failed, setFailed] = (0, import_react.useState)(false);
  const connect = () => {
    var _a, _b;
    const doc = (_a = frameRef.current) == null ? void 0 : _a.contentDocument;
    if (!(doc == null ? void 0 : doc.body) || doc.URL === "about:blank" || doc.readyState !== "complete")
      return;
    const story = doc.querySelector(".storyboard");
    if (!story)
      return setFailed(true);
    const top = [];
    for (let el = story; el; el = el.parentElement)
      top.push(el);
    for (let el = story.firstElementChild; el; el = el.firstElementChild)
      top.push(el);
    top.forEach((el) => {
      const { style } = el;
      style.setProperty("border-top", "none", "important");
      style.setProperty("border-top-left-radius", "0", "important");
      style.setProperty("border-top-right-radius", "0", "important");
    });
    doc.querySelectorAll("a[href]").forEach((a) => {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
    (_b = observerRef.current) == null ? void 0 : _b.disconnect();
    observerRef.current = new ResizeObserver(() => setHeight(doc.body.scrollHeight));
    observerRef.current.observe(doc.body);
  };
  (0, import_react.useEffect)(() => {
    connect();
    return () => {
      var _a;
      return (_a = observerRef.current) == null ? void 0 : _a.disconnect();
    };
  }, []);
  if (failed)
    return null;
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-featured-card", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "iframe",
    {
      ref: frameRef,
      src: `/feeds/${id}`,
      title: "Featured issue",
      onLoad: connect,
      scrolling: "no",
      style: { height, pointerEvents: "auto" }
    },
    void 0,
    false,
    {
      fileName: "app/components/featured-card.tsx",
      lineNumber: 51,
      columnNumber: 7
    },
    this
  ) }, void 0, false, {
    fileName: "app/components/featured-card.tsx",
    lineNumber: 50,
    columnNumber: 5
  }, this);
}

// app/routes/index.tsx
var import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime());
var meta = () => {
  return {
    title: "thepoast"
  };
};
var links = () => [
  {
    rel: "preconnect",
    href: "https://img.thepoast.com"
  },
  {
    rel: "dns-prefetch",
    href: "https://img.thepoast.com"
  }
];
var BANNER_TRIGGER = 0.85;
function useReachedEndOfFeed() {
  const endRef = (0, import_react2.useRef)(null);
  const [reached, setReached] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
    const el = endRef.current;
    if (!el)
      return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      setReached(
        window.scrollY > 0 && top <= window.innerHeight * BANNER_TRIGGER
      );
    };
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    let resizeObserver;
    if (typeof ResizeObserver !== "undefined" && el.parentElement) {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(el.parentElement);
    }
    check();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver == null ? void 0 : resizeObserver.disconnect();
      if (frame)
        cancelAnimationFrame(frame);
    };
  }, []);
  return { endRef, reached };
}
function Index() {
  const { endRef, reached } = useReachedEndOfFeed();
  const [expanded, setExpanded] = (0, import_react2.useState)(false);
  const [forced, setForced] = (0, import_react2.useState)(false);
  const footerRef = (0, import_react2.useRef)(null);
  const emailRef = (0, import_react2.useRef)(null);
  const prevReached = (0, import_react2.useRef)(false);
  const bannerVisible = reached || forced;
  (0, import_react2.useEffect)(() => {
    if (prevReached.current && !reached)
      setForced(false);
    prevReached.current = reached;
  }, [reached]);
  (0, import_react2.useEffect)(() => {
    var _a;
    if (expanded)
      (_a = emailRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
  }, [expanded]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-page", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(FeedTabs, { hidden: reached }, void 0, false, {
      fileName: "app/routes/index.tsx",
      lineNumber: 122,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("main", { className: "feed-stream", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("aside", { className: "feed-featured", "aria-label": "Featured story", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-side-subscribe", children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("h3", { className: "feed-side-subscribe-title", children: "Subscribe for free" }, void 0, false, {
            fileName: "app/routes/index.tsx",
            lineNumber: 127,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("p", { className: "feed-side-subscribe-text", children: "Join 20,000+ readers. Free, every day. Curated by a human, unfortunately." }, void 0, false, {
            fileName: "app/routes/index.tsx",
            lineNumber: 128,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            "button",
            {
              type: "button",
              className: "feed-side-subscribe-btn",
              onClick: () => {
                setForced(true);
                setExpanded(true);
              },
              children: "Subscribe"
            },
            void 0,
            false,
            {
              fileName: "app/routes/index.tsx",
              lineNumber: 131,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "app/routes/index.tsx",
          lineNumber: 126,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(FeaturedCard, { id: 3 }, void 0, false, {
          fileName: "app/routes/index.tsx",
          lineNumber: 142,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/index.tsx",
        lineNumber: 125,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-embed loaded", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        feed_embed_default,
        {
          id: "live",
          src: "/live",
          title: "Today's top posts",
          interactive: true,
          bordered: true,
          hideTopBorder: true,
          fallbackHeight: 900
        },
        void 0,
        false,
        {
          fileName: "app/routes/index.tsx",
          lineNumber: 146,
          columnNumber: 11
        },
        this
      ) }, void 0, false, {
        fileName: "app/routes/index.tsx",
        lineNumber: 145,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { ref: endRef, className: "feed-end-marker", "aria-hidden": "true" }, void 0, false, {
        fileName: "app/routes/index.tsx",
        lineNumber: 158,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "footer",
        {
          ref: footerRef,
          className: `feed-footer${bannerVisible ? " is-covered" : ""}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-footer-links", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Link, { to: "/archive", children: "archive" }, void 0, false, {
                fileName: "app/routes/index.tsx",
                lineNumber: 166,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Link, { to: "/policies/privacy", children: "privacy" }, void 0, false, {
                fileName: "app/routes/index.tsx",
                lineNumber: 167,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Link, { to: "/policies/terms", children: "terms" }, void 0, false, {
                fileName: "app/routes/index.tsx",
                lineNumber: 168,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Link, { to: "/book", children: "advertise" }, void 0, false, {
                fileName: "app/routes/index.tsx",
                lineNumber: 169,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/index.tsx",
              lineNumber: 165,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("p", { className: "feed-copyright", children: "thepoast \xA9 2026" }, void 0, false, {
              fileName: "app/routes/index.tsx",
              lineNumber: 171,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "app/routes/index.tsx",
          lineNumber: 161,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "aside",
        {
          className: `feed-banner${bannerVisible ? " is-visible" : ""}`,
          "aria-label": "Subscribe to thepoast",
          "aria-hidden": !bannerVisible,
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-banner-inner", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-banner-title", children: [
              "Subscribe for free",
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("p", { className: "feed-side-subscribe-text", children: [
                "Join 20,000+ readers. Free, every day.",
                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("br", {}, void 0, false, {
                  fileName: "app/routes/index.tsx",
                  lineNumber: 183,
                  columnNumber: 39
                }, this),
                "Curated by a human, unfortunately."
              ] }, void 0, true, {
                fileName: "app/routes/index.tsx",
                lineNumber: 182,
                columnNumber: 13
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/index.tsx",
              lineNumber: 181,
              columnNumber: 13
            }, this),
            !expanded ? /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "button",
              {
                type: "button",
                className: "feed-banner-btn",
                onClick: () => setExpanded(true),
                children: "Subscribe"
              },
              void 0,
              false,
              {
                fileName: "app/routes/index.tsx",
                lineNumber: 187,
                columnNumber: 15
              },
              this
            ) : /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "form",
              {
                method: "post",
                action: "https://app.thepoast.com/subscription/form",
                className: "feed-banner-form",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-input-bar", children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "input",
                      {
                        className: "feed-input email-input",
                        type: "email",
                        name: "email",
                        required: true,
                        ref: emailRef,
                        placeholder: "Email Address *"
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/index.tsx",
                        lineNumber: 201,
                        columnNumber: 19
                      },
                      this
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("button", { className: "feed-submit", type: "submit", children: "Subscribe" }, void 0, false, {
                      fileName: "app/routes/index.tsx",
                      lineNumber: 210,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "app/routes/index.tsx",
                    lineNumber: 200,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-verify-row", children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-altcha-wrap", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(AltchaWrapper, {}, void 0, false, {
                      fileName: "app/routes/index.tsx",
                      lineNumber: 219,
                      columnNumber: 21
                    }, this) }, void 0, false, {
                      fileName: "app/routes/index.tsx",
                      lineNumber: 218,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("div", { className: "feed-legal", children: [
                      "By submitting, you agree to our",
                      " ",
                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Link, { to: "/policies/terms", children: "terms" }, void 0, false, {
                        fileName: "app/routes/index.tsx",
                        lineNumber: 224,
                        columnNumber: 21
                      }, this),
                      " &",
                      " ",
                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Link, { to: "/policies/privacy", children: "privacy" }, void 0, false, {
                        fileName: "app/routes/index.tsx",
                        lineNumber: 225,
                        columnNumber: 21
                      }, this)
                    ] }, void 0, true, {
                      fileName: "app/routes/index.tsx",
                      lineNumber: 222,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "app/routes/index.tsx",
                    lineNumber: 217,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "input",
                    {
                      id: "6d48f",
                      type: "hidden",
                      name: "l",
                      value: "6d48fffe-7d37-4c14-b317-3e4cda33a647"
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/index.tsx",
                      lineNumber: 229,
                      columnNumber: 17
                    },
                    this
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("input", { type: "hidden", name: "nonce" }, void 0, false, {
                    fileName: "app/routes/index.tsx",
                    lineNumber: 236,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "app/routes/index.tsx",
                lineNumber: 195,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "app/routes/index.tsx",
            lineNumber: 180,
            columnNumber: 11
          }, this)
        },
        void 0,
        false,
        {
          fileName: "app/routes/index.tsx",
          lineNumber: 175,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "app/routes/index.tsx",
      lineNumber: 124,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/index.tsx",
    lineNumber: 120,
    columnNumber: 5
  }, this);
}
export {
  Index as default,
  links,
  meta
};
//# sourceMappingURL=/build/routes/index-DSUJDZ33.js.map
