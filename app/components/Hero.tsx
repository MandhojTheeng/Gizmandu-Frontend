"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const FEATURES = [
  { id: "01", title: "OEM Standards" },
  { id: "02", title: "Global Logistics" },
  { id: "03", title: "Verified Quality" },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Mouse Parallax Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smoothing the mouse movement (damping makes it feel "premium")
  const springConfig = { damping: 25, stiffness: 150 };
  const gridX = useSpring(mouseX, springConfig);
  const gridY = useSpring(mouseY, springConfig);

  // Scroll Animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textOffset = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  // Handle Mouse Move for Grid Parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Sensitivity: higher divisor = more subtle movement
      const x = (e.clientX - window.innerWidth / 2) / 30;
      const y = (e.clientY - window.innerHeight / 2) / 30;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen lg:h-[120vh] w-full flex items-center justify-center overflow-hidden bg-[#0a192f] py-20 lg:py-0"
    >
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          style={{ scale: imageScale, willChange: "transform" }} 
          className="relative w-full h-full"
        >
          <Image
            src="/2.jpg"
            alt="Hardware Detail"
            fill
            className="object-cover opacity-40 grayscale-[50%]"
            priority
          />
          <div className="absolute inset-0 bg-[#0a192f]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0a192f] via-transparent to-[#7188A7]/20" />
        </motion.div>
        
        {/* Animated Mouse-Follow Grid */}
        <motion.div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none" 
          style={{ 
            x: gridX,
            y: gridY,
            backgroundImage: `linear-gradient(#7188A7 1px, transparent 1px), linear-gradient(90deg, #7188A7 1px, transparent 1px)`, 
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-[1600px] px-6 sm:px-10 md:px-20 h-full flex flex-col justify-center">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 lg:gap-12">
          
          <motion.div style={{ y: textOffset, willChange: "transform" }} className="max-w-full lg:max-w-5xl">
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "circOut" }}
              className="text-5xl sm:text-7xl md:text-[100px] lg:text-[clamp(5rem,10vw,150px)] font-bold leading-[0.9] lg:leading-[0.85] text-white tracking-tighter"
            >
              TECH <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>
                PRECISION
              </span>
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 lg:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-8 lg:gap-10"
            >
              <Link href="/products" className="group flex items-center gap-4 lg:gap-6">
                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
                  <ArrowRight className="text-white group-hover:text-[#0a192f] -rotate-45 group-hover:rotate-0 transition-transform size-5 lg:size-6" />
                </div>
                <span className="text-white text-sm lg:text-lg font-light tracking-widest uppercase">Explore Catalog</span>
              </Link>
              
              <p className="text-white/40 text-xs lg:text-sm max-w-[280px] lg:max-w-[300px] leading-relaxed border-l border-[#7188A7]/30 pl-4 lg:pl-6 italic">
                Engineering-grade components sourced for industrial reliability and professional performance.
              </p>
            </motion.div>
          </motion.div>

          {/* Feature Grid Container */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-col gap-px w-full lg:w-[350px] bg-white/10 backdrop-blur-3xl border border-white/5"
          >
            {FEATURES.map((feature) => (
              <FeatureBox key={feature.id} number={feature.id} title={feature.title} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeatureBox({ number, title }: { number: string, title: string }) {
  return (
    <div className="group p-6 lg:p-8 bg-[#0a192f]/50 lg:bg-transparent border border-white/5 hover:bg-[#7188A7]/10 transition-all duration-500 cursor-default">
      <div className="flex justify-between items-start mb-2 lg:mb-4">
        <span className="text-[10px] font-mono font-bold text-[#7188A7] tracking-widest">{number}</span>
        <div className="w-1 h-1 rounded-full bg-white/20" />
      </div>
      <h3 className="text-white font-light text-base lg:text-xl tracking-tight group-hover:translate-x-2 transition-transform duration-500">
        {title}
      </h3>
    </div>
  );
}