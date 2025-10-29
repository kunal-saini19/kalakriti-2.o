"use client";


// ... your other imports and code

import { useEffect, useState } from 'react';
import { parseCookies } from 'nookies'; // For reading cookies in Next.js
import { HeroSection } from '@/components/home/hero-section';
import { FeaturedArtisans } from '@/components/home/featured-artisans';
import { RegionalSpotlight } from '@/components/home/regional-spotlight';
import { ProductCategories } from '@/components/home/product-categories';
import { CulturalStories } from '@/components/home/cultural-stories';
import { TestimonialSection } from '@/components/home/testimonial-section';
import { CommunitySection } from '@/components/home/community-section';

import { decodeToken } from '@/lib/auth'; // Decode JWT utility
import ShippingOptions from "@/components/home/shop";
import ClientComponent from "@/components/ClientComponent";



export default function Home() {
  
  const [, setUserEmail] = useState<string | null>(null);
  interface DecodedToken {
    email?: string;
    [key: string]: any; // if there are other properties
  }
  

  useEffect(() => {
    const cookies = parseCookies();
    const token = cookies.token;
  
    if (token) {
      try {
        const decoded = decodeToken(token) as DecodedToken; // cast to DecodedToken
        if (decoded && typeof decoded === 'object' && 'email' in decoded) {
          setUserEmail(decoded.email as string);
        }
      } catch (error) {
        console.error('Invalid token:', error);
      }
    }
  }, []);
  
 

  return (
    <div className="flex flex-col items-center w-full">
      {/* Displaying User Email if Logged In */}
      

      {/* Homepage Sections */}
      <ClientComponent />
      <HeroSection />
      <ProductCategories />
      <RegionalSpotlight />
      <FeaturedArtisans />
      <CulturalStories />
      <ShippingOptions />
      <TestimonialSection />
      
      <CommunitySection />
      {/* //<NewsletterSection /> */}
    </div>
  );
}
