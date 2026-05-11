"use client";
import { skills } from "@/data/content";
import { motion } from "framer-motion";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative z-10 bg-white/[0.01] border-y border-white/5">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Tech Stack</h2>
          <p className="text-secondary font-mono tracking-wide">&quot;My arsenal.&quot;</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6"
            >
              <h3 className="text-xl font-bold mb-6 text-white border-b border-white/10 pb-4 flex items-center">
                <span className="w-2 h-2 rounded-full bg-secondary mr-3 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    className="glass px-4 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:border-primary/50 transition-colors flex items-center cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
