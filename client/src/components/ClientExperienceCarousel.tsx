import { clientExperienceCards } from "@/lib/client-experiences";

export function ClientExperienceCarousel() {
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-3xl font-display font-bold text-white">Client Experiences</h3>
      </div>

      <div className="client-experience-viewport overflow-hidden" aria-label="Client reviews">
        <div className="client-experience-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex w-max gap-4 pr-4" aria-hidden={copy === 1}>
              {clientExperienceCards.map((card) => (
                <article
                  key={`${copy}-${card.id}`}
                  className="w-[min(84vw,340px)] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-card shadow-lg"
                >
                  <div className="aspect-square overflow-hidden bg-white/5">
                    <img
                      src={card.imageUrl}
                      alt={copy === 0 ? `${card.name} with their car` : ""}
                      className="h-full w-full object-cover"
                      style={{ objectPosition: card.imagePosition }}
                    />
                  </div>
                  <div className="p-5">
                    <p className="mb-2 text-sm leading-relaxed text-muted-foreground">{card.review}</p>
                    <h4 className="text-xl font-bold text-white">{card.name}</h4>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
