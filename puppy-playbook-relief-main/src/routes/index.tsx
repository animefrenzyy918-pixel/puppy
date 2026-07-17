import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Hero } from "@/components/playbook/Hero";
import { Mirror } from "@/components/playbook/Mirror";
import { Reframe } from "@/components/playbook/Reframe";
import { IsThisForYou } from "@/components/playbook/IsThisForYou";
import { WhatYouGet } from "@/components/playbook/WhatYouGet";
import { SocialProof } from "@/components/playbook/SocialProof";
import { FAQ } from "@/components/playbook/FAQ";
import { FinalCTA } from "@/components/playbook/FinalCTA";
import { Footer } from "@/components/playbook/Footer";
import { StickyCTA } from "@/components/playbook/StickyCTA";
import { DiscountModal } from "@/components/playbook/DiscountModal";

// ===== Swap these before launch =====
const GUMROAD_LINK = "[GUMROAD_LINK]";
const DISCOUNT_CODE = "PUPPY15";
const AUTHOR_NAME = "Jessica Maple";
const PRICE_NOW = 27;
const PRICE_LATER = 37;
// ====================================

const SESSION_KEY = "ppp_discount_seen";
const POPUP_DELAY_MS = 25_000;
const POPUP_SCROLL_RATIO = 0.4;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Puppy Playbook — Your 30-Day System" },
      {
        name: "description",
        content:
          "The 30-day system that stops the biting, fixes the sleep, and gets you to a puppy you actually enjoy — before Day 31.",
      },
      { property: "og:title", content: "The Puppy Playbook — Your 30-Day System" },
      {
        property: "og:description",
        content:
          "The 30-day system that stops the biting, fixes the sleep, and gets you to a puppy you actually enjoy — before Day 31.",
      },
    ],
  }),
  component: PuppyPlaybookLanding,
});

function PuppyPlaybookLanding() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const popupSuppressed = useRef(false);

  // Sticky CTA appears once the hero scrolls out of view.
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { rootMargin: "-40% 0px 0px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Discount popup: 25s OR 40% scroll, whichever first. Once per session.
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        popupSuppressed.current = true;
        return;
      }
    } catch {
      /* sessionStorage unavailable */
    }

    let fired = false;
    const trigger = () => {
      if (fired || popupSuppressed.current) return;
      fired = true;
      setPopupOpen(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= POPUP_SCROLL_RATIO) trigger();
    };
    const timer = setTimeout(trigger, POPUP_DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  const markCtaClicked = useCallback(() => {
    popupSuppressed.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    setPopupOpen(false);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero
        gumroadLink={GUMROAD_LINK}
        authorName={AUTHOR_NAME}
        priceNow={PRICE_NOW}
        priceLater={PRICE_LATER}
        onCtaClick={markCtaClicked}
        heroRef={heroRef}
      />
      <Mirror />
      <Reframe />
      <IsThisForYou />
      <WhatYouGet />
      <SocialProof />
      <FAQ />
      <FinalCTA
        gumroadLink={GUMROAD_LINK}
        priceNow={PRICE_NOW}
        priceLater={PRICE_LATER}
        onCtaClick={markCtaClicked}
      />
      <Footer />

      {/* Bottom padding so sticky bar doesn't cover footer on mobile */}
      <div className="h-20 md:hidden" aria-hidden />

      <StickyCTA
        visible={stickyVisible}
        gumroadLink={GUMROAD_LINK}
        priceNow={PRICE_NOW}
        onCtaClick={markCtaClicked}
      />

      <DiscountModal
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
        gumroadLink={GUMROAD_LINK}
        discountCode={DISCOUNT_CODE}
        onCtaClick={markCtaClicked}
      />
    </main>
  );
}
