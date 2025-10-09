"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

export default function HomePage() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Inicio", href: "/" },
    { name: "Servicios", href: "/servicios" },
    { name: "Proyectos", href: "/proyectos" },
    { name: "Contacto", href: "/contacto" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* HEADER */}
      <header className="flex items-center justify-between px-6 py-4 border-b bg-amber-50/80 backdrop-blur-sm">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-amber-900"
        >
          La Buena Taza ☕
        </Link>

        {/* MENÚ DESKTOP */}
        <NavigationMenu className="hidden md:block">
          <NavigationMenuList className="flex gap-6">
            {links.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-amber-800 hover:text-amber-950 transition-colors"
                  >
                    {link.name}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* MENÚ MÓVIL */}
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Abrir menú">
                <Menu className="h-6 w-6 text-amber-900" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-6 w-[240px] bg-amber-50">
              <SheetHeader>
                <SheetTitle>Menú</SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col gap-4 mt-4">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-base font-medium text-amber-800 hover:text-amber-950 transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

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
        </div>
      </main>
    </div>
  );
}
