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
  endsShort: "29 January",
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
    "We check what AI tools say about your business, fix your online business details and update your website with information customers commonly look for. You pay once, with no ongoing subscription.",
  specs: [
    {
      title: "10 customer questions, checked twice",
      copy: "We check 10 customer questions in ChatGPT, Google AI Mode and Microsoft Copilot before we start, and again after 30 days.",
    },
    {
      title: "Google Business Profile",
      copy: "We check and fix your categories, services, hours, service area and contact details.",
    },
    {
      title: "ChatGPT business profile",
      copy: "We help you claim your ChatGPT business profile if OpenAI accepts your business. Allow 15 minutes. Photo ID may be needed.",
    },
    {
      title: "Bing listing",
      copy: "We set up or update your Bing business listing.",
    },
    {
      title: "Apple Maps listing",
      copy: "We set up your Apple Maps listing, or two business directory listings if Apple does not accept your business type.",
    },
    {
      title: "One page of your website",
      copy: "We add business facts and six common questions to one existing website page, and check whether AI tools can read your site.",
    },
    {
      title: "One-page report",
      copy: "What we fixed, what each tool said before and after, and anything still to do.",
    },
  ],
  steps: [
    {
      title: "You give us access",
      copy: "Your Google profile and website, plus 10 or more photos of real jobs.",
    },
    {
      title: "We do the work",
      copy: "About 10 business days once we have access. Google, Apple and Microsoft then run their own checks.",
    },
    {
      title: "We check again",
      copy: "30 days later we ask the same 10 questions and send your report.",
    },
  ],
};

export const plans = {
  name: "GBP Plan",
  line: "We look after your",
  highlight: "Google Business Profile.",
  intro:
    "We look after your Google Business Profile every month, keep your business details updated, add photos and posts, and reply to customer reviews. Choose the plan that suits your business.",
  care: {
    name: "GBP Plan Care",
    copy: "Regular care to keep your Google profile active and up to date.",
  },
  growth: {
    name: "GBP Plan Growth",
    copy: "More posts, photos and review replies, plus listing updates and local Google ranking checks.",
  },
  /** [what, Care, Growth]. `false` shows as "Not included". */
  rows: [
    ["Google posts, written and published", "2 a month", "4 a month"],
    ["Photos you provide, added", "2 a month", "6 a month"],
    [
      "Review replies, all written by a person",
      "Up to 10 a month",
      "Up to 25 a month",
    ],
    ["Hours, services and unwanted changes checked", "Monthly", "Monthly"],
    [
      "Customer review link",
      "Set up once",
      "Set up once, plus a monthly reminder",
    ],
    ["Bing and Apple Maps details kept consistent", false, "Included"],
    ["Google rankings checked", false, "10 local search terms a month"],
    ["Monthly report", "Half a page", "One page"],
  ] as [string, string | false, string | false][],
};

export const notIncluded = [
  "New website pages",
  "Extra locations",
  "Paid ads",
  "Chatbots and custom automations",
  "Photo shoots",
  "Recovering a suspended profile",
];

export const setupFaqs = [
  {
    q: "How long does the work take?",
    a: "About 10 business days once we have access. We repeat the AI checks after 30 days.",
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
    a: `${prices.minMonths} months to start, then month to month. There is no setup fee for either plan.`,
  },
  {
    q: "Will this improve my Google rankings or bring more enquiries?",
    a: "We cannot guarantee rankings or enquiries. Our job is to keep your business profile updated and maintained.",
  },
  {
    q: "What do you need from me?",
    a: "Manager access to your Google profile and photos from real jobs. We write the posts and replies.",
  },
];
