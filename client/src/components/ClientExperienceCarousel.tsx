import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clientExperienceCards } from "@/lib/client-experiences";

export function ClientExperienceCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (clientExperienceCards.length < 2 || isPaused) return;

    const interval = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;

      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      if (maxScrollLeft <= 0) return;

      if (track.scrollLeft >= maxScrollLeft - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: Math.min(track.clientWidth * 0.82, 384), behavior: "smooth" });
      }
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const scrollCards = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction === "right" ? 384 : -384, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-3xl font-display font-bold text-white">Client Experiences</h3>
        {clientExperienceCards.length > 1 && (
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Scroll client experiences left"
              onClick={() => scrollCards("left")}
              className="rounded-full border border-white/15 bg-white/5 p-2 text-white transition-colors hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Scroll client experiences right"
              onClick={() => scrollCards("right")}
              className="rounded-full border border-white/15 bg-white/5 p-2 text-white transition-colors hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsPaused(false);
          }
        }}
      >
        {clientExperienceCards.map((card) => (
          <article
            key={card.id}
            className="w-[min(88vw,360px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-card shadow-lg"
          >
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-primary/5">
              <img
                src={card.imageUrl}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-45 blur-2xl"
                style={{ objectPosition: card.imagePosition }}
              />
              <div className="absolute h-52 w-52 rounded-full border border-primary/25 bg-primary/5 sm:h-64 sm:w-64" />
              <div className="relative z-10 h-48 w-48 overflow-hidden rounded-full shadow-xl ring-4 ring-primary/35 sm:h-60 sm:w-60">
                <img
                  src={card.imageUrl}
                  alt={`${card.name} with their car`}
                  className="absolute inset-0 h-full w-full max-w-none -translate-x-[3%] scale-[1.12] object-cover"
                  style={{ objectPosition: card.imagePosition }}
                />
              </div>
            </div>
            <div className="p-5">
              <p className="mb-2 text-sm leading-relaxed text-muted-foreground">{card.review}</p>
              <h4 className="text-xl font-bold text-white">{card.name}</h4>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
