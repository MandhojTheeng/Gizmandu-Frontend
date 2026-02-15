'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function GizmanduNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full font-sans antialiased bg-white">
      {/* 1. TOP BRAND BAR */}
      <div className="bg-black text-white py-1.5 px-6 lg:px-12 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center space-x-6">
          <span className="text-[10px] font-bold tracking-[0.2em] cursor-pointer">GIZMANDU</span>
          <span className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 cursor-pointer transition-opacity uppercase">Solix</span>
          <span className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 cursor-pointer transition-opacity uppercase">Eufy</span>
        </div>
        <div className="hidden md:block text-[11px] font-bold tracking-tight uppercase">
          GIZMANDU <span className="font-light italic text-gray-400 ml-1">Innovations</span>
        </div>
      </div>

      {/* 2. ANNOUNCEMENT BAR */}
      <div className="bg-[#4a4e69] text-white py-2 px-6 lg:px-12 flex justify-center items-center">
        <Link href="/request-part" className="text-[13px] font-medium hover:opacity-90 tracking-tight">
          Kathmandu&apos;s First Smart Parts Hub | <span className="font-bold underline underline-offset-4">Request a Part &gt;&gt;</span>
        </Link>
      </div>

      {/* 3. MAIN NAVIGATION */}
      <nav className={`w-full sticky top-0 z-[100] bg-white transition-all duration-300 ${scrolled ? 'shadow-md border-b border-gray-100' : ''}`}>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          
          {/* TOP ROW: Logo, Tagline, Search & Icons */}
          <div className="flex justify-between items-center py-5">
            <div className="flex items-center">
              <Link href="/" className="flex flex-col mr-6">
                <span className="text-[26px] font-extrabold tracking-[-0.04em] text-black leading-none">
                  GIZMANDU
                </span>
                <span className="text-[8px] font-bold tracking-[0.4em] text-blue-600 uppercase mt-1.5">
                  Electronics Hub
                </span>
              </Link>
              
              {/* SINGLE LINE TAGLINE */}
              <div className="hidden xl:flex items-center h-6 border-l border-gray-300 pl-6">
                <span className="text-[11px] text-gray-900 font-bold whitespace-nowrap tracking-tight uppercase">
                  NEPAL&apos;S NO.1 ELECTRONICS SOURCE*
                </span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden lg:block flex-1 max-w-md mx-10">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search components..." 
                  className="w-full bg-[#f4f4f4] text-black placeholder:text-gray-500 py-2 px-6 rounded-full text-[14px] font-medium border-2 border-transparent focus:bg-white focus:border-blue-600 outline-none transition-all"
                />
                <SearchIcon className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button className="text-black hover:text-blue-600 transition-colors"><SearchIcon className="w-6 h-6 lg:hidden" /></button>
              <button className="text-black hover:text-blue-600 transition-colors"><UserIcon /></button>
              <button className="text-black hover:text-blue-600 transition-colors relative">
                <CartIcon />
                <span className="absolute -top-1 -right-1 bg-black text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">0</span>
              </button>
              <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-black">
                {isOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>

          {/* BOTTOM ROW: Categories */}
          <div className="hidden lg:flex justify-between items-center pb-4 pt-1">
            <div className="flex items-center space-x-8 text-[14px] font-bold text-black tracking-tight">
              {['Power Bank', 'Charger', 'Wireless Charger', 'Cable', 'AC Power', 'Hubs & Docks'].map((link) => (
                <Link key={link} href="#" className="hover:text-blue-600 transition-colors">
                  {link}
                </Link>
              ))}
              <Link href="/request-part" className="text-blue-600 hover:text-black font-extrabold border-b-2 border-blue-600">
                Request Part
              </Link>
            </div>

            <div className="flex items-center space-x-6 text-[13px] font-bold text-gray-900 tracking-tight">
              <Link href="#" className="hover:text-blue-600">Shop By</Link>
              <Link href="#" className="hover:text-blue-600">Explore & Support</Link>
            </div>
          </div>
        </div>

        {/* MOBILE OVERLAY */}
        <div className={`lg:hidden fixed inset-0 top-[135px] bg-white z-[90] transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-8 space-y-6 overflow-y-auto h-full">
            {['Power Bank', 'Charger', 'Wireless Charger', 'Cable', 'AC Power'].map((item) => (
              <Link key={item} href="#" className="block text-xl font-extrabold text-black border-b border-gray-50 pb-3">
                {item}
              </Link>
            ))}
            <Link href="/request-part" className="block text-xl font-extrabold text-blue-600">Request a Part</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

/* --- Icons --- */
function SearchIcon({ className = "w-5 h-5" }) { return <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>; }
function CartIcon() { return <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>; }
function UserIcon() { return <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>; }
function MenuIcon() { return <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg>; }
function CloseIcon() { return <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>; }