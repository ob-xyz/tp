import {
  FeedTabs
} from "/build/_shared/chunk-2MQRIIJJ.js";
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

// app/routes/news.tsx
var import_react = __toESM(require_react());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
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
function News() {
  const frameRef = (0, import_react.useRef)(null);
  const emailRef = (0, import_react.useRef)(null);
  const [expanded, setExpanded] = (0, import_react.useState)(false);
  const [forced, setForced] = (0, import_react.useState)(false);
  const bannerVisible = forced;
  (0, import_react.useEffect)(() => {
    var _a;
    if (expanded)
      (_a = emailRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
  }, [expanded]);
  (0, import_react.useEffect)(() => {
    const frame = frameRef.current;
    if (!frame)
      return;
    const setup = () => {
      const doc = frame.contentDocument;
      if (!(doc == null ? void 0 : doc.head) || doc.URL === "about:blank")
        return;
      if (doc.readyState !== "complete")
        return;
      doc.querySelectorAll("a[href]").forEach((link) => {
        link.target = "_top";
      });
      const style = doc.createElement("style");
      style.textContent = `
        * { scrollbar-width: none !important; }
        *::-webkit-scrollbar { display: none !important; }
        /* Start below the topbar, then scroll up behind its glass */
        body { padding-top: 3rem !important; }
      `;
      doc.head.appendChild(style);
      frame.style.opacity = "1";
    };
    frame.addEventListener("load", setup);
    setup();
    return () => frame.removeEventListener("load", setup);
  }, []);
  (0, import_react.useEffect)(() => {
    const onWheel = (e) => {
      var _a, _b;
      if (e.ctrlKey)
        return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      (_b = (_a = frameRef.current) == null ? void 0 : _a.contentWindow) == null ? void 0 : _b.scrollBy({
        top: e.deltaY * unit,
        behavior: "instant"
        // smooth scrolling would lag behind a trackpad
      });
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-page news-page", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FeedTabs, {}, void 0, false, {
      fileName: "app/routes/news.tsx",
      lineNumber: 104,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", { className: "feed-stream", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("aside", { className: "feed-featured", "aria-label": "Featured story", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-side-subscribe", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", { className: "feed-side-subscribe-title", children: "Subscribe for free" }, void 0, false, {
          fileName: "app/routes/news.tsx",
          lineNumber: 109,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "feed-side-subscribe-text", children: "Join over 20,000 people using thepoast to get caught up. Free, every day. Curated by a human, unfortunately." }, void 0, false, {
          fileName: "app/routes/news.tsx",
          lineNumber: 110,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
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
            fileName: "app/routes/news.tsx",
            lineNumber: 113,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "app/routes/news.tsx",
        lineNumber: 108,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "app/routes/news.tsx",
        lineNumber: 107,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        "iframe",
        {
          ref: frameRef,
          className: "news-frame",
          style: { opacity: 0 },
          src: "/feeds/4",
          title: "Today's news"
        },
        void 0,
        false,
        {
          fileName: "app/routes/news.tsx",
          lineNumber: 127,
          columnNumber: 9
        },
        this
      ),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        "aside",
        {
          className: `feed-banner${bannerVisible ? " is-visible" : ""}`,
          "aria-label": "Subscribe to thepoast",
          "aria-hidden": !bannerVisible,
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-banner-inner", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-banner-title", children: [
              "Subscribe for free",
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "feed-side-subscribe-text", children: "Get thepoast in your inbox." }, void 0, false, {
                fileName: "app/routes/news.tsx",
                lineNumber: 144,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/news.tsx",
              lineNumber: 142,
              columnNumber: 13
            }, this),
            !expanded ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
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
                fileName: "app/routes/news.tsx",
                lineNumber: 149,
                columnNumber: 15
              },
              this
            ) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "form",
              {
                method: "post",
                action: "https://app.thepoast.com/subscription/form",
                className: "feed-banner-form",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-input-bar", children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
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
                        fileName: "app/routes/news.tsx",
                        lineNumber: 163,
                        columnNumber: 19
                      },
                      this
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { className: "feed-submit", type: "submit", children: "Subscribe" }, void 0, false, {
                      fileName: "app/routes/news.tsx",
                      lineNumber: 172,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "app/routes/news.tsx",
                    lineNumber: 162,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-verify-row", children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-altcha-wrap", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AltchaWrapper, {}, void 0, false, {
                      fileName: "app/routes/news.tsx",
                      lineNumber: 181,
                      columnNumber: 21
                    }, this) }, void 0, false, {
                      fileName: "app/routes/news.tsx",
                      lineNumber: 180,
                      columnNumber: 19
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-legal", children: [
                      "By submitting, you agree to our",
                      " ",
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/policies/terms", children: "terms" }, void 0, false, {
                        fileName: "app/routes/news.tsx",
                        lineNumber: 186,
                        columnNumber: 21
                      }, this),
                      " &",
                      " ",
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/policies/privacy", children: "privacy" }, void 0, false, {
                        fileName: "app/routes/news.tsx",
                        lineNumber: 187,
                        columnNumber: 21
                      }, this)
                    ] }, void 0, true, {
                      fileName: "app/routes/news.tsx",
                      lineNumber: 184,
                      columnNumber: 19
                    }, this)
                  ] }, void 0, true, {
                    fileName: "app/routes/news.tsx",
                    lineNumber: 179,
                    columnNumber: 17
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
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
                      fileName: "app/routes/news.tsx",
                      lineNumber: 191,
                      columnNumber: 17
                    },
                    this
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "nonce" }, void 0, false, {
                    fileName: "app/routes/news.tsx",
                    lineNumber: 198,
                    columnNumber: 17
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "app/routes/news.tsx",
                lineNumber: 157,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "app/routes/news.tsx",
            lineNumber: 141,
            columnNumber: 11
          }, this)
        },
        void 0,
        false,
        {
          fileName: "app/routes/news.tsx",
          lineNumber: 136,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "app/routes/news.tsx",
      lineNumber: 106,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/news.tsx",
    lineNumber: 103,
    columnNumber: 5
  }, this);
}
export {
  News as default,
  links,
  meta
};
//# sourceMappingURL=/build/routes/news-MPVOAST5.js.map
