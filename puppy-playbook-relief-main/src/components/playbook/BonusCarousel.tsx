import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import calendarImg from "@/assets/bonus-calendar.jpg";
import cheatImg from "@/assets/bonus-cheatsheet.jpg";
import checklistImg from "@/assets/bonus-checklist.jpg";

const bonuses = [
  {
    img: calendarImg,
    title: "30-Day Wall Calendar",
    desc: "Print it. Tape it to the fridge. Check off the days as you go.",
  },
  {
    img: cheatImg,
    title: "3AM Cheat Sheet",
    desc: "One page. Big text. The exact moves when she won't stop crying.",
  },
  {
    img: checklistImg,
    title: "Vet-or-Normal Checklist",
    desc: "Quickly tell what's a puppy thing vs. what needs a call to your vet.",
  },
];

export function BonusCarousel() {
  return (
    <Carousel opts={{ align: "start", loop: false }} className="mx-auto max-w-5xl">
      <CarouselContent className="-ml-3">
        {bonuses.map((b) => (
          <CarouselItem
            key={b.title}
            className="basis-[78%] pl-3 sm:basis-1/2 md:basis-1/3"
          >
            <div className="h-full overflow-hidden rounded-2xl border border-border bg-card shadow-cozy">
              <div className="aspect-[4/5] overflow-hidden bg-cream-deep">
                <img
                  src={b.img}
                  alt={b.title}
                  width={768}
                  height={768}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <h4 className="font-serif text-lg text-foreground">{b.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
