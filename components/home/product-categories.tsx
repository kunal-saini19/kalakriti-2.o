"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const categories = [
  {
    id: "textiles",
    name: "Textiles & Apparel",
    description: "Handwoven fabrics, traditional clothing, and regional attire",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "from-orange-500/20 to-orange-500/5",
  },
  {
    id: "handicrafts",
    name: "Handicrafts",
    description: "Intricately designed artifacts made by skilled artisans",
    image: "https://images.pexels.com/photos/2162458/pexels-photo-2162458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    id: "jewelry",
    name: "Jewelry & Accessories",
    description: "Traditional ornaments and contemporary designs with cultural influence",
    image: "https://i.pinimg.com/originals/ff/9c/20/ff9c204f62b65141a988cde3c7b1484f.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "from-purple-500/20 to-purple-500/5",
  },
  {
    id: "home-decor",
    name: "Home Decor",
    description: "Beautiful items to bring Indian aesthetics into your space",
    image: "https://images.pexels.com/photos/4207779/pexels-photo-4207779.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "from-green-500/20 to-green-500/5",
  },
  {
    id: "food",
    name: "Food & Spices",
    description: "Authentic tastes and flavors from different regions of India",
    image: "https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "from-yellow-500/20 to-yellow-500/5",
  },
];

export function ProductCategories() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!inView) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % categories.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section ref={containerRef} className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-bitter text-3xl md:text-4xl font-bold mb-4">Discover Authentic Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore a wide range of traditional and ethnic products handcrafted by skilled artisans across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {categories.map((category, idx) => (
            <Link key={category.id} href={`/products/${category.id}`}>
              <Card 
                className={cn(
                  "group overflow-hidden transition-all duration-300 h-64 md:h-80 border-0 shadow-md relative",
                  idx === activeIndex && "ring-2 ring-primary ring-offset-2"
                )}
                style={{
                  transform: inView ? "translateY(0)" : "translateY(20px)",
                  opacity: inView ? 1 : 0,
                  transition: `all 0.5s ease-out ${idx * 0.1}s`,
                }}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all z-10"></div>
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${category.image})` }}
                ></div>
                <CardContent className="h-full flex flex-col justify-end p-6 relative z-20">
                  <div className="bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 left-0 right-0 h-2/3 -mx-6 -mb-6"></div>
                  <div className="relative">
                    <h3 className="font-bitter text-xl font-bold text-white mb-1">{category.name}</h3>
                    <p className="text-white/80 text-sm line-clamp-2">{category.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}