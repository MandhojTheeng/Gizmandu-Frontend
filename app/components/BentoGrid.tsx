"use client";

import { motion, easeInOut } from "framer-motion";
import { 
  ShieldCheck, Zap, Box, 
  ArrowUpRight, Cpu, Wrench, 
  Shield
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: easeInOut } 
  },
};

export default function BentoGrid() {
  return (
    <section className="bg-white py-12 md:py-24 lg:py-32 overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-350 mx-auto px-4 sm:px-8 md:px-12"
      >
        {/* Responsive Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <motion.span variants={itemVariants} className="text-blue-600 font-bold text-[10px] md:text-xs uppercase tracking-[0.4em] mb-4 md:mb-6 block">
              Supply Chain Systems
            </motion.span>
            <motion.h3 variants={itemVariants} className="text-[2.5rem] sm:text-[3.5rem] lg:text-[5rem] font-bold tracking-tight text-black leading-[1.1] md:leading-[1.05]">
              Integrated hardware <br className="hidden sm:block" /> 
              infrastructure solutions.
            </motion.h3>
          </div>
          <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col justify-end">
            <p className="text-gray-500 text-base md:text-lg font-medium leading-relaxed border-l-2 border-black pl-6 md:pl-8">
              Reliable component sourcing and enterprise logistics engineered for the modern industrial landscape.
            </p>
          </motion.div>
        </div>

        {/* The Grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          
          {/* Card 01: Tier-1 Sourcing */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-2 bg-[#F9FAFB] rounded-4xl p-8 md:p-10 flex flex-col justify-between border border-gray-100 group hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-700"
          >
            <div>
              <div className="flex items-center gap-3 text-blue-600 mb-8 md:mb-12">
                <ShieldCheck size={20} strokeWidth={2.5} />
                <span className="font-bold text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-gray-400">Tier-1 Distribution</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold leading-[0.95] tracking-tighter uppercase text-black">
                Authorized <br/>Component <br/>Sourcing
              </h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4 md:gap-8 mt-12 md:mt-16">
              {[
                { label: "Warranty", val: "Manufacturer" },
                { label: "Standard", val: "Industrial" },
                { label: "Origin", val: "Global" },
                { label: "Quality", val: "Verified" }
              ].map((stat) => (
                <div key={stat.label} className="border-t border-gray-200 pt-3 md:pt-4">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-black font-bold text-xs md:text-sm mt-1">{stat.val}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Card 02: B2B Wholesale */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-2 bg-black rounded-4xl p-8 md:p-10 flex flex-col justify-between text-white relative overflow-hidden group cursor-pointer min-h-[400px] lg:min-h-auto"
          >
            <div className="relative z-10 flex justify-between items-start">
              <div className="max-w-xs md:max-w-md">
                <span className="text-blue-500 text-[10px] uppercase font-bold tracking-[0.4em]">Enterprise</span>
                <h3 className="text-3xl md:text-5xl font-bold uppercase mt-4 tracking-tighter">B2B Wholesale</h3>
                <p className="text-gray-400 text-sm md:text-base mt-6 md:mt-8 leading-relaxed font-medium">
                  Scalable procurement pipelines designed for volume stability and operational consistency.
                </p>
              </div>
              <ArrowUpRight size={28} className="text-gray-600 group-hover:text-blue-500 transition-colors shrink-0" />
            </div>
            <div className="mt-8 flex flex-wrap gap-2 md:gap-4 relative z-10">
               <div className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[9px] font-bold tracking-widest uppercase">Procurement</div>
               <div className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[9px] font-bold tracking-widest uppercase">Deployment</div>
            </div>
            <Cpu size={240} className="absolute right-[-10%] bottom-[-10%] opacity-5 group-hover:opacity-15 transition-opacity duration-1000 hidden sm:block" strokeWidth={0.5} />
          </motion.div>

          {/* Card 03: Fast Delivery */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-1 bg-[#0071E3] rounded-4xl p-8 md:p-10 text-white flex flex-col justify-between relative overflow-hidden group min-h-[300px]"
          >
            <Zap size={28} className="fill-white mb-6 md:mb-10" />
            <div>
              <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter leading-none">Swift <br/>Valley <br/>Delivery</h3>
              <p className="mt-6 text-[9px] md:text-[10px] font-bold text-blue-100 tracking-[0.2em] uppercase leading-relaxed">
                24-Hour Fulfillment <br/> Cycle.
              </p>
            </div>
            <Box size={120} className="absolute -bottom-4 -right-4 opacity-10" />
          </motion.div>

          {/* Card 04: Engineering Consulting */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-2 bg-white border border-gray-200 rounded-4xl p-8 md:p-10 flex flex-col justify-between hover:border-black transition-all cursor-pointer group"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 h-full">
              <div className="max-w-xs">
                <Wrench size={22} className="mb-6" />
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600 mb-2">Technical Services</p>
                <h3 className="text-2xl md:text-3xl font-bold uppercase text-black leading-tight tracking-tighter">Engineering <br/>Consulting</h3>
              </div>
              <p className="text-xs md:text-sm text-gray-500 font-medium leading-relaxed max-w-50">
                Expert guidance on hardware integration and ecosystem optimization.
              </p>
            </div>
          </motion.div>

          {/* Card 05: Secure Logistics */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-1 bg-gray-50 rounded-4xl p-8 flex flex-col justify-center items-center text-center border border-gray-100 min-h-[200px]"
          >
            <Shield size={28} className="text-gray-300 mb-4" />
            <h4 className="font-bold text-black text-sm uppercase tracking-tighter">Secure Logistics</h4>
            <p className="text-[9px] text-gray-400 mt-2 uppercase font-bold tracking-widest">End-to-End Tracking</p>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}