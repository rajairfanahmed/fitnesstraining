"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Initiate",
    price: "$99",
    features: ["Open Gym Access", "1 Intro Session", "Locker Access"],
    featured: false,
  },
  {
    name: "Elite",
    price: "$199",
    features: ["Unlimited Classes", "Open Gym Access", "Monthly Analysis", "Recovery Zone"],
    featured: true,
  },
  {
    name: "Private",
    price: "Custom",
    features: ["1-on-1 Coaching", "Nutrition Plan", "24/7 Access", "Private Locker"],
    featured: false,
  },
];

export default function Membership() {
  return (
    <section id="membership" className="py-32 px-4 md:px-12 bg-black text-white">
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-8xl font-heading font-black uppercase text-center mb-24">
          Join the <span className="text-primary">Rank</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={cn(
                "relative p-8 md:p-12 border transition-all duration-300 hover:-translate-y-2",
                plan.featured
                  ? "border-primary bg-primary/5 scale-105 z-10"
                  : "border-white/10 bg-zinc-900/50 hover:border-white/30"
              )}
            >
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black px-4 py-1 text-sm font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold uppercase mb-4">{plan.name}</h3>
              <div className="text-5xl font-black mb-8">{plan.price}<span className="text-lg font-normal text-gray-400">/mo</span></div>
              
              <ul className="space-y-4 mb-12">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={cn(
                "w-full py-4 uppercase font-bold tracking-widest transition-colors",
                plan.featured
                    ? "bg-primary text-black hover:bg-white"
                    : "bg-white/10 hover:bg-white hover:text-black"
              )}>
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
