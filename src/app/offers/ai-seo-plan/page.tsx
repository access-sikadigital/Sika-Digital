import type { Metadata } from "next";
import { dates, money, prices, setup, setupFaqs } from "@/config/offers";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  Bundle,
  OfferHero,
  Order,
  Questions,
  bundleOptions,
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

export default function AiSeoPlanPage() {
  return (
    <>
      <OfferHero
        name={setup.name}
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
            <p className="mt-2 text-body text-muted">
              Until {dates.ends}, then {money(prices.setupAfter)}.{" "}
              {money(prices.setupWithPlan)} with the monthly GBP Plan.
            </p>
            <Button
              href={orderLink(setup.name)}
              size="lg"
              className="mt-7 w-full sm:w-auto"
            >
              Order the AI SEO Plan
            </Button>
          </>
        }
      />

      <section
        aria-label="What you get"
        className="border-t border-line py-20 lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className={offerH2}>What you get</h2>
            <p className="mt-6 max-w-sm text-lead text-muted">
              A fixed list of work for one business at one location.
            </p>
          </div>
          <dl className="border-t border-line-strong">
            {setup.specs.map((s) => (
              <div
                key={s.title}
                className="grid gap-3 border-b border-line py-7 sm:grid-cols-[1fr_1.3fr] sm:gap-10"
              >
                <dt className="font-display text-h4 leading-tight">
                  {s.title}
                </dt>
                <dd className="text-body text-muted">{s.copy}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-label="How it works" className="bg-surface py-20 lg:py-28">
        <Container>
          <h2 className={offerH2}>How it works</h2>
          <ol className="mt-12 grid gap-10 lg:grid-cols-3">
            {setup.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-accent pt-6">
                <h3 className="font-display text-h4 leading-tight">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-3 max-w-sm text-body text-muted">{s.copy}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Bundle on="setup" />
      <Questions faqs={setupFaqs} />
      <Order
        options={[
          {
            name: setup.name,
            price: `${money(prices.setup)} once`,
            note: "Plus GST. One-off, no monthly fee.",
          },
          ...bundleOptions,
        ]}
      />
    </>
  );
}
