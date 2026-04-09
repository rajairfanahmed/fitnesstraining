"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Personal Training",
    description: "Bespoke conditioning for elite performance.",
    id: "01",
  },
  {
    title: "Group Alchemy",
    description: "High-intensity collective energy sessions.",
    id: "02",
  },
  {
    title: "Bio-Mechanics",
    description: "Precision movement analysis and correction.",
    id: "03",
  },
  {
    title: "Recovery Lab",
    description: "Cryotherapy and infrared regeneration.",
    id: "04",
  },
];

export default function Services() {
  const container = useRef(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalWidth = track.current!.scrollWidth - window.innerWidth;
      
      gsap.to(track.current, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: `+=${totalWidth}`,
        },
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={container} className="relative h-screen bg-zinc-900 text-white overflow-hidden">
      <div className="absolute top-12 left-12 z-10">
        <h2 className="text-4xl font-heading font-bold uppercase text-primary">Services</h2>
      </div>
      
      <div ref={track} className="flex h-full items-center pl-12 pr-[50vw] w-fit gap-20">
        {services.map((service, i) => (
          <div key={i} className="w-[80vw] md:w-[60vw] h-[70vh] flex flex-col justify-end p-8 border border-white/10 bg-black/50 backdrop-blur-sm group hover:border-primary/50 transition-colors duration-500">
            <span className="text-9xl font-heading font-black opacity-10 group-hover:opacity-100 group-hover:text-primary transition-all duration-500 translate-y-10 group-hover:translate-y-0 block mb-auto">
              {service.id}
            </span>
            <h3 className="text-4xl md:text-6xl font-heading font-bold uppercase mb-4">{service.title}</h3>
            <p className="text-xl text-gray-400 max-w-md">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
