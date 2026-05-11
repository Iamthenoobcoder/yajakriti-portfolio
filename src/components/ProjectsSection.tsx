"use client";
import { useState } from "react";
import { projects } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa6";
import Link from "next/link";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  
  // Extract unique categories for filter
  const categories = ["All", ...Array.from(new Set(
    projects.flatMap(p => p.category.split(" · "))
  ))];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category.includes(filter));

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Selected Work</h2>
          <p className="text-secondary font-mono tracking-wide">&quot;What I&apos;ve built.&quot;</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]" 
                  : "glass text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.title}
                className={`glass-card overflow-hidden flex flex-col h-full relative group ${
                  project.featured ? "ring-1 ring-primary shadow-[0_0_20px_rgba(124,58,237,0.15)]" : ""
                }`}
              >
                {/* Top gradient accent */}
                <div className="h-1 w-full bg-gradient-to-r from-primary to-secondary"></div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      {project.featured && (
                        <span className="text-[10px] uppercase font-mono tracking-wider text-primary border border-primary/30 bg-primary/10 px-2 py-1 rounded-full mb-2 inline-block">
                          Featured
                        </span>
                      )}
                      <h3 className="text-2xl font-bold text-white group-hover:text-primary-light transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <span className="text-[10px] text-gray-400 px-2 py-1 glass rounded-md text-right max-w-28 truncate">
                      {project.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-6 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs text-secondary bg-secondary/10 px-2 py-1 rounded-md border border-secondary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                    {project.github !== "#" && (
                      <Link href={project.github} target="_blank" className="text-gray-400 hover:text-white flex items-center gap-2 text-sm transition-colors">
                        <Github size={16} /> Code
                      </Link>
                    )}
                    {project.liveDemo !== "#" && (
                      <Link href={project.liveDemo} target="_blank" className="text-gray-400 hover:text-secondary flex items-center gap-2 text-sm transition-colors">
                        <ExternalLink size={16} /> Live Demo
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
