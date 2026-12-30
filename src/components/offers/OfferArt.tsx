/**
 * Drawings for the offer pages. Illustrations only: no ratings, rankings or
 * figures that could be read as a real result.
 */

const sources = [
  ["Google profile", "Services, hours, reviews"],
  ["ChatGPT profile", "Your claimed details"],
  ["Apple Maps", "Address, phone, hours"],
  ["Bing", "Business listing"],
];

/** A customer's question, wired to the places the answer can come from. */
export function QuestionArt() {
  return (
    <div
      role="img"
      aria-label="A customer asks who is a good roofer near them. The answer can draw on your Google profile, ChatGPT profile, Apple Maps, Bing and your website."
    >
      <div aria-hidden>
        <div className="relative ml-auto w-[88%] rounded-card rounded-br-none bg-lime px-6 py-5 font-display text-h4 leading-[1.05] text-ink">
          Who&apos;s a good roofer near me?
        </div>
        <svg
          viewBox="0 0 400 56"
          preserveAspectRatio="none"
          className="h-12 w-full"
          fill="none"
        >
          <path
            d="M200 0V28M100 56V28H300V56"
            className="stroke-lime"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="grid grid-cols-2 gap-3">
          {sources.map(([name, detail]) => (
            <div
              key={name}
              className="rounded-card border border-line-strong bg-ink/70 p-4 sm:p-5"
            >
              <p className="font-semibold text-foreground">{name}</p>
              <p className="mt-1 text-small text-muted">{detail}</p>
            </div>
          ))}
          <div className="col-span-2 rounded-card border border-line-strong bg-ink/70 p-4 sm:p-5">
            <p className="font-semibold text-foreground">Your website</p>
            <p className="mt-1 text-small text-muted">
              Business facts and common questions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A Google profile with the parts the plans keep up to date. */
export function ProfileArt() {
  return (
    <div
      role="img"
      aria-label="A business profile showing correct hours, a new post with a job photo, and a reply to a customer review."
    >
      <div
        aria-hidden
        className="theme-light overflow-hidden rounded-card bg-background text-foreground"
      >
        <svg viewBox="0 0 480 170" className="w-full" fill="none">
          <rect width="480" height="170" className="fill-blue" />
          <path d="M0 170V112L70 74l70 38v58Z" fill="#fff" fillOpacity=".14" />
          <path
            d="M340 170V104l78-44 62 35v75Z"
            fill="#fff"
            fillOpacity=".14"
          />
          <path
            d="M118 104 240 34l122 70"
            className="stroke-lime"
            strokeWidth="12"
          />
          <path d="M146 100v70h188v-70l-94-54Z" fill="#fff" />
          <rect x="220" y="118" width="40" height="52" className="fill-blue" />
          <rect x="168" y="112" width="32" height="26" className="fill-lime" />
          <rect x="280" y="112" width="32" height="26" className="fill-lime" />
        </svg>
        <div className="p-6 sm:p-7">
          <p className="font-display text-h4 leading-tight">Your business</p>
          <div className="mt-4 divide-y divide-line border-y border-line text-small">
            <p className="flex justify-between gap-4 py-3">
              <span className="text-muted">Hours</span>
              <span className="font-semibold">Checked this month</span>
            </p>
            <p className="flex justify-between gap-4 py-3">
              <span className="text-muted">New post</span>
              <span className="font-semibold">Photos from your last job</span>
            </p>
          </div>
          <div className="mt-5 ml-auto w-fit rounded-card rounded-br-none bg-lime px-5 py-3 text-small font-semibold text-ink">
            Thanks for the review. Glad the job went well.
          </div>
        </div>
      </div>
    </div>
  );
}
