import {
  FeedTabs
} from "/build/_shared/chunk-2MQRIIJJ.js";
import {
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
function News() {
  const frameRef = (0, import_react.useRef)(null);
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
      `;
      doc.head.appendChild(style);
      frame.style.opacity = "1";
    };
    frame.addEventListener("load", setup);
    setup();
    return () => frame.removeEventListener("load", setup);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-page news-page", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FeedTabs, {}, void 0, false, {
      fileName: "app/routes/news.tsx",
      lineNumber: 55,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", { className: "feed-stream", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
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
        lineNumber: 57,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "app/routes/news.tsx",
      lineNumber: 56,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/news.tsx",
    lineNumber: 54,
    columnNumber: 5
  }, this);
}
export {
  News as default,
  meta
};
//# sourceMappingURL=/build/routes/news-QOWHNMJB.js.map
