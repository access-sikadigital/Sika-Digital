import type { ReactNode } from "react";
import type { CopySection } from "@/config/copy-v1";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SplitLines } from "@/components/motion/SplitLines";
import { cn } from "@/lib/utils";

/**
 * COPY BLOCKS
 *
 * The extra section shapes CopyPage can render, chosen by `section.kind`:
 *
 *   steps      numbered row joined by a rule, one short line each
 *   checklist  "what's included" ticks, two columns
 *   fit        good fit / not the right fit, side by side
 *   faq        native <details> accordion, so it works without JS and the
 *              answers stay in the HTML for search
 *   statement  one large line, nothing else
 *
 * All of them use the same tokens and type scale as the rest of the site, so
 * they read as the same system, not a bolted-on template.
 */

type BlockProps = {
  section: CopySection;
  surface: boolean;
  render: (text: string) => ReactNode;
};

function Heading({ section, render }: Omit<BlockProps, "surface">) {
  return (
    <div className="lg:flex lg:items-end lg:gap-16">
      <SplitLines
        as="h2"
        className="max-w-[20ch] font-display text-h2 leading-[0.94] text-foreground lg:shrink-0"
      >
        {section.h2}
      </SplitLines>
      {section.paras.length ? (
        <Reveal
          delay={0.1}
          className="mt-8 max-w-text lg:mt-0 lg:min-w-0 lg:flex-1 lg:border-l lg:border-line lg:pb-2 lg:pl-12"
        >
          {section.paras.map((p, i) => (
            <p key={i} className={cn("text-lead text-muted", i > 0 && "mt-4")}>
              {render(p)}
            </p>
          ))}
        </Reveal>
      ) : null}
    </div>
  );
}

function Tick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path
        d="M2.5 8.5L6 12l7.5-8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

function Cross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path
        d="M3.5 3.5l9 9M12.5 3.5l-9 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function Steps({ section, render }: BlockProps) {
  const n = section.items.length;
  return (
    <>
      <Heading section={section} render={render} />
      <ol
        className={cn(
          "mt-14 grid gap-10 lg:mt-20 lg:gap-6",
          n === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"
        )}
      >
        {section.items.map((item, i) => (
          <Reveal as="li" key={item.h3} delay={i * 0.08} className="relative">
            <div className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-accent font-mono text-small text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden
                className="hidden h-px flex-1 bg-line lg:block"
              />
            </div>
            <h3 className="mt-6 font-display text-h4 leading-[0.94] text-foreground">
              {item.h3}
            </h3>
            {item.paras.map((p, j) => (
              <p key={j} className="mt-3 max-w-[32ch] text-body text-muted">
                {render(p)}
              </p>
            ))}
          </Reveal>
        ))}
      </ol>
    </>
  );
}

export function Checklist({ section, surface, render }: BlockProps) {
  return (
    <div className="lg:flex lg:items-start lg:gap-16 xl:gap-24">
      <div className="lg:w-[40%] lg:shrink-0">
        <SplitLines
          as="h2"
          className="max-w-[16ch] font-display text-h2 leading-[0.94] text-foreground"
        >
          {section.h2}
        </SplitLines>
        {section.paras.map((p, i) => (
          <p key={i} className="mt-6 max-w-text text-lead text-muted">
            {render(p)}
          </p>
        ))}
      </div>
      <Reveal
        delay={0.1}
        className={cn(
          "mt-10 rounded-card border border-line p-7 lg:mt-0 lg:min-w-0 lg:flex-1 lg:p-10",
          surface ? "bg-background" : "bg-surface"
        )}
      >
        <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {section.items.map((item) => (
            <li key={item.h3} className="flex items-start gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-background">
                <Tick className="size-3.5" />
              </span>
              <span className="text-body text-foreground">{item.h3}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export function Fit({ section, surface, render }: BlockProps) {
  const [yes, no] = section.items;
  const col = (item: typeof yes, good: boolean, i: number): ReactNode =>
    item ? (
      <Reveal
        key={item.h3}
        delay={i * 0.08}
        className={cn(
          "h-full rounded-card border p-7 lg:p-10",
          good ? "border-accent" : "border-line",
          surface ? "bg-background" : "bg-surface"
        )}
      >
        <p className="eyebrow text-accent">{item.h3}</p>
        <ul className="mt-6 space-y-4">
          {item.paras.map((p) => (
            <li key={p} className="flex items-start gap-3">
              {good ? (
                <Tick className="mt-1 size-4 shrink-0 text-accent" />
              ) : (
                <Cross className="mt-1 size-4 shrink-0 text-faint" />
              )}
              <span className="text-body text-foreground">{render(p)}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    ) : null;

  return (
    <>
      <Heading section={{ ...section, items: [] }} render={render} />
      <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-2">
        {col(yes, true, 0)}
        {col(no, false, 1)}
      </div>
    </>
  );
}

export function Faq({ section, render }: BlockProps) {
  return (
    <div className="lg:flex lg:items-start lg:gap-16 xl:gap-24">
      <div className="lg:w-[36%] lg:shrink-0">
        <SplitLines
          as="h2"
          className="max-w-[14ch] font-display text-h2 leading-[0.94] text-foreground"
        >
          {section.h2}
        </SplitLines>
      </div>
      <Reveal delay={0.1} className="mt-10 lg:mt-0 lg:min-w-0 lg:flex-1">
        <div className="border-t border-line">
          {section.items.map((item) => (
            <details key={item.h3} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="duration-base font-display text-h4 leading-[1.05] text-foreground transition-colors group-hover:text-accent">
                  {item.h3}
                </h3>
                <span
                  aria-hidden
                  className="duration-base grid size-9 shrink-0 place-items-center rounded-full border border-line text-foreground transition-transform group-open:rotate-45"
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
                    <path
                      d="M8 2v12M2 8h12"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
              </summary>
              <div className="max-w-text pb-7">
                {item.paras.map((p, i) => (
                  <p
                    key={i}
                    className={cn("text-body text-muted", i > 0 && "mt-4")}
                  >
                    {render(p)}
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

export function Statement({ section, render }: BlockProps) {
  return (
    <div className="max-w-5xl">
      <SplitLines
        as="p"
        className="font-display text-h2 leading-[0.98] text-foreground"
      >
        {section.h2}
      </SplitLines>
      {section.paras.map((p, i) => (
        <Reveal key={i} delay={0.15}>
          <p className="mt-8 max-w-text text-lead text-muted">{render(p)}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Block(props: BlockProps) {
  switch (props.section.kind) {
    case "steps":
      return <Steps {...props} />;
    case "checklist":
      return <Checklist {...props} />;
    case "fit":
      return <Fit {...props} />;
    case "faq":
      return <Faq {...props} />;
    case "statement":
      return <Statement {...props} />;
    default:
      return null;
  }
}

/** Wrapper with the same rhythm and alternating surface as CopyPage. */
export function BlockSection(props: BlockProps) {
  return (
    <section
      className={cn(
        "py-(--spacing-section)",
        props.surface && "border-y border-line bg-surface"
      )}
    >
      <Container>
        <Block {...props} />
      </Container>
    </section>
  );
}
