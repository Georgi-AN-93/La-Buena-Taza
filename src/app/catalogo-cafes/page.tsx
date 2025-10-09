"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

// Datos de ejemplo (podrías cargarlos desde una API más adelante)
const cafes = [
  {
    nombre: "Café Americano",
    descripcion: "Sabor clásico y equilibrado, ideal para cualquier momento del día.",
    precio: 2.5,
    imagen: "/images/cafe-americano.png",
    rating: 4.5,
  },
  {
    nombre: "Café Capuchino",
    descripcion: "Cremoso y aromático, con espuma de leche suave y deliciosa.",
    precio: 3.0,
    imagen: "/images/cafe-capuchino.png",
    rating: 5,
  },
  {
    nombre: "Café Espresso",
    descripcion: "Intenso y concentrado, la esencia del café puro.",
    precio: 2.2,
    imagen: "/images/cafe-espresso.png",
    rating: 4,
  },
  {
    nombre: "Café Mocha",
    descripcion: "Perfecta mezcla de café y chocolate, dulce y reconfortante.",
    precio: 3.5,
    imagen: "/images/mocha.png",
    rating: 4.7,
  },
  {
    nombre: "Café Frappé",
    descripcion: "Refrescante y energizante, ideal para los días calurosos.",
    precio: 3.8,
    imagen: "/images/frappe.png",
    rating: 4.3,
  },
];

export default function CatalogoPage() {
  return (
    <main className="min-h-screen bg-black text-white py-16 px-6 md:px-12">
      <h1 className="text-5xl font-extrabold text-center mb-12 text-amber-400 drop-shadow-md">
        Nuestro Catálogo ☕
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
        {cafes.map((cafe) => (
          <Card
            key={cafe.nombre}
            className="bg-zinc-900 border-zinc-800 hover:scale-[1.02] transition-transform duration-300 shadow-lg"
          >
            {/* Imagen */}
            <CardHeader className="relative w-full h-56 overflow-hidden rounded-t-2xl">
              <Image
                src={cafe.imagen}
                alt={cafe.nombre}
                fill
                sizes="100vw"
                className="object-contain bg-black p-4"
              />
            </CardHeader>

            {/* Contenido */}
            <CardContent className="p-5 flex flex-col gap-3">
              <CardTitle className="text-xl font-semibold text-amber-300">
                {cafe.nombre}
              </CardTitle>
              <p className="text-sm text-gray-300">{cafe.descripcion}</p>
              <p className="text-lg font-bold text-white mt-2">
                {cafe.precio.toFixed(2)} €
              </p>

              {/* Rating opcional */}
              <div className="flex items-center gap-1 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={cn(
                      i < Math.round(cafe.rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-zinc-600"
                    )}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
