/**
 * CLIENT OFFERS, NEW YEAR 2027 (/offers/...)
 *
 * Every price, date and inclusion on the two offer pages comes from this file.
 * Change a number here and both pages follow, including the minimum totals.
 *
 * Prices are AUD, plus GST. This repo is public: never add costs or margins.
 *
 * Copy rules: no promise of rankings or that an AI tool will recommend the
 * client, no invented results, and never "was $599" (it has not been sold at
 * that price).
 */

export const prices = {
  /** AI SEO Plan (one-off setup) on its own, until the offer ends. */
  setup: 499,
  /** Setup when ordered with a monthly plan, until the offer ends. */
  setupWithPlan: 299,
  /** Setup after the offer, with or without a plan. */
  setupAfter: 599,
  care: 199,
  growth: 349,
  /** Plan minimum, in months. */
  minMonths: 3,
};

export const dates = {
  ends: "Friday 29 January 2027",
  websiteCredit: "31 March 2027",
};

export const money = (n: number) => `$${n.toLocaleString("en-AU")}`;

export const routes = {
  setup: "/offers/ai-seo-plan/",
  plans: "/offers/gbp-plan/",
};

export const setup = {
  name: "AI SEO Plan",
  line: "See what AI says",
  highlight: "about your business.",
  intro:
    "We check what AI tools say about your business and fix your online business details. You pay once, with no ongoing subscription.",
  included: [
    {
      title: "We check 10 customer questions",
      copy: "In ChatGPT, Google AI Mode and Microsoft Copilot. Once before we start, and again after 30 days.",
    },
    {
      title: "We fix your Google, Bing and Apple Maps listings",
      copy: "If Apple does not accept your business type, we set up two business directory listings instead.",
    },
    {
      title: "We help you claim your ChatGPT business profile",
      copy: "If OpenAI accepts your business. Allow 15 minutes. Photo ID may be needed.",
    },
    {
      title: "We update one page of your website",
      copy: "We add your business facts and six common questions, and check whether AI tools can read your site.",
    },
    {
      title: "You get a one-page report",
      copy: "What we fixed, and what each AI tool said before and after.",
    },
  ],
};

export type Plan = {
  name: string;
  price: number;
  lead: string;
  items: string[];
};

export const plans = {
  /** Page title. The team calls it the GBP Plan; clients may not know "GBP". */
  name: "Google Business Profile plans",
  line: "We look after your",
  highlight: "Google Business Profile.",
  intro:
    "Every month we add photos and posts, reply to customer reviews and keep your business details updated.",
  care: {
    name: "Care",
    price: prices.care,
    lead: "Every month:",
    items: [
      "2 Google posts",
      "2 of your photos added",
      "Up to 10 review replies",
      "Your hours and services checked",
    ],
  } as Plan,
  growth: {
    name: "Growth",
    price: prices.growth,
    lead: "Everything in Care, with more every month:",
    items: [
      "4 Google posts",
      "6 of your photos added",
      "Up to 25 review replies",
      "Bing and Apple Maps kept up to date too",
      "Your Google ranking checked for 10 local searches",
    ],
  } as Plan,
  both: "Both plans include a short monthly report and a link customers can use to leave you a review.",
};

export const notIncluded =
  "Each order covers one business at one location. New website pages, paid ads, photo shoots, chatbots and recovering a suspended profile are quoted separately.";

export const setupFaqs = [
  {
    q: "How long does it take?",
    a: "About 10 business days once we have access to your Google profile and website. We repeat the AI checks after 30 days.",
  },
  {
    q: "Will ChatGPT or Google recommend my business?",
    a: "We cannot guarantee recommendations, rankings or enquiries.",
  },
  {
    q: "What if I need a new website?",
    a: `The amount you pay for this plan will be deducted from a website build signed by ${dates.websiteCredit}.`,
  },
];

export const planFaqs = [
  {
    q: "Am I locked into a contract?",
    a: `${prices.minMonths} months to start, then month to month. There is no setup fee.`,
  },
  {
    q: "Will this improve my rankings or bring more enquiries?",
    a: "We cannot guarantee rankings or enquiries. Our job is to keep your profile updated and maintained.",
  },
  {
    q: "What do you need from me?",
    a: "Access to your Google profile, and photos from real jobs. We write the posts and replies.",
  },
];
