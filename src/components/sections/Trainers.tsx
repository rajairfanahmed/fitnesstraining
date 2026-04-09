"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

const trainers = [
  {
    name: "Alex V.",
    role: "Head Performance Coach",
    image: "bg-[url('/images/trainer_alex_v_1766888930885.png')]",
  },
  {
    name: "Sarah K.",
    role: "Mobility Specialist",
    image: "bg-[url('/images/trainer_sarah_k_1766888950979.png')]",
  },
  {
    name: "Marcus R.",
    role: "Strength & Conditioning",
    image: "bg-[url('/images/trainer_marcus_r_1766888970412.png')]",
  },
];

export default function Trainers() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
        gsap.from(".trainer-card", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                trigger: container.current,
                start: "top 70%",
            }
        });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="coaches" ref={container} className="py-32 px-4 md:px-12 bg-background text-white">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <h2 className="text-5xl md:text-8xl font-heading font-black uppercase tracking-tighter">
                Elite <span className="text-primary block md:inline">Coaches</span>
            </h2>
            <p className="text-gray-400 max-w-sm mt-8 md:mt-0 text-right uppercase tracking-wide text-sm">
                Mentors who have walked the path using science-backed methodologies.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainers.map((trainer, i) => (
                <div key={i} className="trainer-card group relative h-[600px] overflow-hidden cursor-pointer border border-white/5">
                    <div className={cn("absolute inset-0 transition-transform duration-700 group-hover:scale-105 bg-cover bg-center grayscale group-hover:grayscale-0", trainer.image)}>
                        <div className="w-full h-full bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    </div>
                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                        <h3 className="text-3xl font-heading font-bold uppercase translate-y-4 group-hover:-translate-y-2 transition-transform duration-500">
                            {trainer.name}
                        </h3>
                        <p className="text-primary text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                            {trainer.role}
                        </p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
