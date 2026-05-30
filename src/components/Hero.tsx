"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, FileText, Code2, Database, Brain, Globe } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import CustomParticles from "./CustomParticles";

// Custom high-fidelity inline SVGs to avoid package mismatch issues
const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


export default function Hero() {
  const { personal, heroSkills } = portfolioConfig;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const handleScrollToProjects = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("projects");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-16 overflow-hidden z-10 bg-gradient-to-b from-[#071826] to-[#0A1A2B]"
    >
      {/* Background glow layers */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full orange-glow-blur opacity-40 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center flex-grow">
        {/* Left Side: Content */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center text-left z-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge w-fit mb-6 text-sm text-orange-primary font-medium tracking-wide border border-orange-primary/10"
          >
            <span>Hello 👋</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.1] mb-2"
          >
            I'm{" "}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-primary to-orange-primary/90">
              {personal.name}
            </span>
          </motion.h1>

          {/* Role/Title */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-300 font-display mb-6 tracking-wide"
          >
            {personal.title}
          </motion.h2>

          {/* Intro Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-400 max-w-xl mb-8 leading-relaxed font-sans"
          >
            {personal.tagline} I specialize in building modern web applications using frontend and backend technologies with a focus on performance, scalability, and great user experiences.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 sm:gap-6 mb-12"
          >
            <button
              onClick={handleScrollToProjects}
              className="group flex items-center gap-2 px-6 py-3.5 bg-orange-primary hover:bg-orange-hover text-white text-sm font-semibold uppercase tracking-wider rounded-xl shadow-lg shadow-orange-primary/20 hover:shadow-orange-primary/30 transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              View Projects{" "}
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-300" />
            </button>

            <a
              href={personal.resumeUrl}
              download="Anoop_Kumar_H_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3.5 border border-white/10 hover:border-orange-primary/50 bg-white/3 hover:bg-orange-primary/5 text-white text-sm font-semibold uppercase tracking-wider rounded-xl transition-all duration-300 transform active:scale-95"
            >
              <FileText className="w-4 h-4 text-orange-primary" /> Resume
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-white/5 hover:border-orange-primary/30 bg-white/2 hover:bg-orange-primary/5 text-gray-400 hover:text-white rounded-xl transition-all duration-300"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-white/5 hover:border-orange-primary/30 bg-white/2 hover:bg-orange-primary/5 text-gray-400 hover:text-white rounded-xl transition-all duration-300"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Image and custom glows */}
        <div className="lg:col-span-5 relative w-full h-[380px] sm:h-[450px] lg:h-[500px] flex justify-center items-center z-10 select-none">
          {/* Custom canvas particle background */}
          <CustomParticles />

          {/* Central rotating circle overlay */}
          <div className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full border border-orange-primary/20 animate-[spin_20s_linear_infinite]" />
          <div className="absolute w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] rounded-full border border-dashed border-orange-primary/10 animate-[spin_35s_linear_infinite_reverse]" />

          {/* Glowing back-circle background */}
          <div className="absolute w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] rounded-full bg-gradient-to-br from-orange-primary/15 to-orange-primary/0 orange-glow animate-pulse" />

          {/* Profile Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="relative w-[190px] h-[190px] sm:w-[270px] sm:h-[270px] rounded-full overflow-hidden border-[6px] border-orange-primary/25 bg-[#0B1D2E]/80 shadow-2xl shadow-black/60 group cursor-pointer"
          >
            {/* Smooth Zoom Hover Effect */}
            <div className="relative w-full h-full transform transition-transform duration-700 group-hover:scale-105">
              <Image
                src={personal.avatar}
                alt={personal.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 640px) 190px, 270px"
              />
            </div>
          </motion.div>

          {/* Floating Developer Icons */}
          {/* Code Icon (Top Left) */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-12 left-8 sm:left-12 p-3 bg-[#0B1D2E]/90 border border-white/5 rounded-xl text-orange-primary shadow-lg shadow-black/20"
          >
            <Code2 className="w-5 h-5" />
          </motion.div>

          {/* Database Icon (Top Right) */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
            className="absolute top-16 right-8 sm:right-12 p-3 bg-[#0B1D2E]/90 border border-white/5 rounded-xl text-orange-primary/80 shadow-lg shadow-black/20"
          >
            <Database className="w-5 h-5" />
          </motion.div>

          {/* AI/Brain Icon (Bottom Left) */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-16 left-6 sm:left-10 p-3 bg-[#0B1D2E]/90 border border-white/5 rounded-xl text-orange-primary/70 shadow-lg shadow-black/20"
          >
            <Brain className="w-5 h-5" />
          </motion.div>

          {/* Globe Icon (Bottom Right) */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 1.5 }}
            className="absolute bottom-20 right-6 sm:right-10 p-3 bg-[#0B1D2E]/90 border border-white/5 rounded-xl text-orange-primary/90 shadow-lg shadow-black/20"
          >
            <Globe className="w-5 h-5" />
          </motion.div>
        </div>
      </div>

      {/* Bottom Horizontal Technology Badge Ticker */}
      <div className="w-full border-t border-b border-white/3 bg-[#071826]/40 backdrop-blur-md py-6 mt-8 z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap justify-center items-center gap-y-4 gap-x-8 sm:gap-x-12 md:gap-x-16 text-center">
          {heroSkills.map((skill, index) => (
            <div
              key={index}
              className="text-xs sm:text-sm font-semibold tracking-widest text-gray-500 uppercase flex items-center gap-2 hover:text-orange-primary transition-colors duration-300"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-primary/40" />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
