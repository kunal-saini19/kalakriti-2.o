"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const regions = [
  {
    id: "north",
    name: "North India",
    states: ["Kashmir", "Punjab", "Uttar Pradesh", "Rajasthan"],
    specialties: ["Pashmina Shawls", "Phulkari", "Chikankari", "Blue Pottery"],
    image: "https://images.pexels.com/photos/6613053/pexels-photo-6613053.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "#FF9933",
  },
  {
    id: "south",
    name: "South India",
    states: ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh"],
    specialties: ["Kanjivaram Sarees", "Wooden Toys", "Coffee", "Temple Jewelry"],
    image: "https://images.pexels.com/photos/16725293/pexels-photo-16725293/free-photo-of-architecture-of-temple-carving-in-mysore-india.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "#138808",
  },
  {
    id: "east",
    name: "East India",
    states: ["West Bengal", "Odisha", "Assam", "Bihar"],
    specialties: ["Tant Sarees", "Pattachitra", "Tea", "Madhubani Art"],
    image: "https://images.pexels.com/photos/13969524/pexels-photo-13969524.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "#000080",
  },
  {
    id: "west",
    name: "West India",
    states: ["Gujarat", "Maharashtra", "Goa"],
    specialties: ["Bandhani Textiles", "Warli Art", "Cashews", "Paithani Sarees"],
    image: "https://images.pexels.com/photos/9321710/pexels-photo-9321710.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    color: "#E27952",
  },
];

export function RegionalSpotlight() {
  const [activeRegion, setActiveRegion] = useState(regions[0]);
  const sectionRef = useRef<HTMLDivElement>(null);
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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-16 md:py-24 bg-muted/30"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-bitter text-3xl md:text-4xl font-bold mb-4">Explore India's Regional Treasures</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the unique cultural heritage and craftsmanship from different regions of India
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div 
            className={`relative rounded-lg overflow-hidden h-[400px] transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0 translate-x-10'}`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
              style={{ backgroundImage: `url(${activeRegion.image})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center">
                <div className="w-2 h-12 mr-4" style={{ backgroundColor: activeRegion.color }}></div>
                <div>
                  <h3 className="font-bitter text-2xl font-bold text-white">{activeRegion.name}</h3>
                  <p className="text-white/80">{activeRegion.states.join(" • ")}</p>
                </div>
              </div>
            </div>
          </div>

          <div 
            className={`transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0 translate-x-10'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="mb-6">
              <h3 className="font-bitter text-2xl font-bold mb-2">Regional Specialties</h3>
              <p className="text-muted-foreground mb-4">
                Each region in India has its unique cultural heritage, craftsmanship, and specialties that have been perfected over generations.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 mb-8">
              {regions.map((region) => (
                <Button
                  key={region.id}
                  variant={region.id === activeRegion.id ? "default" : "outline"}
                  className="justify-start h-auto py-3"
                  onClick={() => setActiveRegion(region)}
                >
                  {region.name}
                </Button>
              ))}
            </div>

            <Card className="border-0 shadow-sm bg-white/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h4 className="font-medium text-lg mb-3">Famous Specialties</h4>
                <ul className="space-y-2">
                  {activeRegion.specialties.map((specialty) => (
                    <li key={specialty} className="flex items-center">
                      <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: activeRegion.color }}></div>
                      {specialty}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link href={`/regions/${activeRegion.id}`}>
                    <Button>
                      Explore {activeRegion.name}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}