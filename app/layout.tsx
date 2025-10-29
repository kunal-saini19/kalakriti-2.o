import './globals.css';
import type { Metadata } from 'next';
import { Inter, Bitter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Navbar from "@/components/Navbar";

import Footer from "@/components/footer";

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const bitter = Bitter({ 
  subsets: ['latin'],
  variable: '--font-bitter',
});

export const metadata: Metadata = {
  title: 'KalaKriti | India Post Community Platform',
  description: 'Connect with local Indian sellers, MSMEs, and artisans to discover traditional and ethnic products',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${bitter.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}