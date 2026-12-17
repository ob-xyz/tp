import {
  MediaKit
} from "/build/_shared/chunk-D2L2S5EP.js";
import {
  custom_default
} from "/build/_shared/chunk-UF6GVZKP.js";
import {
  NotFound
} from "/build/_shared/chunk-7RCH5O4H.js";
import {
  require_node
} from "/build/_shared/chunk-3K2JK6MY.js";
import {
  feed_embed_default
} from "/build/_shared/chunk-YXZUJTC2.js";
import "/build/_shared/chunk-JEI2726Q.js";
import {
  AltchaWrapper
} from "/build/_shared/chunk-4276AIGL.js";
import "/build/_shared/chunk-L2RKE2JW.js";
import {
  Form,
  Link,
  require_jsx_dev_runtime,
  require_react,
  useActionData,
  useCatch,
  useLoaderData,
  useNavigation,
  useSearchParams
} from "/build/_shared/chunk-FZOAUUQ7.js";
import {
  __toESM
} from "/build/_shared/chunk-IU43IUTG.js";

// app/routes/custom/$company.book.tsx
var import_react = __toESM(require_react());
var import_node = __toESM(require_node());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var BANNER_TRIGGER = 0.85;
var AD_CREDIT_AMOUNT = 300;
var MIN_SPEND_FOR_CREDIT = 300;
var STEPS = ["Preview", "Schedule", "Confirm"];
var CATEGORIES = ["Best Fit", "Technology", "Business"];
var PACKAGES = [
  {
    id: "Weekly",
    label: "Weekly campaign",
    detail: "2 ads \xB7 1 week",
    price: 600,
    weeks: 1,
    placements: 2,
    recommended: false
  },
  {
    id: "Monthly",
    label: "Monthly campaign",
    detail: "8 ads \xB7 4 weeks",
    price: 2e3,
    weeks: 4,
    placements: 8,
    recommended: true
  },
  {
    id: "Quarterly",
    label: "Quarterly campaign",
    detail: "24 ads \xB7 12 weeks",
    price: 4800,
    weeks: 12,
    placements: 24,
    recommended: false
  }
];
var MAX_WEEKS = Math.max(...PACKAGES.map((p) => p.weeks));
var PAYMENT_METHODS = ["Credit Card", "Insertion Order"];
var CREDIT_TERMS = [
  {
    q: "How does the $300 Ad Credit work?",
    a: "Your $300 Ad Credit is automatically applied at checkout to any campaign package of $300 or more\u2014bringing our Weekly campaign (2 ads) from $600 down to $100, Monthly from $2,000 down to $1,500, or Quarterly from $4,800 down to $4,300."
  },
  {
    q: "Is this a recurring discount?",
    a: "No. This is a one-time promotional credit applied to your initial campaign booking. Subsequent campaigns or renewals are billed at standard rates."
  },
  {
    q: "Who qualifies?",
    a: "New advertisers booking an eligible campaign of $300 or more. Limit one $300 Ad Credit per company; cannot be combined with other offers or redeemed for cash."
  },
  {
    q: "What's included?",
    a: "Full placement access across your selected campaign package (starting with 2 placements in the Weekly package). Choose Best Fit, Technology, or Business."
  },
  {
    q: "Any catches?",
    a: "Your start date is a target and depends on availability. Ads must follow our advertising guidelines, and we may adjust or end this offer at any time."
  }
];
function formatDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d)
    return value;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
}
function addDays(value, days) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d)
    return value;
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}
function formatPrice(amount) {
  return `$${amount.toLocaleString("en-US")}`;
}
function calculateCreditPricing(basePrice, hasCredit) {
  const eligible = hasCredit && basePrice >= MIN_SPEND_FOR_CREDIT;
  const creditApplied = eligible ? Math.min(basePrice, AD_CREDIT_AMOUNT) : 0;
  const totalPrice = Math.max(0, basePrice - creditApplied);
  return {
    subtotalPrice: basePrice,
    creditApplied,
    totalPrice
  };
}
var meta = ({ data }) => {
  if (!data) {
    return { title: "404 / thepoast", robots: "noindex" };
  }
  return {
    title: `Booking ad for ${data.companyName}`
  };
};
var links = () => [
  { rel: "stylesheet", href: custom_default },
  { rel: "preconnect", href: "https://img.thepoast.com" },
  { rel: "dns-prefetch", href: "https://img.thepoast.com" }
];
function CatchBoundary() {
  const caught = useCatch();
  if (caught.status === 404) {
    return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NotFound, {}, void 0, false, {
      fileName: "app/routes/custom/$company.book.tsx",
      lineNumber: 459,
      columnNumber: 12
    }, this);
  }
  throw new Error(`Unexpected response: ${caught.status}`);
}
function useReachedEndOfFeed() {
  const endRef = (0, import_react.useRef)(null);
  const [reached, setReached] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    const el = endRef.current;
    if (!el)
      return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      setReached(window.scrollY > 0 && top <= window.innerHeight * BANNER_TRIGGER);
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
function CalendarIcon() {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "svg",
    {
      className: "bk-date-icon",
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("rect", { x: "3", y: "4.5", width: "18", height: "16.5", rx: "3" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 524,
          columnNumber: 7
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M3 9.5h18M8 2.5v4M16 2.5v4" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 525,
          columnNumber: 7
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "app/routes/custom/$company.book.tsx",
      lineNumber: 512,
      columnNumber: 5
    },
    this
  );
}
function CheckIcon() {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "svg",
    {
      width: "14",
      height: "14",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "3",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M5 12.5l4.5 4.5L19 7.5" }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 543,
        columnNumber: 7
      }, this)
    },
    void 0,
    false,
    {
      fileName: "app/routes/custom/$company.book.tsx",
      lineNumber: 532,
      columnNumber: 5
    },
    this
  );
}
function Segmented({
  label,
  options,
  rawOptions,
  value,
  onChange,
  compact = false
}) {
  const lookupArray = rawOptions ? rawOptions : options;
  const index = Math.max(0, lookupArray.indexOf(value));
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: `bk-seg is-${options.length}${compact ? " is-compact" : ""}`,
      role: "group",
      "aria-label": label,
      style: { "--bk-i": index, "--bk-n": options.length },
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-seg-thumb", "aria-hidden": "true" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 573,
          columnNumber: 7
        }, this),
        options.map((option, i) => {
          const rawValue = rawOptions ? rawOptions[i] : option;
          const isActive = rawValue === value;
          return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "button",
            {
              type: "button",
              "aria-pressed": isActive,
              className: `bk-seg-btn${isActive ? " is-active" : ""}`,
              onClick: () => onChange(rawValue),
              children: option
            },
            option,
            false,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 578,
              columnNumber: 11
            },
            this
          );
        })
      ]
    },
    void 0,
    true,
    {
      fileName: "app/routes/custom/$company.book.tsx",
      lineNumber: 567,
      columnNumber: 5
    },
    this
  );
}
function AdvertiserBookPage() {
  var _a, _b;
  const { company, companyName } = useLoaderData();
  const actionData = useActionData();
  const errors = (_a = actionData == null ? void 0 : actionData.fieldErrors) != null ? _a : {};
  const { endRef, reached } = useReachedEndOfFeed();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const hasCredit = searchParams.get("credit") === String(AD_CREDIT_AMOUNT) || searchParams.get("free") === "1";
  const [step, setStep] = (0, import_react.useState)(hasCredit ? 2 : 1);
  const [startDate, setStartDate] = (0, import_react.useState)("");
  const [packageId, setPackageId] = (0, import_react.useState)(hasCredit ? "Weekly" : "Monthly");
  const [categories, setCategories] = (0, import_react.useState)(
    Array(MAX_WEEKS).fill("Best Fit")
  );
  const [customize, setCustomize] = (0, import_react.useState)(false);
  const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("Credit Card");
  const [notes, setNotes] = (0, import_react.useState)("");
  const [stepError, setStepError] = (0, import_react.useState)("");
  const [minDate, setMinDate] = (0, import_react.useState)("");
  const [isEditingCreative, setIsEditingCreative] = (0, import_react.useState)(false);
  const [kitOpen, setKitOpen] = (0, import_react.useState)(false);
  const isSubmitting = navigation.state === "submitting";
  (0, import_react.useEffect)(() => {
    const d = /* @__PURE__ */ new Date();
    const pad = (n) => String(n).padStart(2, "0");
    setMinDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, []);
  const openPicker = (input) => {
    try {
      input.showPicker();
    } catch {
    }
  };
  const goToReview = () => {
    if (!startDate) {
      setStepError("Please select a target start date before proceeding.");
      return;
    }
    if (minDate && startDate < minDate) {
      setStepError("Please choose a start date that isn't in the past.");
      return;
    }
    setStepError("");
    setStep(3);
  };
  const pkg = (_b = PACKAGES.find((p) => p.id === packageId)) != null ? _b : PACKAGES[0];
  const isMultiWeek = pkg.weeks > 1;
  const showWeekly = customize && isMultiWeek;
  const activeCategories = categories.slice(0, pkg.weeks);
  const { subtotalPrice, creditApplied, totalPrice } = calculateCreditPricing(
    pkg.price,
    hasCredit
  );
  const setAllCategories = (next) => setCategories(Array(MAX_WEEKS).fill(next));
  const setWeekCategory = (index, next) => setCategories((prev) => prev.map((c, i) => i === index ? next : c));
  const toggleCustomize = () => {
    if (customize)
      setAllCategories(categories[0]);
    setCustomize(!customize);
  };
  const handlePackageChange = (next) => {
    setPackageId(next);
    if (next === "Weekly") {
      setCustomize(false);
      setAllCategories(categories[0]);
    }
  };
  const summaryRows = [
    {
      label: "Campaign",
      value: pkg.id
    },
    {
      label: "Placements",
      value: `${pkg.placements} total`
    },
    {
      label: isMultiWeek ? "First Week" : "Target Date",
      value: startDate ? formatDate(startDate) : "Earliest Available"
    },
    ...isMultiWeek && startDate ? [
      {
        label: "Final Week",
        value: formatDate(addDays(startDate, (pkg.weeks - 1) * 7))
      }
    ] : [],
    { label: "Payment Method", value: paymentMethod },
    ...creditApplied > 0 ? [
      { label: "Subtotal", value: formatPrice(subtotalPrice) },
      {
        label: "Ad Credit",
        value: `-${formatPrice(creditApplied)}`,
        credit: true
      }
    ] : [],
    { label: "Total", value: formatPrice(totalPrice), total: true }
  ];
  const serverFieldMessages = Object.entries(errors).filter(([key, message]) => key !== "altcha" && message).map(([, message]) => message);
  const submitLabel = isSubmitting ? "Submitting..." : paymentMethod === "Insertion Order" ? "Lock In Insertion Order \u2192" : "Proceed with Credit Card \u2192";
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-page bk", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "header",
      {
        className: `feed-topbar${reached ? " is-hidden" : ""}`,
        style: { borderLeft: "none", borderRight: "none" },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { className: "feed-mark", to: "/", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", { src: "/img/tp3.png", alt: "thepoast", decoding: "async" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 738,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 737,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 733,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", { className: "feed-stream bk-main", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", { className: "bk-steps", "aria-label": "Progress", children: STEPS.map((label, i) => {
        const n = i + 1;
        const state = step === n ? "current" : step > n ? "done" : "todo";
        return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: [
          i > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "li",
            {
              className: `bk-step-line${step >= n ? " is-done" : ""}`,
              "aria-hidden": "true"
            },
            void 0,
            false,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 752,
              columnNumber: 17
            },
            this
          ),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "li",
            {
              className: `bk-step is-${state}`,
              "aria-current": state === "current" ? "step" : void 0,
              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "button",
                {
                  type: "button",
                  className: "bk-step-btn",
                  disabled: state !== "done",
                  onClick: () => setStep(n),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-step-dot", children: state === "done" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckIcon, {}, void 0, false, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 768,
                      columnNumber: 43
                    }, this) : n }, void 0, false, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 767,
                      columnNumber: 21
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-step-label", children: label }, void 0, false, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 770,
                      columnNumber: 21
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 761,
                  columnNumber: 19
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 757,
              columnNumber: 17
            },
            this
          )
        ] }, label, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 750,
          columnNumber: 15
        }, this);
      }) }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 745,
        columnNumber: 9
      }, this),
      step === 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-card", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", { className: "bk-label", style: { marginBottom: "0.5rem" }, children: "We'll run this ad" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 781,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-embed loaded bk-preview", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          feed_embed_default,
          {
            id: `${company}-ad-storyboard`,
            src: `/custom/${company}/storyboard`,
            title: `${companyName} Target Ad Unit`,
            interactive: true,
            bordered: false,
            fallbackHeight: 350
          },
          void 0,
          false,
          {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 784,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 783,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "button",
          {
            type: "button",
            className: "bk-btn bk-btn-primary bk-btn-block",
            onClick: () => setStep(2),
            children: "Looks Great \u2014 Select Send Date \u2192"
          },
          void 0,
          false,
          {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 794,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { textAlign: "center", marginBottom: "1.25rem" }, children: !isEditingCreative ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "button",
          {
            type: "button",
            onClick: () => setIsEditingCreative(true),
            className: "back-btn",
            children: "Want to book a different ad?"
          },
          void 0,
          false,
          {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 803,
            columnNumber: 13
          },
          this
        ) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { marginTop: "1rem", padding: "0.75rem", background: "#161616", borderRadius: "12px", border: "1px solid #2a2a2a", fontSize: "0.85rem", color: "#fafafa" }, children: "No problem! Add a link to the ad you want to run in the final step." }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 811,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 801,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 780,
        columnNumber: 9
      }, this),
      step === 2 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-card", children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-fields", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", id: "bk-pkg-label", children: "Campaign" }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 828,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-pkgs", role: "radiogroup", "aria-labelledby": "bk-pkg-label", children: PACKAGES.map((p) => {
                const active = p.id === packageId;
                const pkgPricing = calculateCreditPricing(p.price, hasCredit);
                return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "button",
                  {
                    type: "button",
                    role: "radio",
                    "aria-checked": active,
                    className: `bk-pkg${active ? " is-active" : ""}`,
                    onClick: () => handlePackageChange(p.id),
                    children: [
                      p.recommended && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-badge", children: "Recommended" }, void 0, false, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 842,
                        columnNumber: 43
                      }, this),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-main", children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-name", children: p.label }, void 0, false, {
                          fileName: "app/routes/custom/$company.book.tsx",
                          lineNumber: 844,
                          columnNumber: 27
                        }, this),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-detail", children: p.detail }, void 0, false, {
                          fileName: "app/routes/custom/$company.book.tsx",
                          lineNumber: 845,
                          columnNumber: 27
                        }, this)
                      ] }, void 0, true, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 843,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-side", children: pkgPricing.creditApplied > 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-price", children: [
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-orig", children: formatPrice(p.price) }, void 0, false, {
                            fileName: "app/routes/custom/$company.book.tsx",
                            lineNumber: 851,
                            columnNumber: 33
                          }, this),
                          " ",
                          formatPrice(pkgPricing.totalPrice)
                        ] }, void 0, true, {
                          fileName: "app/routes/custom/$company.book.tsx",
                          lineNumber: 850,
                          columnNumber: 31
                        }, this),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-save", children: [
                          formatPrice(pkgPricing.creditApplied),
                          " Ad Credit"
                        ] }, void 0, true, {
                          fileName: "app/routes/custom/$company.book.tsx",
                          lineNumber: 856,
                          columnNumber: 31
                        }, this)
                      ] }, void 0, true, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 849,
                        columnNumber: 27
                      }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-price", children: formatPrice(p.price) }, void 0, false, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 861,
                        columnNumber: 27
                      }, this) }, void 0, false, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 847,
                        columnNumber: 25
                      }, this)
                    ]
                  },
                  p.id,
                  true,
                  {
                    fileName: "app/routes/custom/$company.book.tsx",
                    lineNumber: 834,
                    columnNumber: 23
                  },
                  this
                );
              }) }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 829,
                columnNumber: 17
              }, this),
              creditApplied > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-hint bk-hint-credit", children: [
                formatPrice(creditApplied),
                " Ad Credit applied automatically."
              ] }, void 0, true, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 869,
                columnNumber: 17
              }, this),
              errors.package && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", children: errors.package }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 874,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 827,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", children: "Select Category" }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 880,
                columnNumber: 17
              }, this),
              !showWeekly ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Segmented,
                {
                  label: "Category",
                  options: CATEGORIES,
                  value: categories[0],
                  onChange: setAllCategories
                },
                void 0,
                false,
                {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 882,
                  columnNumber: 17
                },
                this
              ) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-weeks", children: activeCategories.map(
                (c, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-week", children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-week-label", children: [
                    "Week ",
                    i + 1,
                    startDate ? ` \xB7 ${formatDate(addDays(startDate, i * 7))}` : ""
                  ] }, void 0, true, {
                    fileName: "app/routes/custom/$company.book.tsx",
                    lineNumber: 892,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Segmented,
                    {
                      compact: true,
                      label: `Week ${i + 1} category`,
                      options: CATEGORIES,
                      value: c,
                      onChange: (next) => setWeekCategory(i, next)
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 896,
                      columnNumber: 25
                    },
                    this
                  )
                ] }, i, true, {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 891,
                  columnNumber: 19
                }, this)
              ) }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 889,
                columnNumber: 17
              }, this),
              isMultiWeek && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "button", className: "back-btn", onClick: toggleCustomize, children: showWeekly ? "Use one category for every week" : "Choose a category for each week" }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 909,
                columnNumber: 21
              }, this) }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 908,
                columnNumber: 17
              }, this),
              errors.categories && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", children: errors.categories }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 917,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 879,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", id: "bk-date-label", children: isMultiWeek ? "First Placement Date" : "Target Start Date" }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 923,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { className: "bk-date", children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `bk-date-text${startDate ? "" : " is-empty"}`, children: startDate ? formatDate(startDate) : "Select launch date" }, void 0, false, {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 928,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarIcon, {}, void 0, false, {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 931,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "input",
                  {
                    type: "date",
                    className: "bk-date-input",
                    "aria-labelledby": "bk-date-label",
                    value: startDate,
                    min: minDate || void 0,
                    onClick: (e) => openPicker(e.currentTarget),
                    onChange: (e) => {
                      setStartDate(e.target.value);
                      setStepError("");
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/routes/custom/$company.book.tsx",
                    lineNumber: 932,
                    columnNumber: 19
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 927,
                columnNumber: 17
              }, this),
              isMultiWeek && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-hint", children: "Your first week starts on this date (2 ads per week)." }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 947,
                columnNumber: 17
              }, this),
              (stepError || errors.startDate) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", children: stepError || errors.startDate }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 953,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 922,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", children: "Payment Method" }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 961,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Segmented,
                {
                  label: "Payment method",
                  options: PAYMENT_METHODS,
                  value: paymentMethod,
                  onChange: setPaymentMethod
                },
                void 0,
                false,
                {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 962,
                  columnNumber: 17
                },
                this
              )
            ] }, void 0, true, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 960,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 824,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-actions", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "button",
              {
                type: "button",
                className: "bk-btn bk-btn-secondary",
                onClick: () => setStep(1),
                children: "\u2190 Back"
              },
              void 0,
              false,
              {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 973,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "button",
              {
                type: "button",
                className: "bk-btn bk-btn-primary",
                onClick: goToReview,
                children: "Review Order \u2192"
              },
              void 0,
              false,
              {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 981,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 972,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 822,
          columnNumber: 11
        }, this),
        hasCredit && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", { className: "bk-terms", "aria-labelledby": "bk-terms-title", children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { className: "bk-label", id: "bk-terms-title", children: "$300 Ad Credit \xB7 Terms" }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 993,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", { className: "bk-terms-list", children: CREDIT_TERMS.map(
            (item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-terms-item", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", { children: item.q }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 999,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", { children: item.a }, void 0, false, {
                fileName: "app/routes/custom/$company.book.tsx",
                lineNumber: 1e3,
                columnNumber: 21
              }, this)
            ] }, item.q, true, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 998,
              columnNumber: 15
            }, this)
          ) }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 996,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-terms-foot", children: [
            "Full details in our ",
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/policies/terms", children: "terms" }, void 0, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 1005,
              columnNumber: 37
            }, this),
            "."
          ] }, void 0, true, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1004,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 992,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 821,
        columnNumber: 9
      }, this),
      step === 3 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "post", className: "bk-card", children: [
        (actionData == null ? void 0 : actionData.error) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-alert", role: "alert", children: [
          actionData.error,
          serverFieldMessages.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: serverFieldMessages.map(
            (message) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: message }, message, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 1021,
              columnNumber: 15
            }, this)
          ) }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1019,
            columnNumber: 13
          }, this),
          actionData.debug && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", { children: actionData.debug }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1025,
            columnNumber: 38
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1016,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "company", value: companyName }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1029,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "startDate", value: startDate }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1030,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "package", value: packageId }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1031,
          columnNumber: 13
        }, this),
        activeCategories.map(
          (c, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "categories", value: c }, i, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1033,
            columnNumber: 11
          }, this)
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "paymentMethod", value: paymentMethod }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1035,
          columnNumber: 13
        }, this),
        hasCredit && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "credit", value: String(AD_CREDIT_AMOUNT) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1037,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "input",
          {
            type: "text",
            name: "nonce",
            className: "hp-field",
            tabIndex: -1,
            autoComplete: "off",
            "aria-hidden": "true",
            style: { display: "none" }
          },
          void 0,
          false,
          {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1039,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { marginBottom: "1.5rem" }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", style: { marginBottom: "0.5rem", textAlign: "center" }, children: [
            "We'll run ",
            companyName,
            "'s Ad"
          ] }, void 0, true, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1051,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-embed loaded bk-preview", style: { maxHeight: "220px", overflow: "hidden", marginBottom: 0 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            feed_embed_default,
            {
              id: `${company}-ad-thumbnail`,
              src: `/custom/${company}/storyboard`,
              title: `${companyName} Target Ad Unit`,
              interactive: false,
              bordered: false,
              fallbackHeight: 220
            },
            void 0,
            false,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 1053,
              columnNumber: 17
            },
            this
          ) }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1052,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1050,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", { className: "bk-summary", children: summaryRows.map(
          (row) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "div",
            {
              className: `bk-row${row.total ? " is-total" : ""}${row.credit ? " is-credit" : ""}`,
              children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", { children: row.label }, void 0, false, {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 1072,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "dd",
                  {
                    style: row.total ? { fontSize: "1.35rem", fontWeight: 700 } : void 0,
                    children: row.value
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/routes/custom/$company.book.tsx",
                    lineNumber: 1073,
                    columnNumber: 19
                  },
                  this
                )
              ]
            },
            row.label,
            true,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 1066,
              columnNumber: 13
            },
            this
          )
        ) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1064,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", style: { marginBottom: "1.5rem" }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { className: "bk-label", htmlFor: "bk-notes", children: "Additional Notes (Optional)" }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 1087,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "textarea",
            {
              id: "bk-notes",
              name: "notes",
              className: "bk-textarea",
              rows: 3,
              placeholder: "Fix the ad copy, drop a UTM tracking link, or link a new ad",
              value: notes,
              onChange: (e) => setNotes(e.target.value)
            },
            void 0,
            false,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 1090,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1086,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-altcha", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AltchaWrapper, {}, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1102,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1101,
          columnNumber: 13
        }, this),
        errors.altcha && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", style: { marginBottom: "1.25rem" }, children: errors.altcha }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1105,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-actions", children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "button",
            {
              type: "button",
              className: "bk-btn bk-btn-secondary",
              onClick: () => setStep(2),
              children: "\u2190 Back"
            },
            void 0,
            false,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 1111,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            "button",
            {
              type: "submit",
              className: "bk-btn bk-btn-primary",
              disabled: isSubmitting,
              children: submitLabel
            },
            void 0,
            false,
            {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 1119,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1110,
          columnNumber: 13
        }, this),
        creditApplied > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-note", style: { margin: "0 0 1.25rem" }, children: [
          "Includes ",
          formatPrice(creditApplied),
          " one-time Ad Credit (",
          formatPrice(subtotalPrice),
          " \u2212 ",
          formatPrice(creditApplied),
          " = ",
          formatPrice(totalPrice),
          "). Subsequent campaigns are billed at standard rates."
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1129,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 1014,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { ref: endRef, className: "feed-end-marker", "aria-hidden": "true" }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 1137,
        columnNumber: 9
      }, this),
      step === 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: `/${company}`, className: "back-btn", style: { marginTop: "0" }, children: "\u2190 Back to Sample" }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 1140,
        columnNumber: 13
      }, this) }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 1139,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/custom/$company.book.tsx",
      lineNumber: 742,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", { className: "feed-footer", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-footer-links", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/about", children: "about" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1149,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/archive", children: "archive" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1150,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/submit-post", children: "submit post" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1151,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/policies/privacy", children: "privacy" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1152,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/policies/terms", children: "terms" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1153,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/book", children: "advertise" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1154,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/manager", children: "ads manager" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 1155,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 1148,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "feed-copyright", children: "thepoast \xA9 2026" }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 1157,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/custom/$company.book.tsx",
      lineNumber: 1147,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      MediaKit,
      {
        open: kitOpen,
        onClose: () => setKitOpen(false),
        ctaLabel: "Continue booking",
        onCta: () => setKitOpen(false)
      },
      void 0,
      false,
      {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 1160,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/routes/custom/$company.book.tsx",
    lineNumber: 731,
    columnNumber: 5
  }, this);
}
export {
  CatchBoundary,
  AdvertiserBookPage as default,
  links,
  meta
};
//# sourceMappingURL=/build/routes/custom/$company.book-PXGYQC4L.js.map
