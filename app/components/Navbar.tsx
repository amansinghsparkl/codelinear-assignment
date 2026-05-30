"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl" id="navbar">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`glass rounded-full px-5 py-2.5 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "shadow-lg shadow-black/20" : ""
        }`}
      >
        {/* Logo */}
        <a href="#" className="text-white font-extrabold text-xl tracking-tight select-none">
          N7
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7">
          <a href="#solutions" className="flex items-center gap-1 text-white/60 hover:text-white text-[11px] tracking-[0.15em] font-medium transition-colors duration-300">
            SOLUTIONS <ChevronDown size={12} className="opacity-50" />
          </a>
          <a href="#" className="flex items-center gap-1 text-white/60 hover:text-white text-[11px] tracking-[0.15em] font-medium transition-colors duration-300">
            RESOURCES <ChevronDown size={12} className="opacity-50" />
          </a>
          <a href="#about" className="text-white/60 hover:text-white text-[11px] tracking-[0.15em] font-medium transition-colors duration-300">
            ABOUT US
          </a>
        </div>

        {/* CTA Button */}
        <a
          href="#"
          className="hidden md:inline-flex text-[11px] tracking-[0.15em] font-semibold text-white border border-white/25 rounded-full px-5 py-2 hover:bg-white hover:text-dark-bg transition-all duration-300"
        >
          BOOK A DEMO
        </a>

        {/* Mobile toggle */}
        <button className="md:hidden text-white p-1" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mt-2 glass rounded-2xl p-6 flex flex-col gap-5"
          >
            <a href="#solutions" onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white text-sm tracking-widest font-medium transition-colors">SOLUTIONS</a>
            <a href="#" className="text-white/70 hover:text-white text-sm tracking-widest font-medium transition-colors">RESOURCES</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white text-sm tracking-widest font-medium transition-colors">ABOUT US</a>
            <a href="#" className="text-white border border-white/25 rounded-full px-5 py-2.5 text-center text-sm tracking-widest font-semibold hover:bg-white hover:text-dark-bg transition-all">
              BOOK A DEMO
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
