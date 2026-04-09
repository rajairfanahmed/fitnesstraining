import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Trainers from "@/components/sections/Trainers";
import Facilities from "@/components/sections/Facilities";
import Membership from "@/components/sections/Membership";
import Testimonials from "@/components/sections/Testimonials";
import Schedule from "@/components/sections/Schedule";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Services />
      <Trainers />
      <Facilities />
      <Membership />
      <Testimonials />
      <Schedule />
      <Contact />
    </div>
  );
}
