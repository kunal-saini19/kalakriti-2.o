"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const categoryInfo = {
  "textiles": {
    title: "Traditional Textiles",
    description: "Discover handwoven fabrics and garments crafted by master artisans across India",
    image: "https://images.pexels.com/photos/2285585/pexels-photo-2285585.jpeg"
  },
  "handicrafts": {
    title: "Authentic Handicrafts",
    description: "Explore unique artifacts that showcase India's rich cultural heritage",
    image: "https://images.pexels.com/photos/2162458/pexels-photo-2162458.jpeg"
  },
  "jewelry": {
    title: "Traditional Jewelry",
    description: "Browse exquisite pieces that blend traditional designs with contemporary style",
    image: "https://i.pinimg.com/originals/ff/9c/20/ff9c204f62b65141a988cde3c7b1484f.jpg"
  },
  "home-decor": {
    title: "Home Decor",
    description: "Transform your space with authentic Indian decorative pieces",
    image: "https://images.pexels.com/photos/4207779/pexels-photo-4207779.jpeg"
  },
  "food": {
    title: "Food & Spices",
    description: "Experience authentic flavors from different regions of India",
    image: "https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg"
  }
};

export function ProductHero({ category }: { category: string }) {
  const [loaded, setLoaded] = useState(false);
  const info = categoryInfo[category as keyof typeof categoryInfo] || {
    title: category,
    description: "Explore authentic Indian products",
    image: "https://images.pexels.com/photos/2285585/pexels-photo-2285585.jpeg"
  };

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative h-[400px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${info.image})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      <div className="relative h-full container mx-auto px-4 flex flex-col justify-center">
        <div 
          className="max-w-2xl"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <div className="flex items-center text-white/80 mb-4">
            <span>Home</span>
            <ChevronRight className="h-4 w-4 mx-2" />
            <span>Products</span>
            <ChevronRight className="h-4 w-4 mx-2" />
            <span className="capitalize">{category.replace("-", " ")}</span>
          </div>
          <h1 className="font-bitter text-4xl md:text-5xl font-bold text-white mb-4">
            {info.title}
          </h1>
          <p className="text-lg text-white/90 mb-6">
            {info.description}
          </p>
          <div className="flex gap-4">
            <Button size="lg">Shop Now</Button>
            <Button variant="outline" size="lg" className="text-brown border-white hover:bg-white hover:text-black">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}