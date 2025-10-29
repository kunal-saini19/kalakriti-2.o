"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Mail, MessageCircle, Calendar } from "lucide-react";

export function CommunitySection() {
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

  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Connect with Community",
      description: "Join discussion groups organized by region, craft, or interest to share experiences with fellow diaspora members",
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      title: "Direct Artisan Chats",
      description: "Communicate directly with artisans to learn about their craft, request custom items, or share feedback",
    },
    {
      icon: <Calendar className="h-8 w-8 text-primary" />,
      title: "Virtual Events",
      description: "Participate in online workshops, craft demonstrations, and cultural celebrations from anywhere in the world",
    },
  ];

  return (
    <section 
      ref={containerRef} 
      className="py-16 md:py-24 bg-gradient-to-b from-white to-muted/20"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div 
            className="order-2 lg:order-1"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(40px)",
              transition: "all 0.6s ease-out",
            }}
          >
            <h2 className="font-bitter text-3xl md:text-4xl font-bold mb-6">Join Our Community</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Desh Connect is more than a marketplace—it's a vibrant community where the Indian diaspora can reconnect with their roots and artisans can share their stories.
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feature, idx) => (
                <div 
                  key={feature.title} 
                  className="flex gap-4"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateY(0)" : "translateY(20px)",
                    transition: `all 0.6s ease-out ${idx * 0.15 + 0.3}s`,
                  }}
                >
                  <div className="mt-1">{feature.icon}</div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-base">
                Join Community
              </Button>
              <Button size="lg" variant="outline" className="text-base">
                Learn More
              </Button>
            </div>
          </div>

          <div 
            className="order-1 lg:order-2"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.6s ease-out 0.3s",
            }}
          >
            <Card className="relative border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div 
                  className="h-[500px] bg-cover bg-center"
                  style={{ backgroundImage: "url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end p-8">
                  <p className="text-white/90 text-lg mb-2">Featured Community Activity</p>
                  <h3 className="text-white text-2xl font-bold mb-3">Virtual Workshop: Block Printing Techniques</h3>
                  <p className="text-white/80 mb-6">Join master artisan Anita Sharma for a live demonstration of traditional Rajasthani block printing techniques.</p>
                  <Button>Register Now</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}