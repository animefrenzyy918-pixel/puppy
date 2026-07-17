import { CTAButton } from "./CTAButton";
import heroImg from "@/assets/hero-puppy-owner.jpg";

type Props = {
  gumroadLink: string;
  authorName: string;
  priceNow: number;
  priceLater: number;
  onCtaClick: () => void;
  heroRef: React.RefObject<HTMLDivElement | null>;
};

export function Hero({ gumroadLink, authorName, priceNow, priceLater, onCtaClick, heroRef }: Props) {
  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden px-5 pb-16 pt-10 sm:px-8 sm:pt-14 md:pb-24 md:pt-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-14">
        <div className="text-center md:text-left">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary/80">
            For the puppy parent googling this at 2AM
          </p>
          <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-[3.6rem]">
            Your Puppy Isn't&nbsp;Broken.
            <br />
            <span className="text-primary">Neither Are You.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg md:mx-0">
            The 30-day system that stops the biting, fixes the sleep, and gets you to a puppy you
            actually enjoy — before Day 31.
          </p>
          <p className="mt-4 font-serif text-sm italic text-muted-foreground">
            Written by {authorName}, who survived her own 2am Reddit spiral.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 md:items-start">
            <CTAButton size="lg" asLink={{ href: gumroadLink }} onClick={onCtaClick}>
              Get The Playbook — ${priceNow}
            </CTAButton>
            <div className="space-y-1 text-center text-sm text-muted-foreground md:text-left">
              <p>Instant PDF download · Works on phone, tablet, or print</p>
              <p className="text-xs">Secure checkout via Gumroad · Instant download</p>
              <p className="pt-1 font-serif text-[0.95rem] italic text-foreground/70">
                Less than one chewed pair of shoes.
              </p>
              <p className="text-xs font-medium text-primary/85">
                Price goes up to ${priceLater} after launch week.
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-cream-deep/70 blur-2xl" />
          <div className="overflow-hidden rounded-[1.75rem] border border-border/60 shadow-cozy-lg">
            <img
              src={heroImg}
              alt="A tired but smiling new puppy owner curled on the couch with a sleeping golden puppy in soft morning light"
              width={1280}
              height={1280}
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
