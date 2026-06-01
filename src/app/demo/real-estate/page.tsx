"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Home, BedDouble, Bath, Square, Mail, Send, Compass, DollarSign } from "lucide-react";

interface Property {
  title: string;
  category: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  area: string;
  tag: string;
}

const propertiesList: Property[] = [
  {
    title: "The Obsidian Villa",
    category: "villas",
    price: "$4,850,000",
    address: "24 Bel-Air Crest, Beverly Hills",
    beds: 5,
    baths: 6,
    area: "6,400 Sq. Ft",
    tag: "Trending Villa"
  },
  {
    title: "Sovereign Penthouse",
    category: "penthouses",
    price: "$6,200,000",
    address: "Penthouse B, 432 Park Ave, New York",
    beds: 3,
    baths: 4,
    area: "4,200 Sq. Ft",
    tag: "Sky Residences"
  },
  {
    title: "Emerald Waterfront Estate",
    category: "villas",
    price: "$5,100,000",
    address: "808 Ocean Drive, Miami Beach",
    beds: 6,
    baths: 7,
    area: "7,800 Sq. Ft",
    tag: "Beach Access"
  },
  {
    title: "Linear Glass Apartment",
    category: "apartments",
    price: "$2,400,000",
    address: "Suite 1204, 18 Marina Blvd, San Francisco",
    beds: 2,
    baths: 2,
    area: "2,100 Sq. Ft",
    tag: "Downtown Skyline"
  },
  {
    title: "The Crown Jewel Loft",
    category: "penthouses",
    price: "$3,950,000",
    address: "Loft 4, 250 Mercer St, London",
    beds: 3,
    baths: 3,
    area: "3,650 Sq. Ft",
    tag: "Historic Architecture"
  }
];

export default function RealEstateDemo() {
  const [filter, setFilter] = useState("all");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", notes: "Requesting details for featured properties." });
  const [isRequested, setIsRequested] = useState(false);

  const filteredProperties = filter === "all"
    ? propertiesList
    : propertiesList.filter(p => p.category === filter);

  const handleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsRequested(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#050907] text-gray-200 font-sans selection:bg-emerald-500/30">
      
      {/* Dynamic Demo Frame Topbar */}
      <div className="sticky top-0 w-full bg-[#0E1511]/95 backdrop-blur-md border-b border-white/5 py-3.5 px-6 z-50 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <Link
            href="/#projects"
            className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 hover:border-emerald-500/50 bg-white/3 hover:bg-emerald-500/5 text-xs font-semibold uppercase tracking-wider text-white rounded-lg transition-all duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="hidden sm:inline-block text-xs text-emerald-400 font-semibold tracking-wider uppercase">Live Project Demo</span>
        </div>
        <div className="text-sm font-bold font-display text-white tracking-wide">
          Luxe Estates <span className="text-emerald-500">.</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center py-20 px-6 text-center overflow-hidden">
        {/* Glow */}
        <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-emerald-600/3 blur-[150px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto z-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit mb-6 text-xs text-emerald-400 font-semibold uppercase tracking-wider">
            🏛️ Curators of Architectural Masterpieces
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight font-display mb-6 tracking-tight">
            Elevate Your Living <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-400 to-emerald-500">
              Beyond Extraordinary
            </span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-sans">
            A premium collection of high-fidelity residential spaces, luxury villas, and sky penthouses selected for distinguished collectors of premium real estate.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#listings"
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg shadow-emerald-500/10 text-center"
            >
              Browse Curated Spaces
            </a>
            <a
              href="#request"
              className="w-full sm:w-auto px-8 py-3.5 border border-white/10 hover:border-emerald-500/50 bg-white/3 hover:bg-emerald-500/5 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 text-center"
            >
              Private Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Real Estate Specs Banner */}
      <section className="border-t border-b border-white/5 bg-[#0E1511]/40 backdrop-blur-sm py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Elite Search Guidance</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Exclusive buyer-agent representation</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start border-y md:border-y-0 md:border-x border-white/5 py-6 md:py-0 md:px-8">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Prime Neighborhoods</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Only the absolute top zip codes</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-wide">Off-Market Access</h4>
              <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Exclusive access to pocket listings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Property Listings Filterable Showcase */}
      <section id="listings" className="py-24 px-6 relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3 block">Private Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-3">Featured Residences</h2>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center items-center gap-2 mb-12 sm:mb-16 flex-wrap">
          {["all", "villas", "penthouses", "apartments"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
                filter === tab
                  ? "bg-emerald-500 border-transparent text-black"
                  : "border-white/10 bg-white/3 text-gray-400 hover:border-emerald-500/50 hover:text-white"
              }`}
            >
              {tab === "all" ? "All Spaces" : tab}
            </button>
          ))}
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProperties.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0E1511]/40 border border-white/5 flex flex-col justify-between hover:border-emerald-500/20 transition-all duration-300 group"
            >
              <div>
                <div className="relative rounded-xl overflow-hidden bg-[#050907] border border-white/5 aspect-[16/10] mb-6 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent pointer-events-none" />
                  {/* Visual Blueprint outline card */}
                  <Home className="w-16 h-16 text-emerald-500/10 group-hover:scale-110 group-hover:text-emerald-500/20 transition-all duration-500" />
                  <span className="absolute top-3 left-3 text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                    {item.tag}
                  </span>
                </div>

                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="text-lg font-bold text-white font-display group-hover:text-emerald-400 transition-colors truncate">
                    {item.title}
                  </h3>
                </div>

                <span className="text-xl font-mono font-bold text-emerald-400 block mb-3">{item.price}</span>
                <p className="text-xs text-gray-500 font-sans leading-relaxed mb-6">{item.address}</p>
              </div>

              {/* Specs parameters */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold text-gray-400 border-t border-white/5 pt-4">
                <div className="flex flex-col items-center gap-1">
                  <BedDouble className="w-4 h-4 text-emerald-500/60" />
                  <span>{item.beds} Beds</span>
                </div>
                <div className="flex flex-col items-center gap-1 border-x border-white/5">
                  <Bath className="w-4 h-4 text-emerald-500/60" />
                  <span>{item.baths} Baths</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Square className="w-4 h-4 text-emerald-500/60" />
                  <span>{item.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Private Brokering Form */}
      <section id="request" className="py-24 px-6 border-t border-white/5 bg-[#070B09] relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-[10%] w-[300px] h-[300px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

        <div className="max-w-2xl mx-auto relative z-10 bg-[#0E1511]/80 border border-white/5 backdrop-blur-md rounded-3xl p-8 sm:p-12 shadow-2xl">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white font-display mb-3">Request Portfolio Brochure</h2>
            <p className="text-sm text-gray-400 font-sans">
              Enter your credential information to secure private brokering and customized brochures.
            </p>
          </div>

          {isRequested ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mb-6">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Brochure Requested!</h3>
              <p className="text-sm text-gray-400 max-w-sm">
                Thank you, <strong>{formData.name}</strong>. An email holding private portfolio documents has been sent to <strong>{formData.email}</strong>. A dedicated buyer representative will follow up.
              </p>
              <button
                onClick={() => { setIsRequested(false); setFormData({ name: "", email: "", phone: "", notes: "Requesting details for featured properties." }); }}
                className="mt-8 text-xs font-bold uppercase tracking-wider text-emerald-400 border border-emerald-400/30 hover:border-emerald-400 px-4 py-2 rounded-lg hover:bg-emerald-500/5 transition-all duration-300 cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleRequest} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Sterling"
                    className="px-4 py-3 bg-[#050907]/60 border border-white/5 rounded-xl text-white text-sm focus:border-emerald-500/50 outline-none transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@sterling.com"
                    className="px-4 py-3 bg-[#050907]/60 border border-white/5 rounded-xl text-white text-sm focus:border-emerald-500/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Notes / Criteria</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="px-4 py-3 bg-[#050907]/60 border border-white/5 rounded-xl text-white text-sm focus:border-emerald-500/50 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer mt-4"
              >
                <Send className="w-4 h-4 text-black" /> Initiate Private Request
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-xs text-gray-600 font-sans">
        <p>© 2026 Luxe Estates. Designed for portfolio presentation.</p>
      </footer>
    </div>
  );
}
