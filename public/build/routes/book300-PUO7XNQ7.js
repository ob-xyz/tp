import {
  custom_default
} from "/build/_shared/chunk-JCV5XEYT.js";
import {
  require_node
} from "/build/_shared/chunk-3K2JK6MY.js";
import {
  AltchaWrapper
} from "/build/_shared/chunk-6P5TTDZL.js";
import {
  Form,
  Link,
  require_jsx_dev_runtime,
  require_react,
  useActionData,
  useNavigation
} from "/build/_shared/chunk-I5TPZFEA.js";
import {
  __toESM
} from "/build/_shared/chunk-IU43IUTG.js";

// app/routes/book300.tsx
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
    placements: 2,
    recommended: false
  },
  {
    id: "Monthly",
    label: "Monthly campaign",
    detail: "8 ads \xB7 4 weeks",
    price: 2e3,
    placements: 8,
    recommended: true
  }
];
var PAYMENT_METHODS = ["Credit Card", "Insertion Order"];
var CREDIT_TERMS = [
  {
    q: "How does the $300 Ad Credit work?",
    a: "Your $300 Ad Credit is automatically applied to your booking, bringing our Weekly campaign (2 ads) from $600 down to $300, or Monthly (8 ads) from $2,000 down to $1,700."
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
    a: "Run dates depend on availability and are confirmed after you submit. Ads must follow our advertising guidelines, and we may adjust or end this offer at any time."
  }
];
function formatPrice(amount) {
  return `$${amount.toLocaleString("en-US")}`;
}
function calculateCreditPricing(basePrice) {
  const creditApplied = basePrice >= MIN_SPEND_FOR_CREDIT ? Math.min(basePrice, AD_CREDIT_AMOUNT) : 0;
  return {
    subtotalPrice: basePrice,
    creditApplied,
    totalPrice: basePrice - creditApplied
  };
}
var meta = () => ({
  title: "Book a campaign",
  description: "Book your thepoast ad campaign with a $300 Ad Credit.",
  "og:title": "Book a campaign",
  "og:description": "Book your thepoast ad campaign with a $300 Ad Credit."
});
var links = () => [
  { rel: "stylesheet", href: custom_default }
];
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
    check();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame)
        cancelAnimationFrame(frame);
    };
  }, []);
  return { endRef, reached };
}
function FieldError({ message }) {
  return message ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", children: message }, void 0, false, {
    fileName: "app/routes/book300.tsx",
    lineNumber: 434,
    columnNumber: 3
  }, this) : null;
}
function BookPage() {
  var _a, _b;
  const actionData = useActionData();
  const errors = (_a = actionData == null ? void 0 : actionData.fieldErrors) != null ? _a : {};
  const { endRef, reached } = useReachedEndOfFeed();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const [company, setCompany] = (0, import_react.useState)("");
  const [email, setEmail] = (0, import_react.useState)("");
  const [packageId, setPackageId] = (0, import_react.useState)("Weekly");
  const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("Credit Card");
  const [notes, setNotes] = (0, import_react.useState)("");
  const pkg = (_b = PACKAGES.find((p) => p.id === packageId)) != null ? _b : PACKAGES[0];
  const { subtotalPrice, creditApplied, totalPrice } = calculateCreditPricing(
    pkg.price
  );
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-page bk", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "header",
      {
        className: `feed-topbar${reached ? " is-hidden" : ""}`,
        style: { borderLeft: "none", borderRight: "none" },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { className: "feed-mark", to: "/", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", { src: "/img/tp3.png", alt: "thepoast", decoding: "async" }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 463,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 462,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/routes/book300.tsx",
        lineNumber: 458,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", { className: "feed-stream bk-main", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "post", className: "bk-card", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "package", value: packageId }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 469,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "paymentMethod", value: paymentMethod }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 470,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "input",
          {
            type: "text",
            name: "nonce",
            tabIndex: -1,
            autoComplete: "off",
            "aria-hidden": "true",
            style: { display: "none" }
          },
          void 0,
          false,
          {
            fileName: "app/routes/book300.tsx",
            lineNumber: 471,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-fields", children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", id: "bk-pkg-label", children: "Book Campaign" }, void 0, false, {
              fileName: "app/routes/book300.tsx",
              lineNumber: 483,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-pkgs", role: "radiogroup", "aria-labelledby": "bk-pkg-label", children: PACKAGES.map((p) => {
              const active = p.id === packageId;
              const pricing = calculateCreditPricing(p.price);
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
                      fileName: "app/routes/book300.tsx",
                      lineNumber: 497,
                      columnNumber: 41
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-main", children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-name", children: p.label }, void 0, false, {
                        fileName: "app/routes/book300.tsx",
                        lineNumber: 499,
                        columnNumber: 25
                      }, this),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-detail", children: p.detail }, void 0, false, {
                        fileName: "app/routes/book300.tsx",
                        lineNumber: 500,
                        columnNumber: 25
                      }, this)
                    ] }, void 0, true, {
                      fileName: "app/routes/book300.tsx",
                      lineNumber: 498,
                      columnNumber: 23
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-side", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-price", children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-orig", children: formatPrice(p.price) }, void 0, false, {
                        fileName: "app/routes/book300.tsx",
                        lineNumber: 504,
                        columnNumber: 27
                      }, this),
                      " ",
                      formatPrice(pricing.totalPrice)
                    ] }, void 0, true, {
                      fileName: "app/routes/book300.tsx",
                      lineNumber: 503,
                      columnNumber: 25
                    }, this) }, void 0, false, {
                      fileName: "app/routes/book300.tsx",
                      lineNumber: 502,
                      columnNumber: 23
                    }, this)
                  ]
                },
                p.id,
                true,
                {
                  fileName: "app/routes/book300.tsx",
                  lineNumber: 489,
                  columnNumber: 21
                },
                this
              );
            }) }, void 0, false, {
              fileName: "app/routes/book300.tsx",
              lineNumber: 484,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.package }, void 0, false, {
              fileName: "app/routes/book300.tsx",
              lineNumber: 515,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/book300.tsx",
            lineNumber: 482,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "bk-seg is-2",
                role: "group",
                "aria-label": "Payment method",
                style: {
                  "--bk-i": PAYMENT_METHODS.indexOf(paymentMethod),
                  "--bk-n": PAYMENT_METHODS.length
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-seg-thumb", "aria-hidden": "true" }, void 0, false, {
                    fileName: "app/routes/book300.tsx",
                    lineNumber: 548,
                    columnNumber: 17
                  }, this),
                  PAYMENT_METHODS.map(
                    (method) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      "button",
                      {
                        type: "button",
                        "aria-pressed": method === paymentMethod,
                        className: `bk-seg-btn${method === paymentMethod ? " is-active" : ""}`,
                        onClick: () => setPaymentMethod(method),
                        children: method
                      },
                      method,
                      false,
                      {
                        fileName: "app/routes/book300.tsx",
                        lineNumber: 550,
                        columnNumber: 17
                      },
                      this
                    )
                  )
                ]
              },
              void 0,
              true,
              {
                fileName: "app/routes/book300.tsx",
                lineNumber: 537,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.paymentMethod }, void 0, false, {
              fileName: "app/routes/book300.tsx",
              lineNumber: 561,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/book300.tsx",
            lineNumber: 536,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "input",
              {
                id: "bk-email",
                name: "email",
                type: "email",
                className: "bk-input",
                autoComplete: "email",
                placeholder: "Business Email *",
                maxLength: 254,
                required: true,
                value: email,
                onChange: (e) => setEmail(e.target.value)
              },
              void 0,
              false,
              {
                fileName: "app/routes/book300.tsx",
                lineNumber: 566,
                columnNumber: 15
              },
              this
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.email }, void 0, false, {
              fileName: "app/routes/book300.tsx",
              lineNumber: 578,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/book300.tsx",
            lineNumber: 565,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 480,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-altcha", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AltchaWrapper, {}, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 596,
          columnNumber: 13
        }, this) }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 595,
          columnNumber: 11
        }, this),
        errors.altcha && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { marginBottom: "1.25rem" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.altcha }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 600,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 599,
          columnNumber: 11
        }, this),
        (actionData == null ? void 0 : actionData.error) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-alert", role: "alert", children: [
          actionData.error,
          actionData.debug && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", { children: actionData.debug }, void 0, false, {
            fileName: "app/routes/book300.tsx",
            lineNumber: 607,
            columnNumber: 36
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 605,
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
            fileName: "app/routes/book300.tsx",
            lineNumber: 611,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-note", style: { margin: "1rem 0 0" }, children: [
          "Includes ",
          formatPrice(creditApplied),
          " ad credit. Subsequent campaigns billed at our standard rate."
        ] }, void 0, true, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 619,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/book300.tsx",
        lineNumber: 468,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", { className: "bk-terms", "aria-labelledby": "bk-terms-title", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { className: "bk-label", id: "bk-terms-title", children: "Ad Credit \xB7 Terms" }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 625,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", { className: "bk-terms-list", children: CREDIT_TERMS.map(
          (item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-terms-item", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", { children: item.q }, void 0, false, {
              fileName: "app/routes/book300.tsx",
              lineNumber: 629,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", { children: item.a }, void 0, false, {
              fileName: "app/routes/book300.tsx",
              lineNumber: 630,
              columnNumber: 17
            }, this)
          ] }, item.q, true, {
            fileName: "app/routes/book300.tsx",
            lineNumber: 628,
            columnNumber: 13
          }, this)
        ) }, void 0, false, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 626,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { className: "bk-terms-foot", children: [
          "Full details in our ",
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { to: "/policies/terms", children: "terms" }, void 0, false, {
            fileName: "app/routes/book300.tsx",
            lineNumber: 635,
            columnNumber: 33
          }, this),
          "."
        ] }, void 0, true, {
          fileName: "app/routes/book300.tsx",
          lineNumber: 634,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/book300.tsx",
        lineNumber: 624,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { ref: endRef, className: "feed-end-marker", "aria-hidden": "true" }, void 0, false, {
        fileName: "app/routes/book300.tsx",
        lineNumber: 639,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/book300.tsx",
      lineNumber: 467,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/book300.tsx",
    lineNumber: 457,
    columnNumber: 5
  }, this);
}
export {
  BookPage as default,
  links,
  meta
};
//# sourceMappingURL=/build/routes/book300-PUO7XNQ7.js.map
