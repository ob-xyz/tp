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

// app/routes/book.tsx
var import_react = __toESM(require_react());
var import_node = __toESM(require_node());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var COLUMN_WIDTH = 600;
var TOPBAR_HEIGHT = 64;
var COLUMN = {
  width: "100%",
  maxWidth: COLUMN_WIDTH,
  margin: "0 auto",
  boxSizing: "border-box"
};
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
function formatPrice(amount) {
  return `$${amount.toLocaleString("en-US")}`;
}
var meta = () => ({
  title: "Book a campaign",
  description: "Book your thepoast ad campaign.",
  "og:title": "Book a campaign",
  "og:description": "Book your thepoast ad campaign."
});
var links = () => [
  { rel: "stylesheet", href: custom_default }
];
function FieldError({ message }) {
  return message ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-error", role: "alert", children: message }, void 0, false, {
    fileName: "app/routes/book.tsx",
    lineNumber: 371,
    columnNumber: 3
  }, this) : null;
}
function BookPage() {
  var _a;
  const actionData = useActionData();
  const errors = (_a = actionData == null ? void 0 : actionData.fieldErrors) != null ? _a : {};
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const [company, setCompany] = (0, import_react.useState)("");
  const [email, setEmail] = (0, import_react.useState)("");
  const [packageId, setPackageId] = (0, import_react.useState)("Weekly");
  const [paymentMethod, setPaymentMethod] = (0, import_react.useState)("Credit Card");
  const [notes, setNotes] = (0, import_react.useState)("");
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "feed-page bk", style: { display: "block" }, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "header",
      {
        className: "feed-topbar",
        style: {
          ...COLUMN,
          position: "sticky",
          top: 0,
          left: "auto",
          right: "auto",
          transform: "none",
          zIndex: 100,
          height: TOPBAR_HEIGHT,
          paddingTop: 0,
          paddingBottom: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fff",
          borderLeft: "none",
          borderRight: "none"
        },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, { className: "feed-mark", to: "/", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", { src: "/img/tp3.png", alt: "thepoast", decoding: "async" }, void 0, false, {
          fileName: "app/routes/book.tsx",
          lineNumber: 412,
          columnNumber: 11
        }, this) }, void 0, false, {
          fileName: "app/routes/book.tsx",
          lineNumber: 411,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/routes/book.tsx",
        lineNumber: 390,
        columnNumber: 7
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      "main",
      {
        className: "feed-stream bk-main",
        style: {
          ...COLUMN,
          padding: "24px 16px",
          justifyContent: "flex-start"
        },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Form, { method: "post", className: "bk-card", style: { width: "100%", margin: 0, boxSizing: "border-box" }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "package", value: packageId }, void 0, false, {
            fileName: "app/routes/book.tsx",
            lineNumber: 425,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "hidden", name: "paymentMethod", value: paymentMethod }, void 0, false, {
            fileName: "app/routes/book.tsx",
            lineNumber: 426,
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
              fileName: "app/routes/book.tsx",
              lineNumber: 427,
              columnNumber: 11
            },
            this
          ),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-fields", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-group", children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-label", id: "bk-pkg-label", children: "Book Campaign" }, void 0, false, {
                fileName: "app/routes/book.tsx",
                lineNumber: 439,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-pkgs", role: "radiogroup", "aria-labelledby": "bk-pkg-label", children: PACKAGES.map((p) => {
                const active = p.id === packageId;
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
                        fileName: "app/routes/book.tsx",
                        lineNumber: 452,
                        columnNumber: 41
                      }, this),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-main", children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-name", children: p.label }, void 0, false, {
                          fileName: "app/routes/book.tsx",
                          lineNumber: 454,
                          columnNumber: 25
                        }, this),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-detail", children: p.detail }, void 0, false, {
                          fileName: "app/routes/book.tsx",
                          lineNumber: 455,
                          columnNumber: 25
                        }, this)
                      ] }, void 0, true, {
                        fileName: "app/routes/book.tsx",
                        lineNumber: 453,
                        columnNumber: 23
                      }, this),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-side", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "bk-pkg-price", children: formatPrice(p.price) }, void 0, false, {
                        fileName: "app/routes/book.tsx",
                        lineNumber: 458,
                        columnNumber: 25
                      }, this) }, void 0, false, {
                        fileName: "app/routes/book.tsx",
                        lineNumber: 457,
                        columnNumber: 23
                      }, this)
                    ]
                  },
                  p.id,
                  true,
                  {
                    fileName: "app/routes/book.tsx",
                    lineNumber: 444,
                    columnNumber: 21
                  },
                  this
                );
              }) }, void 0, false, {
                fileName: "app/routes/book.tsx",
                lineNumber: 440,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.package }, void 0, false, {
                fileName: "app/routes/book.tsx",
                lineNumber: 466,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/book.tsx",
              lineNumber: 438,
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
                      fileName: "app/routes/book.tsx",
                      lineNumber: 499,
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
                          fileName: "app/routes/book.tsx",
                          lineNumber: 501,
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
                  fileName: "app/routes/book.tsx",
                  lineNumber: 488,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.paymentMethod }, void 0, false, {
                fileName: "app/routes/book.tsx",
                lineNumber: 512,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/book.tsx",
              lineNumber: 487,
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
                  fileName: "app/routes/book.tsx",
                  lineNumber: 517,
                  columnNumber: 15
                },
                this
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.email }, void 0, false, {
                fileName: "app/routes/book.tsx",
                lineNumber: 529,
                columnNumber: 15
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/book.tsx",
              lineNumber: 516,
              columnNumber: 13
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/book.tsx",
            lineNumber: 436,
            columnNumber: 11
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-altcha", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AltchaWrapper, {}, void 0, false, {
            fileName: "app/routes/book.tsx",
            lineNumber: 547,
            columnNumber: 13
          }, this) }, void 0, false, {
            fileName: "app/routes/book.tsx",
            lineNumber: 546,
            columnNumber: 11
          }, this),
          errors.altcha && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: { marginBottom: "1.25rem" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldError, { message: errors.altcha }, void 0, false, {
            fileName: "app/routes/book.tsx",
            lineNumber: 551,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "app/routes/book.tsx",
            lineNumber: 550,
            columnNumber: 11
          }, this),
          (actionData == null ? void 0 : actionData.error) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "bk-alert", role: "alert", children: [
            actionData.error,
            actionData.debug && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", { children: actionData.debug }, void 0, false, {
              fileName: "app/routes/book.tsx",
              lineNumber: 558,
              columnNumber: 36
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/book.tsx",
            lineNumber: 556,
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
              fileName: "app/routes/book.tsx",
              lineNumber: 562,
              columnNumber: 11
            },
            this
          )
        ] }, void 0, true, {
          fileName: "app/routes/book.tsx",
          lineNumber: 424,
          columnNumber: 9
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/routes/book.tsx",
        lineNumber: 416,
        columnNumber: 7
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/routes/book.tsx",
    lineNumber: 389,
    columnNumber: 5
  }, this);
}
export {
  BookPage as default,
  links,
  meta
};
//# sourceMappingURL=/build/routes/book-WWSM2MLJ.js.map
