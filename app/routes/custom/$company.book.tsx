import { Fragment, useEffect, useRef, useState } from "react";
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
import FeedEmbed from "~/components/feed-embed";
import Altcha from "~/components/altcha";
import MediaKit from "~/components/media-kit";
import NotFound from "~/routes/$"; // your existing custom 404 page
import bookStyles from "../../style/scss/custom/custom.css";
import { CAMPAIGN_MAP } from "~/data/campaigns";


const BANNER_TRIGGER = 0.85;
const AD_CREDIT_AMOUNT = 300;
const MIN_SPEND_FOR_CREDIT = 300;

const STEPS = ["Preview", "Schedule", "Confirm"] as const;
const CATEGORIES = ["Best Fit", "Technology", "Business"] as const;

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
const MAX_WEEKS = Math.max(...PACKAGES.map((p) => p.weeks));
const PAYMENT_METHODS = ["Credit Card", "Insertion Order"] as const;

const CREDIT_TERMS: { q: string; a: string }[] = [
  {
    q: "How does the $300 Ad Credit work?",
    a: "Your $300 Ad Credit is automatically applied at checkout to any campaign package of $300 or more—bringing our Weekly campaign (2 ads) from $600 down to $100, Monthly from $2,000 down to $1,500, or Quarterly from $4,800 down to $4,300.",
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
    a: "Full placement access across your selected campaign package (starting with 2 placements in the Weekly package). Choose Best Fit, Technology, or Business.",
  },
  {
    q: "Any catches?",
    a: "Your start date is a target and depends on availability. Ads must follow our advertising guidelines, and we may adjust or end this offer at any time.",
  },
];

type Category = (typeof CATEGORIES)[number];
type PackageId = (typeof PACKAGES)[number]["id"];
type PaymentMethod = (typeof PAYMENT_METHODS)[number];

type FieldName =
  | "company"
  | "startDate"
  | "package"
  | "categories"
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
  startDate: string;
  package: string;
  categories: string[];
  placements: { week: number; date: string; category: string; ads: number }[];
  subtotalPrice: number;
  creditApplied: number;
  totalPrice: number;
  paymentMethod: string;
  notes: string;
  campaignId: number;
};

const str = (value: FormDataEntryValue | null, max: number): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function formatDate(value: string): string {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return value;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function addDays(value: string, days: number): string {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return value;
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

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

  const totalPlacements = lead.placements.reduce((sum, p) => sum + p.ads, 0);

  const bookingRequest = {
    submitted_at: now,
    company: lead.company,
    start_date: lead.startDate,
    package: lead.package,
    placement_count: totalPlacements,
    placement: lead.categories,
    placements: lead.placements,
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
    start_date: lead.startDate,
    package: lead.package,
    placement_count: totalPlacements,
    placement: lead.categories,
    placements: lead.placements,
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
  const startDate = str(formData.get("startDate"), 50);
  const packageId = str(formData.get("package"), 50);
  const categories = formData.getAll("categories").map((v) => str(v, 50));
  const paymentMethod = str(formData.get("paymentMethod"), 50);
  const creditParam = str(formData.get("credit"), 20);
  const hasCredit = creditParam === String(AD_CREDIT_AMOUNT) || creditParam === "1";
  const notes = str(formData.get("notes"), 5000);
  const altcha = str(formData.get("altcha"), 20000);

  const fieldErrors: ActionData["fieldErrors"] = {};

  if (!company) fieldErrors.company = "Company name is required.";
  if (!startDate) fieldErrors.startDate = "Please select a target start date.";

  const pkg = PACKAGES.find((p) => p.id === packageId);
  if (!pkg) {
    fieldErrors.package = "Please select a campaign.";
  } else {
    const validCategories = categories.every((c) =>
      (CATEGORIES as readonly string[]).includes(c)
    );
    if (categories.length !== pkg.weeks || !validCategories) {
      fieldErrors.categories = "Please select a category for every week.";
    }
  }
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

  const placements = categories.map((category, i) => ({
    week: i + 1,
    date: addDays(startDate, i * 7),
    category,
    ads: 2,
  }));

  try {
    await saveCampaignBooking(
      {
        company,
        startDate,
        package: pkg.id,
        categories,
        placements,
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

function CalendarIcon() {
  return (
    <svg
      className="bk-date-icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
      <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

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

  // ?credit=500 (or legacy ?free=1) opens step 2 on Weekly ($600) with $500 Ad Credit applied
  const [searchParams] = useSearchParams();
  const hasCredit =
    searchParams.get("credit") === String(AD_CREDIT_AMOUNT) ||
    searchParams.get("free") === "1";

  const [step, setStep] = useState<1 | 2 | 3>(hasCredit ? 2 : 1);

  // Form State
  const [startDate, setStartDate] = useState("");
  const [packageId, setPackageId] = useState<PackageId>(hasCredit ? "Weekly" : "Monthly");
  const [categories, setCategories] = useState<Category[]>(
    Array(MAX_WEEKS).fill("Best Fit")
  );
  const [customize, setCustomize] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Credit Card");
  const [notes, setNotes] = useState("");
  const [stepError, setStepError] = useState("");
  const [minDate, setMinDate] = useState("");
  const [isEditingCreative, setIsEditingCreative] = useState(false);
  const [kitOpen, setKitOpen] = useState(false);

  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setMinDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, []);

  const openPicker = (input: HTMLInputElement) => {
    try {
      input.showPicker();
    } catch {}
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

  const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[0];
  const isMultiWeek = pkg.weeks > 1;
  const showWeekly = customize && isMultiWeek;
  const activeCategories = categories.slice(0, pkg.weeks);
  const { subtotalPrice, creditApplied, totalPrice } = calculateCreditPricing(
    pkg.price,
    hasCredit
  );

  const setAllCategories = (next: Category) =>
    setCategories(Array(MAX_WEEKS).fill(next));
  const setWeekCategory = (index: number, next: Category) =>
    setCategories((prev) => prev.map((c, i) => (i === index ? next : c)));
  const toggleCustomize = () => {
    // Collapsing back to one category resets every week to the first week's pick
    if (customize) setAllCategories(categories[0]);
    setCustomize(!customize);
  };
  const handlePackageChange = (next: PackageId) => {
    setPackageId(next);
    if (next === "Weekly") {
      setCustomize(false);
      setAllCategories(categories[0]);
    }
  };

  const summaryRows: {
    label: string;
    value: string;
    total?: boolean;
    credit?: boolean;
  }[] = [
    {
      label: "Campaign",
      value: pkg.id,
    },
    {
      label: "Placements",
      value: `${pkg.placements} total`,
    },
    {
      label: isMultiWeek ? "First Week" : "Target Date",
      value: startDate ? formatDate(startDate) : "Earliest Available",
    },
    ...(isMultiWeek && startDate
      ? [
          {
            label: "Final Week",
            value: formatDate(addDays(startDate, (pkg.weeks - 1) * 7)),
          },
        ]
      : []),
    { label: "Payment Method", value: paymentMethod },
    ...(creditApplied > 0
      ? [
          { label: "Subtotal", value: formatPrice(subtotalPrice) },
          {
            label: "Ad Credit",
            value: `-${formatPrice(creditApplied)}`,
            credit: true,
          },
        ]
      : []),
    { label: "Total", value: formatPrice(totalPrice), total: true },
  ];

  const serverFieldMessages = Object.entries(errors)
    .filter(([key, message]) => key !== "altcha" && message)
    .map(([, message]) => message as string);

  const submitLabel = isSubmitting
    ? "Submitting..."
    : paymentMethod === "Insertion Order"
    ? "Lock In Insertion Order →"
    : "Proceed with Credit Card →";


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

        {/* Stepper */}
        <ol className="bk-steps" aria-label="Progress">
          {STEPS.map((label, i) => {
            const n = (i + 1) as 1 | 2 | 3;
            const state = step === n ? "current" : step > n ? "done" : "todo";
            return (
              <Fragment key={label}>
                {i > 0 && (
                  <li
                    className={`bk-step-line${step >= n ? " is-done" : ""}`}
                    aria-hidden="true"
                  />
                )}
                <li
                  className={`bk-step is-${state}`}
                  aria-current={state === "current" ? "step" : undefined}
                >
                  <button
                    type="button"
                    className="bk-step-btn"
                    disabled={state !== "done"}
                    onClick={() => setStep(n)}
                  >
                    <span className="bk-step-dot">
                      {state === "done" ? <CheckIcon /> : n}
                    </span>
                    <span className="bk-step-label">{label}</span>
                  </button>
                </li>
              </Fragment>
            );
          })}
        </ol>

        {/* STEP 1: PREVIEW CREATIVE */}
        {step === 1 && (
          <div className="bk-card">
            <h1 className="bk-label" style={{ marginBottom: "0.5rem" }}>We'll run this ad</h1>

            <div className="feed-embed loaded bk-preview">
              <FeedEmbed
                id={`${company}-ad-storyboard`}
                src={`/custom/${company}/storyboard`}
                title={`${companyName} Target Ad Unit`}
                interactive
                bordered={false}
                fallbackHeight={350}
              />
            </div>

            <button
              type="button"
              className="bk-btn bk-btn-primary bk-btn-block"
              onClick={() => setStep(2)}
            >
              Looks Great — Select Send Date →
            </button>
            <div style={{ textAlign: "center", marginBottom: "1.25rem" }}>
              {!isEditingCreative ? (
                <button
                  type="button"
                  onClick={() => setIsEditingCreative(true)}
                  className="back-btn"
                >
                  Want to book a different ad?
                </button>
              ) : (
                <div style={{ marginTop: "1rem", padding: "0.75rem", background: "#161616", borderRadius: "12px", border: "1px solid #2a2a2a", fontSize: "0.85rem", color: "#fafafa" }}>
                  No problem! Add a link to the ad you want to run in the final step.
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: SCHEDULE & PLACEMENT */}
        {step === 2 && (
          <>
          <div className="bk-card">

            <div className="bk-fields">

              {/* CAMPAIGN */}
              <div className="bk-group">
                <span className="bk-label" id="bk-pkg-label">Campaign</span>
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
                        onClick={() => handlePackageChange(p.id)}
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
                {creditApplied > 0 && (
                  <p className="bk-hint bk-hint-credit">
                    {formatPrice(creditApplied)} Ad Credit applied automatically.
                  </p>
                )}
                {errors.package && (
                  <span className="bk-error" role="alert">{errors.package}</span>
                )}
              </div>

              {/* CATEGORY */}
              <div className="bk-group">
                <span className="bk-label">Select Category</span>
                {!showWeekly ? (
                  <Segmented
                    label="Category"
                    options={CATEGORIES}
                    value={categories[0]}
                    onChange={setAllCategories}
                  />
                ) : (
                  <div className="bk-weeks">
                    {activeCategories.map((c, i) => (
                      <div className="bk-week" key={i}>
                        <span className="bk-week-label">
                          Week {i + 1}
                          {startDate ? ` · ${formatDate(addDays(startDate, i * 7))}` : ""}
                        </span>
                        <Segmented
                          compact
                          label={`Week ${i + 1} category`}
                          options={CATEGORIES}
                          value={c}
                          onChange={(next) => setWeekCategory(i, next)}
                        />
                      </div>
                    ))}
                  </div>
                )}
                {isMultiWeek && (
                  <div style={{ textAlign: "center" }}>
                    <button type="button" className="back-btn" onClick={toggleCustomize}>
                      {showWeekly
                        ? "Use one category for every week"
                        : "Choose a category for each week"}
                    </button>
                  </div>
                )}
                {errors.categories && (
                  <span className="bk-error" role="alert">{errors.categories}</span>
                )}
              </div>

              {/* TARGET START DATE */}
              <div className="bk-group">
                <span className="bk-label" id="bk-date-label">
                  {isMultiWeek ? "First Placement Date" : "Target Start Date"}
                </span>

                <label className="bk-date">
                  <span className={`bk-date-text${startDate ? "" : " is-empty"}`}>
                    {startDate ? formatDate(startDate) : "Select launch date"}
                  </span>
                  <CalendarIcon />
                  <input
                    type="date"
                    className="bk-date-input"
                    aria-labelledby="bk-date-label"
                    value={startDate}
                    min={minDate || undefined}
                    onClick={(e) => openPicker(e.currentTarget)}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setStepError("");
                    }}
                  />
                </label>

                {isMultiWeek && (
                  <p className="bk-hint">
                    Your first week starts on this date (2 ads per week).
                  </p>
                )}

                {(stepError || errors.startDate) && (
                  <span className="bk-error" role="alert">
                    {stepError || errors.startDate}
                  </span>
                )}
              </div>

              {/* PAYMENT METHOD */}
              <div className="bk-group">
                <span className="bk-label">Payment Method</span>
                <Segmented
                  label="Payment method"
                  options={PAYMENT_METHODS}
                  value={paymentMethod}
                  onChange={setPaymentMethod}
                />
              </div>

            </div>

            <div className="bk-actions">
              <button
                type="button"
                className="bk-btn bk-btn-secondary"
                onClick={() => setStep(1)}
              >
                ← Back
              </button>

              <button
                type="button"
                className="bk-btn bk-btn-primary"
                onClick={goToReview}
              >
                Review Order →
              </button>
            </div>
          </div>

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
          </>
        )}

        {/* STEP 3: FINAL REVIEW & SUBMIT */}
        {step === 3 && (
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
            <input type="hidden" name="startDate" value={startDate} />
            <input type="hidden" name="package" value={packageId} />
            {activeCategories.map((c, i) => (
              <input key={i} type="hidden" name="categories" value={c} />
            ))}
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

            {/* Quick Preview Thumbnail Header on Step 3 */}
            <div style={{ marginBottom: "1.5rem" }}>
              <span className="bk-label" style={{ marginBottom: "0.5rem", textAlign: "center" }}>We'll run {companyName}'s Ad</span>
              <div className="feed-embed loaded bk-preview" style={{ maxHeight: "220px", overflow: "hidden", marginBottom: 0 }}>
                <FeedEmbed
                  id={`${company}-ad-thumbnail`}
                  src={`/custom/${company}/storyboard`}
                  title={`${companyName} Target Ad Unit`}
                  interactive={false}
                  bordered={false}
                  fallbackHeight={220}
                />
              </div>
            </div>

            <dl className="bk-summary">
              {summaryRows.map((row) => (
                <div
                  key={row.label}
                  className={`bk-row${row.total ? " is-total" : ""}${
                    row.credit ? " is-credit" : ""
                  }`}
                >
                  <dt>{row.label}</dt>
                  <dd
                    style={
                      row.total
                        ? { fontSize: "1.35rem", fontWeight: 700 }
                        : undefined
                    }
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="bk-group" style={{ marginBottom: "1.5rem" }}>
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
            </div>

            <div className="bk-altcha">
              <Altcha />
            </div>
            {errors.altcha && (
              <span className="bk-error" role="alert" style={{ marginBottom: "1.25rem" }}>
                {errors.altcha}
              </span>
            )}

            <div className="bk-actions">
              <button
                type="button"
                className="bk-btn bk-btn-secondary"
                onClick={() => setStep(2)}
              >
                ← Back
              </button>

              <button
                type="submit"
                className="bk-btn bk-btn-primary"
                disabled={isSubmitting}
              >
                {submitLabel}
              </button>
            </div>

            {creditApplied > 0 && (
              <p className="bk-note" style={{ margin: "0 0 1.25rem" }}>
                Includes {formatPrice(creditApplied)} one-time Ad Credit ({formatPrice(subtotalPrice)} − {formatPrice(creditApplied)} = {formatPrice(totalPrice)}). Subsequent campaigns are billed at standard rates.
              </p>
            )}

          </Form>
        )}

        <div ref={endRef} className="feed-end-marker" aria-hidden="true" />
        {step === 1 && (
          <div style={{ textAlign: "center" }}>
            <Link to={`/${company}`} className="back-btn" style={{ marginTop: "0" }}>
              ← Back to Sample
            </Link>
          </div>
        )}
      </main>

      <footer className="feed-footer">
        <div className="feed-footer-links">
          <Link to="/about">about</Link>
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