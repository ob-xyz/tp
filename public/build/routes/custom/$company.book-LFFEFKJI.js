import {
  MediaKit
} from "/build/_shared/chunk-MXO2ZVMA.js";
import "/build/_shared/chunk-HHUA42SE.js";
import {
  custom_default
} from "/build/_shared/chunk-JCV5XEYT.js";
import {
  NotFound
} from "/build/_shared/chunk-TET6K7V6.js";
import "/build/_shared/chunk-2MQRIIJJ.js";
import {
  require_node
} from "/build/_shared/chunk-3K2JK6MY.js";
import "/build/_shared/chunk-RRRMNQED.js";
import "/build/_shared/chunk-EHC6F4S6.js";
import "/build/_shared/chunk-TOF5G7QT.js";
import {
  AltchaWrapper
} from "/build/_shared/chunk-6P5TTDZL.js";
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
} from "/build/_shared/chunk-I5TPZFEA.js";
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
var PAYMENT_METHODS = ["Credit Card", "Insertion Order"];
var CREDIT_TERMS = [
  {
    q: "How does the $300 Ad Credit work?",
    a: "Your $300 Ad Credit is automatically applied at checkout to any campaign package of $300 or more\u2014bringing our Weekly campaign (2 ads) from $600 down to $300, Monthly from $2,000 down to $1,700, or Quarterly from $4,800 down to $4,500."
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
    a: "Full placement access across your selected campaign package (starting with 2 placements in the Weekly package)."
  },
  {
    q: "Any catches?",
    a: "Scheduling depends on availability. Ads must follow our advertising guidelines, and we may adjust or end this offer at any time."
  }
];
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
      lineNumber: 409,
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
          lineNumber: 485,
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
              lineNumber: 490,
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
      lineNumber: 479,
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
  const [packageId, setPackageId] = (0, import_react.useState)(hasCredit ? "Weekly" : "Monthly");
  const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("Credit Card");
  const [notes, setNotes] = (0, import_react.useState)("");
  const [kitOpen, setKitOpen] = (0, import_react.useState)(false);
  const isSubmitting = navigation.state === "submitting";
  const pkg = (_b = PACKAGES.find((p) => p.id === packageId)) != null ? _b : PACKAGES[0];
  const { subtotalPrice, creditApplied, totalPrice } = calculateCreditPricing(
    pkg.price,
    hasCredit
  );
  const serverFieldMessages = Object.entries(errors).filter(([key, message]) => key !== "altcha" && message).map(([, message]) => message);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-page bk", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "header",
      {
        className: `feed-topbar${reached ? " is-hidden" : ""}`,
        style: { borderLeft: "none", borderRight: "none" },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { className: "feed-mark", to: "/", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", { src: "/img/tp3.png", alt: "thepoast", decoding: "async" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 548,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 547,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 543,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", { className: "feed-stream bk-main", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "post", className: "bk-card", children: [
        (actionData == null ? void 0 : actionData.error) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-alert", role: "alert", children: [
          actionData.error,
          serverFieldMessages.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: serverFieldMessages.map(
            (message) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: message }, message, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 561,
              columnNumber: 15
            }, this)
          ) }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 559,
            columnNumber: 13
          }, this),
          actionData.debug && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", { children: actionData.debug }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 565,
            columnNumber: 38
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 556,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "company", value: companyName }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 569,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "package", value: packageId }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 570,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "paymentMethod", value: paymentMethod }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 571,
          columnNumber: 13
        }, this),
        hasCredit && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "credit", value: String(AD_CREDIT_AMOUNT) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 573,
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
            lineNumber: 575,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-fields", children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", id: "bk-pkg-label", children: "Book Campaign" }, void 0, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 589,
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
                  onClick: () => setPackageId(p.id),
                  children: [
                    p.recommended && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-badge", children: "Recommended" }, void 0, false, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 603,
                      columnNumber: 43
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-main", children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-name", children: p.label }, void 0, false, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 605,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-detail", children: p.detail }, void 0, false, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 606,
                        columnNumber: 27
                      }, this)
                    ] }, void 0, true, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 604,
                      columnNumber: 25
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-side", children: pkgPricing.creditApplied > 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-price", children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-orig", children: formatPrice(p.price) }, void 0, false, {
                        fileName: "app/routes/custom/$company.book.tsx",
                        lineNumber: 612,
                        columnNumber: 33
                      }, this),
                      " ",
                      formatPrice(pkgPricing.totalPrice)
                    ] }, void 0, true, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 611,
                      columnNumber: 31
                    }, this) }, void 0, false, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 610,
                      columnNumber: 25
                    }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-price", children: formatPrice(p.price) }, void 0, false, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 622,
                      columnNumber: 25
                    }, this) }, void 0, false, {
                      fileName: "app/routes/custom/$company.book.tsx",
                      lineNumber: 608,
                      columnNumber: 25
                    }, this)
                  ]
                },
                p.id,
                true,
                {
                  fileName: "app/routes/custom/$company.book.tsx",
                  lineNumber: 595,
                  columnNumber: 21
                },
                this
              );
            }) }, void 0, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 590,
              columnNumber: 17
            }, this),
            errors.package && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", children: errors.package }, void 0, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 630,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 588,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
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
              lineNumber: 636,
              columnNumber: 17
            },
            this
          ) }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 635,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 585,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-altcha", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AltchaWrapper, {}, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 663,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 662,
          columnNumber: 13
        }, this),
        errors.altcha && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", style: { marginBottom: "1.25rem" }, children: errors.altcha }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 666,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "button",
          {
            type: "submit",
            className: "bk-btn bk-btn-primary bk-btn-block",
            disabled: isSubmitting,
            children: isSubmitting ? "Submitting..." : "Submit"
          },
          void 0,
          false,
          {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 671,
            columnNumber: 13
          },
          this
        ),
        creditApplied > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-note", style: { margin: "0.75rem 0 0" }, children: [
          "Includes ",
          formatPrice(creditApplied),
          " one-time Ad Credit (",
          formatPrice(subtotalPrice),
          " \u2212 ",
          formatPrice(creditApplied),
          " = ",
          formatPrice(totalPrice),
          "). Subsequent campaigns are billed at our standard rate."
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 680,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 554,
        columnNumber: 9
      }, this),
      hasCredit && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", { className: "bk-terms", "aria-labelledby": "bk-terms-title", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { className: "bk-label", id: "bk-terms-title", children: "Ad Credit \xB7 Terms" }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 688,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", { className: "bk-terms-list", children: CREDIT_TERMS.map(
          (item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-terms-item", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", { children: item.q }, void 0, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 694,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", { children: item.a }, void 0, false, {
              fileName: "app/routes/custom/$company.book.tsx",
              lineNumber: 695,
              columnNumber: 19
            }, this)
          ] }, item.q, true, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 693,
            columnNumber: 13
          }, this)
        ) }, void 0, false, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 691,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-terms-foot", children: [
          "Full details in our ",
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/policies/terms", children: "terms" }, void 0, false, {
            fileName: "app/routes/custom/$company.book.tsx",
            lineNumber: 700,
            columnNumber: 35
          }, this),
          "."
        ] }, void 0, true, {
          fileName: "app/routes/custom/$company.book.tsx",
          lineNumber: 699,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 687,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { ref: endRef, className: "feed-end-marker", "aria-hidden": "true" }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 705,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: `/${company}`, className: "back-btn", style: { marginTop: "0" }, children: "\u2190 Back to Sample" }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 707,
        columnNumber: 11
      }, this) }, void 0, false, {
        fileName: "app/routes/custom/$company.book.tsx",
        lineNumber: 706,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/custom/$company.book.tsx",
      lineNumber: 552,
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
        lineNumber: 712,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/routes/custom/$company.book.tsx",
    lineNumber: 541,
    columnNumber: 5
  }, this);
}
export {
  CatchBoundary,
  AdvertiserBookPage as default,
  links,
  meta
};
//# sourceMappingURL=/build/routes/custom/$company.book-LFFEFKJI.js.map
