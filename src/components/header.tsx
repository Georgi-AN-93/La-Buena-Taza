"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { cn } from "@/lib/utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Catálogo", href: "/catalogo-cafes" },
    { name: "Sobre Nosotros", href: "/sobre-nosotros" },
  ];

  return (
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
                  className={cn(
                    "relative text-sm font-medium transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-amber-950 after:transition-all",
                    pathname === link.href
                      ? "text-amber-950 font-bold after:w-full"
                      : "text-amber-800 hover:text-amber-950 hover:after:w-full"
                  )}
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
                  className={cn(
                    "relative text-base font-medium transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-amber-950 after:transition-all",
                    pathname === link.href
                      ? "text-amber-950 font-bold after:w-full"
                      : "text-amber-700 hover:text-amber-950 hover:after:w-full"
                  )}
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
