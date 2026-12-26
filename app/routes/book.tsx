import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Link, useActionData, Form, useNavigation } from "@remix-run/react";
import { json, redirect } from "@remix-run/node";
import type {
  ActionFunctionArgs,
  HeadersFunction,
  LinksFunction,
  MetaFunction,
} from "@remix-run/node";

import Altcha from "~/components/altcha";
import bookStyles from "../style/scss/custom/custom.css";

const BANNER_TRIGGER = 0.85;
const AD_CREDIT_AMOUNT = 300;
const MIN_SPEND_FOR_CREDIT = 300;
// Set to true to reject Gmail, Yahoo and other free inboxes
const REQUIRE_BUSINESS_DOMAIN = false;
const FREE_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "icloud.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
];

// Campaign packages. Prices are authoritative on the server (see action()).
const PACKAGES = [
  {
    id: "Weekly",
    label: "Weekly campaign",
    detail: "2 ads · 1 week",
    price: 600,
    placements: 2,
    recommended: false,
  },
  {
    id: "Monthly",
    label: "Monthly campaign",
    detail: "8 ads · 4 weeks",
    price: 2000,
    placements: 8,
    recommended: true,
  },
] as const;
const PAYMENT_METHODS = ["Credit Card", "Insertion Order"] as const;

const CREDIT_TERMS: { q: string; a: string }[] = [
  {
    q: "How does the $300 Ad Credit work?",
    a: "Your $300 Ad Credit is automatically applied to your booking, bringing our Weekly campaign (2 ads) from $600 down to $300, or Monthly (8 ads) from $2,000 down to $1,700.",
  },
  {
    q: "Is this a recurring discount?",
    a: "No. This is a one-time promotional credit applied to your initial campaign booking. Subsequent campaigns or renewals are billed at standard rates.",
  },
  {
    q: "Who qualifies?",
    a: "New advertisers booking an eligible campaign of $300 or more. Limit one $300 Ad Credit per company; cannot be combined with other offers or redeemed for cash.",
  },
  {
    q: "What's included?",
    a: "Full placement access across your selected campaign package (starting with 2 placements in the Weekly package).",
  },
  {
    q: "Any catches?",
    a: "Run dates depend on availability and are confirmed after you submit. Ads must follow our advertising guidelines, and we may adjust or end this offer at any time.",
  },
];

type PackageId = (typeof PACKAGES)[number]["id"];
type PaymentMethod = (typeof PAYMENT_METHODS)[number];

type FieldName =
  | "company"
  | "email"
  | "package"
  | "paymentMethod"
  | "altcha";

type ActionData = {
  error?: string;
  debug?: string;
  fieldErrors?: Partial<Record<FieldName, string>>;
};

type CampaignLead = {
  company: string;
  email: string;
  package: string;
  placementCount: number;
  subtotalPrice: number;
  creditApplied: number;
  totalPrice: number;
  paymentMethod: string;
  notes: string;
};

const str = (value: FormDataEntryValue | null, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

function calculateCreditPricing(basePrice: number) {
  const creditApplied =
    basePrice >= MIN_SPEND_FOR_CREDIT
      ? Math.min(basePrice, AD_CREDIT_AMOUNT)
      : 0;

  return {
    subtotalPrice: basePrice,
    creditApplied,
    totalPrice: basePrice - creditApplied,
  };
}

function listmonkConfig() {
  const baseUrl = (
    process.env.LISTMONK_URL || "https://app.thepoast.com"
  ).replace(/\/+$/, "");
  const apiUser = process.env.LISTMONK_API_USER || process.env.LISTMONK_USERNAME;
  const apiToken = process.env.LISTMONK_API_TOKEN || process.env.LISTMONK_TOKEN;
  const listId = Number(process.env.LISTMONK_ADVERTISER_LIST_ID || 31);

  const missing: string[] = [];
  if (!apiUser) missing.push("LISTMONK_USERNAME");
  if (!apiToken) missing.push("LISTMONK_TOKEN");
  if (!Number.isInteger(listId) || listId < 1) {
    missing.push("LISTMONK_ADVERTISER_LIST_ID");
  }
  if (missing.length) {
    throw new Error(`Missing or invalid env vars: ${missing.join(", ")}`);
  }

  return { baseUrl, apiUser: apiUser as string, apiToken: apiToken as string, listId };
}

async function listmonk(path: string, init: RequestInit = {}) {
  const { baseUrl, apiUser, apiToken } = listmonkConfig();
  return fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `token ${apiUser}:${apiToken}`,
      ...(init.headers || {}),
    },
  });
}

function explainListmonkFailure(step: string, status: number, body: string) {
  let hint = "";
  if (status === 401) hint = "Listmonk rejected credentials.";
  else if (status === 403) hint = "API user lacks permission.";
  else if (status === 404) hint = "Listmonk URL/path not found.";
  else if (status === 400) hint = "Listmonk rejected data. Check list ID.";
  return `Listmonk ${step} failed (HTTP ${status}). ${hint} Response: ${body.slice(0, 300)}`;
}

// One lead record per contact email. We use a thepoast alias as the record's
// address (the real one is stored in attribs.contact_email), so this public
// form can never edit an existing newsletter subscriber.
function leadAddress(email: string): string {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash * 31 + email.charCodeAt(i)) >>> 0;
  }
  const slug = email.replace(/[^a-z0-9]+/g, "-").slice(0, 40);
  return `campaign+${slug}-${hash.toString(36)}@thepoast.com`;
}

async function saveCampaignBooking(lead: CampaignLead) {
  const { listId } = listmonkConfig();
  const now = new Date().toISOString();

  const details = {
    company: lead.company,
    contact_email: lead.email,
    start_date: "TBD",
    package: lead.package,
    placement_count: lead.placementCount,
    subtotal_price: lead.subtotalPrice,
    credit_applied: lead.creditApplied,
    total_price: lead.totalPrice,
    payment_method: lead.paymentMethod,
    notes: lead.notes,
  };
  const bookingRequest = { submitted_at: now, ...details };

  const attribs = {
    subscriber_type: "advertiser",
    source: "book-page",
    ...details,
    last_submitted_at: now,
    ad_requests: [bookingRequest],
  };

  const email = leadAddress(lead.email);
  const name = `${lead.company || lead.email} Campaign Lead`;

  const createRes = await listmonk("/api/subscribers", {
    method: "POST",
    body: JSON.stringify({
      email,
      name,
      status: "enabled",
      lists: [listId],
      preconfirm_subscriptions: true,
      attribs,
    }),
  });

  if (createRes.ok) return;

  if (createRes.status !== 409) {
    throw new Error(
      explainListmonkFailure("create", createRes.status, await createRes.text())
    );
  }

  const query = `subscribers.email = '${email.replace(/'/g, "''")}'`;
  const findRes = await listmonk(
    `/api/subscribers?per_page=1&query=${encodeURIComponent(query)}`
  );
  if (!findRes.ok) {
    throw new Error(
      explainListmonkFailure("lookup", findRes.status, await findRes.text())
    );
  }
  const found = await findRes.json();
  const existing = found?.data?.results?.[0];
  if (!existing) {
    throw new Error("Listmonk said the email exists but lookup returned nothing");
  }

  const existingAttribs = existing.attribs ?? {};
  const history = Array.isArray(existingAttribs.ad_requests)
    ? existingAttribs.ad_requests
    : [];

  const listIds = Array.from(
    new Set<number>([
      ...((existing.lists ?? []) as { id: number }[]).map((l) => l.id),
      listId,
    ])
  );

  const updateRes = await listmonk(`/api/subscribers/${existing.id}`, {
    method: "PUT",
    body: JSON.stringify({
      email: existing.email,
      name,
      status: existing.status,
      lists: listIds,
      preconfirm_subscriptions: true,
      attribs: {
        ...existingAttribs,
        ...attribs,
        ad_requests: [...history, bookingRequest].slice(-20),
      },
    }),
  });

  if (!updateRes.ok) {
    throw new Error(
      explainListmonkFailure("update", updateRes.status, await updateRes.text())
    );
  }
}

// Checks an ALTCHA proof-of-work solution (v1 payload format).
async function verifyAltcha(payload: string, key: string): Promise<boolean> {
  const { createHash, createHmac } = await import("node:crypto");
  try {
    const data = JSON.parse(Buffer.from(payload, "base64").toString("utf8"));
    const algorithm = ({
      "SHA-1": "sha1",
      "SHA-256": "sha256",
      "SHA-512": "sha512",
    } as Record<string, string>)[data.algorithm];
    if (!algorithm) return false;

    const expires = new URLSearchParams(String(data.salt).split("?")[1]).get("expires");
    if (expires && Number(expires) * 1000 < Date.now()) return false;

    const challenge = createHash(algorithm)
      .update(`${data.salt}${data.number}`)
      .digest("hex");
    const signature = createHmac(algorithm, key).update(challenge).digest("hex");

    return data.challenge === challenge && data.signature === signature;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Route exports                                                       */
/* ------------------------------------------------------------------ */

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();

  // Honeypot
  if (str(formData.get("nonce"), 200)) {
    return redirect("/thank-you");
  }

  const company = str(formData.get("company"), 200);
  const email = str(formData.get("email"), 254).toLowerCase();
  const packageId = str(formData.get("package"), 50);
  const paymentMethod = str(formData.get("paymentMethod"), 50);
  const notes = str(formData.get("notes"), 5000);
  const altcha = str(formData.get("altcha"), 20000);

  const fieldErrors: ActionData["fieldErrors"] = {};

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    fieldErrors.email = "Please enter a valid business email.";
  } else if (
    REQUIRE_BUSINESS_DOMAIN &&
    FREE_DOMAINS.includes(email.split("@")[1])
  ) {
    fieldErrors.email = "Please use your company email address.";
  }

  const pkg = PACKAGES.find((p) => p.id === packageId);
  if (!pkg) fieldErrors.package = "Please select a campaign.";

  if (!(PAYMENT_METHODS as readonly string[]).includes(paymentMethod)) {
    fieldErrors.paymentMethod = "Please select a payment method.";
  }

  if (process.env.ALTCHA_REQUIRED !== "false" && !altcha) {
    fieldErrors.altcha = "Please complete the verification check.";
  } else if (
    process.env.ALTCHA_REQUIRED !== "false" &&
    process.env.ALTCHA_HMAC_KEY &&
    !(await verifyAltcha(altcha, process.env.ALTCHA_HMAC_KEY))
  ) {
    fieldErrors.altcha = "Verification failed. Please reload and try again.";
  }

  if (Object.keys(fieldErrors).length > 0 || !pkg) {
    return json<ActionData>(
      { error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  try {
    await saveCampaignBooking({
      company,
      email,
      package: pkg.id,
      placementCount: pkg.placements,
      ...calculateCreditPricing(pkg.price),
      paymentMethod,
      notes,
    });
  } catch (err) {
    console.error("[book] failed to save campaign booking lead:", err);
    const reason = err instanceof Error ? err.message : String(err);
    return json<ActionData>(
      {
        error: "Something went wrong submitting your booking. Please try again.",
        debug: process.env.NODE_ENV !== "production" ? reason : undefined,
      },
      { status: 500 }
    );
  }

  return redirect("/thank-you");
}

export const meta: MetaFunction = () => ({
  title: "Book a campaign",
  description: "Book your thepoast ad campaign with a $300 Ad Credit.",
  "og:title": "Book a campaign",
  "og:description": "Book your thepoast ad campaign with a $300 Ad Credit.",
});

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: bookStyles },
];

export const headers: HeadersFunction = () => ({
  "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
});

/* ------------------------------------------------------------------ */
/* UI                                                                  */
/* ------------------------------------------------------------------ */

function useReachedEndOfFeed() {
  const endRef = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(false);

  useEffect(() => {
    const el = endRef.current;
    if (!el) return;

    let frame = 0;
    const check = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top;
      setReached(window.scrollY > 0 && top <= window.innerHeight * BANNER_TRIGGER);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    check();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { endRef, reached };
}

function FieldError({ message }: { message?: string }) {
  return message ? (
    <span className="bk-error" role="alert">{message}</span>
  ) : null;
}

export default function BookPage() {
  const actionData = useActionData<ActionData>();
  const errors: Partial<Record<FieldName, string>> = actionData?.fieldErrors ?? {};
  const { endRef, reached } = useReachedEndOfFeed();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [packageId, setPackageId] = useState<PackageId>("Weekly");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Credit Card");
  const [notes, setNotes] = useState("");

  const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[0];
  const { subtotalPrice, creditApplied, totalPrice } = calculateCreditPricing(
    pkg.price
  );

  return (
    <div className="feed-page bk">
      <header
        className={`feed-topbar${reached ? " is-hidden" : ""}`}
        style={{ borderLeft: "none", borderRight: "none" }}
      >
        <Link className="feed-mark" to="/">
          <img src="/img/tp3.png" alt="thepoast" decoding="async" />
        </Link>
      </header>

      <main className="feed-stream bk-main">
        <Form method="post" className="bk-card">
          <input type="hidden" name="package" value={packageId} />
          <input type="hidden" name="paymentMethod" value={paymentMethod} />
          <input
            type="text"
            name="nonce"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />

          <div className="bk-fields">
            {/* CAMPAIGN */}
            <div className="bk-group">
              <span className="bk-label" id="bk-pkg-label">Book Campaign</span>
              <div className="bk-pkgs" role="radiogroup" aria-labelledby="bk-pkg-label">
                {PACKAGES.map((p) => {
                  const active = p.id === packageId;
                  const pricing = calculateCreditPricing(p.price);
                  return (
                    <button
                      type="button"
                      key={p.id}
                      role="radio"
                      aria-checked={active}
                      className={`bk-pkg${active ? " is-active" : ""}`}
                      onClick={() => setPackageId(p.id)}
                    >
                      {p.recommended && <span className="bk-pkg-badge">Recommended</span>}
                      <span className="bk-pkg-main">
                        <span className="bk-pkg-name">{p.label}</span>
                        <span className="bk-pkg-detail">{p.detail}</span>
                      </span>
                      <span className="bk-pkg-side">
                        <span className="bk-pkg-price">
                          <span className="bk-pkg-orig">{formatPrice(p.price)}</span>{" "}
                          {formatPrice(pricing.totalPrice)}
                        </span>
                        {/* <span className="bk-pkg-save">
                          {formatPrice(pricing.creditApplied)} Ad Credit
                        </span> */}
                      </span>
                    </button>
                  );
                })}
              </div>
              <FieldError message={errors.package} />
            </div>

            {/* COMPANY */}
            {/* <div className="bk-group">
              <input
                id="bk-company"
                name="company"
                type="text"
                className="bk-input"
                autoComplete="organization"
                placeholder="Company *"
                maxLength={200}
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
              <FieldError message={errors.company} />
            </div> */}

            {/* EMAIL */}
            <div className="bk-group">
              <input
                id="bk-email"
                name="email"
                type="email"
                className="bk-input"
                autoComplete="email"
                placeholder="Business Email *"
                maxLength={254}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <FieldError message={errors.email} />
            </div>

            {/* PAYMENT METHOD */}
            <div className="bk-group">
              <div
                className="bk-seg is-2"
                role="group"
                aria-label="Payment method"
                style={
                  {
                    "--bk-i": PAYMENT_METHODS.indexOf(paymentMethod),
                    "--bk-n": PAYMENT_METHODS.length,
                  } as CSSProperties
                }
              >
                <span className="bk-seg-thumb" aria-hidden="true" />
                {PAYMENT_METHODS.map((method) => (
                  <button
                    type="button"
                    key={method}
                    aria-pressed={method === paymentMethod}
                    className={`bk-seg-btn${method === paymentMethod ? " is-active" : ""}`}
                    onClick={() => setPaymentMethod(method)}
                  >
                    {method}
                  </button>
                ))}
              </div>
              <FieldError message={errors.paymentMethod} />
            </div>

            {/* NOTES */}
            {/* <div className="bk-group">
              <textarea
                id="bk-notes"
                name="notes"
                className="bk-textarea"
                rows={3}
                placeholder="Submit UTM link or send us a link to an existing campaign..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div> */}
          </div>

          <div className="bk-altcha">
            <Altcha />
          </div>
          {errors.altcha && (
            <div style={{ marginBottom: "1.25rem" }}>
              <FieldError message={errors.altcha} />
            </div>
          )}

          {actionData?.error && (
            <div className="bk-alert" role="alert">
              {actionData.error}
              {actionData.debug && <code>{actionData.debug}</code>}
            </div>
          )}

          <button
            type="submit"
            className="bk-btn bk-btn-primary bk-btn-block"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>

          <p className="bk-note" style={{ margin: "1rem 0 0" }}>
            Includes {formatPrice(creditApplied)} ad credit. Subsequent campaigns billed at our standard rate.
          </p>
        </Form>

        <section className="bk-terms" aria-labelledby="bk-terms-title">
          <h2 className="bk-label" id="bk-terms-title">Ad Credit · Terms</h2>
          <dl className="bk-terms-list">
            {CREDIT_TERMS.map((item) => (
              <div key={item.q} className="bk-terms-item">
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
          <p className="bk-terms-foot">
            Full details in our <Link to="/policies/terms">terms</Link>.
          </p>
        </section>

        <div ref={endRef} className="feed-end-marker" aria-hidden="true" />
      </main>

      <footer className="feed-footer">
        <p className="feed-copyright">thepoast © 2026</p>
      </footer>
    </div>
  );
}