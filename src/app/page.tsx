"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function HomePage() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Texto arriba */}
      <div className="absolute top-0 left-0 w-full z-10 flex flex-col items-center justify-start pt-8 bg-gradient-to-b from-black/60 to-transparent text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-amber-400 drop-shadow-lg">
          Bienvenido a La Buena Taza ☕
        </h2>
      </div>

      <Carousel className="relative w-full h-full">
        <CarouselPrevious />
        <CarouselNext />

        <CarouselContent className="h-full">
          {[
            { src: "/images/cafe-americano.png", alt: "Café Americano" },
            { src: "/images/cafe-capuchino.png", alt: "Café Capuchino" },
            { src: "/images/cafe-espresso.png", alt: "Café Espresso" },
            { src: "/images/mocha.png", alt: "Café Mocha" },
            { src: "/images/frappe.png", alt: "Café Frappe" },
          ].map((img, i) => (
            <CarouselItem key={i} className="relative w-full h-screen">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="100vw"
                quality={100}
                className="object-contain bg-black"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
