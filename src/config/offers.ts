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
  /** The Found package, from the Package Spec. */
  found: 795,
  /** Plan minimum, in months. */
  minMonths: 3,
};

export const dates = {
  ends: "Friday 29 January 2027",
  websiteCredit: "31 March 2027",
};

/** The New Year theme on both pages. Remove the offer's pages after it ends. */
export const newYear = {
  year: "2027",
  tag: "2027 New Year offer",
};

export const money = (n: number) => `$${n.toLocaleString("en-AU")}`;

export const routes = {
  setup: "/offers/ai-seo-plan/",
  plans: "/offers/gbp-plan/",
};

export const setup = {
  name: "AI SEO Plan",
  theme: "Be ready for 2027.",
  line: "See what AI says",
  highlight: "about your business.",
  intro:
    "We check what AI tools say about your business and fix your online business details. You pay once, with no ongoing subscription.",
  benefits: [
    {
      title: "Know what customers are told",
      copy: "People can now ask ChatGPT or Google's AI for a local business. You'll see what those tools say about yours.",
    },
    {
      title: "Give AI the right details",
      copy: "These tools use information they find online. We correct yours, so there's less chance of old or missing details.",
    },
    {
      title: "It helps normal searches too",
      copy: "The same fixes put the right details in front of people using Google, Bing and Apple Maps.",
    },
  ] as Benefit[],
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
      copy: "If OpenAI accepts your business.",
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

export type Benefit = { title: string; copy: string };

export type Plan = {
  name: string;
  price: number;
  /** One line on what the plan is for. */
  copy: string;
  lead: string;
  items: string[];
  recommended?: boolean;
};

export const plans = {
  /** Page title. The team calls it the GBP Plan; clients may not know "GBP". */
  name: "Google Business Profile plans",
  theme: `Be ready for 2027. Add our AI SEO Plan for ${money(prices.setupWithPlan)}.`,
  line: "We look after your",
  highlight: "Google Business Profile.",
  intro:
    "Every month we add photos and posts, reply to customer reviews and keep your business details updated.",
  benefits: [
    {
      title: "Customers see the right details",
      copy: "Your profile shows your hours, services, photos and reviews on Google Search and Maps. Google says businesses with complete, accurate details are more likely to show in local results.",
    },
    {
      title: "Your business looks active",
      copy: "Recent job photos and answered reviews show people you're still working and you look after your customers.",
    },
    {
      title: "You don't have to do it",
      copy: "Posts, photos, replies and checks get done every month while you're on the tools.",
    },
  ] as Benefit[],
  list: [
    {
      name: "Care",
      price: prices.care,
      copy: "Keeps your profile up to date.",
      lead: "Every month:",
      items: [
        "2 Google posts",
        "2 of your photos added",
        "Up to 10 review replies",
        "Your hours and services checked",
        "A link customers can use to review you",
        "A short report",
      ],
    },
    {
      name: "Growth",
      price: prices.growth,
      copy: "More activity, more replies, and Bing and Apple Maps too.",
      lead: "Every month:",
      items: [
        "4 Google posts",
        "6 of your photos added",
        "Up to 25 review replies",
        "Your hours and services checked",
        "A review link, and a reminder to ask customers",
        "Bing and Apple Maps kept up to date",
        "Your Google ranking checked for 10 local searches",
        "A one-page report",
      ],
      recommended: true,
    },
    {
      /** The Found package. Keep in step with the Package Spec. */
      name: "Found",
      price: prices.found,
      copy: "Your Google profile, your website and your missed calls.",
      lead: "Everything in Growth, plus:",
      items: [
        "2 new suburb or service pages on your website every month",
        "5 new directory listings every month",
        "Every review replied to",
        "Review requests sent to customers automatically",
        "Missed calls get a text back automatically",
      ],
    },
  ] as Plan[],
};

export const notIncluded =
  "Each order covers one business at one location. Paid ads, extra website pages, photo shoots, chatbots and recovering a suspended profile are quoted separately.";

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
    a: "Access to your Google profile, and photos from real jobs. We write the posts and replies. Found also needs access to your website.",
  },
];
