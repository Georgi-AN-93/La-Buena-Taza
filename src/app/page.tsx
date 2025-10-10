"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function HomePage() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#f0ebe3] to-[#dcd2c2] text-[#3b2f2f]">
      {/* Texto superpuesto */}
<div className="absolute top-0 left-0 w-full z-10 flex flex-col items-center justify-start h-full text-center bg-gradient-to-b from-[#f0ebe3]/90 via-[#f0ebe3]/70 to-transparent px-4 pt-32">
  <h1 className="text-5xl md:text-7xl font-extrabold text-[#3b2f2f] drop-shadow-md">
    Bienvenido a{" "}
    <span className="text-amber-700">La Buena Taza ☕</span>
  </h1>

  <p className="mt-4 text-lg md:text-xl text-[#5a4633] max-w-2xl">
    Donde cada sorbo cuenta una historia. Descubre nuestros cafés artesanales y su aroma inconfundible.
  </p>
</div>


      {/* Carrusel de imágenes */}
      <Carousel className="relative w-full h-full">
        <CarouselPrevious className="text-[#3b2f2f] hover:text-amber-700" />
        <CarouselNext className="text-[#3b2f2f] hover:text-amber-700" />

        <CarouselContent className="h-full">
          {[
            { src: "/images/cafe-americano.png", alt: "Café Americano" },
            { src: "/images/cafe-capuchino.png", alt: "Café Capuchino" },
            { src: "/images/cafe-espresso.png", alt: "Café Espresso" },
            { src: "/images/mocha.png", alt: "Café Mocha" },
            { src: "/images/frappe.png", alt: "Café Frappé" },
          ].map((img, i) => (
            <CarouselItem key={i} className="relative w-full h-screen">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="100vw"
                quality={100}
                className="object-contain bg-[url('/textures/paper-light.png')] bg-repeat bg-fixed p-12"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
