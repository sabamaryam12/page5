'use client';

import { useState, FormEvent, useEffect } from 'react';

// --- PIZZA DATA FOR THE MENU PAGE ---
interface Pizza {
  id: number;
  name: string;
  price: string;
  desc: string;
  img: string;
  tags: string[];
  time: string;
  spice: number; // 0-3, drives the "heat" indicator dots
}

const pizzas: Pizza[] = [
  {
    id: 1,
    name: "MARGHERITA CLASSICA",
    price: "18",
    desc: "San Marzano tomatoes, fresh mozzarella di bufala, basil, EVOO",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1400&q=85&auto=format&fit=crop",
    tags: ["VEGGIE", "CLASSIC"],
    time: "4 MIN",
    spice: 0,
  },
  {
    id: 2,
    name: "TRUFFLE BURRATA",
    price: "29",
    desc: "Black truffle cream, aged parmesan, wild arugula, prosciutto",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400&q=85&auto=format&fit=crop",
    tags: ["PREMIUM", "SIGNATURE"],
    time: "5 MIN",
    spice: 0,
  },
  {
    id: 3,
    name: "SPICY 'NDUJA",
    price: "24",
    desc: "Calabrian 'nduja, fior di latte, pickled onions, chili honey",
    img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=1400&q=85&auto=format&fit=crop",
    tags: ["SPICY", "MEAT"],
    time: "4 MIN",
    spice: 3,
  },
  {
    id: 4,
    name: "WILD MUSHROOM",
    price: "26",
    desc: "Forest mushrooms, taleggio, thyme, white truffle oil",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1400&q=85&auto=format&fit=crop",
    tags: ["VEGGIE", "SEASONAL"],
    time: "5 MIN",
    spice: 1,
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'order'>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Form handling
  const [formData, setFormData] = useState({ name: '', email: '', pizza: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const handleOrderSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('processing');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', email: '', pizza: '', message: '' });
      }, 2200);
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-[#040714] text-white selection:bg-cyan-500 selection:text-black font-sans antialiased overflow-x-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/[0.03] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center text-3xl shadow-lg">🍕</div>
            <div className="text-3xl tracking-tighter font-semibold text-white">LUMINA</div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest font-mono">
            <button
              onClick={() => setActiveTab('home')}
              className={`transition-all py-2 border-b-2 ${activeTab === 'home' ? 'text-cyan-400 border-cyan-400 font-bold' : 'text-slate-300 border-transparent hover:text-cyan-400'}`}
            >
              ORIGIN
            </button>
            <button
              onClick={() => setActiveTab('menu')}
              className={`transition-all py-2 border-b-2 ${activeTab === 'menu' ? 'text-cyan-400 border-cyan-400 font-bold' : 'text-slate-300 border-transparent hover:text-cyan-400'}`}
            >
              MENU
            </button>
            <button
              onClick={() => setActiveTab('order')}
              className={`transition-all py-2 border-b-2 ${activeTab === 'order' ? 'text-cyan-400 border-cyan-400 font-bold' : 'text-slate-300 border-transparent hover:text-cyan-400'}`}
            >
              ORDER
            </button>
          </div>

          {/* Corner Branding (Saba Maryam) & Live Status */}
          <div className="flex items-center gap-6">
            {/* Signature Placement - Saba Maryam */}
            <div className="hidden lg:flex flex-col text-right font-mono">
              <span className="text-[10px] tracking-[4px] text-cyan-400/90 font-bold">SABA MARYAM</span>
              <span className="text-[8px] tracking-[2px] text-white/40">CREATIVE DIRECTION</span>
            </div>

            <div className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> OVEN LIVE
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-2xl text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="md:hidden backdrop-blur-xl bg-black/95 border-b border-white/10 flex flex-col gap-4 px-8 py-6 font-mono text-sm tracking-wider">
            {/* Mobile Signature display */}
            <div className="border-b border-white/10 pb-3 flex justify-between items-center">
              <span className="text-xs text-cyan-400 tracking-widest font-bold">SABA MARYAM</span>
              <span className="text-[10px] text-white/40">DIRECTOR</span>
            </div>
            <button
              onClick={() => { setActiveTab('home'); setMenuOpen(false); }}
              className={`text-left py-2 transition-colors ${activeTab === 'home' ? 'text-cyan-400' : 'text-slate-300'}`}
            >
              ORIGIN
            </button>
            <button
              onClick={() => { setActiveTab('menu'); setMenuOpen(false); }}
              className={`text-left py-2 transition-colors ${activeTab === 'menu' ? 'text-cyan-400' : 'text-slate-300'}`}
            >
              MENU
            </button>
            <button
              onClick={() => { setActiveTab('order'); setMenuOpen(false); }}
              className={`text-left py-2 transition-colors ${activeTab === 'order' ? 'text-cyan-400' : 'text-slate-300'}`}
            >
              ORDER
            </button>
          </div>
        )}
      </nav>

      {/* Global Background Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(at_30%_20%,rgba(192,38,211,0.12),transparent_50%),radial-gradient(at_70%_70%,rgba(34,211,238,0.12),transparent_50%)] pointer-events-none" />

      {/* ================= CONTENT CONTAINER ================= */}
      <div className="pt-32 pb-20 px-6 min-h-screen relative flex items-center justify-center">

        {/* 1. HOME PAGE */}
        {activeTab === 'home' && (
          <div className="max-w-5xl mx-auto text-center">
            
            {/* Animated Tagline Badge */}
            <div className="inline-block mb-6 px-8 py-3 backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl text-sm tracking-[3px] font-mono text-slate-300 animate-fade-in-down">
              NAPLES • DIGITAL • 2026
            </div>

            {/* Dynamic Animated Header */}
            <h1 className="text-[60px] sm:text-[100px] md:text-[130px] leading-[0.85] font-extrabold tracking-[-6px] mb-6 select-none animate-slide-up-title">
              LUMINA<br />
              <span
                className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-violet-300 bg-[size:200%_auto] animate-text-shimmer"
                style={{
                  textShadow: '0 0 15px rgba(34, 211, 238, 0.35), 0 0 35px rgba(192, 38, 211, 0.15)'
                }}
              >
                PIZZERIA
              </span>
            </h1>

            {/* Animated Subtitle */}
            <p className="text-lg md:text-2xl text-white/70 max-w-lg mx-auto mb-12 animate-fade-in-delayed leading-relaxed">
              72-hour fermented dough.<br />
              <span className="text-cyan-400 font-mono">Wood-fired at 485°C.</span> Digitally perfected.
            </p>

            {/* ============ SINGLE PIZZA — 3D SPINNING ANIMATION ============ */}
            <div
              className="relative mx-auto w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] mb-16 flex items-center justify-center animate-fade-in-pizza"
              style={{ perspective: '1200px' }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Spinning, Floating Unified Pizza */}
              <div
                className="relative w-full h-full rounded-full transition-all duration-[1200ms] ease-out select-none cursor-pointer"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isHovered 
                    ? 'rotateX(22deg) rotateY(12deg) translateY(-18px)' 
                    : 'rotateX(15deg) rotateY(0deg)',
                  boxShadow: isHovered 
                    ? '0 35px 70px rgba(34, 211, 238, 0.3), 0 0 50px rgba(192, 38, 211, 0.2)' 
                    : '0 15px 40px rgba(0, 0, 0, 0.6)'
                }}
              >
                {/* Under-glow Disk */}
                <div 
                  className="absolute inset-2 rounded-full pointer-events-none transition-all duration-700"
                  style={{
                    background: 'radial-gradient(circle, rgba(34,211,238,0.3) 0%, transparent 75%)',
                    transform: 'translateZ(-20px)',
                    opacity: isHovered ? 1 : 0.6
                  }}
                />

                {/* The Pizza Image */}
                <img
                  src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=85&auto=format&fit=crop"
                  alt="Hot Premium Pizza"
                  className="w-full h-full object-cover rounded-full border-2 border-white/20 animate-[spin_55s_linear_infinite]"
                  style={{
                    animationPlayState: isHovered ? 'paused' : 'running'
                  }}
                />

                {/* Fresh & Hot floating badge */}
                <div 
                  className="absolute -bottom-2 right-4 bg-black/85 border border-cyan-500/50 text-[10px] tracking-widest font-mono text-cyan-300 px-4 py-2 rounded-xl shadow-2xl transition-all duration-500"
                  style={{
                    transform: isHovered ? 'translateZ(30px) scale(1.05)' : 'translateZ(10px)'
                  }}
                >
                  🔥 FRESH OUT THE OVEN
                </div>
              </div>
            </div>

            {/* CTA Buttons - Interactive entrance */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-delayed">
              <button
                onClick={() => setActiveTab('menu')}
                className="px-12 py-6 bg-white hover:bg-white/90 text-black rounded-2xl font-semibold text-base sm:text-lg transition-all hover:scale-105 flex items-center justify-center gap-3 group shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
              >
                BROWSE MENU <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button
                onClick={() => setActiveTab('order')}
                className="px-12 py-6 border border-white/20 hover:border-cyan-400/70 rounded-2xl font-semibold text-base sm:text-lg transition-all hover:bg-white/5 text-white flex items-center justify-center"
              >
                PLACE YOUR ORDER
              </button>
            </div>
          </div>
        )}

        {/* 2. MENU PAGE */}
        {activeTab === 'menu' && (
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-16">
              <h2 className="text-5xl sm:text-7xl font-sans tracking-tighter font-semibold">The Collection</h2>
              <p className="mt-4 text-white/60">Every pizza is a masterpiece of fire and precision</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {pizzas.map((pizza) => (
                <div
                  key={pizza.id}
                  className="relative backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden group cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]"
                >
                  <div className="relative h-[340px] sm:h-[440px]">
                    <img
                      src={pizza.img}
                      alt={pizza.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    {/* Subtle rising steam for that fresh-out-of-the-oven feel */}
                    <div className="absolute top-4 right-6 flex gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                      <span className="steam-puff text-2xl" style={{ animationDelay: '0s' }}>〰️</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                      <div className="flex items-center gap-2 mb-4">
                        {pizza.tags.map(tag => (
                          <span key={tag} className="text-[10px] sm:text-xs px-4 py-1.5 bg-white/10 backdrop-blur rounded-full border border-white/20 font-mono tracking-wider">{tag}</span>
                        ))}
                        {pizza.spice > 0 && (
                          <span className="flex items-center gap-0.5 ml-1" aria-label={`Spice level ${pizza.spice} of 3`}>
                            {Array.from({ length: 3 }).map((_, i) => (
                              <span key={i} className={i < pizza.spice ? 'opacity-100' : 'opacity-20'}>🌶️</span>
                            ))}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                        <div className="flex-grow">
                          <h3 className="text-2xl sm:text-4xl tracking-tight font-semibold">{pizza.name}</h3>
                          <p className="text-white/70 text-sm mt-2 max-w-md">{pizza.desc}</p>
                        </div>
                        <div className="text-left sm:text-right flex sm:flex-col justify-between w-full sm:w-auto items-center sm:items-end border-t border-white/10 sm:border-t-0 pt-3 sm:pt-0">
                          <div className="text-3xl sm:text-5xl font-light text-cyan-300 font-mono">${pizza.price}</div>
                          <div className="text-[10px] text-white/50 font-mono mt-1">EST: {pizza.time}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. ORDER / CONTACT PAGE */}
        {activeTab === 'order' && (
          <div className="max-w-xl mx-auto w-full">
            <div className="backdrop-blur-xl bg-white/[0.03] border border-white/10 p-8 sm:p-16 rounded-3xl">
              <h2 className="text-4xl sm:text-6xl tracking-tighter mb-4 font-semibold">Transmit Order</h2>
              <p className="text-white/60 mb-12 font-mono text-sm">OUR DIGITAL KITCHEN IS ONLINE.</p>

              <form onSubmit={handleOrderSubmit} className="space-y-6 sm:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest font-mono text-slate-400 mb-3">NAME</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 focus:border-cyan-400 rounded-xl outline-none text-white transition text-sm focus:ring-1 focus:ring-cyan-400"
                      placeholder="Alex Rivera"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest font-mono text-slate-400 mb-3">EMAIL</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 focus:border-cyan-400 rounded-xl outline-none text-white transition text-sm focus:ring-1 focus:ring-cyan-400"
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest font-mono text-slate-400 mb-3">YOUR PIZZA</label>
                  <select
                    value={formData.pizza}
                    onChange={(e) => setFormData({ ...formData, pizza: e.target.value })}
                    className="w-full px-5 py-4 bg-[#040714] border border-white/10 focus:border-cyan-400 rounded-xl outline-none transition text-white text-sm focus:ring-1 focus:ring-cyan-400"
                    required
                  >
                    <option value="" className="text-slate-400">Select Creation</option>
                    <option value="Margherita">Margherita Classica</option>
                    <option value="Truffle">Truffle Burrata</option>
                    <option value="Nduja">Spicy 'Nduja</option>
                    <option value="Mushroom">Wild Mushroom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest font-mono text-slate-400 mb-3">SPECIAL INSTRUCTIONS</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 focus:border-cyan-400 rounded-2xl outline-none resize-none transition text-sm text-white focus:ring-1 focus:ring-cyan-400"
                    placeholder="Extra crispy crust..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className="w-full py-6 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-2xl text-lg font-medium hover:brightness-110 transition duration-300 disabled:opacity-70 text-white font-mono"
                >
                  {status === 'processing' && "TRANSMITTING TO KITCHEN..."}
                  {status === 'success' && "✅ ORDER CONFIRMED"}
                  {status === 'idle' && "SEND TO THE OVEN"}
                </button>
              </form>
            </div>
          </div>
        )}

      </div>

      {/* ============ WATERMARK SIGNATURE AT THE BOTTOM FOOTER ============ */}
      <footer className="fixed bottom-4 left-8 pointer-events-none hidden md:block">
        <p className="text-[9px] tracking-[3px] text-white/20 font-mono uppercase">
          Lumina 2026 / Architecture by Saba Maryam
        </p>
      </footer>

      {/* ============ ANIMATION KEYFRAMES ============ */}
      <style jsx>{`
        /* --- Text Slide Up & Glow Entrance --- */
        @keyframes slideUpTitle {
          0% {
            transform: translateY(30px) scale(0.97);
            opacity: 0;
            filter: blur(5px);
          }
          100% {
            transform: translateY(0) scale(1);
            opacity: 1;
            filter: blur(0);
          }
        }
        .animate-slide-up-title {
          animation: slideUpTitle 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* --- Classic Fade Ins --- */
        @keyframes fadeInDown {
          0% { transform: translateY(-15px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in-down {
          animation: fadeInDown 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeInDelayed {
          0% { opacity: 0; transform: translateY(10px); }
          50% { opacity: 0; }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-delayed {
          animation: fadeInDelayed 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeInPizza {
          0% { opacity: 0; transform: scale(0.9) rotateX(10deg); }
          40% { opacity: 0; }
          100% { opacity: 1; transform: scale(1) rotateX(15deg); }
        }
        .animate-fade-in-pizza {
          animation: fadeInPizza 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* --- Luxury Shimmer Effect --- */
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-text-shimmer {
          animation: shimmer 8s ease infinite;
        }

        /* --- Steam Puffs --- */
        @keyframes steamRise {
          0% { transform: translateY(6px) scale(0.9); opacity: 0; }
          30% { opacity: 0.9; }
          100% { transform: translateY(-22px) scale(1.2); opacity: 0; }
        }
        .steam-puff {
          display: inline-block;
          animation: steamRise 2.4s ease-in-out infinite;
        }

        /* --- 360 Spin --- */
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          [style*="animation"] {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}