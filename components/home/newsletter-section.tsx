// "use client";

// import { useRef, useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { ArrowRight } from "lucide-react";

// export function NewsletterSection() {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [inView, setInView] = useState(false);
//   const [email, setEmail] = useState("");

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setInView(true);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (containerRef.current) {
//       observer.observe(containerRef.current);
//     }

//     return () => {
//       if (containerRef.current) {
//         observer.unobserve(containerRef.current);
//       }
//     };
//   }, []);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Handle newsletter subscription
//     console.log("Subscribing email:", email);
//     setEmail("");
//     // Here you would typically send the email to your backend
//   };

//   return (
//     <section 
//       ref={containerRef}
//       className="py-16 relative overflow-hidden"
//     >
//       <div 
//         className="absolute inset-0 bg-texture-light opacity-10"
//       ></div>
//       <div className="container mx-auto px-4 relative">
//         <div 
//           className="max-w-3xl mx-auto text-center"
//           style={{
//             opacity: inView ? 1 : 0,
//             transform: inView ? "translateY(0)" : "translateY(40px)",
//             transition: "all 0.6s ease-out",
//           }}
//         >
//           <h2 className="font-bitter text-3xl md:text-4xl font-bold mb-4">Stay Connected with Indian Culture</h2>
//           <p className="text-muted-foreground mb-8">
//             Subscribe to our newsletter for updates on new artisans, products, cultural stories, and exclusive community events
//           </p>

//           <form 
//             onSubmit={handleSubmit}
//             className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
//             style={{
//               opacity: inView ? 1 : 0,
//               transform: inView ? "translateY(0)" : "translateY(20px)",
//               transition: "all 0.6s ease-out 0.2s",
//             }}
//           >
//             <Input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="h-12"
//               required
//             />
//             <Button type="submit" className="h-12 px-6">
//               Subscribe
//               <ArrowRight className="ml-2 h-4 w-4" />
//             </Button>
//           </form>

//           <p 
//             className="text-sm text-muted-foreground mt-4"
//             style={{
//               opacity: inView ? 1 : 0,
//               transition: "opacity 0.6s ease-out 0.4s",
//             }}
//           >
//             By subscribing, you agree to our Privacy Policy and consent to receive updates from Desh Connect
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }