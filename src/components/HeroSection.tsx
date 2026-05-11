"use client";
import { useState, useEffect } from "react";
import { personalInfo } from "@/data/content";
import { motion } from "framer-motion";
import { Download, ChevronDown } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin, FaInstagram as Instagram } from "react-icons/fa6";
import Link from "next/link";

const Typewriter = ({ strings, speed = 50, pauseTime = 2000 }: { strings: string[], speed?: number, pauseTime?: number }) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentString = strings[currentIndex];

    if (!isDeleting && displayText === currentString) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && displayText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % strings.length);
      }, 50);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentString.substring(0, displayText.length - 1)
            : currentString.substring(0, displayText.length + 1)
        );
      }, isDeleting ? speed / 2 : speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, speed, pauseTime, strings]);

  return (
    <span className="inline-block min-w-[20px]">
      {displayText}
      <span className="animate-pulse opacity-70">|</span>
    </span>
  );
};

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Aurora Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-[28rem] h-[28rem] bg-secondary/20 rounded-full blur-[120px] mix-blend-screen animate-blob" style={{ animationDelay: "2s" }}></div>
        <div className="absolute -bottom-32 left-1/2 w-80 h-80 bg-primary-light/20 rounded-full blur-[120px] mix-blend-screen animate-blob" style={{ animationDelay: "4s" }}></div>
      </div>

      <div className="container mx-auto px-6 flex flex-col items-center text-center relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gray-400 font-mono mb-4 tracking-wider"
        >
          &gt; Hi, I&apos;m
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-display font-bold mb-2 tracking-tight"
        >
          {personalInfo.name}
        </motion.h1>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-3xl font-display text-gradient mb-8"
        >
          aka {personalInfo.alias}
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xl md:text-2xl text-gray-300 font-medium mb-8 h-8"
        >
          <Typewriter strings={personalInfo.taglines} />
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-2xl text-gray-400 text-lg mb-10 leading-relaxed"
        >
          {personalInfo.bio}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <Link href="#projects" className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all hover:-translate-y-1">
            View My Work
          </Link>
          <Link href="/resume.pdf" target="_blank" className="px-8 py-3 rounded-full glass border border-white/10 hover:bg-white/10 text-white font-medium flex items-center justify-center gap-2 transition-all hover:-translate-y-1">
            <Download size={18} />
            Download Resume
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex gap-6"
        >
          <Link href={personalInfo.socials.github} target="_blank" className="p-3 rounded-full glass hover:bg-white/10 hover:text-white text-gray-400 transition-all hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <Github size={24} />
          </Link>
          <Link href={personalInfo.socials.linkedin} target="_blank" className="p-3 rounded-full glass hover:bg-[#0a66c2]/20 hover:text-[#0a66c2] hover:border-[#0a66c2]/50 text-gray-400 transition-all hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(10,102,194,0.3)]">
            <Linkedin size={24} />
          </Link>
          <Link href={personalInfo.socials.instagram} target="_blank" className="p-3 rounded-full glass hover:bg-[#E1306C]/20 hover:text-[#E1306C] hover:border-[#E1306C]/50 text-gray-400 transition-all hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(225,48,108,0.3)]">
            <Instagram size={24} />
          </Link>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce"
      >
        <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
