"use client";

import { motion } from "framer-motion";
import { Star, Quote, Award, Users } from "lucide-react";

interface TestimonialItem {
  clientName: string;
  role: string;
  company: string;
  review: string;
  rating: number;
  category: string;
}

const testimonialsList: TestimonialItem[] = [
  {
    clientName: "Kalyan Sagar M",
    role: "Founder & General Manager",
    company: "Bistro Haven, Indiranagar",
    review: "Anoop built our restaurant landing page, and it completely exceeded our expectations. The online reservation flow is so seamless that our table bookings increased by 35% in the first month alone. He has an incredible eye for animations and luxury branding.",
    rating: 5,
    category: "Restaurant Website"
  },
  {
    clientName: "Akash V",
    role: "Managing Director",
    company: "Apex Fitness, HSR Layout",
    review: "The membership calculator Anoop engineered is exceptional and has saved our reception team hours of manual work. We had some initial responsive layout breaks on older Android test phones that took a couple of days to resolve, but the end result is incredibly robust and fluid. Receptive developer!",
    rating: 4,
    category: "Gym & Health Club"
  },
  {
    clientName: "Akash N M",
    role: "Creative Director",
    company: "Aura Salon & Spa, Koramangala",
    review: "Working with Anoop on our salon website redesign was a flawless experience. He captured the calming, high-end essence of our brand perfectly. The stylist booking state management is incredibly advanced, smooth, and highly converting.",
    rating: 5,
    category: "Luxury Salon & Spa"
  }
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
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
      id="testimonials"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#0A1A2B] to-[#071826] overflow-hidden border-b border-white/3"
    >
      {/* Background glowing decorations */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] rounded-full orange-glow-blur opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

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
            Client Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white font-display"
          >
            What My Clients Say
          </motion.h2>
          <div className="w-12 h-1 bg-orange-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Key Metrics Horizontal Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          <div className="glass-card p-6 rounded-2xl flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-primary/3 rounded-full blur-xl pointer-events-none" />
            <div className="p-3 bg-orange-primary/10 border border-orange-primary/20 rounded-xl text-orange-primary shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-display">20+</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mt-0.5">Successful Clients</p>
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-primary/3 rounded-full blur-xl pointer-events-none" />
            <div className="p-3 bg-orange-primary/10 border border-orange-primary/20 rounded-xl text-orange-primary shrink-0">
              <Star className="w-5 h-5 fill-orange-primary text-orange-primary" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-display">4.8 / 5.0</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mt-0.5">Satisfaction Rating</p>
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl flex items-center gap-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-primary/3 rounded-full blur-xl pointer-events-none" />
            <div className="p-3 bg-orange-primary/10 border border-orange-primary/20 rounded-xl text-orange-primary shrink-0">
              <Award className="w-5 h-5 text-orange-primary" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-display">100%</div>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mt-0.5">On-Time Delivery</p>
            </div>
          </div>
        </div>

        {/* Reviews Grid: Full page width 3-column row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >
          {testimonialsList.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-8 rounded-2xl flex flex-col justify-between group relative overflow-hidden transition-all duration-300"
            >
              {/* Decorative absolute Quote watermark */}
              <Quote className="absolute right-4 bottom-4 w-24 h-24 text-white/2 select-none pointer-events-none transform translate-y-4 translate-x-4" />
              
              <div>
                {/* Rating Stars & Category */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${
                          i < item.rating
                            ? "fill-orange-primary text-orange-primary"
                            : "text-white/10 fill-none"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-orange-primary/10 text-orange-primary">
                    {item.category}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans italic relative z-10">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              {/* Client Profile */}
              <div className="flex items-center gap-3.5 border-t border-white/5 pt-4 mt-auto">
                <div className="w-10 h-10 rounded-full bg-orange-primary/10 border border-orange-primary/25 flex items-center justify-center text-orange-primary font-bold text-sm shrink-0 font-display">
                  {item.clientName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">{item.clientName}</h4>
                  <p className="text-[10px] text-gray-500 font-semibold font-sans mt-0.5">
                    {item.role}, <span className="text-orange-primary/80">{item.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
