import {
  require_jsx_dev_runtime,
  require_react
} from "/build/_shared/chunk-FZOAUUQ7.js";
import {
  __toESM
} from "/build/_shared/chunk-IU43IUTG.js";

// app/components/media-kit.tsx
var import_react = __toESM(require_react());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var MEDIA_KIT = {
  // One-liner shown above the Book button in the bottom banner
  bannerLine: "27,400 subscribers",
  // Only add stats you can defend. A third stat like
  // { value: "X", label: "Clicks per issue" } is more credible than open rate.
  stats: [
    { value: "8,000", label: "daily readers" },
    { value: "27,400", label: "subscribers" },
    { value: "3.25%", label: "CTR" },
    { value: "16.5%", label: "CTOR" }
  ],
  // Who reads it, in one line. Leave empty to hide the line entirely.
  audience: "",
  placements: [
    {
      name: "Weekly campaign",
      price: "$600",
      note: "2 ads \xB7 1 week",
      savings: "",
      recommended: false
    },
    {
      name: "Monthly campaign",
      price: "$2,000",
      note: "8 ads \xB7 4 weeks",
      savings: "Save $400",
      recommended: true
    },
    {
      name: "Quarterly campaign",
      price: "$4,800",
      note: "24 ads \xB7 12 weeks",
      savings: "Save $2,400",
      recommended: false
    }
  ],
  // Where "Full media kit" goes (placeholder: point at your real media kit)
  fullKitHref: "/media-kit"
};
var FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
function MediaKit({ open, onClose, ctaLabel, onCta }) {
  const [render, setRender] = (0, import_react.useState)(false);
  const [shown, setShown] = (0, import_react.useState)(false);
  const sheetRef = (0, import_react.useRef)(null);
  const closeRef = (0, import_react.useRef)(null);
  const lastFocused = (0, import_react.useRef)(null);
  const drag = (0, import_react.useRef)({ startY: 0, dy: 0, active: false });
  (0, import_react.useEffect)(() => {
    if (open) {
      lastFocused.current = document.activeElement;
      setRender(true);
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    setShown(false);
    const t = window.setTimeout(() => {
      var _a, _b;
      setRender(false);
      (_b = (_a = lastFocused.current) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
    }, 320);
    return () => window.clearTimeout(t);
  }, [open]);
  (0, import_react.useEffect)(() => {
    var _a;
    if (!open)
      return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (_a = closeRef.current) == null ? void 0 : _a.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current)
        return;
      const items = Array.from(
        sheetRef.current.querySelectorAll(FOCUSABLE)
      );
      if (!items.length)
        return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  const onDown = (e) => {
    var _a;
    if (!window.matchMedia("(max-width: 640px)").matches)
      return;
    drag.current = { startY: e.clientY, dy: 0, active: true };
    e.currentTarget.setPointerCapture(e.pointerId);
    (_a = sheetRef.current) == null ? void 0 : _a.classList.add("is-dragging");
  };
  const onMove = (e) => {
    if (!drag.current.active || !sheetRef.current)
      return;
    const dy = Math.max(0, e.clientY - drag.current.startY);
    drag.current.dy = dy;
    sheetRef.current.style.transform = `translateY(${dy}px)`;
  };
  const onUp = () => {
    if (!drag.current.active || !sheetRef.current)
      return;
    drag.current.active = false;
    sheetRef.current.classList.remove("is-dragging");
    sheetRef.current.style.transform = "";
    if (drag.current.dy > 100)
      onClose();
  };
  if (!render)
    return null;
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: `mk${shown ? " is-open" : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mk-backdrop", onClick: onClose, "aria-hidden": "true" }, void 0, false, {
      fileName: "app/components/media-kit.tsx",
      lineNumber: 154,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "div",
      {
        ref: sheetRef,
        className: "mk-sheet",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "mk-title",
        children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "div",
            {
              className: "mk-head",
              onPointerDown: onDown,
              onPointerMove: onMove,
              onPointerUp: onUp,
              onPointerCancel: onUp,
              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-grabber", "aria-hidden": "true" }, void 0, false, {
                fileName: "app/components/media-kit.tsx",
                lineNumber: 170,
                columnNumber: 11
              }, this)
            },
            void 0,
            false,
            {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 163,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "button",
            {
              ref: closeRef,
              type: "button",
              className: "mk-close",
              "aria-label": "Close",
              onClick: onClose,
              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "svg",
                {
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "3",
                  strokeLinecap: "round",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M6 6l12 12M18 6L6 18" }, void 0, false, {
                    fileName: "app/components/media-kit.tsx",
                    lineNumber: 190,
                    columnNumber: 13
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "app/components/media-kit.tsx",
                  lineNumber: 180,
                  columnNumber: 11
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 173,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mk-body", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { id: "mk-title", className: "mk-title", children: "Find your next customers" }, void 0, false, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 195,
              columnNumber: 11
            }, this),
            MEDIA_KIT.audience && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "mk-lede", children: MEDIA_KIT.audience }, void 0, false, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 198,
              columnNumber: 34
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: `mk-stats is-${MEDIA_KIT.stats.length}`, children: MEDIA_KIT.stats.map((s) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mk-stat", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-stat-value", children: s.value }, void 0, false, {
                fileName: "app/components/media-kit.tsx",
                lineNumber: 203,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-stat-label", children: s.label }, void 0, false, {
                fileName: "app/components/media-kit.tsx",
                lineNumber: 204,
                columnNumber: 17
              }, this)
            ] }, s.label, true, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 202,
              columnNumber: 15
            }, this)) }, void 0, false, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 200,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-label", children: "Pricing" }, void 0, false, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 209,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { className: "mk-placements", children: MEDIA_KIT.placements.map((p) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { className: "mk-placement", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mk-placement-text", children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mk-placement-head", children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-placement-name", children: p.name }, void 0, false, {
                    fileName: "app/components/media-kit.tsx",
                    lineNumber: 215,
                    columnNumber: 21
                  }, this),
                  p.recommended && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-placement-badge", children: "Recommended" }, void 0, false, {
                    fileName: "app/components/media-kit.tsx",
                    lineNumber: 217,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "app/components/media-kit.tsx",
                  lineNumber: 214,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-placement-note", children: p.note }, void 0, false, {
                  fileName: "app/components/media-kit.tsx",
                  lineNumber: 220,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "app/components/media-kit.tsx",
                lineNumber: 213,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mk-placement-cost", children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-placement-price", children: p.price }, void 0, false, {
                  fileName: "app/components/media-kit.tsx",
                  lineNumber: 223,
                  columnNumber: 19
                }, this),
                p.savings && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "mk-placement-save", children: p.savings }, void 0, false, {
                  fileName: "app/components/media-kit.tsx",
                  lineNumber: 225,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "app/components/media-kit.tsx",
                lineNumber: 222,
                columnNumber: 17
              }, this)
            ] }, p.name, true, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 212,
              columnNumber: 15
            }, this)) }, void 0, false, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 210,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "button", className: "mk-cta", onClick: onCta, children: ctaLabel }, void 0, false, {
              fileName: "app/components/media-kit.tsx",
              lineNumber: 232,
              columnNumber: 11
            }, this)
          ] }, void 0, true, {
            fileName: "app/components/media-kit.tsx",
            lineNumber: 194,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "app/components/media-kit.tsx",
        lineNumber: 156,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/components/media-kit.tsx",
    lineNumber: 153,
    columnNumber: 5
  }, this);
}

export {
  MediaKit
};
//# sourceMappingURL=/build/_shared/chunk-D2L2S5EP.js.map
