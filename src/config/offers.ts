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
  line: "Easier to find",
  highlight: "in AI search.",
  intro:
    "People now ask ChatGPT and Google's AI for a local business, as well as searching. We get your details right in the places those tools can look.",
  specs: [
    {
      title: "10 customer questions, checked twice",
      copy: "We ask ChatGPT, Google AI Mode and Microsoft Copilot 10 questions your customers would ask. Once before we start, and again 30 days after.",
    },
    {
      title: "Google Business Profile",
      copy: "Categories, services, hours, service area and contact details checked and fixed.",
    },
    {
      title: "ChatGPT business profile",
      copy: "We help you claim it, if OpenAI accepts your business. Allow 15 minutes. You may need photo ID.",
    },
    {
      title: "Bing listing",
      copy: "Your business added to Bing, or your current listing claimed and corrected.",
    },
    {
      title: "Apple Maps listing",
      copy: "Claimed and filled in. If Apple doesn't accept your type of business, we set up two directory listings instead.",
    },
    {
      title: "One page of your website",
      copy: "Your business facts and six common questions added to a page you already have. We also check that AI tools aren't blocked from reading your site.",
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
  line: "Your Google profile,",
  highlight: "looked after.",
  intro:
    "The GBP Plan looks after your Google Business Profile, the listing people see on Google Search and Maps. We do the posts, photos and review replies every month. Pick Care or Growth.",
  care: {
    name: "GBP Plan Care",
    copy: "Keeps your profile correct and active.",
  },
  growth: {
    name: "GBP Plan Growth",
    copy: "More posts, photos and replies, and a monthly check on where you show up locally.",
  },
  /** [what, Care, Growth]. `false` shows as "Not included". */
  rows: [
    ["Google posts", "2 a month", "4 a month"],
    ["Your photos added", "2 a month", "6 a month"],
    [
      "Review replies, written by a person",
      "Up to 10 a month",
      "Up to 25 a month",
    ],
    ["Hours, services and unwanted edits checked", "Monthly", "Monthly"],
    [
      "Review link and request message",
      "Set up once",
      "Set up once, plus a monthly reminder",
    ],
    ["Bing and Apple details kept matching", false, "Included"],
    ["Local ranking check", false, "10 search terms a month"],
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
    q: "Will ChatGPT recommend my business?",
    a: "We can't promise that, and neither can anyone else. We fix the information these tools can find about you. They choose what to show.",
  },
  {
    q: "Do I need the GBP Plan as well?",
    a: "No. The AI SEO Plan is one-off work you can order on its own. The GBP Plan keeps your Google profile active and correct afterwards.",
  },
  {
    q: "What if I'm planning a new website?",
    a: `What you pay for the AI SEO Plan comes off a website build signed by ${dates.websiteCredit}.`,
  },
];

export const planFaqs = [
  {
    q: "Will I rank higher on Google?",
    a: "There's no guarantee. Google looks at how well you match the search, how close you are and how well known you are, including your reviews. Posts keep your profile current. They aren't a ranking trick.",
  },
  {
    q: "Is there a lock-in?",
    a: `${prices.minMonths} months to start, then month to month. No setup fee.`,
  },
  {
    q: "What do you need from me?",
    a: "Manager access to your Google profile and photos from real jobs. We write the posts and replies.",
  },
];
