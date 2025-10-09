"use client";

import { useState } from "react";
import Link from "next/link";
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

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Inicio", href: "/" },
    { name: "Servicios", href: "/servicios" },
    { name: "Proyectos", href: "/proyectos" },
    { name: "Contacto", href: "/contacto" },
  ];

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-amber-50/80 backdrop-blur-sm">
      {/* LOGO / NOMBRE */}
      <Link href="/" className="text-lg font-bold tracking-tight text-amber-900">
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
            {/* SheetHeader + SheetTitle obligatorios para accesibilidad */}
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
  );
}
