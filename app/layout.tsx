import './globals.css';
import { ReactNode } from 'react';
import Navbar from './components/Navbar';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Gizmandu | Digital Products Marketplace',
  description: 'Premium tech and digital hardware marketplace.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body 
        className={`${inter.className} bg-white text-[#1d1d1f] antialiased min-h-screen flex flex-col`}
      >
        {/* Navbar remains at the top */}
        <Navbar />

        {/* REMOVED: max-w, mx-auto, and px-4 
          This allows child components (like the Hero) to be 100% wide.
        */}
        <main className="flex-grow w-full">
          {children}
        </main>

       
      </body>
    </html>
  );
}