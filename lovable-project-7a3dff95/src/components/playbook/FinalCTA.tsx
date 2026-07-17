import { CTAButton } from "./CTAButton";

type Props = {
  gumroadLink: string;
  priceNow: number;
  priceLater: number;
  onCtaClick: () => void;
};

export function FinalCTA({ gumroadLink, priceNow, priceLater, onCtaClick }: Props) {
  return (
    <section className="px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-border bg-card px-6 py-12 text-center shadow-cozy-lg sm:px-10 sm:py-16">
        <h2 className="font-serif text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-[2.6rem]">
          Day 31 is closer than it feels right now.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
          Tomorrow night could be the first one in three weeks you actually sleep through. Start
          the plan tonight.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <CTAButton size="lg" asLink={{ href: gumroadLink }} onClick={onCtaClick}>
            Get The Playbook — ${priceNow}
          </CTAButton>
          <div className="space-y-1 text-center text-sm text-muted-foreground">
            <p>Instant PDF · Secure checkout via Gumroad</p>
            <p className="font-serif italic text-foreground/70">
              Less than one chewed pair of shoes.
            </p>
            <p className="text-xs font-medium text-primary/85">
              Price goes up to ${priceLater} after launch week.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
