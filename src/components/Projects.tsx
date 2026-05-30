"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Calendar, Award, User, Clock, ArrowRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import CertificateModal from "./CertificateModal";

// Custom inline SVG for Github to prevent bundler mismatch issues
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


export default function Projects() {
  const { projects, certification } = portfolioConfig;
  const [modalOpen, setModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#071826] to-[#0A1A2B] overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/3 right-[-10%] w-[350px] h-[350px] rounded-full orange-glow-blur opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/4 left-[-10%] w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-orange-primary mb-3"
          >
            My Showcase
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white font-display"
          >
            Projects & Certifications
          </motion.h2>
          <div className="w-12 h-1 bg-orange-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Grid: Alternating Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-24 md:gap-32 mb-28"
        >
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center`}
              >
                {/* Visual Image Block (Alternating Columns) */}
                <div
                  className={`lg:col-span-7 relative group rounded-2xl overflow-hidden bg-[#0B1D2E] border border-white/5 shadow-2xl ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {/* Subtle outer borders like the screenshot */}
                  <div className="absolute inset-0 border border-white/5 rounded-2xl pointer-events-none z-10 group-hover:border-orange-primary/25 transition-colors duration-300" />
                  
                  {/* Parallax Hover Zoom */}
                  <div className="relative w-full h-[220px] sm:h-[340px] md:h-[380px] overflow-hidden transition-transform duration-700 group-hover:scale-103">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
                    />
                    {/* Shadow overlay overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071826]/70 via-[#071826]/10 to-[#071826]/0 opacity-60" />
                  </div>
                </div>

                {/* Description content (Alternating Columns) */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="text-xs uppercase text-orange-primary font-bold tracking-widest mb-2 block">
                    {project.category}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display mb-4 leading-tight">
                    {project.title}
                  </h3>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="text-xs font-semibold px-3 py-1 rounded-full bg-white/3 border border-white/5 text-gray-300 hover:border-orange-primary/30 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
                    {project.description}
                  </p>

                  {/* Buttons */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <a
                      href={project.sourceUrl}
                      className="group flex items-center gap-2 px-5 py-2.5 bg-orange-primary hover:bg-orange-hover text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md shadow-orange-primary/10 hover:shadow-orange-primary/20"
                    >
                      <GithubIcon className="w-3.5 h-3.5" /> Source Code
                    </a>

                    <a
                      href={project.liveUrl}
                      className="group flex items-center gap-1.5 px-4 py-2 border-b border-transparent hover:border-orange-primary text-gray-400 hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-300"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Udemy Certification Section */}
        <div className="border-t border-white/5 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full relative glass-card p-6 sm:p-8 md:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-primary/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Left side: Credentials Metadata info */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-primary/10 border border-orange-primary/25 w-fit mb-5 text-xs text-orange-primary font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" /> Certified Developer
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white font-display mb-6 leading-snug">
                {certification.name}
              </h3>

              {/* Attributes Checklist grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-8 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-orange-primary/60 shrink-0" />
                  <span>
                    Student: <strong className="text-gray-200">{certification.student}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="w-4 h-4 text-orange-primary/60 shrink-0" />
                  <span>
                    Instructor: <strong className="text-gray-200">{certification.instructor}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-orange-primary/60 shrink-0" />
                  <span>
                    Completed: <strong className="text-gray-200">{certification.completionDate}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-orange-primary/60 shrink-0" />
                  <span>
                    Duration: <strong className="text-gray-200">{certification.duration}</strong>
                  </span>
                </div>
              </div>

              {/* Open Certificate Button */}
              <button
                onClick={() => setModalOpen(true)}
                className="group flex items-center gap-2 px-6 py-3.5 bg-orange-primary hover:bg-orange-hover text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 w-fit cursor-pointer shadow-lg shadow-orange-primary/10"
              >
                View Certificate <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right side: Mock Certificate visual placeholder card in beautiful printed white */}
            <div className="lg:col-span-5 relative w-full h-[180px] sm:h-[260px] rounded-2xl overflow-hidden bg-white/95 border border-white/10 shadow-2xl shadow-black/40 p-4 flex flex-col justify-between group cursor-pointer" onClick={() => setModalOpen(true)}>
              {/* Overlay lines to emulate premium print certificate design */}
              <div className="absolute inset-2 border border-[#A435F0]/15 rounded-xl pointer-events-none z-10" />
              <div className="absolute top-4 right-4 text-[#A435F0]/15 text-6xl sm:text-7xl font-extrabold select-none leading-none font-display">UDEMY</div>
              
              <div className="flex items-start justify-between relative z-20">
                <div className="p-3 bg-[#A435F0]/10 border border-[#A435F0]/10 rounded-xl text-[#A435F0]">
                  <Award className="w-6 h-6 animate-[pulse_3s_ease-in-out_infinite]" />
                </div>
                <span className="text-[9px] sm:text-[10px] font-bold font-mono tracking-widest text-[#A435F0]/90 uppercase">VERIFIED SECURE</span>
              </div>

              <div className="flex flex-col relative z-20">
                <span className="text-[9px] sm:text-[10px] uppercase font-bold text-gray-500 tracking-wider">CERTIFICATE OF COMPLETION</span>
                <span className="text-xs sm:text-sm font-extrabold text-[#071826] truncate font-display mt-1">{certification.name}</span>
                <div className="flex justify-between items-center text-[9px] sm:text-[10px] text-gray-600 mt-4 border-t border-black/5 pt-3">
                  <span>Instructor: <strong className="text-gray-800">{certification.instructor}</strong></span>
                  <span className="text-[#A435F0] font-extrabold">{certification.source}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mounting the modal viewer */}
      <CertificateModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        pdfPath={certification.pdfPath}
        certificateName={certification.name}
      />
    </section>
  );
}
