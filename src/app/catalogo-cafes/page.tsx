"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

// Datos de ejemplo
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
{
  nombre: "Café Azteca",
  descripcion: "Café frío con notas de cacao y especias, acompañado de un toque de helado.",
  precio: 4.0,
  imagen: "/images/cafe-azteca.png",
  rating: 4.5,
},
{
  nombre: "Café Bombón",
  descripcion: "Delicioso café espresso endulzado con leche condensada.",
  precio: 3.8,
  imagen: "/images/cafe-bombon.png",
  rating: 4.7,
},
{
  nombre: "Café Irlandés",
  descripcion: "Café caliente con un toque de whisky y coronado con crema batida.",
  precio: 4.5,
  imagen: "/images/cafe-irlandes.png",
  rating: 4.8,
}

];

export default function CatalogoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#f0ebe3] to-[#dcd2c2] text-[#3b2f2f] py-16 px-6 md:px-12">
      <h1 className="text-5xl font-extrabold text-center mb-12 text-[#7a5c3a] drop-shadow-md">
        Nuestro Catálogo ☕
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
        {cafes.map((cafe) => (
          <Card
            key={cafe.nombre}
            className="bg-[#faf7f2] border border-[#e3dcd0] hover:scale-[1.02] transition-transform duration-300 shadow-md hover:shadow-lg hover:shadow-[#c9bba4]/30 rounded-2xl"
          >
            {/* Imagen */}
<CardHeader className="relative w-full h-56  p-4 flex items-center justify-center "> 
    {/* AÑADIDO: rounded-2xl (o el que prefieras, ej: rounded-xl) */}
    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-none">
        <Image
            src={cafe.imagen}
            alt={cafe.nombre}
            fill
            sizes="100vw"
            className="object-cover w-full h-full"
        />
    </div>
</CardHeader>

            {/* Contenido */}
            <CardContent className="p-5 flex flex-col gap-3">
              <CardTitle className="text-xl font-semibold text-amber-700">
                {cafe.nombre}
              </CardTitle>
              <p className="text-sm text-[#5c4a3b]">{cafe.descripcion}</p>
              <p className="text-lg font-bold text-[#7a5c3a] mt-2">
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
                        ? "text-[#c49a6c] fill-[#c49a6c]"
                        : "text-[#d6c8b8]"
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
