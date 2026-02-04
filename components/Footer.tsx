
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A2B24] border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 text-[#F7F5F0]">STILLRISE</h3>
            <p className="text-[#F7F5F0]/50 text-sm max-w-xs leading-relaxed mb-8">
              A premium matcha ritual for the disciplined creator. Calm focus. Modern mornings.
            </p>
            <div className="flex gap-6 text-[11px] uppercase tracking-widest font-bold opacity-40">
              <a href="https://instagram.com" className="hover:opacity-100 transition-opacity">Instagram</a>
              <a href="https://tiktok.com" className="hover:opacity-100 transition-opacity">TikTok</a>
              <a href="https://youtube.com" className="hover:opacity-100 transition-opacity">YouTube</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 opacity-30 text-[#F7F5F0]">Support</h4>
            <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0]/70">
              <li><Link to="/faq" className="hover:text-[#F7F5F0]">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-[#F7F5F0]">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="hover:text-[#F7F5F0]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 opacity-30 text-[#F7F5F0]">Legal</h4>
            <ul className="space-y-4 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0]/70">
              <li><Link to="/privacy" className="hover:text-[#F7F5F0]">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-[#F7F5F0]">Terms</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-30 text-[#F7F5F0]">
            © 2026 STILLRISE. USA ONLY.
          </p>
          <div className="text-xl md:text-3xl serif italic text-[#F7F5F0]/40">
            Sip. Breathe. Rise.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
