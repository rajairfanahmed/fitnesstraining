"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const container = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
        opacity: 0.2,
        duration: 1,
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={container} className="min-h-[80vh] flex items-center justify-center bg-black py-24 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 ref={textRef} className="text-4xl md:text-7xl font-sans font-light leading-tight text-white/90">
          We exist to <span className="text-primary font-bold">obliterate mediocrity.</span> 
          <br /><br />
          VIGOR isn’t just a gym; it’s a <span className="text-white italic">crucible</span> where human potential is refined through sweat, science, and steel.
          Designed for those who refuse to settle.
        </h2>
      </div>
    </section>
  );
}
