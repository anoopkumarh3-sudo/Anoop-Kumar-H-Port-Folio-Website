"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Sparkles, Scissors, Smile, HelpCircle, Calendar, Clock, User } from "lucide-react";

interface SalonService {
  name: string;
  price: string;
  duration: string;
  description: string;
}

const salonServices: Record<string, SalonService[]> = {
  hair: [
    { name: "Couture Haircut & Style", price: "$95+", duration: "60 mins", description: "Designer cut, blow-dry finish, customized texturizing shampoo wash treatment." },
    { name: "Balayage Hand-Paint", price: "$180+", duration: "120 mins", description: "Sun-kissed organic highlights, seamless transitions, deep bond repair treatment." },
    { name: "Keratin Smooth Treatment", price: "$250+", duration: "150 mins", description: "Anti-frizz protein locking formula, silky finish lasting up to 4 months." }
  ],
  spa: [
    { name: "Deep Tissue Ritual Massage", price: "$120", duration: "60 mins", description: "Therapeutic firm pressure, volcanic hot stones, organic lavender massage oil." },
    { name: "Radiance Rose Facial", price: "$140", duration: "75 mins", description: "Botanical extracts double exfoliation, hyaluronic deep hydration, crystal roller lift." },
    { name: "Restorative Body Polish", price: "$110", duration: "60 mins", description: "Dead Sea mineral scrub, warm honey glaze wrap, rich butter oil moisturizer." }
  ]
};

const stylists = [
  { name: "Chloe Fontaine", role: "Master Hair Stylist", specialty: "Creative Color & Balayage" },
  { name: "Anya Kova", role: "Elite Therapist", specialty: "Organic Facials & Skincare" },
  { name: "Jordan Brooks", role: "Senior Stylist", specialty: "Precision Cuts & Styling" }
];

export default function SalonDemo() {
  const [activeTab, setActiveTab] = useState("hair");
  const [selectedStylist, setSelectedStylist] = useState(stylists[0].name);
  const [formData, setFormData] = useState({ name: "", email: "", date: "", time: "", service: "" });
  const [isBooked, setIsBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.date && formData.time && formData.service) {
      setIsBooked(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0808] text-gray-200 font-sans selection:bg-[#D4B39A]/30">
      
      {/* Dynamic Demo Frame Topbar */}
      <div className="sticky top-0 w-full bg-[#141010]/95 backdrop-blur-md border-b border-white/5 py-3.5 px-6 z-50 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <Link
            href="/#projects"
            className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 hover:border-[#D4B39A]/50 bg-white/3 hover:bg-[#D4B39A]/5 text-xs font-semibold uppercase tracking-wider text-white rounded-lg transition-all duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#D4B39A] animate-pulse" />
          <span className="hidden sm:inline-block text-xs text-[#D4B39A] font-semibold tracking-wider uppercase">Live Project Demo</span>
        </div>
        <div className="text-sm font-bold font-display text-white tracking-wide">
          Aura Salon <span className="text-[#D4B39A]">.</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center py-20 px-6 text-center overflow-hidden">
        {/* Glow */}
        <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#D4B39A]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#D4B39A]/3 blur-[150px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto z-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4B39A]/10 border border-[#D4B39A]/20 w-fit mb-6 text-xs text-[#D4B39A] font-semibold uppercase tracking-wider">
            ✨ Award-Winning Organic Spa Experience
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight font-display mb-6 tracking-tight">
            Embrace Pure Luxury <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D4B39A] to-[#D4B39A]/80">
              For Mind & Spirit
            </span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-sans">
            A premium high-fidelity sanctuary where organic treatments meet master stylists. Recharge, refresh, and redefine your personal aesthetic.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#book"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D4B39A] hover:bg-[#c99f82] text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg shadow-[#D4B39A]/10 text-center"
            >
              Book Stylist Appointment
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-3.5 border border-white/10 hover:border-[#D4B39A]/50 bg-white/3 hover:bg-[#D4B39A]/5 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 text-center"
            >
              Services Menu
            </a>
          </div>
        </div>
      </section>

      {/* Spa Details Banner */}
      <section className="border-t border-b border-white/5 bg-[#141010]/40 backdrop-blur-sm py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
            <div className="p-3 bg-[#D4B39A]/10 border border-[#D4B39A]/20 rounded-xl text-[#D4B39A]">
              <Scissors className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Elite Stylists</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Master-level certifications</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start border-y md:border-y-0 md:border-x border-white/5 py-6 md:py-0 md:px-8">
            <div className="p-3 bg-[#D4B39A]/10 border border-[#D4B39A]/20 rounded-xl text-[#D4B39A]">
              <Smile className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">100% Organic Products</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Cruelty-free botanical lines</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
            <div className="p-3 bg-[#D4B39A]/10 border border-[#D4B39A]/20 rounded-xl text-[#D4B39A]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Private VIP Rooms</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Peaceful, secluded lounges</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Menu Section */}
      <section id="services" className="py-24 px-6 relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4B39A] mb-3 block">Luxury Treatments</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-3">Menu of Services</h2>
          <div className="w-12 h-1 bg-[#D4B39A] mx-auto rounded-full mt-4" />
        </div>

        {/* Tabs */}
        <div className="flex justify-center items-center gap-2 mb-12 sm:mb-16">
          <button
            onClick={() => setActiveTab("hair")}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
              activeTab === "hair"
                ? "bg-[#D4B39A] border-transparent text-black"
                : "border-white/10 bg-white/3 text-gray-400 hover:border-[#D4B39A]/50 hover:text-white"
            }`}
          >
            Hair Artistry
          </button>
          <button
            onClick={() => setActiveTab("spa")}
            className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
              activeTab === "spa"
                ? "bg-[#D4B39A] border-transparent text-black"
                : "border-white/10 bg-white/3 text-gray-400 hover:border-[#D4B39A]/50 hover:text-white"
            }`}
          >
            Spa Therapy
          </button>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {salonServices[activeTab].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#141010]/40 border border-white/5 flex flex-col justify-between hover:border-[#D4B39A]/20 transition-all duration-300 group"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-3 border-b border-white/5 pb-3">
                  <h3 className="text-base font-bold text-white font-display group-hover:text-[#D4B39A] transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-base font-mono font-bold text-[#D4B39A]">{item.price}</span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed mb-4 font-sans">{item.description}</p>
              </div>

              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block border-t border-white/5 pt-3">
                Duration: {item.duration}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Appointment Scheduler Form */}
      <section id="book" className="py-24 px-6 border-t border-white/5 bg-[#0C0909] relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-[10%] w-[300px] h-[300px] rounded-full bg-[#D4B39A]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 bg-[#141010]/80 border border-white/5 backdrop-blur-md rounded-3xl p-8 sm:p-12 shadow-2xl">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white font-display mb-3">Schedule Your Appointment</h2>
            <p className="text-sm text-gray-400 font-sans">
              Choose your service type, preferred master stylist, and preferred date time.
            </p>
          </div>

          {isBooked ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mb-6">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Appointment Secured!</h3>
              <p className="text-sm text-gray-400 max-w-sm">
                Congratulations, <strong>{formData.name}</strong>. Your session for <strong>{formData.service}</strong> with <strong>{selectedStylist}</strong> has been secured on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
              </p>
              <button
                onClick={() => { setIsBooked(false); setFormData({ name: "", email: "", date: "", time: "", service: "" }); }}
                className="mt-8 text-xs font-bold uppercase tracking-wider text-[#D4B39A] border border-[#D4B39A]/30 hover:border-[#D4B39A] px-4 py-2 rounded-lg hover:bg-[#D4B39A]/5 transition-all duration-300 cursor-pointer"
              >
                Schedule Another Service
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="flex flex-col gap-8">
              
              {/* Stylist Selector Grid */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Choose Master Stylist</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {stylists.map((st) => (
                    <button
                      key={st.name}
                      type="button"
                      onClick={() => setSelectedStylist(st.name)}
                      className={`p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                        selectedStylist === st.name
                          ? "border-[#D4B39A] bg-[#D4B39A]/5"
                          : "border-white/5 bg-[#0A0808]"
                      }`}
                    >
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">{st.name}</h4>
                      <p className="text-[10px] text-[#D4B39A] font-semibold mt-0.5">{st.role}</p>
                      <p className="text-[9px] text-gray-500 font-sans mt-2">Specialty: {st.specialty}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="px-4 py-3 bg-[#0A0808]/60 border border-white/5 rounded-xl text-white text-sm focus:border-[#D4B39A]/50 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="px-4 py-3 bg-[#0A0808]/60 border border-white/5 rounded-xl text-white text-sm focus:border-[#D4B39A]/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1"><Scissors className="w-3.5 h-3.5 text-[#D4B39A]" /> Service</label>
                  <select
                    value={formData.service}
                    required
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="px-4 py-3 bg-[#0A0808]/60 border border-white/5 rounded-xl text-white text-sm focus:border-[#D4B39A]/50 outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#141010]">Select Treatment</option>
                    <option value="Couture Haircut" className="bg-[#141010]">Couture Haircut & Style ($95)</option>
                    <option value="Balayage Hand-Paint" className="bg-[#141010]">Balayage Hand-Paint ($180)</option>
                    <option value="Keratin Treatment" className="bg-[#141010]">Keratin Treatment ($250)</option>
                    <option value="Deep Tissue Massage" className="bg-[#141010]">Deep Tissue Massage ($120)</option>
                    <option value="Radiance Facial" className="bg-[#141010]">Radiance Rose Facial ($140)</option>
                    <option value="Restorative Body Polish" className="bg-[#141010]">Restorative Body Polish ($110)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#D4B39A]" /> Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="px-4 py-3 bg-[#0A0808]/60 border border-white/5 rounded-xl text-white text-sm focus:border-[#D4B39A]/50 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#D4B39A]" /> Preferred Time</label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="px-4 py-3 bg-[#0A0808]/60 border border-white/5 rounded-xl text-white text-sm focus:border-[#D4B39A]/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#D4B39A] hover:bg-[#c99f82] text-black text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer mt-4"
              >
                <Sparkles className="w-4 h-4 text-black" /> Secure Appointment Slot
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-xs text-gray-600 font-sans">
        <p>© 2026 Aura Salon. Designed for portfolio presentation.</p>
      </footer>
    </div>
  );
}
