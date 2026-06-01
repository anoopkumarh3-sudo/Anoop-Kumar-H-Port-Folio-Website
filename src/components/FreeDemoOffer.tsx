"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Gift, ShieldCheck, Zap } from "lucide-react";

export default function FreeDemoOffer() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-16 sm:py-20 bg-gradient-to-b from-[#071826] to-[#0A1A2B] overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-1/2 w-[350px] h-[350px] rounded-full bg-orange-primary/10 blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="glass-card p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-orange-primary/25 shadow-2xl shadow-orange-primary/5 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10"
        >
          {/* Subtle absolute animated light line at the top */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-orange-primary to-transparent animate-pulse" />

          {/* Left Block: Offer Text & Badges */}
          <div className="flex-grow flex flex-col text-left lg:max-w-2xl">
            {/* Offer badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-primary/10 border border-orange-primary/30 w-fit mb-5 text-[10px] text-orange-primary font-bold uppercase tracking-wider animate-bounce">
              <Gift className="w-3.5 h-3.5" /> Special Limited Offer
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display mb-4 leading-tight">
              Free Demo Website <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-primary to-orange-primary/90">
                Try Free Demo Website Before You Pay
              </span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 font-sans">
              Not sure how your site will look? I will build a completely free, customized interactive layout draft of your landing page or business website. **Zero initial commitment. Try before you buy!**
            </p>

            {/* List of perks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs text-gray-300 font-semibold uppercase tracking-wide">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-primary shrink-0" />
                <span>100% Free Draft Showcase</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-primary shrink-0" />
                <span>Quick 48-72 Hour Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-primary shrink-0" />
                <span>Tailored To Your Brand Identity</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-orange-primary shrink-0" />
                <span>Absolutely Zero Risk Involved</span>
              </div>
            </div>
          </div>

          {/* Right Block: Action Button */}
          <div className="shrink-0 w-full lg:w-auto">
            <a
              href="#contact"
              onClick={handleScrollToContact}
              className="group w-full lg:w-auto flex items-center justify-center gap-2.5 px-8 py-4.5 bg-orange-primary hover:bg-orange-hover text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-xl shadow-orange-primary/20 hover:shadow-orange-primary/30 transform active:scale-95 cursor-pointer text-center"
            >
              Claim Free Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
