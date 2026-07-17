{/* PLACEHOLDER — swap for real reviews before launch */}
const testimonials = [
  {
    name: "Hannah",
    breed: "Golden Retriever, 11 weeks",
    quote:
      "Night 6 we got a 5-hour sleep stretch. I actually cried. The crate plan in Week 1 was the thing.",
  },
  {
    name: "Priya",
    breed: "Mini Aussie, 14 weeks",
    quote:
      "By the end of Week 2 the biting wasn't gone, but I finally knew what to do in the moment — and that changed everything.",
  },
  {
    name: "Mel",
    breed: "Labradoodle, 9 weeks",
    quote:
      "I stopped Googling at 2am. I just opened the cheat sheet, did the thing, went back to bed.",
  },
];

export function SocialProof() {
  return (
    <section className="px-5 py-16 sm:px-8 md:py-24" aria-label="What other puppy parents say">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
          You're not the first one up at 2am.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-cozy"
            >
              <blockquote className="flex-1 font-serif text-[1.05rem] leading-relaxed text-foreground/90">
                <span className="text-primary">“</span>
                {t.quote}
                <span className="text-primary">”</span>
              </blockquote>
              <figcaption className="mt-5 border-t border-border/70 pt-4">
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.breed}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
