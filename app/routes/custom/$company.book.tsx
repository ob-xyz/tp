import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Link,
  useLoaderData,
  useActionData,
  Form,
  useNavigation,
  useSearchParams,
  useCatch,
} from "@remix-run/react";
import { json, redirect } from "@remix-run/node";
import type {
  LoaderFunctionArgs,
  ActionFunctionArgs,
  HeadersFunction,
  LinksFunction,
  MetaFunction,
} from "@remix-run/node";

import { hasResults } from "~/data/ad-results";
import Altcha from "~/components/altcha";
import MediaKit from "~/components/media-kit";
import NotFound from "~/routes/$"; // your existing custom 404 page
import bookStyles from "../../style/scss/custom/custom.css";
import { CAMPAIGN_MAP } from "~/data/campaigns";


const BANNER_TRIGGER = 0.85;
const AD_CREDIT_AMOUNT = 300;
const MIN_SPEND_FOR_CREDIT = 300;

// Campaign packages. Prices are authoritative on the server (see action()).
const PACKAGES = [
  {
    id: "Weekly",
    label: "Weekly campaign",
    detail: "2 ads · 1 week",
    price: 600,
    weeks: 1,
    placements: 2,
    recommended: false,
  },
  {
    id: "Monthly",
    label: "Monthly campaign",
    detail: "8 ads · 4 weeks",
    price: 2000,
    weeks: 4,
    placements: 8,
    recommended: true,
  },
  {
    id: "Quarterly",
    label: "Quarterly campaign",
    detail: "24 ads · 12 weeks",
    price: 4800,
    weeks: 12,
    placements: 24,
    recommended: false,
  },
] as const;
const PAYMENT_METHODS = ["Credit Card", "Insertion Order"] as const;

const CREDIT_TERMS: { q: string; a: string }[] = [
  {
    q: "How does the $300 Ad Credit work?",
    a: "Your $300 Ad Credit is automatically applied at checkout to any campaign package of $300 or more—bringing our Weekly campaign (2 ads) from $600 down to $300, Monthly from $2,000 down to $1,700, or Quarterly from $4,800 down to $4,500.",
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
    a: "Scheduling depends on availability. Ads must follow our advertising guidelines, and we may adjust or end this offer at any time.",
  },
];

type PackageId = (typeof PACKAGES)[number]["id"];
type PaymentMethod = (typeof PAYMENT_METHODS)[number];

type FieldName =
  | "company"
  | "package"
  | "paymentMethod"
  | "notes"
  | "altcha";

type ActionData = {
  error?: string;
  debug?: string;
  fieldErrors?: Partial<Record<FieldName, string>>;
};

type CampaignLead = {
  company: string;
  package: string;
  placementCount: number;
  subtotalPrice: number;
  creditApplied: number;
  totalPrice: number;
  paymentMethod: string;
  notes: string;
  campaignId: number;
};

const str = (value: FormDataEntryValue | null, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

function calculateCreditPricing(basePrice: number, hasCredit: boolean) {
  const eligible = hasCredit && basePrice >= MIN_SPEND_FOR_CREDIT;
  const creditApplied = eligible ? Math.min(basePrice, AD_CREDIT_AMOUNT) : 0;
  const totalPrice = Math.max(0, basePrice - creditApplied);

  return {
    subtotalPrice: basePrice,
    creditApplied,
    totalPrice,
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

async function saveCampaignBooking(lead: CampaignLead, companySlug: string) {
  const { listId } = listmonkConfig();
  const now = new Date().toISOString();

  const bookingRequest = {
    submitted_at: now,
    company: lead.company,
    package: lead.package,
    placement_count: lead.placementCount,
    subtotal_price: lead.subtotalPrice,
    credit_applied: lead.creditApplied,
    total_price: lead.totalPrice,
    payment_method: lead.paymentMethod,
    notes: lead.notes,
    campaign_id: lead.campaignId,
  };

  const attribs = {
    subscriber_type: "advertiser",
    source: `${companySlug}-booking-flow`,
    company: lead.company,
    package: lead.package,
    placement_count: lead.placementCount,
    subtotal_price: lead.subtotalPrice,
    credit_applied: lead.creditApplied,
    total_price: lead.totalPrice,
    payment_method: lead.paymentMethod,
    notes: lead.notes,
    last_submitted_at: now,
    ad_requests: [bookingRequest],
  };

  const email = `campaign+${companySlug}@thepoast.com`;
  const name = `${lead.company} Campaign Lead`;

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

  // Drop schedule fields from earlier bookings so they don't look current.
  const {
    start_date: _startDate,
    placement: _placement,
    placements: _placements,
    ...existingAttribs
  } = existing.attribs ?? {};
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

export async function loader({ params }: LoaderFunctionArgs) {
  const company = params.company?.toLowerCase() || "";

  // Already ran an ad? Booking lives on their results dashboard now.
  if (hasResults(company)) {
    throw redirect(`/${company}`);
  }

  const campaignId = CAMPAIGN_MAP[company];

  if (!campaignId) {
    throw new Response("Campaign not found", { status: 404 });
  }

  const companyName = company.charAt(0).toUpperCase() + company.slice(1);

  return {
    company,
    companyName,
    campaignId,
  };
}

export async function action({ request, params }: ActionFunctionArgs) {
  const formData = await request.formData();
  const companySlug = params.company?.toLowerCase() || "unknown";

  if (str(formData.get("nonce"), 200)) {
    return redirect("/thank-you");
  }

  const company = str(formData.get("company"), 200);
  const packageId = str(formData.get("package"), 50);
  const paymentMethod = str(formData.get("paymentMethod"), 50);
  const creditParam = str(formData.get("credit"), 20);
  const hasCredit = creditParam === String(AD_CREDIT_AMOUNT) || creditParam === "1";
  const notes = str(formData.get("notes"), 5000);
  const altcha = str(formData.get("altcha"), 20000);

  const fieldErrors: ActionData["fieldErrors"] = {};

  if (!company) fieldErrors.company = "Company name is required.";

  const pkg = PACKAGES.find((p) => p.id === packageId);
  if (!pkg) fieldErrors.package = "Please select a campaign.";
  if (!(PAYMENT_METHODS as readonly string[]).includes(paymentMethod)) {
    fieldErrors.paymentMethod = "Please select a payment method.";
  }

  if (process.env.ALTCHA_REQUIRED !== "false" && !altcha) {
    fieldErrors.altcha = "Please complete the verification check.";
  }

  if (Object.keys(fieldErrors).length > 0 || !pkg) {
    return json<ActionData>(
      { error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const campaignId = CAMPAIGN_MAP[companySlug] || 0;

  // Price and credit are computed authoritatively on the server from the selected package.
  const { subtotalPrice, creditApplied, totalPrice } = calculateCreditPricing(
    pkg.price,
    hasCredit
  );

  try {
    await saveCampaignBooking(
      {
        company,
        package: pkg.id,
        placementCount: pkg.placements,
        subtotalPrice,
        creditApplied,
        totalPrice,
        paymentMethod,
        notes,
        campaignId,
      },
      companySlug
    );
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

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  if (!data) {
    return { title: "404 / thepoast", robots: "noindex" };
  }
  return {
    title: `Booking ad for ${data.companyName}`,
  };
};

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: bookStyles },
  { rel: "preconnect", href: "https://img.thepoast.com" },
  { rel: "dns-prefetch", href: "https://img.thepoast.com" },
];

export const headers: HeadersFunction = () => ({
  "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
});

export function CatchBoundary() {
  const caught = useCatch();

  if (caught.status === 404) {
    return <NotFound />;
  }

  throw new Error(`Unexpected response: ${caught.status}`);
}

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

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && el.parentElement) {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(el.parentElement);
    }

    check();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { endRef, reached };
}

/* ------------------------------------------------------------------ */
/* Small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function Segmented<T extends string>({
  label,
  options,
  rawOptions,
  value,
  onChange,
  compact = false,
}: {
  compact?: boolean;
  label: string;
  options: readonly T[];
  rawOptions?: readonly string[];
  value: T;
  onChange: (next: T) => void;
}) {
  const lookupArray = rawOptions ? rawOptions : options;
  const index = Math.max(0, lookupArray.indexOf(value));

  return (
    <div
      className={`bk-seg is-${options.length}${compact ? " is-compact" : ""}`}
      role="group"
      aria-label={label}
      style={{ "--bk-i": index, "--bk-n": options.length } as CSSProperties}
    >
      <span className="bk-seg-thumb" aria-hidden="true" />
      {options.map((option, i) => {
        const rawValue = rawOptions ? rawOptions[i] : option;
        const isActive = rawValue === value;
        return (
          <button
            type="button"
            key={option}
            aria-pressed={isActive}
            className={`bk-seg-btn${isActive ? " is-active" : ""}`}
            onClick={() => onChange(rawValue as T)}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function AdvertiserBookPage() {
  const { company, companyName } = useLoaderData<typeof loader>();
  const actionData = useActionData<ActionData>();
  const errors: Partial<Record<FieldName, string>> = actionData?.fieldErrors ?? {};
  const { endRef, reached } = useReachedEndOfFeed();
  const navigation = useNavigation();

  // ?credit=300 (or legacy ?free=1) preselects Weekly with the $300 Ad Credit applied
  const [searchParams] = useSearchParams();
  const hasCredit =
    searchParams.get("credit") === String(AD_CREDIT_AMOUNT) ||
    searchParams.get("free") === "1";

  // Form State
  const [packageId, setPackageId] = useState<PackageId>(hasCredit ? "Weekly" : "Monthly");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Credit Card");
  const [notes, setNotes] = useState("");
  const [kitOpen, setKitOpen] = useState(false);

  const isSubmitting = navigation.state === "submitting";

  const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[0];
  const { subtotalPrice, creditApplied, totalPrice } = calculateCreditPricing(
    pkg.price,
    hasCredit
  );

  const serverFieldMessages = Object.entries(errors)
    .filter(([key, message]) => key !== "altcha" && message)
    .map(([, message]) => message as string);

  return (
    <div className="feed-page bk">
      {/* Sticky Top Bar */}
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
            {actionData?.error && (
              <div className="bk-alert" role="alert">
                {actionData.error}
                {serverFieldMessages.length > 0 && (
                  <ul>
                    {serverFieldMessages.map((message) => (
                      <li key={message}>{message}</li>
                    ))}
                  </ul>
                )}
                {actionData.debug && <code>{actionData.debug}</code>}
              </div>
            )}

            <input type="hidden" name="company" value={companyName} />
            <input type="hidden" name="package" value={packageId} />
            <input type="hidden" name="paymentMethod" value={paymentMethod} />
            {hasCredit && (
              <input type="hidden" name="credit" value={String(AD_CREDIT_AMOUNT)} />
            )}
            <input
              type="text"
              name="nonce"
              className="hp-field"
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
                    const pkgPricing = calculateCreditPricing(p.price, hasCredit);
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
                          {pkgPricing.creditApplied > 0 ? (
                            <>
                              <span className="bk-pkg-price">
                                <span className="bk-pkg-orig">
                                  {formatPrice(p.price)}
                                </span>{" "}
                                {formatPrice(pkgPricing.totalPrice)}
                              </span>
                              <span className="bk-pkg-save">
                                {formatPrice(pkgPricing.creditApplied)} Ad Credit
                              </span>
                            </>
                          ) : (
                            <span className="bk-pkg-price">{formatPrice(p.price)}</span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.package && (
                  <span className="bk-error" role="alert">{errors.package}</span>
                )}
              </div>

              {/* PAYMENT METHOD */}
              <div className="bk-group">
                <Segmented
                  label="Payment method"
                  options={PAYMENT_METHODS}
                  value={paymentMethod}
                  onChange={setPaymentMethod}
                />
              </div>

              {/* NOTES */}
              {/* <div className="bk-group">
                <label className="bk-label" htmlFor="bk-notes">
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="bk-notes"
                  name="notes"
                  className="bk-textarea"
                  rows={3}
                  placeholder="Fix the ad copy, drop a UTM tracking link, or link a new ad"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div> */}

            </div>

            <div className="bk-altcha">
              <Altcha />
            </div>
            {errors.altcha && (
              <span className="bk-error" role="alert" style={{ marginBottom: "1.25rem" }}>
                {errors.altcha}
              </span>
            )}

            <button
              type="submit"
              className="bk-btn bk-btn-primary bk-btn-block"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>

            {creditApplied > 0 && (
              <p className="bk-note" style={{ margin: "0.75rem 0 0" }}>
                Includes {formatPrice(creditApplied)} one-time Ad Credit ({formatPrice(subtotalPrice)} − {formatPrice(creditApplied)} = {formatPrice(totalPrice)}). Subsequent campaigns are billed at our standard rate.
              </p>
            )}
        </Form>

        {hasCredit && (
          <section className="bk-terms" aria-labelledby="bk-terms-title">
            <h2 className="bk-label" id="bk-terms-title">
              $300 Ad Credit · Terms
            </h2>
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
        )}

        <div ref={endRef} className="feed-end-marker" aria-hidden="true" />
        <div style={{ textAlign: "center" }}>
          <Link to={`/${company}`} className="back-btn" style={{ marginTop: "0" }}>
            ← Back to Sample
          </Link>
        </div>
      </main>

      <footer className="feed-footer">
        <div className="feed-footer-links">
          <Link to="/archive">archive</Link>
          <Link to="/submit-post">submit post</Link>
          <Link to="/policies/privacy">privacy</Link>
          <Link to="/policies/terms">terms</Link>
          <Link to="/book">advertise</Link>
          <Link to="/manager">ads manager</Link>
        </div>
        <p className="feed-copyright">thepoast © 2026</p>
      </footer>

      <MediaKit
        open={kitOpen}
        onClose={() => setKitOpen(false)}
        ctaLabel="Continue booking"
        onCta={() => setKitOpen(false)}
      />
    </div>
  );
}