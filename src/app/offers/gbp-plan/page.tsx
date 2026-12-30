import type { Metadata } from "next";
import {
  dates,
  money,
  planFaqs,
  plans,
  prices,
  routes,
  type Plan,
} from "@/config/offers";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  AddOn,
  AddOnLink,
  Benefits,
  OfferFooter,
  OfferHero,
  Questions,
  Tick,
  offerH2,
  orderLink,
} from "@/components/offers/OfferParts";
import { ProfileArt } from "@/components/offers/OfferArt";
import { cn } from "@/lib/utils";

/** Unlisted: noindex, not in the sitemap, not linked from the site. */
export const metadata: Metadata = {
  title: `${plans.name} | Sika Digital`,
  description: plans.intro,
  robots: { index: false, follow: false },
};

const first = (monthly: number, setup = 0) =>
  money(monthly * prices.minMonths + setup);

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-card border border-line-strong bg-surface p-6 text-foreground sm:p-9",
        plan.recommended && "theme-blue bg-background"
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-h3">{plan.name}</h3>
        {plan.recommended && (
          <p className="rounded-sm bg-lime px-3 py-1 text-body font-semibold text-ink">
            Recommended
          </p>
        )}
      </div>
      <p className="mt-4 text-lead text-foreground/85 lg:min-h-[4.5em]">
        {plan.copy}
      </p>
      <p className="mt-5 font-display text-h1">{money(plan.price)}</p>
      <p className="mt-2 text-lead text-foreground/85">+ GST a month</p>
      <p className="mt-9 text-lead font-semibold">{plan.lead}</p>
      <ul className="mt-5 mb-10 space-y-4 text-lead">
        {plan.items.map((item) => (
          <li key={item} className="flex gap-3">
            <Tick />
            {item}
          </li>
        ))}
      </ul>
      <Button
        href={orderLink(`Google Business Profile plan, ${plan.name}`)}
        size="lg"
        className="mt-auto w-full"
      >
        {`Order ${plan.name}`}
      </Button>
      <p className="mt-5 text-lead text-foreground/85">
        {prices.minMonths}-month minimum, {first(plan.price)} + GST in total.
        Then month to month.
      </p>
    </article>
  );
}

export default function GbpPlanPage() {
  return (
    <>
      <OfferHero
        theme={plans.theme}
        line={plans.line}
        highlight={plans.highlight}
        intro={plans.intro}
        art={<ProfileArt />}
        price={
          <>
            <p className="font-display text-h2">
              <span className="mr-3 font-sans text-lead tracking-normal text-foreground/85">
                From
              </span>
              {money(prices.care)}
              <span className="ml-3 font-sans text-lead tracking-normal text-foreground/85">
                + GST a month
              </span>
            </p>
            <Button
              href="/offers/gbp-plan/#order"
              size="lg"
              className="mt-7 w-full sm:w-auto"
            >
              Choose your plan
            </Button>
          </>
        }
      />

      <Benefits items={plans.benefits} />

      <section
        id="order"
        aria-label="Choose your plan"
        className="border-t border-line py-20 lg:py-28"
      >
        <Container>
          <h2 className={offerH2}>Choose your plan</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.list.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      <AddOn
        title={`Add the AI SEO Plan for ${money(prices.setupWithPlan)} when you start any plan`}
        action={
          <>
            <Button
              href={orderLink(
                "Google Business Profile plan + AI SEO Plan",
                "Monthly plan (Care, Growth or Found):\n"
              )}
              variant="solid"
              size="lg"
            >
              Order both
            </Button>
            <AddOnLink href={routes.setup} label="See what's included" />
          </>
        }
      >
        <p>
          We check what AI tools say about your business and fix your details.
          Pay once, plus GST. Order by {dates.ends}.
        </p>
        <p>
          Total over the first {prices.minMonths} months, plus GST:{" "}
          {plans.list
            .map(
              (p) => `${first(p.price, prices.setupWithPlan)} with ${p.name}`
            )
            .join(", ")}
          .
        </p>
      </AddOn>
      <Questions faqs={planFaqs} />
      <OfferFooter />
    </>
  );
}
