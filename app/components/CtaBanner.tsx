"use client";
import { motion } from "motion/react";

interface CtaBannerProps {
  variant: "dark" | "light";
  heading: string;
  description: string;
  watermark: string;
}

export default function CtaBanner({ variant, heading, description, watermark }: CtaBannerProps) {
  const isDark = variant === "dark";

  return (
    <section className={`relative py-20 lg:py-28 overflow-hidden ${isDark ? "bg-dark-bg" : "bg-light-bg"}`}>
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className={`text-[12rem] sm:text-[18rem] lg:text-[24rem] font-black tracking-tight ${
            isDark
              ? "text-white/[0.02]"
              : "text-dark-bg/[0.03]"
          }`}
          style={{ lineHeight: 1 }}
        >
          {watermark}
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight max-w-3xl mx-auto ${
              isDark ? "text-white" : "text-dark-bg"
            }`}
          >
            {heading}
          </h2>
          <p
            className={`mt-5 text-base sm:text-lg leading-relaxed max-w-xl mx-auto ${
              isDark ? "text-text-muted" : "text-text-light-muted"
            }`}
          >
            {description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className={`inline-flex items-center px-7 py-3.5 text-[11px] tracking-[0.15em] font-semibold rounded-full transition-all duration-300 hover:-translate-y-0.5 ${
                isDark
                  ? "border border-white/20 text-white hover:bg-white hover:text-dark-bg"
                  : "border border-dark-bg/20 text-dark-bg hover:bg-dark-bg hover:text-white"
              }`}
            >
              CONTACT US
            </a>
            <a
              href="#"
              className="inline-flex items-center px-7 py-3.5 bg-gradient-to-r from-primary to-blue-500 text-white text-[11px] tracking-[0.15em] font-semibold rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              REQUEST DEMO
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
