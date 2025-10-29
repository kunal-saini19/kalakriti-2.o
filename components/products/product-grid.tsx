"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart } from "lucide-react";
import Link from "next/link";

const categoryProducts = {
  jewelry: [
    {
      id: "1",
      name: "Traditional Kundan Necklace",
      price: 45000,
      image: "https://th.bing.com/th/id/OIP.Caq0sDEAZbda7H_VQhgvswHaHa?cb=iwp2&rs=1&pid=ImgDetMain",
      artisan: "Meena Kumari",
      region: "Jaipur, Rajasthan",
      rating: 4.9,
    },
    {
      id: "2",
      name: "Temple Jewelry Set",
      price: 35000,
      image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/17890460a.webp",
      artisan: "Lakshmi Menon",
      region: "Chennai, Tamil Nadu",
      rating: 4.8,
    },
    {
      id: "3",
      name: "Polki Diamond Earrings",
      price: 28000,
      image: "https://cdn.caratlane.com/media/catalog/product/J/E/JE04395-YGP6EB_1_lar.jpg",
      artisan: "Priya Verma",
      region: "Delhi",
      rating: 4.7,
    }
  ],
  default: [
    {
      id: "1",
      name: "Banarasi Silk Saree",
      price: 15000,
      image: "https://i.etsystatic.com/21478009/r/il/a885d0/6328054333/il_794xN.6328054333_6l4a.jpg",
      artisan: "Rajesh Kumar",
      region: "Varanasi, UP",
      rating: 4.8,
    },
    {
      id: "2",
      name: "Pashmina Shawl",
      price: 8000,
      image: "https://i.etsystatic.com/21478009/r/il/124fe8/5572224288/il_794xN.5572224288_pgli.jpg",
      artisan: "Mehak Syed",
      region: "Kashmir",
      rating: 4.9,
    },
    {
      id: "3",
      name: "Blue Pottery Vase",
      price: 3500,
      image: "https://imgs.search.brave.com/inF2QYhSvmV-_Yq-ydhRoJAFg0vHr3DwrV8WEY14diM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/d2FsbHBhcGVyZGly/ZWN0LmNvbS9zaGFy/ZWQtYXNzZXRzL2lt/YWdlcy9wcm9kdWN0/cy8yMjIxMzlwaW5j/aF9wbGVhdHNfMS5w/bmc_dj0xNzQxNjA3/NjM3",
      artisan: "Anita Sharma",
      region: "Jaipur, Rajasthan",
      rating: 4.7,
    }
  ],
  handicrafts: [
    {
      id: "1",
      name: "Wooden Elephant Sculpture",
      price: 2500,
      image: "https://t3.ftcdn.net/jpg/14/10/40/80/360_F_1410408017_yMMh4Dabny8Rc5eIwW7SBBXgvkSLYVN9.jpg",
      artisan: "Ravi Thakur",
      region: "Saharanpur, UP",
      rating: 4.8,
    },
    {
      id: "2",
      name: "Terracotta Wall Plate",
      price: 1800,
      image: "https://static.wixstatic.com/media/6c5f65_0ac16b3a91654b2faf7a78d9e584864b~mv2.jpeg/v1/fill/w_500,h_667,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/6c5f65_0ac16b3a91654b2faf7a78d9e584864b~mv2.jpeg",
      artisan: "Sunita Mishra",
      region: "Kolkata, West Bengal",
      rating: 4.7,
    }
  ]
};

type Category = "jewelry" | "default" | "handicrafts";

export function ProductGrid({ category }: { category: Category }) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setInView(true);
  }, []);

  const products = categoryProducts[category] || categoryProducts.default;
  return (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-bitter text-3xl font-bold capitalize">{category.replace("-", " ")}</h2>
        <div className="flex gap-4">
          <Button variant="outline">Filter</Button>
          <Button variant="outline">Sort</Button>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {products.map((product, idx) => (
         <Card
           key={product.id}
           className="group flex md:flex-row flex-col overflow-hidden border-0 shadow-lg"
           style={{
             opacity: inView ? 1 : 0,
             transform: inView ? "translateY(0)" : "translateY(20px)",
             transition: `all 0.5s ease-out ${idx * 0.1}s`,
           }}
         >
           <div className="relative aspect-square w-full md:w-1/3 h-64 md:h-auto">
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
               <Heart className="h-5 w-5" />
             </Button>
           </div>
         
           <CardContent className="flex-1 p-6 flex flex-col justify-between">
             <div>
               <div className="flex items-start justify-between mb-2">
                 <div>
                   <h3 className="font-medium text-lg mb-1">{product.name}</h3>
                   <p className="text-sm text-muted-foreground">{product.artisan}</p>
                   <p className="text-sm text-muted-foreground">{product.region}</p>
                 </div>
                 <Badge variant="secondary">₹{product.price}</Badge>
               </div>
             </div>
             <div className="mt-4">
               <Button variant="outline" size="sm" className="w-full">
                 <ShoppingCart className="h-4 w-4 mr-2" />
                 Add to Cart
               </Button>
             </div>
           </CardContent>
         </Card>
         
        ))}
      </div>
    </div>
  );
}