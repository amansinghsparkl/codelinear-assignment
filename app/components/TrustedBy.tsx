"use client";
import { motion } from "motion/react";

const logos = [
  { name: "SHELLS", style: "font-bold tracking-wider" },
  { name: "SmartFinder", style: "font-light italic" },
  { name: "Zoomerr", style: "font-bold" },
  { name: "ArtVenue", style: "font-medium tracking-wide" },
  { name: "kontrastr", style: "font-light lowercase tracking-widest" },
  { name: "WAVES", style: "font-extrabold tracking-[0.2em]" },
];

export default function TrustedBy() {
  return (
    <section className="bg-dark-bg border-t border-dark-border/50 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10"
        >
          <span className="text-text-muted text-xs tracking-wider font-medium whitespace-nowrap flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-primary" />
            Trusted By:
          </span>
          <div className="flex flex-wrap justify-center gap-8 sm:gap-12 items-center">
            {logos.map((logo, i) => (
              <motion.span
                key={logo.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`text-white/30 hover:text-white/60 text-sm transition-colors duration-300 cursor-default ${logo.style}`}
              >
                {logo.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
