import { Check, X } from "lucide-react";

const yes = [
  "Your puppy is roughly 8 weeks to 6 months old.",
  "You're willing to follow a daily routine — even a loose one.",
  "You're dealing with biting, sleep, crate crying, or potty chaos.",
];

const no = [
  "Your dog needs a vet or behaviorist for aggression or medical issues.",
  "You want a one-line hack instead of a 30-day plan.",
];

export function IsThisForYou() {
  return (
    <section className="px-5 py-16 sm:px-8 md:py-20" aria-label="Is this for you?">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
          Is this for you?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-base text-muted-foreground">
          A quick honesty check — because the wrong fit helps no one.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-accent/30 bg-card p-6 shadow-cozy sm:p-7">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-foreground">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <h3 className="font-serif text-xl text-foreground">This is for you if…</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {yes.map((line) => (
                <li key={line} className="flex gap-3 text-[0.97rem] leading-relaxed text-foreground/85">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-cream-deep/60 p-6 sm:p-7">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-muted text-muted-foreground">
                <X className="h-4 w-4" strokeWidth={3} />
              </span>
              <h3 className="font-serif text-xl text-foreground">Not for you if…</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {no.map((line) => (
                <li key={line} className="flex gap-3 text-[0.97rem] leading-relaxed text-foreground/75">
                  <X className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={2.5} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
