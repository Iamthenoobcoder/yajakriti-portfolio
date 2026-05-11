"use client";
import { personalInfo } from "@/data/content";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaLinkedin as Linkedin, FaInstagram as Instagram } from "react-icons/fa6";
import Link from "next/link";
import Script from "next/script";

export default function SocialFeedSection() {
  return (
    <section id="socials" className="py-20 relative z-10 bg-white/[0.01] border-y border-white/5">
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">What I&apos;m Sharing</h2>
          <p className="text-secondary font-mono tracking-wide max-w-2xl mx-auto">
            &quot;Follow along on LinkedIn and Instagram for AI insights, project updates, and behind-the-build content.&quot;
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LinkedIn Widget Container */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Linkedin className="text-[#0a66c2]" /> LinkedIn
              </h3>
              <Link href={personalInfo.socials.linkedin} target="_blank" className="text-sm text-[#0a66c2] hover:text-white transition-colors flex items-center gap-1">
                Follow <ExternalLink size={14} />
              </Link>
            </div>
            
            <div className="glass-card p-4 border-l-4 border-l-[#0a66c2] min-h-[300px] flex items-center justify-center overflow-hidden bg-white/5">
              <div className="elfsight-app-c154791e-00c0-46c8-9d18-702145796547 w-full" data-elfsight-app-lazy></div>
            </div>
          </motion.div>

          {/* Instagram Widget Container */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Instagram className="text-[#E1306C]" /> Instagram
              </h3>
              <Link href={personalInfo.socials.instagram} target="_blank" className="text-sm text-[#E1306C] hover:text-white transition-colors flex items-center gap-1">
                Follow <ExternalLink size={14} />
              </Link>
            </div>
            
            <div className="glass-card p-4 border-l-4 border-l-[#E1306C] min-h-[300px] flex items-center justify-center overflow-hidden bg-white/5">
              <div className="elfsight-app-a3848dcd-4855-499d-a848-8fe4102ac613 w-full" data-elfsight-app-lazy></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
