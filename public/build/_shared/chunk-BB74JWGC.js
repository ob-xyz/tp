import {
  Link,
  require_jsx_dev_runtime
} from "/build/_shared/chunk-I5TPZFEA.js";
import {
  __toESM
} from "/build/_shared/chunk-IU43IUTG.js";

// app/components/feed-topbar.tsx
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
function FeedTopbar({
  hidden = false,
  onSubscribe,
  showSubscribe = false,
  leftContent
}) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", { className: `feed-topbar${hidden ? " is-hidden" : ""}`, children: [
    leftContent ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "div",
      {
        className: "feed-topbar-left",
        style: { gridColumn: 1, justifySelf: "start", minWidth: 0 },
        children: leftContent
      },
      void 0,
      false,
      {
        fileName: "app/components/feed-topbar.tsx",
        lineNumber: 21,
        columnNumber: 9
      },
      this
    ) : null,
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { className: "feed-mark", to: "/", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "img",
      {
        src: "/img/tp3.png",
        alt: "thepoast",
        loading: "eager",
        decoding: "async"
      },
      void 0,
      false,
      {
        fileName: "app/components/feed-topbar.tsx",
        lineNumber: 30,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "app/components/feed-topbar.tsx",
      lineNumber: 29,
      columnNumber: 7
    }, this),
    showSubscribe && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "a",
      {
        className: "feed-subscribe",
        href: "#subscribe",
        onClick: onSubscribe,
        children: "Subscribe"
      },
      void 0,
      false,
      {
        fileName: "app/components/feed-topbar.tsx",
        lineNumber: 39,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/components/feed-topbar.tsx",
    lineNumber: 19,
    columnNumber: 5
  }, this);
}

export {
  FeedTopbar
};
//# sourceMappingURL=/build/_shared/chunk-BB74JWGC.js.map
