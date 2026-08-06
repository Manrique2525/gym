import type { StaticImageData } from "next/image";
import hero from "./hero.jpg";
import about from "./about.jpg";
import about2 from "./about-2.jpg";
import og from "./og.jpg";
import crossfit from "./classes/crossfit.jpg";
import hiit from "./classes/hiit.jpg";
import yoga from "./classes/yoga.jpg";
import pilates from "./classes/pilates.jpg";
import box from "./classes/box.jpg";
import spinning from "./classes/spinning.jpg";
import funcional from "./classes/funcional.jpg";
import fuerza from "./classes/fuerza.jpg";
import gallery1 from "./gallery/gallery-1.jpg";
import gallery2 from "./gallery/gallery-2.jpg";
import gallery3 from "./gallery/gallery-3.jpg";
import gallery4 from "./gallery/gallery-4.jpg";
import gallery5 from "./gallery/gallery-5.jpg";
import gallery6 from "./gallery/gallery-6.jpg";
import gallery7 from "./gallery/gallery-7.jpg";
import gallery8 from "./gallery/gallery-8.jpg";
import trainer1 from "./trainers/trainer-1.jpg";
import trainer2 from "./trainers/trainer-2.jpg";
import trainer3 from "./trainers/trainer-3.jpg";
import trainer4 from "./trainers/trainer-4.jpg";

export const images: {
  hero: StaticImageData;
  about: StaticImageData;
  about2: StaticImageData;
  og: StaticImageData;
  classes: {
    crossfit: StaticImageData;
    hiit: StaticImageData;
    yoga: StaticImageData;
    pilates: StaticImageData;
    box: StaticImageData;
    spinning: StaticImageData;
    funcional: StaticImageData;
    fuerza: StaticImageData;
  };
  gallery: StaticImageData[];
  trainers: StaticImageData[];
} = {
  hero,
  about,
  about2,
  og,
  classes: { crossfit, hiit, yoga, pilates, box, spinning, funcional, fuerza },
  gallery: [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8],
  trainers: [trainer1, trainer2, trainer3, trainer4],
};
