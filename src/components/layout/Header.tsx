"use client";

import Logo from "@/components/ui/Logo";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navItems = [
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Classes", id: "schedule" },
    { name: "Contact", id: "contact" },
  ];

  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1]
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1]
      }
    }
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, y: 30 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.3,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 py-6 px-4 md:px-12 flex justify-between items-center transition-all duration-300 pointer-events-none">
        <Link href="/" className="z-[100] relative pointer-events-auto mix-blend-difference text-white">
          <Logo className="h-10 w-10 text-primary" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 uppercase font-bold text-sm tracking-widest pointer-events-auto mix-blend-difference text-white">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={`#${item.id}`} 
              onClick={(e) => scrollToSection(e, item.id)}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden z-[100] uppercase font-bold text-sm tracking-widest pointer-events-auto mix-blend-difference text-white flex items-center gap-2 group" 
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="relative h-3 w-8 flex flex-col justify-between overflow-hidden">
             <span className={`w-full h-[2px] bg-white transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
             <span className={`w-full h-[2px] bg-white transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
          </div>
          <span className="hidden sm:block">{isOpen ? "CLOSE" : "MENU"}</span>
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 bg-black flex flex-col items-center justify-center gap-12 text-3xl uppercase font-black z-[90]"
          >
            {navItems.map((item, i) => (
              <motion.a 
                key={item.name}
                custom={i}
                initial="closed"
                animate="open"
                exit="closed"
                variants={itemVariants}
                href={`#${item.id}`} 
                onClick={(e) => scrollToSection(e, item.id)}
                className="hover:text-primary text-white transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-primary group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
