import { CTAButton } from "./CTAButton";

type Props = {
  visible: boolean;
  gumroadLink: string;
  priceNow: number;
  onCtaClick: () => void;
};

export function StickyCTA({ visible, gumroadLink, priceNow, onCtaClick }: Props) {
  return (
    <div
      className={
        "fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden " +
        (visible ? "translate-y-0" : "translate-y-full")
      }
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <p className="font-serif text-sm leading-tight text-foreground">
          The Puppy Playbook
          <span className="block text-xs text-muted-foreground">Instant PDF · ${priceNow}</span>
        </p>
        <CTAButton asLink={{ href: gumroadLink }} onClick={onCtaClick} className="px-5 py-3 text-sm">
          Get it
        </CTAButton>
      </div>
    </div>
  );
}
