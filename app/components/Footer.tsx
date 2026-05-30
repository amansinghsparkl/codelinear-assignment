"use client";
import { motion } from "motion/react";
import { Linkedin, Twitter, MapPin } from "lucide-react";

const offices = [
  { city: "London", country: "United Kingdom" },
  { city: "Dubai", country: "United Arab Emirates" },
  { city: "Pune", country: "India" },
];

const footerLinks = [
  {
    title: "Solutions",
    links: ["Core Banking", "Digital Banking", "Open Banking", "Loan Origination", "Loan Management"],
  },
  {
    title: "N7 Banking",
    links: ["About Us", "Careers", "Contact", "Partners", "Press"],
  },
  {
    title: "Resources",
    links: ["Blog", "Documentation", "Case Studies", "Webinars", "Support"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-dark-bg border-t border-dark-border/50 pt-16 pb-8" id="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Offices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-text-muted text-xs tracking-wider font-medium mb-6">GLOBAL OFFICES</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {offices.map((office) => (
              <div key={office.city} className="flex items-start gap-3 bg-dark-card border border-dark-border rounded-xl px-5 py-4 hover:border-primary/20 transition-colors">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold text-sm">{office.city}</p>
                  <p className="text-text-muted text-xs">{office.country}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-14">
          {footerLinks.map((col) => (
            <div key={col.title}>
              <p className="text-white font-semibold text-sm mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-text-muted text-sm hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {/* Socials */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Our Socials</p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-text-muted hover:text-white hover:border-primary/30 transition-all">
                <Linkedin size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-text-muted hover:text-white hover:border-primary/30 transition-all">
                <Twitter size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Giant N7 Logo */}
        <div className="relative flex justify-center mb-10 overflow-hidden">
          <span className="text-[8rem] sm:text-[12rem] lg:text-[16rem] font-black gradient-text select-none opacity-20 leading-none">
            N7
          </span>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-dark-border/50 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">© 2024 N7 Banking. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-text-muted text-xs hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-text-muted text-xs hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-text-muted text-xs hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
