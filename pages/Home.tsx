
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const useReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
};

const Home: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#1A2B24]">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-br from-[#1A2B24] via-[#2F4A3D] to-[#1A2B24] animate-[gradient_15s_ease_infinite]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] opacity-20 pointer-events-none" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-8xl mb-8 leading-[1] text-[#FFF2E2]">
            The <span className="serif italic">First Quiet</span> <br />
            of the day.
          </h1>
          <p className="text-lg md:text-xl text-[#FFF2E2]/70 max-w-xl mx-auto mb-12 font-light tracking-wide">
            Premium ceremonial matcha crafted for clarity and discipline. Ships in about 4 weeks.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link to="/shop" className="bg-[#F7F5F0] text-[#1A2B24] px-10 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-[#CBBFAD] transition-all transform hover:scale-105">
              Shop Matcha
            </Link>
            <a href="#ritual-guide" className="text-[#FFF2E2] px-10 py-4 uppercase tracking-widest text-xs font-bold border border-[#FFF2E2]/30 rounded-full hover:bg-[#FFF2E2]/5 transition-all">
              Join the Ritual
            </a>
          </div>
        </div>
        <style>{`
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </section>

      {/* Trust Strip */}
      <section className="py-12 bg-[#F7F5F0] text-[#1A2B24]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-[#1A2B24]/10">
          <div className="py-4 md:py-0 md:px-8">
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Purity</p>
            <p className="text-sm font-semibold">Ceremonial Grade, Product of Japan</p>
          </div>
          <div className="py-4 md:py-0 md:px-8">
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Commitment</p>
            <p className="text-sm font-semibold">USA Shipping Only. Ships in about 4 weeks.</p>
          </div>
          <div className="py-4 md:py-0 md:px-8">
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Policy</p>
            <p className="text-sm font-semibold">Preorder refunds allowed until ship date.</p>
          </div>
        </div>
      </section>

      {/* Product Focus */}
      <section className="py-32 px-6 max-w-7xl mx-auto text-[#FFF2E2]">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="aspect-[4/5] bg-[#2F4A3D]/30 rounded-3xl overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1515696955266-4f67e13219e8?auto=format&fit=crop&q=80&w=1000" 
              alt="StillRise 30G Pouch" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          <div className="transition-reveal" ref={useReveal()}>
            <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#CBBFAD] mb-4">The Launch Collection</p>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              StillRise "First Quiet" <br />
              Ceremonial Matcha 30G.
            </h2>
            <div className="text-2xl mb-8 serif italic font-light">$60.00 <span className="text-sm non-italic uppercase tracking-widest opacity-40 ml-4">— Preorder</span></div>
            <p className="text-lg opacity-60 leading-relaxed mb-10 max-w-md">
              A vibrant emerald powder with notes of umami and a clean, sweet finish. Sourced from small-lot farmers in Uji, Japan.
            </p>
            <Link to="/shop" className="inline-block bg-[#F7F5F0] text-[#1A2B24] px-12 py-5 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-white transition-all transform hover:scale-105">
              Preorder Now
            </Link>
            <p className="mt-6 text-xs text-[#CBBFAD] tracking-widest uppercase">Free USA shipping included.</p>
          </div>
        </div>
      </section>

      {/* Ritual Tiles */}
      <section id="ritual-guide" className="py-32 px-6 bg-[#F7F5F0] text-[#1A2B24]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl uppercase tracking-tighter mb-4">Choose Your <br /><span className="serif italic">Ritual</span></h2>
            <p className="text-lg opacity-60 max-w-md">Discipline meets tranquility. Select the window that fits your morning momentum.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { time: "60 Seconds", title: "The Grounding", desc: "Whisk and sip. A moment of instant presence for the busy mind." },
              { time: "3 Minutes", title: "The Alignment", desc: "Mindful preparation. Breathing exercises while the water reaches 80°C." },
              { time: "10 Minutes", title: "The Stillness", desc: "Full ceremony. Journaling and slow consumption for deep focus." }
            ].map((tile, i) => (
              <div key={i} className="p-12 border border-[#1A2B24]/10 rounded-3xl hover:bg-white transition-all hover:shadow-xl group">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-8">{tile.time}</p>
                <h3 className="text-3xl mb-6 group-hover:translate-x-2 transition-transform duration-500">{tile.title}</h3>
                <p className="text-sm opacity-60 leading-relaxed mb-8">{tile.desc}</p>
                <Link to="/ritual" className="text-[10px] uppercase tracking-widest font-bold border-b border-[#1A2B24] pb-1 hover:opacity-50 transition-opacity">Learn Ritual</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-32 px-6 text-[#FFF2E2]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl mb-12">Quality without <br /><span className="serif italic">compromise.</span></h2>
          <div className="grid md:grid-cols-2 gap-16 text-left">
            <div>
              <h4 className="text-xl serif italic mb-4">Sourcing</h4>
              <p className="text-sm opacity-60 leading-relaxed">We source exclusively from Uji, Japan, working with generational farmers who harvest only the first flush of spring tencha.</p>
            </div>
            <div>
              <h4 className="text-xl serif italic mb-4">Freshness</h4>
              <p className="text-sm opacity-60 leading-relaxed">Stone-ground in small batches. Our preorder model ensures that your matcha is ground as close to the ship date as possible.</p>
            </div>
            <div>
              <h4 className="text-xl serif italic mb-4">Handling</h4>
              <p className="text-sm opacity-60 leading-relaxed">Nitrogen-flushed pouches help reduce oxidation and protect color and flavor.</p>
            </div>
            <div>
              <h4 className="text-xl serif italic mb-4">Craftsmanship</h4>
              <p className="text-sm opacity-60 leading-relaxed">No fillers. No additives. Just pure, ceremonial-grade discipline in a pouch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="py-32 px-6 bg-[#1A2B24]">
        <div className="max-w-4xl mx-auto glass-panel p-12 md:p-24 rounded-[3rem] text-center border border-white/10">
          <h2 className="text-4xl md:text-5xl mb-8">Receive the <br /><span className="serif italic">Starter Guide.</span></h2>
          <p className="text-[#FFF2E2]/60 mb-12 text-lg max-w-lg mx-auto leading-relaxed">
            A Free Morning Ritual Starter Guide (PDF) delivered to your inbox. Build your discipline.
          </p>
          <div className="max-w-md mx-auto relative">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-white/5 border border-white/20 rounded-full px-8 py-5 focus:outline-none focus:border-white/50 text-[#FFF2E2] placeholder:text-white/20"
            />
            <button className="md:absolute right-2 top-2 mt-4 md:mt-0 bg-[#F7F5F0] text-[#1A2B24] px-8 py-3 rounded-full uppercase tracking-widest text-[10px] font-bold hover:bg-[#CBBFAD] transition-all">
              Join Ritual
            </button>
          </div>
          <p className="mt-8 text-[10px] uppercase tracking-widest opacity-30">Ships in about 4 weeks. No medical claims. Just tea.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
