import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Copy, Check } from "lucide-react";
import { CTAButton } from "./CTAButton";

type Props = {
  open: boolean;
  onClose: () => void;
  gumroadLink: string;
  discountCode: string;
  onCtaClick: () => void;
};

export function DiscountModal({ open, onClose, gumroadLink, discountCode, onCtaClick }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(discountCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-[min(420px,92vw)] gap-0 rounded-[1.5rem] border-border bg-card p-0 shadow-cozy-lg">
        <VisuallyHidden>
          <DialogTitle>15% off The Puppy Playbook</DialogTitle>
          <DialogDescription>Use code {discountCode} at Gumroad checkout.</DialogDescription>
        </VisuallyHidden>
        <div className="px-7 pb-7 pt-9 text-center">
          <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent-foreground">
            A little gift
          </span>
          <h3 className="mt-4 font-serif text-2xl leading-tight tracking-tight text-foreground sm:text-[1.7rem]">
            Since you're already up at this hour…
          </h3>
          <p className="mt-3 text-[0.97rem] leading-relaxed text-foreground/85">
            Here's <span className="font-semibold text-primary">15% off</span> The Playbook. No
            timer, no pressure — it's yours if you want it.
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="mt-6 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-dashed border-primary/40 bg-cream-deep/60 px-4 py-3 text-left transition-colors hover:border-primary/70"
          >
            <span className="font-serif text-lg font-semibold tracking-wider text-foreground">
              {discountCode}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy code
                </>
              )}
            </span>
          </button>

          <div className="mt-5">
            <CTAButton
              asLink={{ href: gumroadLink }}
              onClick={() => {
                onCtaClick();
                onClose();
              }}
              className="w-full"
            >
              Use it now →
            </CTAButton>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Paste the code at checkout on Gumroad.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
