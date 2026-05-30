"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Code, Terminal, Layers, Library, Cpu, Hourglass } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";

// Simple count up animator hook
function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function (easeOutQuad)
      const ease = percentage * (2 - percentage);
      
      setCount(Math.floor(ease * end));

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end]);

  return (
    <span ref={ref} className="font-display font-bold">
      {count}
      {suffix}
    </span>
  );
}

export default function Skills() {
  const { skills, stats } = portfolioConfig;
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "0px" });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#0A1A2B] to-[#071826] overflow-hidden"
    >
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-[-10%] w-[350px] h-[350px] rounded-full orange-glow-blur opacity-25 pointer-events-none" />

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
            Specialization
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white font-display"
          >
            Skills & Technologies
          </motion.h2>
          <div className="w-12 h-1 bg-orange-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Dual Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left Column: Services & Stat Counters */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display mb-4">
                My Expertise
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                I design and build beautiful responsive websites using modern frontend styling systems, combined with robust backend and database implementations to deploy fast, scalable web experiences.
              </p>
            </div>

            {/* Custom Services Indicators from UI Screenshot */}
            <div className="flex flex-col gap-4 border-l-2 border-orange-primary/20 pl-6 py-2">
              <div className="flex items-center gap-4 group">
                <div className="p-2.5 bg-orange-primary/10 border border-orange-primary/20 rounded-lg text-orange-primary group-hover:bg-orange-primary group-hover:text-white transition-all duration-300">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-white">Website Development</h4>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="p-2.5 bg-orange-primary/10 border border-orange-primary/20 rounded-lg text-orange-primary/80 group-hover:bg-orange-primary group-hover:text-white transition-all duration-300">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-white">Backend Solutions</h4>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="p-2.5 bg-orange-primary/10 border border-orange-primary/20 rounded-lg text-orange-primary/70 group-hover:bg-orange-primary group-hover:text-white transition-all duration-300">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-white">Full Stack Integrations</h4>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
              {stats.map((stat, index) => {
                // Extract number and suffix (+ or hours etc)
                const numberVal = parseInt(stat.value);
                const suffix = stat.value.replace(numberVal.toString(), "");

                return (
                  <div key={index} className="text-left">
                    <div className="text-2xl sm:text-3xl font-extrabold text-orange-primary font-display flex items-center">
                      <CountUp end={numberVal} suffix={suffix} />
                    </div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mt-1">
                      {stat.label.split(" ").map((w, i) => (
                        <span key={i} className="block">{w}</span>
                      ))}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Skill Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {skills.map((category, catIdx) => (
              <motion.div
                key={catIdx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: catIdx * 0.15 }}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-orange-primary/10 rounded-xl text-orange-primary">
                      {catIdx === 0 ? <Library className="w-5 h-5" /> : <Cpu className="w-5 h-5" />}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white font-display">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <div className="flex flex-col gap-6">
                    {category.skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="flex flex-col gap-2">
                        <div className="flex justify-between items-center text-sm font-semibold">
                          <span className="text-gray-300">{skill.name}</span>
                          <span className="text-orange-primary font-mono">{skill.level}%</span>
                        </div>
                        {/* Progress Bar Container */}
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: "easeOut", delay: skillIdx * 0.1 }}
                            className="h-full bg-gradient-to-r from-orange-primary/80 to-orange-primary rounded-full shadow-lg shadow-orange-primary/20"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 text-xs text-gray-500 font-medium tracking-wide flex items-center gap-1.5 justify-end">
                  <Hourglass className="w-3.5 h-3.5 text-orange-primary/40 animate-pulse" /> Updated 2026
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
