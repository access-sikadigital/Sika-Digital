import type { CopyPageData } from "@/config/copy-v1";

/**
 * WEBSITE COPY, VERSION 2
 *
 * About, Services and the five service hubs. CopyPage reads this map first
 * and falls back to V1 for every other route.
 *
 * Written for homeowners and business owners skimming on a phone: short
 * lines, everyday words, one idea per section. Examples come from the work
 * Sika's clients actually quote for: renovations, roofing, solar,
 * demolition and joinery.
 *
 * Section shapes (`kind`): default split or cards, plus steps, checklist,
 * fit, faq and statement (components/sections/CopyBlocks). The last section
 * is always the blue closing band; `ctaLines` sets how its headline breaks.
 * Inline links use [text](href).
 */
export const copyV2: Record<string, CopyPageData> = {
  "/about/": {
    name: "About",
    status: "Draft for review",
    eyebrow: "About Sika Digital",
    h1: "Marketing from someone who’s worked on the tools.",
    intro: [
      "Sika Digital is a Melbourne marketing agency for renovation, roofing, solar, demolition and joinery businesses. Our founder, John Sikalias, spent 12 years as a licensed electrician before starting the agency.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        kind: "statement",
        h2: "A good month isn’t more clicks. It’s more jobs worth quoting.",
        paras: [],
        items: [],
        after: [],
      },
      {
        h2: "Why the trade background matters",
        paras: [
          "If you’ve quoted jobs yourself, you know an enquiry isn’t a job. Some are worth a site visit. Others waste a morning.",
          "We build your website and ads to bring in the first kind, and we judge our work by the quotes you win, not the clicks you get.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "How we work",
        paras: [],
        items: [
          {
            h3: "You own everything",
            paras: [
              "Your website, ad accounts and Google Business Profile are in your name. If you ever leave, it all goes with you.",
            ],
          },
          {
            h3: "Clear scope and price",
            paras: [
              "You know what you’re getting each month and what it costs before we start.",
            ],
          },
          {
            h3: "Reports you can read",
            paras: [
              "Each month we show you calls, enquiries and where they came from. No jargon.",
            ],
          },
        ],
        after: [],
      },
      {
        kind: "fit",
        h2: "Who we work with",
        paras: [
          "We focus on businesses where one job is worth thousands, not tens of dollars.",
        ],
        items: [
          {
            h3: "Our clients",
            paras: [
              "Renovation and extension builders",
              "Roofers and roof restorers",
              "Solar and battery installers",
              "Demolition contractors",
              "Joiners and cabinet makers",
            ],
          },
          {
            h3: "Probably not for us",
            paras: [
              "Online shops",
              "Businesses that want the cheapest option",
              "Anyone who can’t call back new enquiries the same day",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Let’s talk about your next job.",
        ctaLines: ["Let’s talk about", "your next", "job."],
        paras: [
          "Tell us what work you want more of. We’ll tell you honestly if we can help.",
        ],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/services/": {
    name: "Services overview",
    status: "Draft for review",
    eyebrow: "Services",
    h1: "More enquiries for the work you want.",
    intro: [
      "We help renovation, roofing, solar, demolition and joinery businesses get found online and turn that attention into quotes.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "What we do",
        paras: [],
        items: [
          {
            h3: "SEO and Google Maps",
            paras: [
              "Show up on Google and Maps when locals search for what you do.",
            ],
          },
          {
            h3: "Google Ads",
            paras: [
              "Appear at the top of Google when someone is ready to get a quote.",
            ],
          },
          {
            h3: "Facebook and Instagram ads",
            paras: [
              "Put your best work in front of homeowners planning a project.",
            ],
          },
          {
            h3: "Website design",
            paras: [
              "A fast, clear website that makes it easy to call or ask for a quote.",
            ],
          },
          {
            h3: "AI and automation",
            paras: [
              "Reply to every missed call and enquiry, even when you’re on site.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "You don’t need all of it",
        paras: [
          "Most businesses start with one thing, usually a better website or Google Ads. We’ll look at what’s working now and tell you where your next dollar will do the most good.",
        ],
        items: [],
        after: [],
      },
      {
        kind: "steps",
        h2: "How it works",
        paras: [],
        items: [
          {
            h3: "Quick call",
            paras: ["Tell us about your business and the jobs you want."],
          },
          {
            h3: "Plan and price",
            paras: ["You get a clear plan and a fixed monthly price."],
          },
          {
            h3: "We set it up",
            paras: ["Pages, campaigns and tracking, all built and tested."],
          },
          {
            h3: "Monthly check-in",
            paras: ["We go through calls and enquiries, then adjust."],
          },
        ],
        after: [],
      },
      {
        h2: "Not sure where to start?",
        ctaLines: ["Not sure where", "to", "start?"],
        paras: [
          "Book a call. We’ll look at what you have and point you in the right direction.",
        ],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/google-ads/": {
    name: "Google Ads",
    status: "Draft for review",
    eyebrow: "Google Ads management",
    h1: "Be the first call when someone needs a quote.",
    intro: [
      "When a homeowner searches for a roofer, builder or solar installer, they usually call one of the first businesses they see. We put you there, and make sure you only pay for the right searches.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "Where your money goes",
        paras: [],
        items: [
          {
            h3: "Only the searches you want",
            paras: [
              "We block searches for DIY tips, jobs and supplies, so your budget goes on people ready to hire.",
            ],
          },
          {
            h3: "Only the suburbs you service",
            paras: [
              "Your ads show where you want to work, not two hours away.",
            ],
          },
          {
            h3: "Ads that go somewhere useful",
            paras: [
              "Each ad leads to a page about that service, with an easy way to call or ask for a quote.",
            ],
          },
        ],
        after: [],
      },
      {
        kind: "checklist",
        h2: "What’s included",
        paras: ["Set up properly once, then checked every week."],
        items: [
          { h3: "Campaign setup or rebuild", paras: [] },
          { h3: "Keywords for each service and area", paras: [] },
          { h3: "Ads written for each service", paras: [] },
          { h3: "Weekly checks for wasted clicks", paras: [] },
          { h3: "Call and form tracking", paras: [] },
          { h3: "A monthly report in plain English", paras: [] },
        ],
        after: [],
      },
      {
        kind: "fit",
        h2: "Is it right for you?",
        paras: [],
        items: [
          {
            h3: "A good fit if",
            paras: [
              "You have room to take on more work",
              "You know which jobs you want more of",
              "Someone can answer or return calls the same day",
            ],
          },
          {
            h3: "Not yet if",
            paras: [
              "You’re booked out for months",
              "You need work tomorrow with no budget to test",
            ],
          },
        ],
        after: [],
      },
      {
        kind: "faq",
        h2: "Common questions",
        paras: [],
        items: [
          {
            h3: "How much should I spend?",
            paras: [
              "It depends on your area and the work you want. We’ll work it out together from what a job is worth to you and how many quotes you usually win. Our fee is always shown separately from what you pay Google.",
            ],
          },
          {
            h3: "How soon will the phone ring?",
            paras: [
              "Ads can bring in calls within days of going live. It usually takes a couple of months of data to get the cost per enquiry where it should be.",
            ],
          },
          {
            h3: "Can you fix my existing account?",
            paras: [
              "Yes. We’ll review it first and tell you what’s worth keeping.",
            ],
          },
          {
            h3: "Who owns the account?",
            paras: ["You do. It’s set up in your name and stays yours."],
          },
        ],
        after: [],
      },
      {
        h2: "Want more quote requests?",
        ctaLines: ["Want more", "quote", "requests?"],
        paras: [
          "Book a call. We’ll look at your area and tell you what Google Ads could realistically do for you.",
        ],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/seo/": {
    name: "SEO",
    status: "Draft for review",
    eyebrow: "SEO and Google Maps",
    h1: "Show up when locals search for what you do.",
    intro: [
      "Most people find a builder, roofer or solar installer on Google. We help your business appear on the map and on the first page, in the suburbs you want to work in.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        kind: "statement",
        h2: "Ads stop when you stop paying. SEO keeps working.",
        paras: [
          "Ranking takes a few months. Once you’re there, it keeps bringing in enquiries without paying for every click.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "What we work on",
        paras: [],
        items: [
          {
            h3: "Your Google Business Profile",
            paras: [
              "The listing that shows on Maps. We fill it out properly, add photos of your work and help you collect reviews.",
            ],
          },
          {
            h3: "Your website",
            paras: [
              "A clear page for each service and area you cover, written for people first and Google second.",
            ],
          },
          {
            h3: "Reviews and listings",
            paras: [
              "More reviews and the same details everywhere online, so Google trusts your business.",
            ],
          },
        ],
        after: [],
      },
      {
        kind: "steps",
        h2: "Your first three months",
        paras: [],
        items: [
          {
            h3: "Month 1",
            paras: [
              "Fix the basics: your Maps listing, site speed and broken pages.",
            ],
          },
          {
            h3: "Month 2",
            paras: ["Build pages for your main services and areas."],
          },
          {
            h3: "Month 3",
            paras: ["Set up a simple way to ask happy customers for reviews."],
          },
          {
            h3: "Every month",
            paras: ["A short report on rankings, calls and enquiries."],
          },
        ],
        after: [],
      },
      {
        kind: "faq",
        h2: "Common questions",
        paras: [],
        items: [
          {
            h3: "How long does SEO take?",
            paras: [
              "Most businesses see movement in three to six months. Busy services in competitive areas take longer.",
            ],
          },
          {
            h3: "Do I need a page for every suburb?",
            paras: [
              "No. A few strong pages for the areas you work in most will beat dozens of thin ones.",
            ],
          },
          {
            h3: "Is SEO better than Google Ads?",
            paras: [
              "They do different jobs. [Google Ads](/google-ads/) brings calls now, SEO builds over time. Many businesses use both.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Get found in your area.",
        ctaLines: ["Get found", "in your", "area."],
        paras: [
          "Tell us your services and suburbs. We’ll show you where you rank now and what it would take to move up.",
        ],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/facebook-ads/": {
    name: "Meta Ads",
    status: "Draft for review",
    eyebrow: "Facebook and Instagram ads",
    h1: "Put your best work in front of homeowners.",
    intro: [
      "People plan renovations, new roofs and solar months ahead. Facebook and Instagram ads show them your finished jobs while they’re deciding who to call.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        kind: "statement",
        h2: "The best ad is a job you’ve already done.",
        paras: [],
        items: [],
        after: [],
      },
      {
        h2: "What we do",
        paras: [],
        items: [
          {
            h3: "Ads from your real jobs",
            paras: [
              "Before and after photos and short clips from your phone. Real work beats stock photos.",
            ],
          },
          {
            h3: "Forms that filter",
            paras: [
              "A few quick questions (suburb, type of job, timing) so you only call people worth quoting.",
            ],
          },
          {
            h3: "Enquiries sent straight to you",
            paras: [
              "Every new enquiry lands on your phone the moment it comes in, so nobody goes cold.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "When it works best",
        paras: [
          "Facebook and Instagram suit bigger jobs people plan ahead: kitchens, extensions, roof restorations, solar.",
          "If you need urgent calls today, [Google Ads](/google-ads/) is the better place to start.",
        ],
        items: [],
        after: [],
      },
      {
        kind: "faq",
        h2: "Common questions",
        paras: [],
        items: [
          {
            h3: "Do I need professional photos?",
            paras: [
              "No. Phone photos and short clips work well. We’ll tell you what to capture on your next job.",
            ],
          },
          {
            h3: "Will I get junk enquiries?",
            paras: [
              "Some, at first. The right questions on the form cut most of them out, and we keep adjusting based on which enquiries turn into quotes.",
            ],
          },
          {
            h3: "How much should I spend?",
            paras: [
              "We’ll suggest a starting budget based on your area and the jobs you want. Our fee is always separate from your ad spend.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Show us your best job.",
        ctaLines: ["Show us", "your best", "job."],
        paras: [
          "Send us a recent project. We’ll show you how we’d turn it into an ad.",
        ],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/web-design/": {
    name: "Web design",
    status: "Draft for review",
    eyebrow: "Website design",
    h1: "A website that turns visitors into quote requests.",
    intro: [
      "Most homeowners check your website before they call. We build fast, simple sites that show your work, build trust and make it easy to get in touch.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "Built to bring in work",
        paras: [
          "A good-looking site that doesn’t get calls is just a brochure. We plan every page around one question: does this make it easier for the right customer to get in touch?",
        ],
        items: [],
        after: [],
      },
      {
        kind: "checklist",
        h2: "Every site includes",
        paras: [],
        items: [
          { h3: "Designed for phones first", paras: [] },
          { h3: "A page for each service", paras: [] },
          { h3: "A gallery of your real projects", paras: [] },
          { h3: "Quote forms that ask the right questions", paras: [] },
          { h3: "Tap-to-call on every page", paras: [] },
          { h3: "Your Google reviews on show", paras: [] },
          { h3: "SEO basics set up from day one", paras: [] },
          { h3: "Call and form tracking", paras: [] },
        ],
        after: [],
      },
      {
        h2: "Quote forms that save you a trip",
        paras: [
          "Ask the right questions up front and you know the job before you pick up the phone. For a demolition company, that looks like this:",
        ],
        items: [
          {
            h3: "What’s the job?",
            paras: ["Full demolition, partial, or just the inside?"],
          },
          {
            h3: "Where is it?",
            paras: ["Suburb and site access, before anyone drives out."],
          },
          {
            h3: "Any photos or plans?",
            paras: ["Customers upload them straight from their phone."],
          },
        ],
        after: [],
      },
      {
        kind: "steps",
        h2: "How a build works",
        paras: [],
        items: [
          { h3: "Plan", paras: ["We agree on the pages, content and price."] },
          { h3: "Design", paras: ["You see and approve the design first."] },
          {
            h3: "Build",
            paras: ["We build it and test every form and phone link."],
          },
          {
            h3: "Launch",
            paras: ["We go live and redirect old pages to keep your rankings."],
          },
        ],
        after: [],
      },
      {
        kind: "faq",
        h2: "Common questions",
        paras: [],
        items: [
          {
            h3: "Can you fix my current site instead?",
            paras: [
              "Often, yes. We’ll tell you honestly whether a fix or a rebuild makes more sense.",
            ],
          },
          {
            h3: "Who writes the words?",
            paras: [
              "We do, after a short chat with you. You check everything before it goes live.",
            ],
          },
          {
            h3: "Do I own the website?",
            paras: ["Yes. The site and the domain are yours."],
          },
        ],
        after: [],
      },
      {
        h2: "Ready for a better website?",
        ctaLines: ["Ready for a", "better", "website?"],
        paras: [
          "Send us your current site. We’ll tell you what’s costing you enquiries.",
        ],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/ai-automation/": {
    name: "AI and automation",
    status: "Draft for review",
    eyebrow: "AI and automation",
    h1: "Never lose a job to a missed call.",
    intro: [
      "You can’t answer the phone on a roof. Our automations reply to every missed call and enquiry within seconds, so customers don’t move on to the next business.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        kind: "steps",
        h2: "How missed-call text back works",
        paras: [],
        items: [
          {
            h3: "You miss a call",
            paras: ["You’re on site and can’t pick up."],
          },
          {
            h3: "They get a text",
            paras: ["“Sorry we missed you. What can we help with?”"],
          },
          {
            h3: "They reply",
            paras: ["Suburb, type of job and photos, in their own words."],
          },
          {
            h3: "You call back ready",
            paras: ["A short summary tells you what the job is."],
          },
        ],
        after: [],
      },
      {
        h2: "What we can automate",
        paras: [],
        items: [
          {
            h3: "Missed-call text back",
            paras: ["An instant reply to every call you can’t take."],
          },
          {
            h3: "Enquiry follow-up",
            paras: [
              "Text and email reminders until the customer books a time.",
            ],
          },
          {
            h3: "Review requests",
            paras: [
              "A message after each finished job asking for a Google review.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Where AI fits in",
        paras: [
          "AI reads long messages and pulls out what matters: the job, the suburb, the timing. Your team still handles the pricing and the conversation.",
          "It saves you time. It doesn’t replace you.",
        ],
        items: [],
        after: [],
      },
      {
        kind: "faq",
        h2: "Common questions",
        paras: [],
        items: [
          {
            h3: "Will it work with my business number?",
            paras: [
              "In most cases, yes. We check how your phone and website are set up before we start.",
            ],
          },
          {
            h3: "Do I need new software?",
            paras: [
              "We set everything up in one system that handles calls, texts and enquiries together, and show you how to use it.",
            ],
          },
          {
            h3: "Will customers know it’s automated?",
            paras: [
              "The messages are short and written to sound like you. Most people just appreciate the quick reply.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Stop losing jobs to missed calls.",
        ctaLines: ["Stop losing jobs", "to missed", "calls."],
        paras: ["Book a call and we’ll show you how it would work for you."],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },
};
