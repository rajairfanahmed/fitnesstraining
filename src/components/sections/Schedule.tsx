"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ScheduleItem {
  time: string;
  class: string;
  trainer: string;
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
type Day = (typeof days)[number];

const schedule: Record<Day, ScheduleItem[]> = {
  Mon: [
    { time: "06:00", class: "Metcon", trainer: "Alex" },
    { time: "18:00", class: "Powerlifting", trainer: "Marcus" },
  ],
  Tue: [
    { time: "07:00", class: "Mobility", trainer: "Sarah" },
    { time: "19:00", class: "HIIT", trainer: "Alex" },
  ],
  Wed: [{ time: "06:00", class: "Metcon", trainer: "Alex" }],
  Thu: [{ time: "18:00", class: "Powerlifting", trainer: "Marcus" }],
  Fri: [{ time: "17:00", class: "Endurance", trainer: "Sarah" }],
  Sat: [{ time: "09:00", class: "Team WOD", trainer: "All" }],
  Sun: [{ time: "10:00", class: "Open Gym", trainer: "-" }],
};

export default function Schedule() {
  const [activeDay, setActiveDay] = useState<Day>("Mon");

  return (
    <section id="schedule" className="py-32 bg-background text-white">
      <div className="container mx-auto px-4 md:px-12">
        <h2 className="text-5xl md:text-8xl font-heading font-black uppercase mb-16">Protocol</h2>

        <div className="flex flex-wrap gap-4 mb-12">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={cn(
                "px-8 py-4 uppercase font-bold tracking-widest border transition-all",
                activeDay === day
                  ? "bg-primary text-black border-primary"
                  : "bg-transparent text-gray-400 border-white/20 hover:border-white"
              )}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="min-h-[300px]">
          {schedule[activeDay]?.map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-start md:items-center justify-between py-8 border-b border-white/10 group cursor-default hover:bg-white/5 px-4 transition-colors">
              <div className="text-4xl font-heading font-bold w-32 text-gray-500 group-hover:text-white transition-colors">{item.time}</div>
              <div className="text-2xl md:text-4xl uppercase font-bold text-white group-hover:translate-x-4 transition-transform duration-300 flex-1">{item.class}</div>
              <div className="text-sm uppercase tracking-widest text-primary mt-2 md:mt-0">{item.trainer}</div>
            </div>
          )) || <div className="text-gray-500 py-8">Rest Day</div>}
        </div>
      </div>
    </section>
  );
}
