"use client";
import { motion } from "motion/react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-dark-bg min-h-screen flex items-center overflow-hidden pt-24 pb-16" id="hero">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-bg to-primary/5" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] tracking-tight">
              The new foundation
              <br />
              of modern banking
            </h1>
            <p className="mt-6 text-text-muted text-base sm:text-lg leading-relaxed max-w-lg">
              We drive innovation and growth, you dream new customer experience and operational excellence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#"
                className="inline-flex items-center px-7 py-3.5 bg-gradient-to-r from-primary to-blue-500 text-white text-[11px] tracking-[0.15em] font-semibold rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                REQUEST DEMO
              </a>
              <a
                href="#"
                className="inline-flex items-center px-7 py-3.5 border border-white/20 text-white text-[11px] tracking-[0.15em] font-semibold rounded-full hover:bg-white/5 transition-all duration-300"
              >
                CONTACT US
              </a>
            </div>
          </motion.div>

          {/* Right - Hero Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Main Image */}
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
                <Image
                  src="/hero-banking.png"
                  alt="Modern banking professional"
                  width={600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/40 to-transparent" />
              </div>

              {/* Floating Card 1 - Balance */}
              <div className="animate-float absolute -top-4 -left-6 sm:-left-12 bg-dark-card/90 backdrop-blur-md border border-dark-border rounded-xl p-4 shadow-xl shadow-black/30">
                <p className="text-[10px] text-text-muted font-medium mb-1">Welcome</p>
                <p className="text-white font-bold text-lg">$6,420.00</p>
                <p className="text-text-muted text-[10px] mt-0.5">+$234.12 today</p>
                <div className="flex gap-1 mt-2">
                  {[40, 55, 30, 65, 45, 70, 50].map((h, i) => (
                    <div key={i} className="w-1.5 rounded-full bg-primary/60" style={{ height: `${h * 0.4}px` }} />
                  ))}
                </div>
              </div>

              {/* Floating Card 2 - Quick Pay */}
              <div className="animate-float-delayed absolute -bottom-4 -right-4 sm:-right-10 bg-dark-card/90 backdrop-blur-md border border-dark-border rounded-xl p-4 shadow-xl shadow-black/30">
                <p className="text-[10px] text-text-muted font-medium mb-2">PayPal</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-xs font-bold">P</span>
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">Quick Transfer</p>
                    <p className="text-text-muted text-[10px]">Instant</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
