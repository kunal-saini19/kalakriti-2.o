"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      <div className="relative h-full container mx-auto px-4 flex flex-col justify-center">
        <div className="max-w-3xl">
          <div className={`transition-all duration-700 ${loaded ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
            <h1 className="font-bitter text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Discover the <span className="text-indiaOrange">Rich Heritage</span> of India's Craftsmanship
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Connect with authentic artisans, explore regional treasures, and bring a piece of India's cultural heritage to your doorstep
            </p>
          </div>

          <div className={`transition-all duration-700 delay-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
            <Card className="p-3 bg-white/90 backdrop-blur-md border-0 shadow-lg max-w-2xl">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for products, artisans, or regions..."
                    className="pl-10 bg-transparent border-0 h-11"
                  />
                </div>
                <Button className="h-11">
                  Explore Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 items-center transition-all duration-700 delay-500 animate-fade-up">
            <span className="text-white font-medium">Popular:</span>
            {["Handloom Sarees", "Pashmina Shawls", "Brass Handicrafts", "Blue Pottery", "Madhubani Art"].map((tag, i) => (
              <Button key={tag} variant="outline" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/40" style={{ animationDelay: `${i * 100}ms` }}>
                {tag}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}