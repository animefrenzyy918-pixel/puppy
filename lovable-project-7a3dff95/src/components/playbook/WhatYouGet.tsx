import { BonusCarousel } from "./BonusCarousel";
import mockupImg from "@/assets/playbook-mockup.jpg";

const weeks = [
  { n: 1, title: "Stop the Chaos", note: "Set the rhythm. End the guesswork." },
  { n: 2, title: "Biting Breaks", note: "Hands stop being chew toys." },
  { n: 3, title: "Crying Stops", note: "Crate becomes her safe place." },
  { n: 4, title: "Get Your Life Back", note: "Sleep. Walks. Actual evenings." },
];

const checklist = [
  "A day-by-day routine for all 30 days — what to do, when, and why",
  "4 deep-dive Fix Files: biting, sleep, potty, crate",
  "3 bonus printables to keep you sane between Day 1 and Day 31",
];

export function WhatYouGet() {
  return (
    <section className="bg-cream-deep/60 px-5 py-16 sm:px-8 md:py-24" aria-label="What you get">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
            What you get
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight sm:text-4xl md:text-[2.6rem]">
            One plan. Four weeks. Real evenings back.
          </h2>
        </div>

        {/* Product mockup */}
        <div className="mx-auto mt-12 max-w-2xl">
          <div className="overflow-hidden rounded-[1.5rem] border border-border/60 bg-card shadow-cozy-lg">
            <img
              src={mockupImg}
              alt="The Puppy Playbook PDF — softcover mockup with one open spread showing a daily routine"
              width={1024}
              height={1024}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-center text-sm text-muted-foreground">
            A 90-page guide, designed to read tired.
          </p>
        </div>

        {/* 4-week strip */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {weeks.map((w) => (
              <div
                key={w.n}
                className="relative rounded-2xl border border-border bg-card p-5 shadow-cozy"
              >
                <span className="font-serif text-xs uppercase tracking-widest text-primary">
                  Week {w.n}
                </span>
                <h3 className="mt-2 font-serif text-xl leading-tight text-foreground">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{w.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Checklist */}
        <div className="mx-auto mt-12 max-w-2xl">
          <ul className="space-y-3">
            {checklist.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl bg-card/60 px-4 py-3 text-[0.97rem] leading-relaxed text-foreground/90"
              >
                <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bonus carousel */}
        <div className="mt-14">
          <div className="mb-6 text-center">
            <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">
              Plus 3 bonus printables
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">Swipe to peek →</p>
          </div>
          <BonusCarousel />
        </div>
      </div>
    </section>
  );
}
