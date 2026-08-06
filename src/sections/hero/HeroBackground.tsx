"use client";

import Image from "next/image";
import { images } from "@/assets/images";
import { MouseParallax } from "@/components/animations/MouseParallax";

export function HeroBackground() {
  return (
    <div className="hero-media absolute inset-0">
      <MouseParallax strength={10} rotate={1.2} className="absolute inset-0">
        <div className="absolute -inset-4 scale-110">
          <Image
            src={images.hero}
            alt="Interior del gimnasio IronVault con equipamiento profesional en penumbra"
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover"
          />
        </div>
      </MouseParallax>
      <div className="from-background via-background/55 to-background/35 absolute inset-0 bg-gradient-to-t" />
      <div className="from-background/70 absolute inset-0 bg-gradient-to-r via-transparent to-transparent" />
      <div className="from-background absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t to-transparent" />
    </div>
  );
}
