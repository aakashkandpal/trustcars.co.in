export interface ClientExperienceCard {
  id: string;
  name: string;
  review: string;
  imageUrl: string;
  imagePosition: string;
}

export const clientExperienceCards: ClientExperienceCard[] = [
  {
    id: "rahul-chauhan",
    name: "~Rahul Chauhan",
    review:
      "Smooth, transparent deal, Hassle-free handover on my Honda City great experience with TrustCars.",
    imageUrl: "/images/client-experiences/rahul-chauhan.jpeg",
    imagePosition: "center 24%",
  },
  {
    id: "umar",
    name: "~Umar",
    review: "Clean car, honest pricing, easy handover overall a very great experience.",
    imageUrl: "/images/client-experiences/umar.jpeg",
    imagePosition: "center 24%",
  },
];
