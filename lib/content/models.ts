/**
 * Business model vertical definitions, quiz questions, and SEO metadata.
 * All five verticals with their quiz prompts, result metrics, and simulator labels.
 */

export type VerticalSlug =
  | "saas"
  | "agency"
  | "ecommerce"
  | "info-products"
  | "newsletter";

export interface QuizOption {
  value: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: "option" | "numeric" | "paired" | "slider";
  options?: QuizOption[];
  min?: number;
  max?: number;
  step?: number;
  default?: number | string;
  unit?: string;
  /** For paired inputs like cost/sell price */
  fields?: { key: string; label: string; min?: number; max?: number }[];
  /** Skip next question if condition met (e.g. organic = skip ad budget) */
  skipCondition?: (answers: Record<string, string | number>) => boolean;
  /** Value to use when question is skipped (e.g. 0 for ad budget) */
  skipDefault?: number;
}

export interface VerticalConfig {
  slug: VerticalSlug;
  name: string;
  eyebrow: string;
  subtitle: string;
  hoverCta: string;
  quizTitle: string;
  quizMetaDescription: string;
  resultsTitle: string;
  resultsMetaDescription: string;
  simulatorTitle: string;
  simulatorMetaDescription: string;
  questions: QuizQuestion[];
}

export const VERTICALS: VerticalConfig[] = [
  {
    slug: "saas",
    name: "SaaS / App",
    eyebrow: "THE BUILDER",
    subtitle: "Build subscription software. High leverage, retention-driven.",
    hoverCta: "Simulate MRR, churn & runway →",
    quizTitle: "SaaS Business Model Calculator — Stress-Test Your Startup | HustleCheck",
    quizMetaDescription:
      "Answer 6 questions about your SaaS or app idea and get a full unit economics dashboard: MRR forecast, payback period, LTV:CAC ratio, and runway. Free. No signup.",
    resultsTitle: "Your SaaS Results — HustleCheck",
    resultsMetaDescription:
      "Your SaaS Results — Unit Economics & Cashflow Dashboard",
    simulatorTitle: "SaaS Pro Simulator — MRR, Churn & Runway Forecasting | HustleCheck",
    simulatorMetaDescription:
      "Full interactive SaaS financial model. Adjust MRR, churn, CAC, and runway. 24-month projections.",
    questions: [
      {
        id: "q1",
        question: "What is your primary goal for this project?",
        type: "option",
        options: [
          {
            value: "lifestyle",
            label:
              "Lifestyle business — $10k–$20k/mo profit, no investors, maximum autonomy",
          },
          {
            value: "venture",
            label: "Venture-scale — raise capital, grow fast, build toward an exit",
          },
          {
            value: "side",
            label: "Side project — part-time income while learning to build",
          },
        ],
      },
      {
        id: "q2",
        question: "What is your development strategy?",
        type: "option",
        options: [
          {
            value: "developer",
            label: "Developer — writing the code myself (React, Python, etc.)",
          },
          {
            value: "vibe",
            label: "Vibe coder — AI-assisted development (Cursor, Lovable, Replit, Claude Code)",
          },
          {
            value: "nocode",
            label: "No-code builder — Bubble, Webflow, Softr, or similar",
          },
          {
            value: "outsourced",
            label: "Outsourced — hiring a freelancer, agency, or offshore team",
          },
        ],
      },
      {
        id: "q3",
        question: "Who is your Ideal Customer Profile (ICP)?",
        type: "option",
        options: [
          {
            value: "b2c",
            label: "B2C consumers — low price point ($5–$29/mo), high volume, high churn",
          },
          {
            value: "prosumer",
            label: "Prosumers / SMBs — mid price ($30–$149/mo), moderate churn",
          },
          {
            value: "b2b",
            label: "B2B / Enterprise — higher price ($200+/mo), low churn, longer sales cycle",
          },
        ],
      },
      {
        id: "q4",
        question: "What is your current runway?",
        type: "option",
        options: [
          { value: "bootstrapped", label: "Bootstrapped — under $1k available to spend" },
          {
            value: "selffunded",
            label: "Self-funded — $1k–$20k from savings or income",
          },
          {
            value: "funded",
            label: "Funded — $20k+ available or actively raising",
          },
        ],
      },
      {
        id: "q5",
        question: "What is your primary acquisition channel?",
        type: "option",
        options: [
          {
            value: "organic",
            label: "Organic content — SEO, social, word of mouth, community",
          },
          {
            value: "paid",
            label: "Paid advertising — Meta, Google, TikTok Ads",
          },
          {
            value: "outbound",
            label: "Outbound — cold email, LinkedIn, direct sales",
          },
        ],
      },
      {
        id: "q6",
        question: "Do you have an existing audience or distribution channel?",
        type: "option",
        options: [
          { value: "none", label: "None — starting from zero" },
          {
            value: "small",
            label: "Small — under 5,000 followers or subscribers",
          },
          {
            value: "established",
            label: "Established — 5,000+ or existing customer relationships",
          },
        ],
      },
    ],
  },
  {
    slug: "agency",
    name: "Service Agency",
    eyebrow: "THE OPERATOR",
    subtitle: "Sell expertise. Scale with systems, not hours.",
    hoverCta: "Simulate capacity, margin & hiring trigger →",
    quizTitle: "Agency Profitability Calculator — Know Your Real Numbers | HustleCheck",
    quizMetaDescription:
      "Calculate your agency's real effective hourly rate, client capacity, and hiring trigger point. Input your retainer, hours, and staffing model. Free agency profitability simulator.",
    resultsTitle: "Your Agency Results — HustleCheck",
    resultsMetaDescription:
      "Your Agency Results — Capacity & Margin Dashboard",
    simulatorTitle: "Agency Pro Simulator — Capacity & Margin Dashboard | HustleCheck",
    simulatorMetaDescription:
      "Full interactive agency profitability model. Adjust retainer, hours, staffing. 24-month projections.",
    questions: [
      {
        id: "q1",
        question: "What is your scaling ambition?",
        type: "option",
        options: [
          {
            value: "solopreneur",
            label: "Solopreneur — just me, high rate, full autonomy",
          },
          {
            value: "boutique",
            label: "Boutique — small team (2–5 people), high quality, selective clients",
          },
          {
            value: "growth",
            label: "Growth agency — scale headcount, systematize delivery, volume focus",
          },
        ],
      },
      {
        id: "q2",
        question: "What is your average monthly retainer per client? ($)",
        type: "slider",
        min: 500,
        max: 15000,
        step: 500,
        default: 3000,
        unit: "$",
      },
      {
        id: "q3",
        question:
          "How many hours per month does one client require? (Include delivery, calls, revisions, and client communication)",
        type: "slider",
        min: 5,
        max: 120,
        step: 5,
        default: 20,
      },
      {
        id: "q4",
        question: "What is your current staffing model?",
        type: "option",
        options: [
          { value: "solo", label: "Solo — I personally deliver all work" },
          {
            value: "contractors",
            label: "Contractors — white-label or freelance fulfillment partners",
          },
          {
            value: "employees",
            label: "Employees — full-time salaried team members",
          },
        ],
      },
      {
        id: "q5",
        question: "How do you source new clients?",
        type: "option",
        options: [
          {
            value: "referrals",
            label: "Referrals — mostly word of mouth and existing relationships",
          },
          {
            value: "cold",
            label: "Cold outreach — email sequences, LinkedIn, DMs",
          },
          {
            value: "inbound",
            label: "Inbound — content marketing, ads, or SEO-driven leads",
          },
        ],
      },
      {
        id: "q6",
        question:
          "How many hours per week do you spend on non-billable work? (Sales calls, proposals, invoicing, admin, account management)",
        type: "slider",
        min: 0,
        max: 40,
        step: 2,
        default: 10,
      },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce / Dropshipping",
    eyebrow: "THE TRADER",
    subtitle: "Sell products. Low barrier, cashflow-intensive.",
    hoverCta: "Simulate margins, ROAS & cash gaps →",
    quizTitle: "Dropshipping Profitability Calculator — True Margin & Cash Flow Simulator | HustleCheck",
    quizMetaDescription:
      "Calculate your real dropshipping margins, break-even ROAS, and cashflow gap. Model payout delays, platform fees, and ad spend. Free e-commerce profitability calculator.",
    resultsTitle: "Your E-commerce Results — HustleCheck",
    resultsMetaDescription:
      "Your E-commerce Results — Margin & Cashflow Dashboard",
    simulatorTitle: "E-commerce Pro Simulator — Margin & Cashflow | HustleCheck",
    simulatorMetaDescription:
      "Full interactive e-commerce cashflow model. Adjust ROAS, margins, hold periods. 24-month projections.",
    questions: [
      {
        id: "q1",
        question: "What is your business objective?",
        type: "option",
        options: [
          {
            value: "fastcash",
            label: "Fast cash — trend-surf, test quickly, move on",
          },
          {
            value: "brand",
            label: "Brand building — long-term asset, repeat customers, owned audience",
          },
          {
            value: "supplemental",
            label: "Supplemental income — part-time, low overhead, low risk",
          },
        ],
      },
      {
        id: "q2",
        question: "What is your supply chain model?",
        type: "option",
        options: [
          {
            value: "china",
            label: "China / AliExpress — low product cost, slow shipping, higher return risk",
          },
          {
            value: "local",
            label: "US or local supplier — higher product cost, fast shipping, lower return risk",
          },
          {
            value: "pod",
            label: "Print on demand — no inventory, no upfront cost, lower margins",
          },
        ],
      },
      {
        id: "q3",
        question: "What is your target product pricing?",
        type: "paired",
        fields: [
          { key: "cost", label: "Cost price ($)", min: 1, max: 500 },
          { key: "sell", label: "Sell price ($)", min: 5, max: 1000 },
        ],
      },
      {
        id: "q4",
        question: "What is your primary traffic source?",
        type: "option",
        options: [
          {
            value: "organic",
            label: "Organic social — TikTok, Instagram Reels, YouTube Shorts (free, slower ramp)",
          },
          {
            value: "paidsocial",
            label: "Paid social — Meta Ads, TikTok Ads (fast scale, higher CPM)",
          },
          {
            value: "paidsearch",
            label: "Paid search — Google Shopping, Performance Max (intent-driven, higher CPC)",
          },
        ],
      },
      {
        id: "q5",
        question: "What is your daily ad budget?",
        type: "slider",
        min: 0,
        max: 1000,
        step: 25,
        default: 100,
        unit: "$",
      },
      {
        id: "q6",
        question: "Do you have a dedicated business bank account?",
        type: "option",
        options: [
          {
            value: "yes",
            label: "Yes — business banking fully separated from personal",
          },
          {
            value: "no",
            label: "No — currently using personal accounts",
          },
        ],
      },
    ],
  },
  {
    slug: "info-products",
    name: "Info Products",
    eyebrow: "THE EDUCATOR",
    subtitle: "Package knowledge. Sell via funnels, webinars, and communities.",
    hoverCta: "Simulate funnel economics & net profit →",
    quizTitle: "Online Course & Info Product Calculator — Validate Your Launch | HustleCheck",
    quizMetaDescription:
      "Simulate your course or digital product launch before running ads. Model CPL, show-up rate, conversion rate, AOV, and refund rate to calculate real net profit. Free info product calculator.",
    resultsTitle: "Your Info Product Results — HustleCheck",
    resultsMetaDescription:
      "Your Info Product Results — Funnel & Revenue Dashboard",
    simulatorTitle: "Info Products Pro Simulator — Funnel & Revenue | HustleCheck",
    simulatorMetaDescription:
      "Full interactive info product funnel model. Adjust CPL, conversion, AOV. 24-month projections.",
    questions: [
      {
        id: "q1",
        question: "What is your primary goal?",
        type: "option",
        options: [
          {
            value: "supplemental",
            label: "Supplemental income — $2k–$5k/mo alongside a job or agency",
          },
          {
            value: "full",
            label: "Full business replacement — $10k+/mo, quit the job",
          },
          {
            value: "authority",
            label: "Authority building — the product is secondary to positioning and audience growth",
          },
        ],
      },
      {
        id: "q2",
        question: "What is your primary product type?",
        type: "option",
        options: [
          {
            value: "course",
            label: "Online course or cohort program (Kajabi, Skool, Teachable)",
          },
          {
            value: "templates",
            label: "Templates, presets, or tools (Gumroad, Lemon Squeezy)",
          },
          { value: "ebook", label: "Ebook or written guide" },
          {
            value: "membership",
            label: "Membership or community (Skool, Circle)",
          },
        ],
      },
      {
        id: "q3",
        question: "What is your product price?",
        type: "slider",
        min: 27,
        max: 5000,
        step: 25,
        default: 297,
        unit: "$",
      },
      {
        id: "q4",
        question: "How do you plan to sell it?",
        type: "option",
        options: [
          {
            value: "organic",
            label: "Organic content — social media, SEO, email list",
          },
          {
            value: "webinar",
            label: "Paid ads to a webinar or VSL funnel",
          },
          {
            value: "direct",
            label: "Paid ads to a direct sales page",
          },
          {
            value: "affiliate",
            label: "Affiliate or partner traffic",
          },
        ],
      },
      {
        id: "q5",
        question: "What is your estimated monthly ad budget (if using ads)?",
        type: "slider",
        min: 0,
        max: 10000,
        step: 500,
        default: 2000,
        unit: "$",
        skipCondition: (answers) => answers.q4 === "organic",
        skipDefault: 0,
      },
      {
        id: "q6",
        question: "Do you have an existing email list or audience?",
        type: "option",
        options: [
          { value: "none", label: "None — starting from zero" },
          {
            value: "small",
            label: "Small — under 2,000 subscribers or followers",
          },
          {
            value: "established",
            label: "Established — 2,000+ warm subscribers or audience",
          },
        ],
      },
    ],
  },
  {
    slug: "newsletter",
    name: "Newsletter / Media",
    eyebrow: "THE PUBLISHER",
    subtitle: "Build owned distribution. Monetize via sponsorships and products.",
    hoverCta: "Simulate subscriber ceiling & revenue →",
    quizTitle: "Newsletter Business Calculator — Subscriber Growth & Revenue Simulator | HustleCheck",
    quizMetaDescription:
      "Simulate your newsletter's subscriber ceiling and revenue trajectory. Model growth rate, churn, open rates, and sponsorship CPM. Free newsletter business calculator for Beehiiv and Substack founders.",
    resultsTitle: "Your Newsletter Results — HustleCheck",
    resultsMetaDescription:
      "Your Newsletter Results — Subscriber & Revenue Dashboard",
    simulatorTitle: "Newsletter Pro Simulator — Subscriber & Revenue | HustleCheck",
    simulatorMetaDescription:
      "Full interactive newsletter growth model. Adjust growth, churn, CPM. 24-month projections.",
    questions: [
      {
        id: "q1",
        question: "What is your goal for this newsletter?",
        type: "option",
        options: [
          {
            value: "side",
            label: "Side income — $1k–$5k/mo while building an audience",
          },
          {
            value: "full",
            label: "Full business — $10k+/mo as the primary revenue source",
          },
          {
            value: "distribution",
            label: "Distribution asset — newsletter supports another product or service",
          },
        ],
      },
      {
        id: "q2",
        question: "What is your primary monetization model?",
        type: "option",
        options: [
          {
            value: "sponsorships",
            label: "Sponsorships and paid placements (CPM-based)",
          },
          {
            value: "products",
            label: "Digital products or courses sold to the list",
          },
          { value: "affiliate", label: "Affiliate commissions" },
          {
            value: "subscription",
            label: "Paid subscription (reader-supported)",
          },
        ],
      },
      {
        id: "q3",
        question: "What is your current subscriber count?",
        type: "numeric",
        min: 0,
        max: 1000000,
        default: 1000,
      },
      {
        id: "q4",
        question: "What is your current (or expected) monthly subscriber growth?",
        type: "slider",
        min: 0,
        max: 10000,
        step: 50,
        default: 200,
      },
      {
        id: "q5",
        question: "What is your estimated monthly subscriber churn rate?",
        type: "option",
        options: [
          {
            value: "low",
            label: "Low — under 1% monthly unsubscribe rate",
          },
          {
            value: "medium",
            label: "Medium — 1%–3% monthly unsubscribe rate",
          },
          {
            value: "high",
            label: "High — above 3% monthly unsubscribe rate",
          },
        ],
      },
      {
        id: "q6",
        question: "What is your publishing frequency?",
        type: "option",
        options: [
          { value: "daily", label: "Daily (5+ issues per week)" },
          { value: "weekly", label: "Weekly (1 issue per week)" },
          { value: "biweekly", label: "Bi-weekly or monthly" },
        ],
      },
    ],
  },
];

export function getVertical(slug: VerticalSlug): VerticalConfig | undefined {
  return VERTICALS.find((v) => v.slug === slug);
}

export function getVerticalOrThrow(slug: string): VerticalConfig {
  const v = getVertical(slug as VerticalSlug);
  if (!v) throw new Error(`Unknown vertical: ${slug}`);
  return v;
}
