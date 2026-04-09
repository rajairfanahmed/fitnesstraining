"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    quote: "Vigor redefined what I thought my body was capable of. It’s not a gym, it’s a transformation center.",
    author: "Elena R.",
    role: "Architect",
  },
  {
    quote: "The coaching staff is world-class. No ego, just pure science and motivation.",
    author: "James T.",
    role: "Pro Athlete",
  },
  {
    quote: "I found my limit and then I broke it. Start here or stay average.",
    author: "Sarah L.",
    role: "Entrepreneur",
  },
  {
    quote: "Incredible community. The energy in the group sessions is electric.",
    author: "Marcus D.",
    role: "Designer",
  },
];

export default function Testimonials() {
  const containerRef = useRef(null);

  return (
    <section className="py-32 bg-zinc-900 overflow-hidden text-white">
      <div className="container mx-auto px-4 md:px-12 mb-16">
        <h2 className="text-4xl md:text-6xl font-heading font-black uppercase">
          Voices of <span className="text-primary opacity-80">Steel</span>
        </h2>
      </div>

      <motion.div ref={containerRef} className="cursor-grab active:cursor-grabbing pl-4 md:pl-12">
        <motion.div 
            drag="x" 
            dragConstraints={{ right: 0, left: -1000 }} 
            className="flex gap-8 w-fit"
        >
          {testimonials.map((t, i) => (
            <div key={i} className="w-[80vw] md:w-[30vw] p-8 md:p-12 bg-black border border-white/10 shrink-0 select-none">
              <p className="text-xl md:text-2xl font-light italic text-gray-300 mb-8 leading-relaxed">"{t.quote}"</p>
              <div>
                <div className="font-bold uppercase text-primary">{t.author}</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{t.role}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
