"use client";
<<<<<<< HEAD

import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import Image from "next/image";

function Footer() {
  return (
    <footer className="bg-amber-50 shadow-sm">
      <div className="max-w-5xl mx-auto py-4 px-4 flex flex-col md:flex-row items-center justify-between text-amber-900">
        <p className="text-sm">&copy; {new Date().getFullYear()} La Buena Taza. Todos los derechos reservados.</p>

        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#" className="text-sm hover:text-amber-950 transition-colors">Aviso legal</a>
          <a href="#" className="text-sm hover:text-amber-950 transition-colors">Política de privacidad</a>
          <a href="#" className="text-sm hover:text-amber-950 transition-colors">Contacto</a>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex flex-col items-center bg-white p-6 flex-grow">
        {/* TEXTO DE BIENVENIDA */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-amber-900 mt-12 mb-16 text-center">
          Bienvenido a La Buena Taza ☕
        </h2>

        {/* CARRUSEL */}
        <div className="w-full max-w-3xl mx-auto relative mt-4">
          <Carousel className="relative w-full md:h-[400px] h-64">
            <CarouselPrevious />
            <CarouselNext />

            <CarouselContent>
              <CarouselItem className="relative h-64 md:h-[400px]">
                <Image
                  src="/images/cafe-americano.png"
                  alt="Café Americano"
                  fill
                  className="object-cover rounded-lg"
                />
              </CarouselItem>
              <CarouselItem className="relative h-64 md:h-[400px]">
                <Image
                  src="/images/cafe-capuchino.png"
                  alt="Café Capuchino"
                  fill
                  className="object-cover rounded-lg"
                />
              </CarouselItem>
            </CarouselContent>
          </Carousel>
=======
 
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
 
export default function HomePage() {
 
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* HEADER */}

 
      {/* MAIN */}
      <main className="flex-1 p-6 flex flex-col items-center md:items-start">
        {/* TEXTO DE BIENVENIDA */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-amber-900 mb-8 text-center md:text-left">
          Bienvenido a La Buena Taza ☕
        </h2>
 
        {/* CARRUSEL */}
        <div className="w-full max-w-3xl mx-auto relative">

<Carousel className="relative w-full md:h-[400px] h-64">
  <CarouselPrevious />
  <CarouselNext />
 
  <CarouselContent>
    <CarouselItem className="relative h-64 md:h-[400px]">
      <Image
        src="/cafes/americano.png"
        alt="Café Americano"
        fill
        className="object-cover rounded-lg"
      />
    </CarouselItem>
    <CarouselItem className="relative h-64 md:h-[400px]">
      <Image
        src="/cafes/cappuccino.png"
        alt="Café Capuchino"
        fill
        className="object-cover rounded-lg"
      />
    </CarouselItem>
    <CarouselItem className="relative h-64 md:h-[400px]">
      <Image
        src="/cafes/espresso.png"
        alt="Café Espresso"
        fill
        className="object-cover rounded-lg"
      />
    </CarouselItem>
    <CarouselItem className="relative h-64 md:h-[400px]">
      <Image
        src="/cafes/frappe.png"
        alt="Café Frappe"
        fill
        className="object-cover rounded-lg"
      />
    </CarouselItem>
    <CarouselItem className="relative h-64 md:h-[400px]">
      <Image
        src="/cafes/mocha.png"
        alt="Café Mocha"
        fill
        className="object-cover rounded-lg"
      />
    </CarouselItem>
  </CarouselContent>
</Carousel>
>>>>>>> 169c2a1 (Añadir animaciones al carrousel)
        </div>
      </main>
    </div>
  );
}