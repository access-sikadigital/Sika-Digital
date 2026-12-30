import type { Metadata } from "next";
import { money, planFaqs, plans, prices } from "@/config/offers";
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
import { ProfileArt } from "@/components/offers/OfferArt";
import { cn } from "@/lib/utils";

/** Unlisted: noindex, not in the sitemap, not linked from the site. */
export const metadata: Metadata = {
  title: `${plans.name} | Sika Digital`,
  description: plans.intro,
  robots: { index: false, follow: false },
};

const minimum = (monthly: number) =>
  `${money(monthly * prices.minMonths)} + GST in total over the first ${prices.minMonths} months.`;

const columns = [
  { ...plans.care, price: prices.care, col: 1 as const, theme: "" },
  {
    ...plans.growth,
    price: prices.growth,
    col: 2 as const,
    theme: "theme-blue",
  },
];

export default function GbpPlanPage() {
  return (
    <>
      <OfferHero
        name={plans.name}
        line={plans.line}
        highlight={plans.highlight}
        intro={plans.intro}
        art={<ProfileArt />}
        price={
          <>
            <p className="font-display text-h2">
              {money(prices.care)}
              <span className="mx-3 font-sans text-lead tracking-normal text-foreground/85">
                or
              </span>
              {money(prices.growth)}
              <span className="ml-3 font-sans text-lead tracking-normal text-foreground/85">
                + GST a month
              </span>
            </p>
            <p className="mt-2 text-body text-muted">
              {prices.minMonths} months to start, then month to month. No setup
              fee.
            </p>
            <Button
              href="/offers/gbp-plan/#plans"
              size="lg"
              className="mt-7 w-full sm:w-auto"
            >
              Compare the plans
            </Button>
          </>
        }
      />

      <section
        id="plans"
        aria-label="Care and Growth"
        className="border-t border-line py-20 lg:py-28"
      >
        <Container>
          <h2 className={offerH2}>Care or Growth, set work each month</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {columns.map((p) => (
              <article
                key={p.name}
                className={cn(
                  "flex flex-col rounded-card border border-line-strong bg-surface p-6 text-foreground sm:p-9",
                  p.theme && `${p.theme} bg-background`
                )}
              >
                <h3 className="font-display text-h3">{p.name}</h3>
                <p className="mt-4 text-body text-muted lg:min-h-14">
                  {p.copy}
                </p>
                <p className="mt-6 font-display text-h1">
                  {money(p.price)}
                  <span className="ml-2 font-sans text-body tracking-normal text-muted">
                    + GST a month
                  </span>
                </p>
                <p className="mt-3 text-small text-muted">{minimum(p.price)}</p>
                <Button href={orderLink(p.name)} className="mt-7 w-full">
                  {`Order ${p.name}`}
                </Button>
                <dl className="mt-9 border-t border-line-strong">
                  {plans.rows.map((row) => (
                    <div
                      key={row[0]}
                      className="grid grid-cols-2 gap-5 border-b border-line py-4 text-small lg:min-h-20 lg:items-center"
                    >
                      <dt className="text-muted">{row[0]}</dt>
                      <dd
                        className={row[p.col] ? "font-semibold" : "text-faint"}
                      >
                        {row[p.col] || "Not included"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Bundle on="plans" />
      <Questions faqs={planFaqs} />
      <Order
        options={[
          ...columns.map((p) => ({
            name: p.name,
            price: `${money(p.price)} a month`,
            note: minimum(p.price),
          })),
          ...bundleOptions,
        ]}
      />
    </>
  );
}
