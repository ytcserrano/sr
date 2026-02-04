
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-[#2F4A3D] text-[#FFF2E2] text-[10px] uppercase tracking-[0.2em] font-bold py-2.5 text-center">
        Preorders open. Ships in about 4 weeks. USA only.
      </div>
      <nav className={`transition-all duration-700 ${isScrolled ? 'bg-[#1A2B24]/90 backdrop-blur-lg py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#FFF2E2]/60">
            <Link to="/shop" className="hover:text-[#FFF2E2] transition-colors">Shop</Link>
            <Link to="/ritual" className="hover:text-[#FFF2E2] transition-colors">Ritual</Link>
            <Link to="/community" className="hover:text-[#FFF2E2] transition-colors">Community</Link>
          </div>

          <Link to="/" className="text-2xl font-bold tracking-tight text-[#FFF2E2]">
            STILLRISE
          </Link>

          <div className="flex gap-8 items-center text-[11px] uppercase tracking-[0.2em] font-semibold">
             <Link to="/about" className="hidden md:block text-[#FFF2E2]/60 hover:text-[#FFF2E2] transition-colors">About</Link>
             <Link to="/shop" className="bg-[#F7F5F0] text-[#1A2B24] px-6 py-2 rounded-full hover:bg-[#CBBFAD] transition-all transform hover:scale-105 active:scale-95">
                Preorder
             </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
