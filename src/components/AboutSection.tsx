"use client";
import { personalInfo } from "@/data/content";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">About Me</h2>
          <p className="text-secondary font-mono tracking-wide">&quot;Who is {personalInfo.alias}?&quot;</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Avatar */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex justify-center lg:justify-end relative"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-br from-primary to-secondary shadow-[0_0_40px_rgba(124,58,237,0.3)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a0f] border-4 border-[#0a0a0f] relative">
                {/* Fallback to gradient if no image */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black z-0"></div>
                <Image 
                  src="/profile.jpg" 
                  alt={personalInfo.name} 
                  fill 
                  sizes="(max-width: 768px) 16rem, 20rem"
                  className="object-cover relative z-10"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="text-gray-300 text-lg leading-relaxed space-y-4">
              {personalInfo.about.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {personalInfo.stats.map((stat, idx) => (
                <div key={idx} className="glass-card p-4 text-center group">
                  <div className="text-3xl font-display font-bold text-white group-hover:text-gradient transition-all mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider font-mono">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
