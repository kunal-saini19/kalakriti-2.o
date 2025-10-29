"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const artisans = [
  {
    id: "rajesh-kumar",
    name: "Rajesh Kumar",
    craft: "Master Weaver",
    location: "Varanasi, Uttar Pradesh",
    story: "From a family of weavers spanning 7 generations, Rajesh specializes in creating intricate Banarasi silk sarees using traditional techniques.",
    image: "https://images.pexels.com/photos/2146224/pexels-photo-2146224.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "lakshmi-devi",
    name: "Lakshmi Devi",
    craft: "Madhubani Artist",
    location: "Madhubani, Bihar",
    story: "Preserving the ancient art form of Madhubani painting, Lakshmi creates vibrant depictions of Hindu deities, nature, and royal court scenes.",
    image: "https://images.pexels.com/photos/8363142/pexels-photo-8363142.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "mohamed-iqbal",
    name: "Mohamed Iqbal",
    craft: "Brass Artisan",
    location: "Moradabad, Uttar Pradesh",
    story: "A skilled metalworker who transforms brass into intricately designed decorative items and functional pieces using age-old techniques.",
    image: "https://images.pexels.com/photos/6169470/pexels-photo-6169470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "anita-sharma",
    name: "Anita Sharma",
    craft: "Block Print Textile Artist",
    location: "Jaipur, Rajasthan",
    story: "Creating vibrant textiles using traditional wooden block printing techniques with natural dyes that have been used for centuries.",
    image: "https://images.pexels.com/photos/3748221/pexels-photo-3748221.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
];

export function FeaturedArtisans() {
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

  return (
    <section ref={containerRef} className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div className="mb-6 md:mb-0">
            <h2 className="font-bitter text-3xl md:text-4xl font-bold mb-4">Meet Our Artisans</h2>
            <p className="text-muted-foreground max-w-2xl">
              Behind every product is a skilled artisan with generations of expertise and cultural heritage
            </p>
          </div>
          <Link href="/gallery">
            <Button variant="outline" className="group">
              View All Artisans
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {artisans.map((artisan, idx) => (
            <Card
              key={artisan.id}
              className="overflow-hidden border-0 shadow-md group"
              style={{
                transform: inView ? "translateY(0)" : "translateY(40px)",
                opacity: inView ? 1 : 0,
                transition: `all 0.6s ease-out ${idx * 0.1}s`,
              }}
            >
              <div className="relative h-64 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${artisan.image})` }}
                ></div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bitter text-xl font-bold mb-1">{artisan.name}</h3>
                <p className="text-primary font-medium mb-1">{artisan.craft}</p>
                <p className="text-sm text-muted-foreground mb-3">{artisan.location}</p>
                <p className="text-sm mb-4 line-clamp-3">{artisan.story}</p>
                <Link href={"/gallery"}>
                  <Button variant="outline" size="sm" className="w-full group">
                    View Profile
                    <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}