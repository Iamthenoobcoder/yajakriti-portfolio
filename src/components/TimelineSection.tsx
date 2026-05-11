"use client";
import { useEffect, useState } from "react";
import { timeline as defaultTimeline } from "@/data/content";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Link from "next/link";

interface Repo {
  name: string;
  description: string;
  created_at: string;
  language: string;
  html_url: string;
}

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: string;
  link?: string;
}

export default function TimelineSection() {
  const [timelineData, setTimelineData] = useState<TimelineItem[]>(defaultTimeline);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await fetch("https://api.github.com/users/Iamthenoobcoder/repos?sort=created&direction=desc");
        if (res.ok) {
          const repos: Repo[] = await res.json();
          // Filter out profile readme repo if any, and map to timeline format
          const repoItems: TimelineItem[] = repos
            .filter(repo => repo.name !== "Iamthenoobcoder")
            .map(repo => ({
              year: new Date(repo.created_at).getFullYear().toString(),
              title: repo.name.replace(/[-_]/g, " "),
              description: repo.description || `Built with ${repo.language || "code"}`,
              icon: "💻",
              link: repo.html_url
            }));
          
          // Get the education event from default content
          const educationItem = defaultTimeline.find(item => item.icon === "🎓") || defaultTimeline[defaultTimeline.length - 1];
          
          setTimelineData([...repoItems, educationItem]);
        }
      } catch (e) {
        console.error("Failed to fetch GitHub repos", e);
      }
    }
    
    fetchRepos();
  }, []);

  return (
    <section id="timeline" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Journey</h2>
          <p className="text-secondary font-mono tracking-wide">&quot;The path so far.&quot;</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto mt-10">
          {/* Central Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary-light rounded-full transform md:-translate-x-1/2 opacity-50"></div>

          <div className="space-y-12">
            {timelineData.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row relative ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Center Node */}
                <div className="absolute left-0 md:left-1/2 w-14 h-14 rounded-full glass border-2 border-primary flex items-center justify-center text-xl transform md:-translate-x-1/2 shadow-[0_0_15px_rgba(124,58,237,0.5)] z-10 bg-[#0a0a0f]">
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? "md:pl-16" : "md:pr-16 md:text-right"}`}>
                  <div className="glass-card p-6 inline-block w-full text-left">
                    <span className="text-primary font-mono text-sm tracking-widest block mb-1">{item.year}</span>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:text-gradient">
                        <h3 className="text-xl font-bold text-white mb-2 capitalize">{item.title}</h3>
                      </a>
                    ) : (
                      <h3 className="text-xl font-bold text-white mb-2 capitalize">{item.title}</h3>
                    )}
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex justify-center mt-20"
          >
            <Link href="/resume.pdf" target="_blank" download="Yajnesh_Resume.pdf" className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] transition-all hover:-translate-y-1 flex items-center gap-2">
              <Download size={20} />
              Download Full Resume (PDF)
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
