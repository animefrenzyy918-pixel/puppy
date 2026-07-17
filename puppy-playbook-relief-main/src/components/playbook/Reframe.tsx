import puppyImg from "@/assets/puppy-sleeping.jpg";

export function Reframe() {
  return (
    <section className="px-5 py-16 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
        <div className="order-2 overflow-hidden rounded-[1.5rem] border border-border/60 shadow-cozy md:order-1">
          <img
            src={puppyImg}
            alt="A golden puppy curled asleep on a chunky cream knit blanket in warm light"
            width={1024}
            height={768}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="order-1 md:order-2">
          <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent-foreground">
            A small reframe
          </span>
          <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-[2.6rem]">
            This isn't a <span className="italic text-primary">you</span> problem.
            <br />
            It's a <span className="italic text-primary">system</span> problem.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/85 sm:text-lg">
            Every tip you've tried wasn't wrong. It just wasn't connected into a plan — and you
            were the one stitching it together at 3am on three hours of sleep.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
            Free advice gave you 40 tabs and a worse headache. This gives you one plan and a
            30-day exit.
          </p>
        </div>
      </div>
    </section>
  );
}
