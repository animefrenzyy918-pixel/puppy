import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What if my dog is a rescue or already 6+ months?",
    a: "The 4 Fix Files (biting, sleep, potty, crate) work on any age — the 30-day calendar is built around an 8-week to 6-month puppy, so older dogs use it as a reference rather than a day-by-day.",
  },
  {
    q: "Is this a PDF or a physical book?",
    a: "Instant PDF — readable on your phone in bed, on a tablet on the couch, or printed and stuck to the fridge. No shipping, no waiting.",
  },
  {
    q: "How much time per day does this actually take?",
    a: "10–20 minutes of intentional training, plus the routines you're already doing (potty, meals, sleep). It replaces the chaos, it doesn't add to it.",
  },
  {
    q: "What's actually inside?",
    a: "A 90-page guide: the 30-day day-by-day plan, 4 Fix Files for the things waking you up, and 3 printables (wall calendar, 3am cheat sheet, vet-or-normal checklist).",
  },
];

export function FAQ() {
  return (
    <section className="bg-cream-deep/60 px-5 py-16 sm:px-8 md:py-24" aria-label="Frequently asked questions">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-center font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
          Quick questions, short answers.
        </h2>
        <Accordion type="single" collapsible className="mt-8">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left font-serif text-lg text-foreground hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-[0.97rem] leading-relaxed text-foreground/85">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
