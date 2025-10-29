"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stories = [
  {
    id: "dhokra-casting",
    title: "The Ancient Art of Dhokra Metal Casting",
    excerpt: "Discover the 4,000-year-old metal casting technique that creates distinctive tribal motifs and figures using lost-wax casting.",
    category: "Crafts",
    date: "May 15, 2025",
    image: "https://images.pexels.com/photos/1374295/pexels-photo-1374295.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "pashmina-legacy",
    title: "Pashmina: The Royal Legacy of Kashmir",
    excerpt: "Explore the meticulous process of creating the world's finest wool, from the high-altitude Changthangi goats to exquisite shawls.",
    category: "Textiles",
    date: "May 10, 2025",
    image: "https://images.pexels.com/photos/3771836/pexels-photo-3771836.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
  {
    id: "spice-routes",
    title: "Kerala's Spice Routes: A Culinary Journey",
    excerpt: "Follow the ancient spice routes that shaped world history and discover how Kerala's spice traditions continue to thrive today.",
    category: "Food",
    date: "April 28, 2025",
    image: "https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  },
];

export function CulturalStories() {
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
    <section 
      ref={containerRef} 
      className="py-16 md:py-24 bg-muted/30"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div className="mb-6 md:mb-0">
            <h2 className="font-bitter text-3xl md:text-4xl font-bold mb-4">Cultural Stories</h2>
            <p className="text-muted-foreground max-w-2xl">
              Dive deeper into the rich traditions, history, and stories behind India's crafts and cultural heritage
            </p>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="group">
              View All Stories
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story, idx) => (
            <Card
              key={story.id}
              className="overflow-hidden border-0 shadow-md group h-full flex flex-col"
              style={{
                transform: inView ? "translateY(0)" : "translateY(40px)",
                opacity: inView ? 1 : 0,
                transition: `all 0.6s ease-out ${idx * 0.15}s`,
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${story.image})` }}
                ></div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary hover:bg-primary/90">{story.category}</Badge>
                </div>
              </div>
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-sm text-muted-foreground mb-3">
                  <Calendar className="mr-1 h-4 w-4" />
                  {story.date}
                </div>
                <h3 className="font-bitter text-xl font-bold mb-2">{story.title}</h3>
                <p className="text-muted-foreground mb-4 flex-1">{story.excerpt}</p>
                <Link href={`/blog/${story.id}`}>
                  <Button variant="outline" size="sm" className="w-full group">
                    Read Story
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