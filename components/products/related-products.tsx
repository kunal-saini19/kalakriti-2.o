"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart } from "lucide-react";

const categoryRelatedProducts = {
  jewelry: [
    {
      id: "4",
      name: "Antique Gold Bangles",
      price: 32000,
      image: "https://images.pexels.com/photos/13121356/pexels-photo-13121356.jpeg",
      artisan: "Kavita Jain",
      region: "Jaipur, Rajasthan",
      rating: 4.8,
    },
    {
      id: "5",
      name: "Pearl Choker Set",
      price: 25000,
      image: "https://images.pexels.com/photos/12165816/pexels-photo-12165816.jpeg",
      artisan: "Anjali Mehta",
      region: "Mumbai, Maharashtra",
      rating: 4.6,
    },
    {
      id: "6",
      name: "Silver Anklets",
      price: 8500,
      image: "https://images.pexels.com/photos/12165825/pexels-photo-12165825.jpeg",
      artisan: "Radha Krishna",
      region: "Madurai, Tamil Nadu",
      rating: 4.7,
    }
  ],
  default: [
    {
      id: "4",
      name: "Madhubani Painting",
      price: 12000,
      image: "https://imgs.search.brave.com/XYR6d5Uin7ptZv6wqInU_a0gECs08GZ-kTtXE4LB9Pk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA4LzE4LzEwLzgy/LzM2MF9GXzgxODEw/ODIxMV9YRDdNUEpH/elNlRzZtY21GdXhG/a1A4aEh4SVBaNmpF/Ry5qcGc",
      artisan: "Lakshmi Devi",
      region: "Bihar",
      rating: 4.8,
    },
    {
      id: "5",
      name: "Brass Decor Piece",
      price: 4500,
      image: "https://imgs.search.brave.com/1VNovUSgUWNSe462pf8D6aEN39eoyVkdnOK2iVTB0gg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pNS53/YWxtYXJ0aW1hZ2Vz/LmNvbS9zZW8vVGll/ZC1SaWJib25zLUxv/cmQtS3Jpc2huYS13/aXRoLUNvdy1hbmQt/Q2FsZi1VbmRlci1U/cmVlLUlkb2wtQnJh/c3MtTXVydGktSG9t/ZS1EZWNvcmF0aW9u/LUl0ZW0tYW5kLUhv/bWUtR2lmdHNfNjA4/YjdlMWUtNDhkNC00/Y2UyLWEwNzMtMzQ5/OTEzMGI4NDE1LjVm/OGM4NjgyYjJkMGU5/NTQzZmRkYTA2MTBm/YjBjZGJkLmpwZWc_/b2RuSGVpZ2h0PTU4/MCZvZG5XaWR0aD01/ODAmb2RuQmc9RkZG/RkZG",
      artisan: "Mohammed Iqbal",
      region: "Moradabad, UP",
      rating: 4.6,
    },
    {
      id: "6",
      name: "Block Print Bedsheet",
      price: 2800,
      image: "https://imgs.search.brave.com/ucXqWp2j5-yx2cBdjk8os_-Acf1hTbXcTDuE9iQzGD8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9iZWRh/bmRiZXlvbmRkLmNv/bS9jZG4vc2hvcC9m/aWxlcy9EU0MwMzg2/NV8xYjUyNGQ5MS02/YTJmLTQzZmQtYTk4/Yi0xZGFkMTUwZWU3/ZDUuanBnP3Y9MTY4/Mjg1MjQwNSZ3aWR0/aD00MDAw",
      artisan: "Priya Sharma",
      region: "Jaipur, Rajasthan",
      rating: 4.7,
    }
  ]
};

export function RelatedProducts({ category }: { category: string }) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setInView(true);
  }, []);

  const relatedProducts = category === "jewelry" ? categoryRelatedProducts.jewelry : categoryRelatedProducts.default;

  return (
    <div>
      <h2 className="font-bitter text-2xl font-bold mb-8">Related Products</h2>
      <div className="grid grid-cols-3 gap-6">
        {relatedProducts.map((product, idx) => (
          <Card
            key={product.id}
            className="group overflow-hidden border-0 shadow-md"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(20px)",
              transition: `all 0.5s ease-out ${idx * 0.1}s`,
            }}
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm hover:bg-white"
              >
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-medium text-base mb-1">{product.name}</h3>
                  <p className="text-xs text-muted-foreground">{product.artisan}</p>
                </div>
                <Badge variant="secondary">₹{product.price}</Badge>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-3">
                <ShoppingCart className="h-3 w-3 mr-2" />
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}