import { personalInfo } from "@/data/content";
import { FaGithub as Github, FaLinkedin as Linkedin, FaInstagram as Instagram } from "react-icons/fa6";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="glass border-t border-white/10 mt-32 py-10 relative z-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-2xl font-display font-bold text-gradient mb-2">{personalInfo.alias}</h2>
          <p className="text-gray-400 text-sm">{personalInfo.role}</p>
        </div>
        
        <div className="flex space-x-6 mb-6 md:mb-0">
          <Link href={personalInfo.socials.github} target="_blank" className="text-gray-400 hover:text-white transition-colors">
            <Github size={20} />
          </Link>
          <Link href={personalInfo.socials.linkedin} target="_blank" className="text-gray-400 hover:text-[#0a66c2] transition-colors">
            <Linkedin size={20} />
          </Link>
          <Link href={personalInfo.socials.instagram} target="_blank" className="text-gray-400 hover:text-[#E1306C] transition-colors">
            <Instagram size={20} />
          </Link>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-8 pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} {personalInfo.name} · {personalInfo.socials.website.replace('https://', '')}</p>
        <p className="mt-2 md:mt-0">Made with ☕ and too many API calls</p>
      </div>
    </footer>
  );
}
