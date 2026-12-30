import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { newYear, notIncluded, type Benefit } from "@/config/offers";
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
export const orderLink = (option: string, ask = "") =>
  `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `${newYear.tag}: ${option}`
  )}&body=${encodeURIComponent(
    `Hi Sika Digital,\n\nI'd like to order: ${option}\n${ask}\nBusiness name:\nBest number to call:\n`
  )}`;

/** Fireworks made from the Sika mark. [position and size, colour, delay] */
const bursts: [string, string, string][] = [
  ["-top-10 -right-2 w-20 lg:-top-14 lg:-right-8 lg:w-28", "text-lime", "0s"],
  ["-top-16 left-[42%] w-9 lg:-top-24 lg:w-12", "text-lime", "0.7s"],
  ["top-[4%] -left-3 w-8 lg:-left-9 lg:w-11", "text-lime", "1.3s"],
];

/** "2027" standing behind the drawing, with the bursts around it. */
function NewYearArt({ children }: { children: ReactNode }) {
  return (
    <div className="relative mt-14 lg:mt-10">
      <p
        aria-hidden
        className="relative z-10 text-center font-display text-[clamp(7rem,33vw,11rem)] leading-[0.72] tracking-[-0.06em] text-white lg:text-[clamp(9rem,16.5vw,15rem)]"
      >
        {newYear.year}
      </p>
      {bursts.map(([place, colour, delay]) => (
        <span
          key={place}
          aria-hidden
          className={`absolute animate-pulse ${place} ${colour}`}
          style={{ animationDelay: delay }}
        >
          <Logomark color="currentColor" decorative />
        </span>
      ))}
      <div className="relative z-20 -mt-3 lg:-mt-5">{children}</div>
    </div>
  );
}

/** The offer's label, used in the hero and on the add-on strip. */
export function NewYearTag({ className = "" }: { className?: string }) {
  return (
    <p
      className={`inline-block rounded-sm px-3 py-1.5 font-display text-h4 leading-none ${className}`}
    >
      {newYear.tag}
    </p>
  );
}

export function OfferHero({
  name,
  theme,
  line,
  highlight,
  intro,
  price,
  art,
}: {
  name?: string;
  theme: string;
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
          <NewYearTag className="bg-blue text-white" />
          <p className="mt-4 text-lead font-semibold text-accent">
            {name ? `${name}. ${theme}` : theme}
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
        <Reveal className="mx-auto w-full max-w-lg lg:max-w-none">
          <NewYearArt>{art}</NewYearArt>
        </Reveal>
      </Container>
    </section>
  );
}

/** A line of work, ticked. */
export function Tick() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="mt-[0.2em] size-6 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
    >
      <path d="M4 12.5 10 18.5 20.5 6" />
    </svg>
  );
}

/** Why the work matters to the client, in three points. */
export function Benefits({ items }: { items: Benefit[] }) {
  return (
    <section
      aria-label="Why it matters"
      className="theme-light bg-background py-16 text-foreground lg:py-24"
    >
      <Container>
        <h2 className={h2}>Why it matters</h2>
        <ul className="mt-10 grid gap-9 lg:grid-cols-3 lg:gap-12">
          {items.map((b) => (
            <li key={b.title} className="border-t-2 border-blue pt-6">
              <h3 className="font-display text-h4 leading-tight">{b.title}</h3>
              <p className="mt-3 text-lead text-muted">{b.copy}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** One offer linking the two pages: a heading, a line and one action. */
export function AddOn({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <section aria-label={title} className="bg-lime text-ink">
      <Container className="grid gap-8 py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-20 lg:py-20">
        <div className="max-w-3xl">
          <NewYearTag className="mb-5 bg-blue text-white" />
          <h2 className="font-display text-h3 text-balance">{title}</h2>
          <div className="mt-5 space-y-2 text-lead">{children}</div>
        </div>
        <div className="flex flex-col items-start gap-3">{action}</div>
      </Container>
    </section>
  );
}

export function AddOnLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center text-lead font-semibold text-blue underline underline-offset-4 focus-visible:outline-ink"
    >
      {label}
    </Link>
  );
}

export function Questions({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section
      aria-label="Common questions"
      className="theme-light bg-background py-20 text-foreground lg:py-28"
    >
      <Container>
        <h2 className={h2}>Common questions</h2>
        <dl className="mt-10 border-t border-line">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="grid gap-3 border-b border-line py-7 lg:grid-cols-2 lg:gap-16 lg:py-9"
            >
              <dt className="font-display text-h4 leading-tight">{f.q}</dt>
              <dd className="text-lead text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-4xl text-body text-muted">
          {notIncluded} Questions? Email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-semibold text-foreground underline underline-offset-4"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </Container>
    </section>
  );
}

/** The last thing on the setup page: the price and one button. */
export function OrderBand({
  title,
  children,
  button,
}: {
  title: string;
  children: ReactNode;
  button: ReactNode;
}) {
  return (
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
        <h2 className={h2}>{title}</h2>
        <div className="mt-6 max-w-xl text-lead text-foreground/85">
          {children}
        </div>
        <div className="mt-8">{button}</div>
      </Container>
    </section>
  );
}

export function OfferFooter() {
  return (
    <footer className="border-t border-line bg-background py-8">
      <Container className="text-small text-faint">
        © {new Date().getFullYear()} {siteConfig.legalName || siteConfig.name}.
        Melbourne, Australia.
      </Container>
    </footer>
  );
}

export { h2 as offerH2 };
