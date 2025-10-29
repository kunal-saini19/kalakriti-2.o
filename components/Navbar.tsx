"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Search, Menu, X, ShoppingCart, MapPin, User as UserIcon } from "lucide-react";
import { Logo } from "@/components/logo";
import type { User } from "@supabase/supabase-js";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Logout from "./Logout";

const handleMenuToggle = () => {
  // ❌ These hooks are declared inside a function, which is invalid
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
};

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  const [isScrolled, setIsScrolled] = useState(false); // ✅ Moved outside
  

  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };
    getUser();
  }, [supabase]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleMenuToggle = () => {
    const menu = document.getElementById("mobileMenu");
    if (menu) menu.classList.toggle("hidden");

    const icon = document.getElementById("menuIcon");
    const closeIcon = document.getElementById("closeIcon");
    if (icon) icon.classList.toggle("hidden");
    if (closeIcon) closeIcon.classList.toggle("hidden");

   
  };
  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm dark:bg-background/95">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between lg:h-20">
        <div className="flex items-center">
          <a href="/">
            <span className="text-2xl font-bold text-amber-700">Kala<span className="text-indigo-600">Kriti</span></span>
            </a>
          </div>
          {/* Logo and Desktop Menu... (unchanged) */}
          <div className="flex">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Discover</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <a
                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-orange-500/20 to-orange-500/5 p-6 no-underline outline-none focus:shadow-md"
                            href="/explore"
                          >
                            <div className="mt-4 mb-2 text-lg font-medium">
                              Explore India's Treasures
                            </div>
                            <p className="text-sm leading-tight text-muted-foreground">
                              Discover handcrafted products from every corner of India
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <Link href="/products/textiles" legacyBehavior passHref>
                          <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                            <div className="text-sm font-medium leading-none">Textiles</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              From silk sarees to woolen shawls
                            </p>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                      <li>
                        <Link href="/products/handicrafts" legacyBehavior passHref>
                          <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                            <div className="text-sm font-medium leading-none">Handicrafts</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Intricate designs passed through generations
                            </p>
                          </NavigationMenuLink>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Regions</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {[
                        { title: "North India", href: "/regions/north", description: "Discover treasures from Kashmir to Delhi" },
                        { title: "South India", href: "/regions/south", description: "Explore crafts from Tamil Nadu to Kerala" },
                        { title: "East India", href: "/regions/east", description: "Traditional arts from Bengal to Assam" },
                        { title: "West India", href: "/regions/west", description: "Heritage products from Gujarat to Maharashtra" },
                      ].map((region) => (
                        <li key={region.title}>
                          <Link href={region.href} legacyBehavior passHref>
                            <NavigationMenuLink className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              <div className="text-sm font-medium leading-none">{region.title}</div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {region.description}
                              </p>
                            </NavigationMenuLink>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                <Link href="/somepage" legacyBehavior>
                    <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                      Artisans
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/blog" legacyBehavior passHref>
                    <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                      Cultural Stories
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/community" legacyBehavior passHref>
                    <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                      Community
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex">
              <Button variant="ghost" size="icon"><Search className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><MapPin className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><ShoppingCart className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><UserIcon className="h-5 w-5" /></Button>
            </div>

            <div className="flex items-center gap-x-5">
              {!user ? (
                <Link href="/login">
                  <div className="bg-blue-600 text-white text-sm px-4 py-2 rounded-sm">
                    Login
                  </div>
                </Link>
              ) : (
                <>
                  <div className="flex items-center gap-x-2 text-sm">
                    {user.email}
                  </div>
                  <Logout/>
                </>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={handleMenuToggle}
            >
              <Menu id="menuIcon" className="h-5 w-5" />
              <X id="closeIcon" className="h-5 w-5 hidden" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu ... */}
    </header>
  );
}
