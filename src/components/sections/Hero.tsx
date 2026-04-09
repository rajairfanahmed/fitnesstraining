"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-text-line",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.2,
          ease: "power4.out",
        }
      )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.5"
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Background Gradient / Video Placeholder */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black opacity-40 z-0" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] z-0" />

      <div className="relative z-10 container mx-auto px-4 md:px-12 flex flex-col items-center text-center pt-48 md:pt-32">
        <h1 ref={titleRef} className="text-[15vw] md:text-[12vw] leading-[0.8] font-heading font-black text-white mix-blend-difference uppercase tracking-tighter">
          <div className="overflow-hidden">
            <div className="hero-text-line">Redefine</div>
          </div>
          <div className="overflow-hidden">
            <div className="hero-text-line text-primary">Your</div>
          </div>
          <div className="overflow-hidden">
            <div className="hero-text-line">Limits</div>
          </div>
        </h1>

        <p ref={subRef} className="mt-8 text-lg md:text-2xl text-gray-400 max-w-xl font-light tracking-wide uppercase">
          Elite training for the unbreakable.
          <br />
          Join the Vigor movement today.
        </p>

        <div className="mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: "2s", animationFillMode: "forwards" }}>
             {/* Simple Scroll indicator */}
            <div className="w-[1px] h-24 bg-gradient-to-b from-primary to-transparent mx-auto" />
        </div>
      </div>
    </section>
  );
}
