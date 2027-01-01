import {
  NavLink,
  require_jsx_dev_runtime
} from "/build/_shared/chunk-I5TPZFEA.js";
import {
  __toESM
} from "/build/_shared/chunk-IU43IUTG.js";

// app/components/feed-tabs.tsx
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var TABS = [
  { to: "/", label: "Feed" },
  { to: "/news", label: "News" }
];
function FeedTabs({ hidden = false, status }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "header",
    {
      className: `feed-topbar${hidden ? " is-hidden" : ""}${status ? " has-status" : ""}`,
      children: [
        status,
        TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          NavLink,
          {
            to: tab.to,
            end: true,
            prefetch: "intent",
            className: ({ isActive }) => `feed-tab${isActive ? " is-active" : ""}`,
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "feed-tab-label", children: tab.label }, void 0, false, {
              fileName: "app/components/feed-tabs.tsx",
              lineNumber: 31,
              columnNumber: 11
            }, this)
          },
          tab.to,
          false,
          {
            fileName: "app/components/feed-tabs.tsx",
            lineNumber: 24,
            columnNumber: 9
          },
          this
        ))
      ]
    },
    void 0,
    true,
    {
      fileName: "app/components/feed-tabs.tsx",
      lineNumber: 17,
      columnNumber: 5
    },
    this
  );
}

export {
  FeedTabs
};
//# sourceMappingURL=/build/_shared/chunk-2MQRIIJJ.js.map
