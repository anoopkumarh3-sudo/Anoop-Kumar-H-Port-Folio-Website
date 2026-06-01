"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MessageSquare } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

// Custom inline SVGs for LinkedIn and GitHub to avoid bundler mismatches
const LinkedinIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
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

const GithubIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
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

export default function Contact() {
  const { personal } = portfolioConfig;

  const contactCards = [
    {
      title: "GitHub Now",
      value: "anoopkumarh3-sudo",
      icon: <GithubIcon className="w-5 h-5" />,
      url: personal.github,
      btnText: "GitHub Profile",
      colorClass: "hover:border-purple-500/30 hover:shadow-purple-500/5",
    },
    {
      title: "LinkedIn Now",
      value: "Anoop Kumar H",
      icon: <LinkedinIcon className="w-5 h-5" />,
      url: personal.linkedin,
      btnText: "LinkedIn Profile",
      colorClass: "hover:border-blue-500/30 hover:shadow-blue-500/5",
    },
    {
      title: "WhatsApp Now",
      value: personal.phone,
      icon: <MessageSquare className="w-5 h-5" />,
      url: `https://wa.me/919538174683`,
      btnText: "WhatsApp Now",
      colorClass: "hover:border-green-500/30 hover:shadow-green-500/5",
    },
    {
      title: "Call Now",
      value: personal.phone,
      icon: <Phone className="w-5 h-5" />,
      url: `tel:${personal.phone}`,
      btnText: "Call Now",
      colorClass: "hover:border-orange-primary/30 hover:shadow-orange-primary/5",
    },
    {
      title: "Send Email",
      value: personal.email,
      icon: <Mail className="w-5 h-5" />,
      url: `mailto:${personal.email}`,
      btnText: "Send Email",
      colorClass: "hover:border-red-500/30 hover:shadow-red-500/5",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#0A1A2B] to-[#071826] overflow-hidden"
    >
      {/* Decorative Glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full orange-glow-blur opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-orange-primary mb-3"
          >
            Connection
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white font-display"
          >
            {"Let's Build Something Amazing"}
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base mt-4 font-semibold tracking-wide">
            Available for freelance projects, internships, and web development opportunities.
          </p>
          <div className="w-12 h-1 bg-orange-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* 5 Connection Cards Centered Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 justify-center items-stretch w-full">
          {contactCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card p-6 rounded-2xl flex flex-col justify-between ${card.colorClass}`}
            >
              <div>
                {/* Icon & Title */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-orange-primary/10 border border-orange-primary/20 rounded-xl text-orange-primary">
                    {card.icon}
                  </div>
                </div>
                
                <h4 className="text-xs uppercase text-orange-primary font-bold tracking-widest mb-1">
                  {card.title.replace(" Now", "").replace(" Visit ", "").replace(" Send ", "")}
                </h4>
                <p className="text-gray-200 text-sm sm:text-base font-bold truncate max-w-[200px] sm:max-w-xs font-display">
                  {card.value}
                </p>
              </div>

              <a
                href={card.url}
                target={card.url.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-1.5 w-full py-2.5 text-xs font-bold uppercase tracking-wider text-white border border-white/5 bg-white/2 hover:border-orange-primary hover:bg-orange-primary/5 rounded-xl transition-all duration-300"
              >
                {card.btnText}
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
