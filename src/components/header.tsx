"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Home, Coffee, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Inicio", href: "/", icon: Home },
    { name: "Catálogo", href: "/catalogo-cafes", icon: Coffee },
    { name: "Sobre Nosotros", href: "/sobre-nosotros", icon: Info },
  ];

  return (
    <>
      {/* SIDENAV DESKTOP */}
      <aside className="hidden md:flex flex-col w-64 h-screen border-r bg-amber-50/80 backdrop-blur-sm p-6 fixed left-0 top-0">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-amber-900 mb-8"
        >
          La Buena Taza ☕
        </Link>

        <nav className="flex flex-col gap-2">
          {links.map(({ name, href, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-amber-200 text-amber-900"
                    : "text-amber-800 hover:bg-amber-100 hover:text-amber-950"
                }`}
              >
                <Icon className="h-4 w-4" />
                {name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* MENÚ MÓVIL */}
      <div className="md:hidden fixed top-4 left-4 z-50">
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
              {links.map(({ name, href, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 px-2 py-2 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? "bg-amber-200 text-amber-900"
                        : "text-amber-700 hover:bg-amber-100 hover:text-amber-950"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {name}
                  </Link>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
