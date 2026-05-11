"use client";
import { blogs } from "@/data/content";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Writing</h2>
          <p className="text-secondary font-mono tracking-wide">&quot;Thoughts &amp; Tutorials.&quot;</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card overflow-hidden group cursor-pointer flex flex-col"
            >
              {/* Image Placeholder */}
              <div className="h-48 w-full bg-gradient-to-br from-gray-800 to-[#0a0a0f] border-b border-white/5 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"></div>
                {/* Coming Soon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0f]/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <span className="text-white font-mono border border-white/20 px-4 py-2 rounded-full glass shadow-[0_0_15px_rgba(255,255,255,0.1)]">Coming Soon</span>
                </div>
                {/* Decorative Abstract Shape */}
                <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-primary/30 to-secondary/30 rotate-12 group-hover:rotate-45 group-hover:scale-110 transition-all duration-700"></div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-md border border-primary/20">
                    {blog.tag}
                  </span>
                  <span className="text-xs text-gray-500 font-mono">{blog.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors mb-4">
                  {blog.title}
                </h3>
                
                <div className="mt-auto flex items-center text-sm text-gray-400 font-medium group-hover:text-secondary transition-colors">
                  Read Article <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
