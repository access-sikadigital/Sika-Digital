import type { CopyPageData } from "@/config/copy-v1";

/**
 * WEBSITE COPY, VERSION 2 (trades positioning)
 *
 * Source: the Google Doc "Sika Digital | Website copy for Australian trades",
 * linked from the Page copy column of the Website Scope sitemap. Covers the
 * seven pages that doc writes: About, Services overview, Google Ads, SEO,
 * Meta Ads, Web development and AI & automation. CopyPage reads this map
 * first and falls back to V1 for every other route.
 *
 * Body text is word for word from the doc. Layout-only changes:
 *   · Each doc page opens with a hook and a positioning line. The hook's
 *     first question is the H1 on About (the doc's "About Sika Digital"
 *     heading is the eyebrow); everywhere else the doc H1 is kept and the
 *     hook plus positioning line form the intro.
 *   · Bold run-in labels ("Choose the work.") become numbered cards.
 *   · The ask line before each "Book a Discovery Call" becomes the closing
 *     blue band. `ctaLines` sets how its headline breaks.
 *   · Inline links use [text](href).
 *
 * Change the doc first, then this file.
 */
export const copyV2: Record<string, CopyPageData> = {
  "/about/": {
    name: "About",
    status: "Draft for review",
    eyebrow: "About Sika Digital",
    h1: "Would you drive across Melbourne to fix a leaking tap?",
    intro: [
      "What if the same customer wanted you to plumb two new bathrooms? The address hasn’t changed. The answer probably has.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "Why we ask about the job first",
        paras: [
          "Sika Digital is a Melbourne digital marketing agency for Australian trades and service businesses. We build [websites](/web-design/) and run [search and social campaigns](/services/) around the jobs you want to take on.",
          "Our founder spent 12 years as a licensed electrician. It’s why we ask how far you’ll travel for each service. For a plumber, we might keep call-out ads close to home and run renovation ads across a wider area.",
          "We’ve worked with Wells Roofing, [Demo Bros](https://www.demobros.com.au/) and Compare Air Conditioning. The details that matter change with the trade. A roofer might want to see the architect’s plans. A demolition estimator might need a photo of the gap between two houses.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "What it’s like to work with us",
        paras: [
          "We’ll follow an enquiry from the first search to the moment your team replies. If quote requests are landing in an inbox nobody checks, fixing that comes first.",
          "You’ll know what we recommend, what it costs and who’s doing the work. Your ad accounts, tracking and Google Business Profile stay in your name.",
          "When we sit down to review the results, we’ll look at which calls turned into site visits and which quotes you won. That’s how we decide where to spend next.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Tell us about a job you’d like more of",
        ctaLines: ["Tell us about a job", "you’d like", "more of."],
        paras: [
          "Where was it? How did the customer find you? What made it worth taking on? That’s a good place to start our first call.",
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
    h1: "Digital marketing services for tradies",
    intro: [
      "If you’ve got room for two more installations next week, should you run ads? Or are there already two outstanding quotes worth following up?",
      "Sika Digital helps Australian plumbers, HVAC contractors, roofers and demolition crews decide where to put their marketing budget.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "Which service do you need?",
        paras: [],
        items: [
          {
            h3: "SEO and local search",
            paras: [
              "Help customers find you on Google Search and Maps. If people know your business by name but can’t find you when they search for a service, we’ll look at your website and Google Business Profile.",
            ],
          },
          {
            h3: "Google Ads",
            paras: [
              "Put you in front of people already looking for a contractor. We can focus your budget on a particular job, like hot water replacement, in the suburbs you want to cover.",
            ],
          },
          {
            h3: "Meta Ads",
            paras: [
              "Let people see your work on Facebook and Instagram. A video showing how your crew restored a tiled roof can help a homeowner decide whether to book an inspection.",
            ],
          },
          {
            h3: "Web design and development",
            paras: [
              "Make it easier to enquire. We build pages that help people check your work, call from their phone or send plans to your estimator.",
            ],
          },
          {
            h3: "AI and automation",
            paras: [
              "Help your office keep up. A missed call can trigger a text, and a long enquiry can become a short job summary for the person calling back.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Do I need all five services?",
        paras: [
          "No. Say you’re getting enquiries for air conditioning installations but few people are booking an assessment. We’d check how quickly your team sees each request, what details come through and who follows up. You may already have enough interest to fill those two spots.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Tell us what’s coming in now",
        ctaLines: ["Tell us what’s", "coming in", "now."],
        paras: ["And what you’d like to see in the diary."],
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
    h1: "Google Ads for the jobs you want to book",
    intro: [
      "Your installation crew has a quiet week ahead, but the phone keeps ringing about air conditioning repairs. Which searches are you paying for?",
      "Sika Digital is a Melbourne Google Ads agency working with tradies across Australia. We manage your search ads around the jobs you can take on and the suburbs you cover.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "Where your ad budget goes",
        paras: [],
        items: [
          {
            h3: "Choose the work",
            paras: [
              "We separate installations from repairs so you can set a budget for each. If the service van is booked out, we can ease back on repairs while keeping installation ads running.",
            ],
          },
          {
            h3: "Check the searches",
            paras: [
              "We look at what people typed before clicking. Searches for spare parts, manuals or job vacancies can eat into your budget. We exclude terms that don’t fit your business.",
            ],
          },
          {
            h3: "Match the page to the ad",
            paras: [
              "A search for ducted cooling takes the homeowner to installation options, recent projects and a way to book an assessment. Someone with a breakdown sees a number to call while your office is open.",
            ],
          },
          {
            h3: "Follow the enquiry",
            paras: [
              "We track calls and forms, then use your booking records to see which campaigns led to quotes and paid work.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "How much should I spend on Google Ads?",
        paras: [
          "Start with what you can afford to spend to win one job. Say you’re comfortable spending $300 on ads per installation and you win one in three quotes. That gives you a target of $100 in ad spend per quote.",
          "We’ll check how many enquiries it takes to get a quote and what clicks cost in your area. You’ll see our management fee separately from the amount you pay Google.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Let’s run the numbers together",
        ctaLines: ["Let’s run the", "numbers", "together."],
        paras: ["How many of your last ten quotes turned into jobs?"],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/seo/": {
    name: "SEO",
    status: "Draft for review",
    eyebrow: "SEO and local search",
    h1: "SEO for tradies who want more local work",
    intro: [
      "Can customers find you if they don’t know your name?",
      "Sika Digital is a Melbourne SEO agency. We help trade businesses across Australia get found on Google Search and Maps when someone nearby needs their services.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "What happens after someone searches?",
        paras: [
          "A homeowner in Preston searches for “hot water replacement”. They want to know if you cover their suburb, whether you replace their type of unit and how soon they can speak to you.",
          "We’d build a page that answers those questions, shows a recent local installation and gives them a number to call. An option to send a photo of the old unit’s label lets your plumber check the model before heading out.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "What our local SEO services cover",
        paras: [],
        items: [
          {
            h3: "Your Google Business Profile",
            paras: [
              "We check your services, opening hours, phone number and coverage. We also help you ask customers for reviews after completed jobs.",
            ],
          },
          {
            h3: "Your website",
            paras: [
              "We fix broken links, organise pages by service and check that Google can find and read them.",
            ],
          },
          {
            h3: "Your enquiries",
            paras: [
              "We check which searches bring people to the site and which pages generate calls and quote requests. Your feedback tells us which services to work on next.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Do I need a page for every suburb?",
        paras: [
          "Usually, no. If you regularly restore terracotta roofs in Camberwell, a page about a recent job there can show which tiles you kept, what you replaced and how the roof turned out. Start with places where you have useful local work to show.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Where would you like to work?",
        ctaLines: ["Where would you", "like to", "work?"],
        paras: [
          "Tell us which service you’d like to be found for and where you’d like to work.",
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
    eyebrow: "Meta Ads",
    h1: "Facebook and Instagram ads for tradies",
    intro: [
      "Every morning, someone drives past a roof you’ve restored without knowing who did the work. A short video in their feed can show them how you did it and who to call about their own place.",
      "Sika Digital is a Melbourne Meta Ads agency for Australian trades. We plan your Facebook and Instagram campaigns and track which enquiries lead to site visits.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "What makes someone stop and ask for a quote?",
        paras: [
          "For a terracotta roof restoration, we’d open with a question: “Can we keep the original tiles?”",
          "We’d show the roof before work started, with your roofer explaining which tiles could stay and why some needed replacing. Then we’d show the finished roof from the same angle and invite viewers to book an inspection.",
          "We can use photos and clips from your phone. We’ll write the ads, edit the footage and test which version brings in the most suitable enquiries.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "What happens when someone responds?",
        paras: [
          "A short form asks what you need to know. Which suburb is the property in? Is the roof tiled or metal? Are they looking for a repair, a restoration or a replacement?",
          "Your team gets the answers and a number to call. Once you tell us which enquiries led to inspections, we can compare the cost per booking for each ad.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Should I use Meta Ads or Google Ads?",
        paras: [
          "Facebook and Instagram work well for projects people can plan ahead, like upgrading to ducted cooling. If you need calls from people with a burst pipe today, we’d start with [Google Ads](/google-ads/).",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Show us a recent job you’re proud of",
        ctaLines: ["Show us a job", "you’re proud", "of."],
        paras: ["We’ll talk through how to turn it into an ad."],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },

  "/web-design/": {
    name: "Web development",
    status: "Draft for review",
    eyebrow: "Web design and development",
    h1: "Web design and development for tradies",
    intro: [
      "Someone with water coming through the ceiling needs your phone number. A builder pricing a knockdown rebuild needs somewhere to send plans. Can they both do that on your site from a phone?",
      "Sika Digital is a Melbourne web design agency. We build fast, mobile-friendly websites that show customers what you do and make it easy to get a quote.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "What should a quote form ask?",
        paras: [
          "For a demolition company, “Tell us about your project” leaves a lot up to the customer. A few direct questions give your estimator a head start.",
        ],
        items: [
          {
            h3: "What needs to go?",
            paras: ["The whole house, a garage or just the interior?"],
          },
          {
            h3: "What’s staying?",
            paras: ["A shared wall, a driveway or a shed at the back?"],
          },
          {
            h3: "What’s the access like?",
            paras: [
              "Add a photo of the side access or attach plans if you have them.",
            ],
          },
        ],
        after: [
          "We send those details to the right person in your office. Someone who needs to talk through the job can still tap to call.",
        ],
      },
      {
        h2: "From the first sketch to launch",
        paras: [
          "We check which pages already bring in work. Then we plan the site, write the copy and build each page around your services, photos and reviews.",
          "Take the [Wells Roofing project gallery](https://www.wellsroofing.com.au/projects). A builder can see a Spanish slate roof in Beaumaris and send through a roofing specification from the same page.",
          "Before launch, we test phone links, file uploads and form delivery. If a page moves, we redirect the old address so existing links still work.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Can you improve my current site?",
        ctaLines: ["Can you improve", "my current", "site?"],
        paras: [
          "Yes. If customers keep getting stuck on the same page, send us the link. We’ll look at what we can fix on the site you have.",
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
    eyebrow: "AI development and automation",
    h1: "AI development and automation for tradies",
    intro: [
      "You miss a call while you’re on site. By the time you get back to the van, you’ve got three more missed calls, two photos of a garage and no idea which number to ring first.",
      "Sika Digital builds custom tools that keep each customer’s calls, messages and job details together. You can see who needs a call back and what they need help with.",
    ],
    cta: "Book a Discovery Call",
    sections: [
      {
        h2: "How a missed call reaches your estimator",
        paras: [],
        items: [
          {
            h3: "The customer gets a text",
            paras: [
              "“Sorry we missed you. What suburb are you in, and what do you need a hand with?”",
            ],
          },
          {
            h3: "They reply in their own words",
            paras: [
              "“Reservoir. We’re knocking down the old garage behind the house. The driveway’s narrow. Can someone take a look next week?”",
            ],
          },
          {
            h3: "Your estimator gets a summary",
            paras: [
              "Garage removal in Reservoir. Narrow access. Site visit requested next week. The original message sits with it, ready to check.",
            ],
          },
          {
            h3: "Your team takes over",
            paras: [
              "The estimator can check the photos and arrange a visit. When they take over, the system stops sending reminders.",
            ],
          },
        ],
        after: [],
      },
      {
        h2: "Where does AI come in?",
        paras: [
          "A simple rule can send the first text. AI can read a longer reply, pull out the job details and flag what’s missing. Your team confirms prices, dates and anything that needs a judgement call.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Will it work with our current software?",
        paras: [
          "Before we quote, we check how your phone system, website and job management software can connect. We start with one task, test it with your team and check what happens when someone gives a vague answer or changes their mind.",
        ],
        items: [],
        after: [],
      },
      {
        h2: "Which task keeps you at the desk after hours?",
        ctaLines: ["What keeps you at", "the desk after", "hours?"],
        paras: [
          "Tell us which task it is. We’ll help you decide what’s worth automating.",
        ],
        items: [],
        after: [],
        cta: "Book a Discovery Call",
      },
    ],
  },
};
