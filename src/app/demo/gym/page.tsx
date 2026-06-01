"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Flame, Trophy, Heart, Activity, DollarSign } from "lucide-react";

interface GymClass {
  title: string;
  duration: string;
  intensity: string;
  trainer: string;
  description: string;
}

const gymClasses: GymClass[] = [
  { title: "Power Weightlifting", duration: "60 mins", intensity: "Extreme", trainer: "Marcus Vance", description: "Compound lifting techniques focused on raw strength, progressive overload, and hypertrophy." },
  { title: "Metabolic HIIT", duration: "45 mins", intensity: "High", trainer: "Sarah Jenkins", description: "High-intensity interval cardio training designed to maximize calorie burn and endurance." },
  { title: "Athletic Yoga & Flow", duration: "50 mins", intensity: "Medium", trainer: "Elena Rostova", description: "Strengthening core mobility and restorative muscle stretches for enhanced flexibility." },
  { title: "Championship Boxing", duration: "60 mins", intensity: "Extreme", trainer: "Ray 'Thunder' Ortiz", description: "Striking drills, hand-eye coordination conditioning, and high-intensity speed bag work." }
];

export default function GymDemo() {
  const [months, setMonths] = useState(3);
  const [trainerAddon, setTrainerAddon] = useState(false);
  const [nutritionAddon, setNutritionAddon] = useState(false);
  const [totalCost, setTotalCost] = useState(0);
  
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isSignedUp, setIsSignedUp] = useState(false);

  // Live calculator effect
  useEffect(() => {
    let basePricePerMonth = 49;
    if (months === 6) basePricePerMonth = 39;
    if (months === 12) basePricePerMonth = 29;

    let addonCostPerMonth = 0;
    if (trainerAddon) addonCostPerMonth += 30;
    if (nutritionAddon) addonCostPerMonth += 15;

    setTotalCost((basePricePerMonth + addonCostPerMonth) * months);
  }, [months, trainerAddon, nutritionAddon]);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSignedUp(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#060709] text-gray-200 font-sans selection:bg-[#CCFF00]/30">
      
      {/* Dynamic Demo Frame Topbar */}
      <div className="sticky top-0 w-full bg-[#0E1015]/95 backdrop-blur-md border-b border-white/5 py-3.5 px-6 z-50 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <Link
            href="/#projects"
            className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 hover:border-[#CCFF00]/50 bg-white/3 hover:bg-[#CCFF00]/5 text-xs font-semibold uppercase tracking-wider text-white rounded-lg transition-all duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-pulse" />
          <span className="hidden sm:inline-block text-xs text-[#CCFF00] font-semibold tracking-wider uppercase">Live Project Demo</span>
        </div>
        <div className="text-sm font-bold font-display text-white tracking-widest uppercase">
          Apex Fitness <span className="text-[#CCFF00]">.</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center py-20 px-6 text-center overflow-hidden">
        {/* Glowing layers */}
        <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-[#CCFF00]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-red-500/3 blur-[150px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto z-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20 w-fit mb-6 text-xs text-[#CCFF00] font-semibold uppercase tracking-wider">
            🔥 Elite Strength & Conditioning
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-none font-display mb-6 tracking-tighter">
            BREAK THE LIMIT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#CCFF00] to-[#CCFF00]/80">
              BUILD THE LEGEND
            </span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-sans">
            A premium heavy-iron gym environment designed for dedicated individuals seeking high-performance results. Equipment, trainers, and culture aligned for raw power.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#calc"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#CCFF00] hover:bg-[#b5e000] text-black text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-lg shadow-[#CCFF00]/20 text-center"
            >
              Calculate Membership
            </a>
            <a
              href="#classes"
              className="w-full sm:w-auto px-8 py-3.5 border border-white/10 hover:border-[#CCFF00]/50 bg-white/3 hover:bg-[#CCFF00]/5 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 text-center"
            >
              Explore Classes
            </a>
          </div>
        </div>
      </section>

      {/* Gym Stats Banner */}
      <section className="border-t border-b border-white/5 bg-[#0E1015]/40 backdrop-blur-sm py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white font-display">12,000+</div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-1">Sq. Ft Facility</p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#CCFF00] font-display">40+</div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-1">Hammer Strength Racks</p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white font-display">15+</div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-1">Certified Coaches</p>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white font-display">24/7</div>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-1">Member Access</p>
          </div>
        </div>
      </section>

      {/* Classes Showcase Section */}
      <section id="classes" className="py-24 px-6 relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#CCFF00] mb-3 block">High Performance Training</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-3">Our Core Programs</h2>
          <div className="w-12 h-1 bg-[#CCFF00] mx-auto rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {gymClasses.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-[#0E1015]/40 border border-white/5 flex flex-col justify-between hover:border-[#CCFF00]/25 transition-all duration-300 group relative"
            >
              <div>
                <div className="flex justify-between items-center gap-4 mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-white font-display group-hover:text-[#CCFF00] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded bg-[#CCFF00]/10 text-[#CCFF00]">
                    {item.intensity} Intensity
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/5 pt-4">
                <span className="flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-[#CCFF00]" /> {item.duration}</span>
                <span>Coach: <strong className="text-gray-300">{item.trainer}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Price Calculator */}
      <section id="calc" className="py-24 px-6 border-t border-white/5 bg-[#0A0B0E] relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-1/2 left-[10%] w-[300px] h-[300px] rounded-full bg-red-500/2 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Inputs Column */}
          <div className="lg:col-span-7 bg-[#0E1015]/80 border border-white/5 rounded-3xl p-8 sm:p-10 flex flex-col gap-8 shadow-2xl justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display mb-2">Build Your Plan</h2>
              <p className="text-sm text-gray-400 font-sans mb-8">
                Select your package term and choose optional high-end coaching add-ons below.
              </p>

              {/* Term selection */}
              <div className="flex flex-col gap-3 mb-8">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Term Duration</label>
                <div className="grid grid-cols-3 gap-3">
                  {[3, 6, 12].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`py-3 rounded-xl border text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-300 ${
                        months === m
                          ? "border-[#CCFF00] bg-[#CCFF00]/10 text-[#CCFF00]"
                          : "border-white/5 bg-[#060709] text-gray-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {m} Months
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons checkboxes */}
              <div className="flex flex-col gap-4">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Premium Addons</label>
                
                {/* Add-on 1 */}
                <button
                  type="button"
                  onClick={() => setTrainerAddon(!trainerAddon)}
                  className={`w-full flex items-center justify-between p-4 border rounded-xl cursor-pointer text-left transition-all duration-300 ${
                    trainerAddon ? "border-[#CCFF00]/30 bg-[#CCFF00]/5" : "border-white/5 bg-[#060709]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${trainerAddon ? "bg-[#CCFF00] border-transparent" : "border-white/20"}`}>
                      {trainerAddon && <Check className="w-3.5 h-3.5 text-black stroke-[3px]" />}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-white">Dedicated Personal Trainer</h4>
                      <p className="text-[10px] text-gray-500 font-medium font-sans mt-0.5">Custom form instruction & routine reviews</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold font-mono text-[#CCFF00] font-sans">+$30/mo</span>
                </button>

                {/* Add-on 2 */}
                <button
                  type="button"
                  onClick={() => setNutritionAddon(!nutritionAddon)}
                  className={`w-full flex items-center justify-between p-4 border rounded-xl cursor-pointer text-left transition-all duration-300 ${
                    nutritionAddon ? "border-[#CCFF00]/30 bg-[#CCFF00]/5" : "border-white/5 bg-[#060709]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${nutritionAddon ? "bg-[#CCFF00] border-transparent" : "border-white/20"}`}>
                      {nutritionAddon && <Check className="w-3.5 h-3.5 text-black stroke-[3px]" />}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-white">Elite Meal & Diet Coaching</h4>
                      <p className="text-[10px] text-gray-500 font-medium font-sans mt-0.5">Bi-weekly tailored nutrition & check-ins</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold font-mono text-[#CCFF00] font-sans">+$15/mo</span>
                </button>
              </div>
            </div>
          </div>

          {/* Pricing Summary Column */}
          <div className="lg:col-span-5 bg-[#CCFF00] text-black rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full translate-x-12 -translate-y-12 blur-[10px] pointer-events-none" />

            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-black/60 mb-2 block">Apex Club Plan</span>
              <h3 className="text-2xl font-extrabold uppercase font-display leading-none mb-6">Pricing Summary</h3>

              <div className="flex flex-col gap-4 border-b border-black/10 pb-6 mb-6 text-sm font-semibold">
                <div className="flex justify-between">
                  <span className="text-black/60">Term:</span>
                  <span>{months} Months</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/60">Rate:</span>
                  <span>${months === 3 ? "49" : months === 6 ? "39" : "29"} / month</span>
                </div>
                {(trainerAddon || nutritionAddon) && (
                  <div className="flex justify-between">
                    <span className="text-black/60">Addons:</span>
                    <span>+${(trainerAddon ? 30 : 0) + (nutritionAddon ? 15 : 0)} / month</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-8">
                <span className="text-xs uppercase font-extrabold tracking-widest text-black/60">Total Contract</span>
                <span className="text-4xl font-black font-display tracking-tight flex items-start leading-none">
                  <DollarSign className="w-5 h-5 shrink-0 stroke-[3px] mt-1" />
                  {totalCost}
                </span>
              </div>

              {isSignedUp ? (
                <div className="py-4 text-center border border-black/10 rounded-xl bg-black/5 text-xs font-bold uppercase tracking-wider">
                  ✓ Priority Slot Secured!
                </div>
              ) : (
                <form onSubmit={handleSignup} className="flex flex-col gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/70 border border-transparent rounded-xl text-black placeholder-black/50 text-xs font-bold uppercase tracking-wider outline-none focus:bg-white transition-all"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/70 border border-transparent rounded-xl text-black placeholder-black/50 text-xs font-bold uppercase tracking-wider outline-none focus:bg-white transition-all"
                  />
                  <button
                    type="submit"
                    className="w-full py-4 bg-black hover:bg-black/90 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
                  >
                    Lock In Plan Rate
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-xs text-gray-600 font-sans">
        <p>© 2026 Apex Fitness. Designed for portfolio presentation.</p>
      </footer>
    </div>
  );
}
