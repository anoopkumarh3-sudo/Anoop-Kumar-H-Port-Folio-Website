"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Compass, Clock, MapPin, Calendar, Users, Utensils } from "lucide-react";

interface MenuItem {
  name: string;
  price: string;
  description: string;
  tags: string[];
}

const menuData: Record<string, MenuItem[]> = {
  starters: [
    { name: "Truffle Arancini", price: "$16", description: "Crispy risotto spheres, wild mushroom, black truffle paste, smoked mozzarella, rich garlic aioli.", tags: ["Chef Specialty", "Vegetarian"] },
    { name: "Pan-Seared Scallops", price: "$22", description: "Jumbo Hokkaido scallops, parsnip purée, crispy prosciutto crumble, brown butter pomegranate emulsion.", tags: ["Gluten-Free", "Seafood"] },
    { name: "Heirloom Tomato Burrata", price: "$18", description: "Creamy Italian burrata, organic heirloom tomatoes, vintage balsamic glaze, cold-pressed basil olive oil.", tags: ["Vegetarian"] }
  ],
  mains: [
    { name: "Dry-Aged Tomahawk Slice", price: "$48", description: "30-day prime aged cut, roasted bone marrow, rosemary fingerling potatoes, barolo red wine reduction.", tags: ["Prime Cut"] },
    { name: "Atlantic Black Cod", price: "$39", description: "Miso-glazed cod filet, sweet ginger baby bok choy, toasted sesame seeds, organic forbidden black rice.", tags: ["Gluten-Free", "Signature"] },
    { name: "Truffle Porcini Gnocchi", price: "$32", description: "Handmade potato gnocchi, wild porcini mushrooms, pecorino romano, double cream truffle emulsion.", tags: ["Vegetarian"] }
  ],
  desserts: [
    { name: "Lava Fondant au Chocolat", price: "$14", description: "72% Valrhona dark chocolate melt, salted caramel core, Madagascar vanilla bean gelato.", tags: ["Freshly Baked"] },
    { name: "Deconstructed Meyer Lemon Tart", price: "$12", description: "Meyer lemon curd, blowtorched Italian meringue peaks, buttery sablé crumble, mint gel.", tags: ["Vegetarian"] }
  ]
};

export default function RestaurantDemo() {
  const [activeTab, setActiveTab] = useState("starters");
  const [formData, setFormData] = useState({ name: "", email: "", date: "", time: "", guests: "2" });
  const [isBooked, setIsBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.date && formData.time) {
      setIsBooked(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-gray-200 font-sans selection:bg-amber-500/30">
      
      {/* Dynamic Demo Frame Topbar */}
      <div className="sticky top-0 w-full bg-[#0F131E]/95 backdrop-blur-md border-b border-white/5 py-3.5 px-6 z-50 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <Link
            href="/#projects"
            className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 hover:border-amber-500/50 bg-white/3 hover:bg-amber-500/5 text-xs font-semibold uppercase tracking-wider text-white rounded-lg transition-all duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="hidden sm:inline-block text-xs text-amber-500 font-semibold tracking-wider uppercase">Live Project Demo</span>
        </div>
        <div className="text-sm font-bold font-display text-white">
          Bistro Haven <span className="text-amber-500">.</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center py-20 px-6 text-center overflow-hidden">
        {/* Amber glowing backgrounds */}
        <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-amber-600/5 blur-[150px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto z-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 w-fit mb-6 text-xs text-amber-500 font-semibold uppercase tracking-wider">
            🌿 Michelin Star Inspired Gastronomy
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight font-display mb-6 tracking-tight">
            Artisanal Dining <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
              For Cultured Palates
            </span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Embark on a culinary journey where organic seasonal ingredients meet contemporary chef techniques, served in an atmosphere of refined elegance.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#book"
              className="w-full sm:w-auto px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-black text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg shadow-amber-500/20 text-center"
            >
              Book A Table
            </a>
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-3.5 border border-white/10 hover:border-amber-500/50 bg-white/3 hover:bg-amber-500/5 text-white text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-300 text-center"
            >
              Explore Menu
            </a>
          </div>
        </div>
      </section>

      {/* Specs / Features bar */}
      <section className="border-t border-b border-white/5 bg-[#0F131E]/40 backdrop-blur-sm py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-500">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Elite Location</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">405 Park Ave, New York</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 border-y md:border-y-0 md:border-x border-white/5 py-6 md:py-0 md:px-8">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-500">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Operating Hours</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Daily: 5:00 PM - 11:00 PM</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-500">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Valet Parking</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Complimentary Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6 relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-3 block">Epicurean Selections</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-3">Our Signature Menu</h2>
          <div className="w-12 h-1 bg-amber-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center items-center gap-2 mb-12 sm:mb-16">
          {Object.keys(menuData).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
                activeTab === tab
                  ? "bg-amber-500 border-transparent text-black"
                  : "border-white/10 bg-white/3 text-gray-400 hover:border-amber-500/50 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid Lists */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {menuData[activeTab].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0F131E]/40 border border-white/5 flex flex-col justify-between hover:border-amber-500/20 transition-all duration-300 group"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-3 border-b border-white/5 pb-3">
                  <h3 className="text-lg font-bold text-white font-display group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-lg font-mono font-bold text-amber-500">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 font-sans">{item.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Reservation Form */}
      <section id="book" className="py-24 px-6 border-t border-white/5 bg-[#080B13] relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-[10%] w-[300px] h-[300px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

        <div className="max-w-2xl mx-auto relative z-10 bg-[#0F131E]/80 border border-white/5 backdrop-blur-md rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white font-display mb-3">Reserve Your Experience</h2>
            <p className="text-sm text-gray-400 font-sans">
              Complete the details below to lock in your priority seating arrangement.
            </p>
          </div>

          {isBooked ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mb-6">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Reservation Confirmed!</h3>
              <p className="text-sm text-gray-400 max-w-sm">
                Thank you, <strong>{formData.name}</strong>. A premium dining experience is locked in for <strong>{formData.guests} guests</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
              </p>
              <button
                onClick={() => { setIsBooked(false); setFormData({ name: "", email: "", date: "", time: "", guests: "2" }); }}
                className="mt-8 text-xs font-bold uppercase tracking-wider text-amber-500 border border-amber-500/30 hover:border-amber-500 px-4 py-2 rounded-lg hover:bg-amber-500/5 transition-all duration-300 cursor-pointer"
              >
                Book Another Table
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="px-4 py-3 bg-[#07090E]/60 border border-white/5 rounded-xl text-white text-sm focus:border-amber-500/50 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="px-4 py-3 bg-[#07090E]/60 border border-white/5 rounded-xl text-white text-sm focus:border-amber-500/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-amber-500" /> Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="px-4 py-3 bg-[#07090E]/60 border border-white/5 rounded-xl text-white text-sm focus:border-amber-500/50 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-amber-500" /> Time</label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="px-4 py-3 bg-[#07090E]/60 border border-white/5 rounded-xl text-white text-sm focus:border-amber-500/50 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1"><Users className="w-3.5 h-3.5 text-amber-500" /> Guests</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="px-4 py-3 bg-[#07090E]/60 border border-white/5 rounded-xl text-white text-sm focus:border-amber-500/50 outline-none transition-colors appearance-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} className="bg-[#0F131E]">
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer mt-4"
              >
                <Utensils className="w-4 h-4" /> Secure Priority Seating
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-xs text-gray-600 font-sans">
        <p>© 2026 Bistro Haven. Designed for portfolio presentation.</p>
      </footer>
    </div>
  );
}
