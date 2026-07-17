import { useInView } from "@/hooks/use-in-view";

const lines = [
  "The 11th bite tonight. Your hand stings and you're not even mad — just tired.",
  "The 4am crate scream that wakes the neighbors before it wakes you.",
  "A puddle on the rug five minutes after the \"successful\" potty trip outside.",
  "Scrolling Reddit at 3am while she chews the corner of your phone case.",
];

export function Mirror() {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section
      ref={ref}
      className="bg-cream-deep/60 px-5 py-16 sm:px-8 md:py-24"
      aria-label="What this feels like right now"
    >
      <div className="mx-auto max-w-2xl">
        <ul className="space-y-5 font-serif text-xl leading-snug text-foreground/90 sm:text-2xl md:text-[1.65rem]">
          {lines.map((line, i) => (
            <li
              key={line}
              className={
                "border-l-2 border-primary/40 pl-5 transition-all duration-700 motion-reduce:transition-none " +
                (inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2")
              }
              style={{ transitionDelay: inView ? `${i * 90}ms` : "0ms" }}
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
