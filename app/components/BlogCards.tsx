"use client";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const blogs = [
  {
    category: "BLOG POST",
    title: "How to transition from a traditional to a digital bank",
    date: "Read More · 5 mins",
  },
  {
    category: "BLOG POST",
    title: "How to transition from a traditional to a digital bank",
    date: "Read More · 5 mins",
  },
  {
    category: "BLOG POST",
    title: "How to transition from a traditional to a digital bank",
    date: "Read More · 5 mins",
  },
  {
    category: "BLOG POST",
    title: "How to transition from a traditional to a digital bank",
    date: "Read More · 5 mins",
  },
];

export default function BlogCards() {
  return (
    <section className="bg-dark-bg py-20 lg:py-28" id="blog">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Latest insights
          </h2>
          <p className="mt-3 text-text-muted text-base">Stay updated with our latest news and articles.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {blogs.map((blog, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-dark-card border border-dark-border rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-400 hover:shadow-lg hover:shadow-primary/5 cursor-pointer flex flex-col"
            >
              {/* Image placeholder */}
              <div className="h-40 bg-gradient-to-br from-dark-border to-dark-bg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 group-hover:from-primary/20 group-hover:to-accent/10 transition-all duration-500" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-[9px] tracking-wider font-bold text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                    {blog.category}
                  </span>
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-semibold text-sm leading-snug mb-3 group-hover:text-primary transition-colors">
                  {blog.title}
                </h3>
                <p className="text-text-muted text-xs mt-auto mb-4">{blog.date}</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[11px] tracking-wider font-semibold text-white border border-white/15 rounded-full px-5 py-2.5 hover:bg-white hover:text-dark-bg transition-all duration-300 w-fit"
                >
                  READ MORE
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
