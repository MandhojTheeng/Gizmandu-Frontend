"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Search, ShieldCheck, Globe } from 'lucide-react';

const faqs = [
  {
    question: "What exactly is Gizmandu?",
    answer: "Gizmandu is a high-precision procurement engine for the industrial sector. We bridge the gap between global hardware reserves and engineering teams requiring mission-critical components that are otherwise unavailable through standard retail channels."
  },
  {
    question: "How does 'On-Demand' sourcing work?",
    answer: "Submit your SKU or part specs. Our system scans Tier-1 global reserves and private holdings to secure pricing and availability within a 4-hour window."
  },
  {
    question: "Can you source obsolete components?",
    answer: "Yes. We specialize in EOL (End of Life) hardware, utilizing verified surplus networks and rigorous multi-point quality testing to ensure every part meets original manufacturer specs."
  },
  {
    question: "What are the shipping lead times?",
    answer: "Silicon Valley-based delivery is 24 hours. International air-freight typically lands within 3–5 business days, including customs clearance management."
  }
];

export default function SourcingFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-24 px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
            <Search size={14} className="text-blue-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
              Procurement Intelligence
            </span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 uppercase">
            Sourcing <span className="text-blue-600">Protocol</span>
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border-2 transition-all duration-300 rounded-3xl ${
                activeIndex === index 
                ? 'border-blue-600 bg-blue-50/30' 
                : 'border-slate-100 bg-white hover:border-slate-200'
              }`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full p-6 md:p-8 flex justify-between items-center text-left group"
              >
                <span className={`text-lg font-bold tracking-tight transition-colors ${
                  activeIndex === index ? 'text-blue-600' : 'text-slate-900'
                }`}>
                  {faq.question}
                </span>
                <div className={`transition-all duration-300 p-2 rounded-xl ${
                  activeIndex === index 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-50 text-slate-400'
                }`}>
                  {activeIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>
              
              <AnimatePresence initial={false}>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 md:px-8 pb-8">
                      <div className="h-px w-full bg-blue-100 mb-6" />
                      <p className="text-slate-600 leading-relaxed font-medium text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Footer Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 border-t border-slate-50 pt-10">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 text-center">
              ISO Certified Networks
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Globe size={18} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 text-center">
              Global Logistics Support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}