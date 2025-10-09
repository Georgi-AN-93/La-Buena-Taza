"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin } from "lucide-react";

export default function SobreNosotrosPage() {
  const reseñas = [
    {
      nombre: "Laura Gómez",
      mensaje:
        "El mejor café que he probado. El ambiente y la atención son excepcionales.",
      imagen: "/images/avatar1.png",
    },
    {
      nombre: "Carlos Ruiz",
      mensaje:
        "Cada visita es una experiencia única. El café mocha es mi favorito, ¡100% recomendado!",
      imagen: "/images/avatar2.png",
    },
    {
      nombre: "Ana Fernández",
      mensaje:
        "Un lugar para disfrutar del aroma y sabor del café en su máxima expresión.",
      imagen: "/images/avatar3.png",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6 md:px-12">
      {/* Encabezado */}
      <section className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-extrabold text-amber-400 mb-6 drop-shadow-md">
          Sobre Nosotros ☕
        </h1>
        <p className="text-lg text-gray-300 leading-relaxed mb-4">
          En <span className="text-amber-300 font-semibold">La Buena Taza</span> somos amantes del café en todas sus formas. Nos apasiona compartir con nuestros clientes el
          sabor auténtico, el aroma y la experiencia de una buena taza recién preparada.
        </p>
        <p className="text-lg text-gray-300 leading-relaxed">
          Trabajamos con granos seleccionados de las mejores cosechas, ofreciendo preparaciones artesanales que cuidan cada detalle. Nuestro objetivo es que cada sorbo sea un
          momento de disfrute, y que siempre te sientas como en casa.
        </p>
      </section>

      {/* Dirección */}
      <section className="max-w-3xl mx-auto mb-20 text-center">
        <h2 className="text-3xl font-bold text-amber-400 mb-4">Encuéntranos</h2>
        <p className="text-gray-300 mb-6">
          Nos puedes visitar en nuestra tienda física, donde el aroma a café recién molido te recibirá desde la puerta.
        </p>

        <a
          href="https://maps.google.com/?q=La+Buena+Taza"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-amber-500 text-black font-semibold px-5 py-3 rounded-full hover:bg-amber-400 transition-all duration-300"
        >
          <MapPin size={18} /> Ver en Google Maps
        </a>
      </section>

      {/* Reseñas */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-amber-400 mb-12">
          Lo que dicen nuestros clientes
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reseñas.map((r, i) => (
            <Card
              key={i}
              className="bg-zinc-900 border-zinc-800 hover:scale-[1.02] transition-transform duration-300"
            >
              <CardHeader className="flex flex-col items-center text-center">
                <Avatar className="w-16 h-16 mb-3">
                  <AvatarImage src={r.imagen} alt={r.nombre} />
                  <AvatarFallback>
                    {r.nombre
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-amber-300 text-lg font-semibold">
                  {r.nombre}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-gray-300">
                <p className="text-sm italic">“{r.mensaje}”</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
