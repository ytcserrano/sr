
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#143335]">
      {/* Background visual: Mimicking the organic green powder vibe with a sophisticated stock video/image */}
      <div className="absolute inset-0 opacity-60">
        <img 
          src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=2067" 
          alt="Minimalist design" 
          className="w-full h-full object-cover scale-105 animate-[slow-zoom_20s_infinite_alternate]"
        />
      </div>
      
      <div className="relative z-10 text-center px-6">
        <h1 className="text-[#FCFBF6] text-5xl md:text-8xl leading-[1.1] max-w-5xl mx-auto mb-8 animate-fade-in font-normal">
          Refined aesthetics for <br />
          <span className="serif italic">thoughtful</span> brands.
        </h1>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button className="border border-[#FCFBF6] text-[#FCFBF6] px-10 py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-[#FCFBF6] hover:text-[#143335] transition-all">
            View Recent Works
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.2s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;
