"use client";
import { motion } from "motion/react";
import { Database, Smartphone, Globe, FileText, CreditCard } from "lucide-react";

const solutions = [
  {
    icon: Database,
    title: "Core Banking CB7",
    description:
      "CB7 helps your Financial Institution to evolve from the obsolete systems, automating and serving various products, analytics, transaction and ensuring full regulatory compliance.",
    badge: null,
  },
  {
    icon: Smartphone,
    title: "Digital Banking N7",
    description:
      "N7 bridges full capabilities mobile banking, Internet banking, email alerts, micro-lending, and much more. Our application is designed to help clients.",
    badge: null,
  },
  {
    icon: Globe,
    title: "Open Banking",
    description:
      "Our API banking solution gives accessibility, reach & data, a simpler, more affordable solution providing a much faster time to market.",
    badge: null,
  },
  {
    icon: FileText,
    title: "Loan Origination System",
    description:
      "N7 helps full capabilities mobile banking, Internet banking, email alerts, micro-lending, and much more designed to help clients.",
    badge: "NBFC",
  },
  {
    icon: CreditCard,
    title: "Loan Management System",
    description:
      "Complete loan lifecycle management from disbursement to closure with automated workflows and compliance tracking.",
    badge: "NBFC",
  },
];

export default function Solutions() {
  return (
    <section className="bg-dark-bg py-20 lg:py-28" id="solutions">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight tracking-tight">
              All of our solutions are
              <br />
              tailor-made to your needs
            </h2>
            <a
              href="#"
              className="mt-8 inline-flex items-center px-7 py-3.5 border border-white/20 text-white text-[11px] tracking-[0.15em] font-semibold rounded-full hover:bg-white hover:text-dark-bg transition-all duration-300"
            >
              REQUEST INFO
            </a>
          </motion.div>

          {/* Right - Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {solutions.map((sol, i) => (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary/30 transition-all duration-400 hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
              >
                {sol.badge && (
                  <span className="absolute top-4 right-4 text-[9px] tracking-wider font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                    {sol.badge}
                  </span>
                )}
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <sol.icon size={20} className="text-primary" />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{sol.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-4">{sol.description}</p>
                <a href="#" className="inline-flex items-center gap-1.5 text-accent text-xs tracking-wider font-semibold hover:gap-3 transition-all duration-300">
                  LEARN MORE
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
