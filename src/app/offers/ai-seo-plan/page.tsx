import type { Metadata } from "next";
import {
  dates,
  money,
  prices,
  routes,
  setup,
  setupFaqs,
} from "@/config/offers";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  AddOn,
  AddOnLink,
  Benefits,
  OfferFooter,
  OfferHero,
  OrderBand,
  Questions,
  Tick,
  offerH2,
  orderLink,
} from "@/components/offers/OfferParts";
import { QuestionArt } from "@/components/offers/OfferArt";

/** Unlisted: noindex, not in the sitemap, not linked from the site. */
export const metadata: Metadata = {
  title: `${setup.name} | Sika Digital`,
  description: setup.intro,
  robots: { index: false, follow: false },
};

const until = `Until ${dates.ends}, then ${money(prices.setupAfter)}.`;

export default function AiSeoPlanPage() {
  return (
    <>
      <OfferHero
        name={setup.name}
        theme={setup.theme}
        line={setup.line}
        highlight={setup.highlight}
        intro={setup.intro}
        art={<QuestionArt />}
        price={
          <>
            <p className="font-display text-h2">
              {money(prices.setup)}
              <span className="ml-3 font-sans text-lead tracking-normal text-foreground/85">
                + GST, once
              </span>
            </p>
            <p className="mt-2 text-body text-muted">{until}</p>
            <Button
              href={orderLink(setup.name)}
              size="lg"
              className="mt-7 w-full sm:w-auto"
            >
              Order AI SEO Plan
            </Button>
          </>
        }
      />

      <Benefits items={setup.benefits} />

      <section
        aria-label="What you get"
        className="border-t border-line py-20 lg:py-28"
      >
        <Container>
          <h2 className={offerH2}>What you get</h2>
          <ul className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {setup.included.map((s) => (
              <li key={s.title} className="flex gap-4">
                <Tick />
                <div>
                  <h3 className="font-display text-h4 leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-lead text-muted">{s.copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <AddOn
        title={`Get it for ${money(prices.setupWithPlan)} + GST when you start a monthly Google plan`}
        action={<AddOnLink href={routes.plans} label="See the monthly plans" />}
      >
        <p>
          We look after your Google Business Profile, from {money(prices.care)}{" "}
          + GST a month. Order both by {dates.ends}.
        </p>
      </AddOn>
      <Questions faqs={setupFaqs} />
      <OrderBand
        title="Be ready for 2027"
        button={
          <Button
            href={orderLink(setup.name)}
            size="lg"
            className="w-full sm:w-auto"
          >
            Order by email
          </Button>
        }
      >
        <p>
          The {setup.name} is {money(prices.setup)} + GST, once. {until}
        </p>
      </OrderBand>
      <OfferFooter />
    </>
  );
}
