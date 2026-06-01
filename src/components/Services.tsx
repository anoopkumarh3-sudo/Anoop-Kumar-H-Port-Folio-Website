"use client";

import { motion } from "framer-motion";
import { Briefcase, Rocket, UserCheck, Sparkles, Wrench, ArrowRight } from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
}

const servicesList: ServiceItem[] = [
  {
    title: "Business Websites",
    description: "Establish a powerful online presence with custom-built multi-page websites tailored to your brand identity, optimized to attract local clients and drive growth.",
    icon: Briefcase,
    features: ["Custom UI/UX Design", "SEO Foundation", "Lead Generation Focus", "CMS Integration"],
  },
  {
    title: "Landing Pages",
    description: "Highly focused single-page websites engineered to convert visitors into customers. Perfect for specific product launches, marketing campaigns, or lead capture.",
    icon: Rocket,
    features: ["Clear Call-to-Actions", "Fast Load Times", "A/B Testing Ready", "Responsive Design"],
  },
  {
    title: "Portfolio Websites",
    description: "Sleek, creative, and memorable personal websites designed to showcase your talent, resume, projects, and credentials in a highly professional and premium way.",
    icon: UserCheck,
    features: ["Interactive Features", "PDF Resume Integration", "Project Case Studies", "Custom Animations"],
  },
  {
    title: "Website Redesign",
    description: "Breathe new life into your outdated website. Upgrade to a modern aesthetic, superior loading speeds, flawless mobile responsive behavior, and better SEO.",
    icon: Sparkles,
    features: ["Modern Visual Overhaul", "Speed Optimization", "Mobile-First Rewrite", "Analytics Integration"],
  },
  {
    title: "Website Maintenance",
    description: "Keep your site running perfectly without lifting a finger. Includes regular updates, speed tune-ups, backup management, minor content edits, and ongoing SEO monitoring.",
    icon: Wrench,
    features: ["Regular Security Patches", "Performance Checkups", "Content Updates", "Secure Offsite Backups"],
  },
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#071826] to-[#0A1A2B] overflow-hidden"
    >
      {/* Decorative Blur Overlays */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full orange-glow-blur opacity-25 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-orange-primary mb-3"
          >
            My Services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white font-display"
          >
            What I Can Build For You
          </motion.h2>
          <div className="w-12 h-1 bg-orange-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch"
        >
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            
            // Custom premium layout positioning:
            // First 3 items span 2 columns on lg (filling the top row of 6 columns)
            // 4th item starts at column 2 and spans 2 columns on lg
            // 5th item spans 2 columns on lg
            // This perfectly centers the bottom 2 items on large desktop screens!
            let gridClasses = "col-span-1 md:col-span-1 lg:col-span-2";
            if (index === 3) {
              gridClasses = "col-span-1 md:col-span-1 lg:col-start-2 lg:col-span-2";
            }
            
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glass-card p-8 rounded-2xl flex flex-col justify-between group relative overflow-hidden transition-all duration-300 ${gridClasses}`}
              >
                {/* Top Colored Hover Bar */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-orange-primary to-orange-hover opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div>
                  {/* Icon Container */}
                  <div className="p-4 bg-orange-primary/10 border border-orange-primary/20 rounded-xl text-orange-primary w-fit mb-6 transition-all duration-300 group-hover:bg-orange-primary group-hover:text-white group-hover:border-transparent group-hover:scale-110">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white font-display mb-3 tracking-wide">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>

                  {/* Features Bullet List */}
                  <ul className="flex flex-col gap-2.5 mb-8">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-primary/50 group-hover:bg-orange-primary transition-colors duration-300" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom interactive link */}
                <a
                  href="#contact"
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-primary hover:text-white mt-auto group/btn transition-colors duration-300"
                >
                  Inquire Now{" "}
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
