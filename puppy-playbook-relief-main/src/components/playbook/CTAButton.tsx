import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  asLink?: { href: string };
  size?: "default" | "lg";
};

/**
 * The single CTA style for the entire page. Terracotta on cream, AA contrast,
 * generous tap target for mobile.
 */
export const CTAButton = forwardRef<HTMLButtonElement, Props>(function CTAButton(
  { className, children, asLink, size = "default", onClick, ...rest },
  ref,
) {
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold tracking-tight",
    "shadow-cozy transition-all duration-200 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-cozy-lg active:translate-y-0",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "cursor-pointer select-none whitespace-nowrap",
    size === "lg" ? "px-7 py-4 text-base sm:text-lg" : "px-6 py-3.5 text-base",
    className,
  );

  if (asLink) {
    return (
      <a
        href={asLink.href}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {children}
      </a>
    );
  }

  return (
    <button ref={ref} className={base} onClick={onClick} {...rest}>
      {children}
    </button>
  );
});
