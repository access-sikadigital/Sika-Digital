import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { dates, money, notIncluded, prices, routes } from "@/config/offers";
import { NOISE, TORN } from "@/lib/torn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Logomark } from "@/components/brand/Logo";

/**
 * Shared sections for the unlisted client offer pages (/offers/...).
 * All prices and copy come from config/offers.ts.
 */

const h2 = "font-display text-h2 text-foreground";

/** Opens an email with the option already in the subject line. */
export const orderLink = (option: string) =>
  `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `New Year offer: ${option}`
  )}&body=${encodeURIComponent(
    `Hi Sika Digital,\n\nI'd like to order: ${option}\n\nBusiness name:\nBest number to call:\n`
  )}`;

export function OfferHero({
  name,
  line,
  highlight,
  intro,
  price,
  art,
}: {
  name: string;
  line: string;
  highlight: string;
  intro: string;
  price: ReactNode;
  art: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 glow-blue"
      />
      <Container className="relative z-10 grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="font-display text-h4 text-accent">{name}</p>
          <p className="mt-2 text-body text-muted">
            New Year offer for Sika Digital clients
          </p>
          <h1
            className="mt-6 font-sans text-[clamp(2.3rem,10vw,4rem)] leading-[0.94] font-black tracking-[-0.045em] text-foreground [word-spacing:0.08em] lg:text-[clamp(3.25rem,5.1vw,5.25rem)]"
            style={{ fontStretch: "88%" }}
          >
            <span className="block">{line}</span>
            <span className="relative mt-[0.16em] -ml-[0.06em] inline-block -rotate-[1.5deg] px-[0.24em] pt-[0.06em] pb-[0.1em] text-blue">
              <span
                aria-hidden
                className="absolute inset-0 bg-lime"
                style={{ clipPath: TORN }}
              >
                <span
                  className="absolute inset-0 opacity-35 mix-blend-multiply"
                  style={{ backgroundImage: NOISE }}
                />
              </span>
              <span className="relative">{highlight}</span>
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-lead text-foreground/85">{intro}</p>
          <div className="mt-8">{price}</div>
        </div>
        <Reveal className="mx-auto w-full max-w-lg lg:max-w-none">{art}</Reveal>
      </Container>
    </section>
  );
}

/** Setup and a plan together. Links across to the other page. */
export function Bundle({ on }: { on: "setup" | "plans" }) {
  const other =
    on === "setup"
      ? { href: routes.plans, label: "Compare GBP Plan Care and Growth" }
      : { href: routes.setup, label: "See what's in the AI SEO Plan" };
  return (
    <section aria-label="Order both plans" className="bg-lime text-ink">
      <Container className="grid gap-10 py-16 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-20 lg:py-24">
        <p className="font-display text-[clamp(5rem,16vw,11rem)] leading-[0.8] tracking-[-0.06em] text-blue">
          {money(prices.setupWithPlan)}
        </p>
        <div className="max-w-2xl">
          <h2 className="font-display text-h3">
            Order both and the AI SEO Plan is {money(prices.setupWithPlan)}, not{" "}
            {money(prices.setup)}
          </h2>
          <p className="mt-5 text-lead">
            Pay {money(prices.setupWithPlan)} + GST once for the AI SEO Plan
            when you start GBP Plan Care or Growth by {dates.ends}. After that
            it&apos;s {money(prices.setupAfter)}.
          </p>
          <Link
            href={other.href}
            className="mt-6 inline-flex min-h-11 items-center font-semibold text-blue underline underline-offset-4 focus-visible:outline-ink"
          >
            {other.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function Questions({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section
      aria-label="Before you order"
      className="theme-light bg-background py-20 text-foreground lg:py-28"
    >
      <Container className="grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <div>
          <h2 className={h2}>Before you order</h2>
          <dl className="mt-10 border-t border-line">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-line py-7">
                <dt className="font-display text-h4 leading-tight">{f.q}</dt>
                <dd className="mt-3 max-w-2xl text-body text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="self-start rounded-card bg-surface p-7 lg:p-9">
          <h3 className="font-display text-h4 leading-tight">Not included</h3>
          <ul className="mt-5 divide-y divide-line">
            {notIncluded.map((n) => (
              <li key={n} className="py-3 text-body text-muted">
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-small text-muted">
            Ask us and we&apos;ll quote these separately. Each order covers one
            business at one location.
          </p>
        </div>
      </Container>
    </section>
  );
}

export type OrderOption = { name: string; price: string; note: string };

const plus = (plan: number) => prices.setupWithPlan + plan * prices.minMonths;

export const bundleOptions: OrderOption[] = [
  {
    name: "AI SEO Plan + GBP Plan Care",
    price: `${money(prices.setupWithPlan)} once, then ${money(prices.care)} a month`,
    note: `${money(plus(prices.care))} + GST in total over the first ${prices.minMonths} months.`,
  },
  {
    name: "AI SEO Plan + GBP Plan Growth",
    price: `${money(prices.setupWithPlan)} once, then ${money(prices.growth)} a month`,
    note: `${money(plus(prices.growth))} + GST in total over the first ${prices.minMonths} months.`,
  },
];

export function Order({ options }: { options: OrderOption[] }) {
  return (
    <>
      <section
        id="order"
        aria-label="Order"
        className="theme-blue grain relative overflow-hidden bg-background py-20 text-foreground lg:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-[12%] hidden w-[34rem] opacity-[0.12] lg:block"
        >
          <Logomark color="lime" decorative />
        </div>
        <Container className="relative z-10">
          <h2 className={h2}>Choose your option</h2>
          <p className="mt-6 max-w-xl text-lead text-muted">
            The button opens an email to us with your choice filled in. The New
            Year price for the AI SEO Plan ends {dates.ends}.
          </p>
          <ul className="mt-12 border-t border-line-strong">
            {options.map((o) => (
              <li
                key={o.name}
                className="grid gap-5 border-b border-line-strong py-7 lg:grid-cols-[1fr_1.3fr_auto] lg:items-center lg:gap-10"
              >
                <h3 className="font-display text-h4 leading-tight">{o.name}</h3>
                <div>
                  <p className="text-lead">{o.price}</p>
                  <p className="text-small text-muted">{o.note}</p>
                </div>
                <Button
                  href={orderLink(o.name)}
                  aria-label={`Order ${o.name} by email`}
                  className="w-full sm:w-auto sm:justify-self-start"
                >
                  Order by email
                </Button>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-body text-muted">
            Prefer to write your own? Email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-accent underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            . All prices are in Australian dollars, plus GST.
          </p>
        </Container>
      </section>
      <footer className="border-t border-line bg-background py-8">
        <Container className="text-small text-faint">
          © {new Date().getFullYear()} {siteConfig.legalName || siteConfig.name}
          . Melbourne, Australia.
        </Container>
      </footer>
    </>
  );
}

export { h2 as offerH2 };
