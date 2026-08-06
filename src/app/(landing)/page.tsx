import dynamic from "next/dynamic";
import { Hero } from "@/sections/Hero";
import { Benefits } from "@/sections/Benefits";
import { Marquee } from "@/components/common/Marquee";
import { MARQUEE_ITEMS } from "@/data/marquee";

const About = dynamic(() => import("@/sections/About").then((module) => module.About));
const Classes = dynamic(() => import("@/sections/Classes").then((module) => module.Classes));
const Gallery = dynamic(() => import("@/sections/Gallery").then((module) => module.Gallery));
const Plans = dynamic(() => import("@/sections/Plans").then((module) => module.Plans));
const Trainers = dynamic(() => import("@/sections/Trainers").then((module) => module.Trainers));
const Testimonials = dynamic(() =>
  import("@/sections/Testimonials").then((module) => module.Testimonials),
);
const Faq = dynamic(() => import("@/sections/Faq").then((module) => module.Faq));
const ContactCta = dynamic(() =>
  import("@/sections/ContactCta").then((module) => module.ContactCta),
);

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_ITEMS} />
      <Benefits />
      <About />
      <Classes />
      <Gallery />
      <Plans />
      <Trainers />
      <Testimonials />
      <Faq />
      <ContactCta />
    </>
  );
}
