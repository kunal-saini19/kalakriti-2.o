"use client";

import { useRef, useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Quote } from "lucide-react";

const testimonials = [
  {
    id: "diaspora",
    title: "From the Diaspora",
    items: [
      {
        name: "Ravi Patel",
        location: "San Francisco, USA",
        avatar: "RP",
        quote: "Being able to connect directly with artisans from my hometown in Gujarat has been incredible. The handcrafted items I've purchased bring a piece of home to my apartment in San Francisco.",
        image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      },
      {
        name: "Ananya Sharma",
        location: "London, UK",
        avatar: "AS",
        quote: "Desh Connect has helped me maintain my cultural roots even while living abroad. The authentic products and stories behind them make me feel connected to India despite the distance.",
        image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      },
      {
        name: "Vikram Singh",
        location: "Melbourne, Australia",
        avatar: "VS",
        quote: "I've been introducing my Australian friends to Indian craftsmanship through the products I've purchased here. The quality and authenticity are unmatched compared to generic Indian items found elsewhere.",
        image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      },
    ],
  },
  {
    id: "artisans",
    title: "From our Artisans",
    items: [
      {
        name: "Geeta Devi",
        location: "Kutch, Gujarat",
        avatar: "GD",
        quote: "This platform has given me the opportunity to share my embroidery work with people across the world. I'm proud to see my designs in homes thousands of miles away.",
        image: "https://images.pexels.com/photos/10941869/pexels-photo-10941869.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      },
      {
        name: "Ramesh Chand",
        location: "Jaipur, Rajasthan",
        avatar: "RC",
        quote: "Being able to tell the story behind my blue pottery has connected me with customers who truly appreciate the craft. The fair pricing means my family can continue our tradition.",
        image: "https://images.pexels.com/photos/8942580/pexels-photo-8942580.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      },
      {
        name: "Sunita Kumari",
        location: "Madhubani, Bihar",
        avatar: "SK",
        quote: "As a woman artist, this platform has given me financial independence while preserving our traditional art. Each order helps support not just me but our entire village's economy.",
        image: "https://images.pexels.com/photos/789812/pexels-photo-789812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      },
    ],
  },
];

export function TestimonialSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [activeTab, setActiveTab] = useState("diaspora");
  const [activeIndex, setActiveIndex] = useState(0);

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
      const currentCategory = testimonials.find(c => c.id === activeTab);
      if (currentCategory) {
        setActiveIndex(prev => (prev + 1) % currentCategory.items.length);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [inView, activeTab]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    setActiveIndex(0);
  };

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-24"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-bitter text-3xl md:text-4xl font-bold mb-4">What People Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our community of Indian diaspora and artisans about their experience
          </p>
        </div>

        <div 
          className="max-w-4xl mx-auto"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <Tabs defaultValue="diaspora" value={activeTab} onValueChange={handleTabChange} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList>
                {testimonials.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="px-6">
                    {category.title}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {testimonials.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div 
                    className="relative rounded-lg overflow-hidden h-[400px] transition-all duration-500"
                    style={{ 
                      backgroundImage: `url(${category.items[activeIndex].image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <p className="text-lg font-medium">{category.items[activeIndex].name}</p>
                      <p className="text-white/70">{category.items[activeIndex].location}</p>
                    </div>
                  </div>

                  <Card className="border-0 shadow-md bg-white relative">
                    <CardContent className="p-8 pt-12 relative">
                      <div className="absolute -top-5 left-8">
                        <div className="bg-primary text-white p-3 rounded-full">
                          <Quote className="h-6 w-6" />
                        </div>
                      </div>
                      <blockquote className="text-lg italic mb-6">
                        "{category.items[activeIndex].quote}"
                      </blockquote>
                      <div className="flex items-center">
                        <Avatar className="h-10 w-10 mr-3">
                          <AvatarFallback>{category.items[activeIndex].avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{category.items[activeIndex].name}</p>
                          <p className="text-sm text-muted-foreground">{category.items[activeIndex].location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-center mt-6">
                  {category.items.map((_, idx) => (
                    <button
                      key={idx}
                      className={`h-2 w-2 rounded-full mx-1 ${idx === activeIndex ? 'bg-primary' : 'bg-gray-300'}`}
                      onClick={() => setActiveIndex(idx)}
                    />
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}