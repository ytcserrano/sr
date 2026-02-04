
import React, { useState } from 'react';
import { getRitualAdvice } from '../services/geminiService';

const RitualGuide: React.FC = () => {
  const [mood, setMood] = useState('');
  const [advice, setAdvice] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleConsult = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    try {
      const res = await getRitualAdvice(mood);
      setAdvice(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-40 pb-32 px-6 bg-[#1A2B24] text-[#F7F5F0]">
      <div className="max-w-4xl mx-auto text-center mb-32">
        <h1 className="text-5xl md:text-7xl mb-8">Master the <br /><span className="serif italic">Morning.</span></h1>
        <p className="text-[#F7F5F0]/60 text-lg max-w-xl mx-auto leading-relaxed">
          The StillRise method isn't about speed. It's about intentional discipline. 
          Use these rituals to ground your focus before the world starts demanding it.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mb-32">
        {[
          { 
            time: "60s", 
            title: "The Rapid Reset", 
            desc: "Add 1 tsp matcha to 6oz water. Whisk for 15s. Take 3 deep breaths while sipping. Focus on the umami.",
            icon: "I" 
          },
          { 
            time: "3m", 
            title: "The Balanced Flow", 
            desc: "Sift matcha carefully. Boil water to 80°C. Whisk in a 'W' motion for 40s. Close eyes for 60s while sipping.",
            icon: "II" 
          },
          { 
            time: "10m", 
            title: "The Deep Presence", 
            desc: "The full ceremony. Pre-warm bowl. Whisk precisely. Journal 3 intentions for the day while drinking slowly.",
            icon: "III" 
          }
        ].map((ritual, i) => (
          <div key={i} className="glass-panel p-12 rounded-3xl border border-white/5">
            <div className="text-[10px] uppercase tracking-widest font-bold text-[#CBBFAD] mb-8">{ritual.time} Ritual</div>
            <h3 className="text-3xl mb-6 serif italic">{ritual.title}</h3>
            <p className="text-sm opacity-60 leading-relaxed mb-8">{ritual.desc}</p>
            <div className="text-4xl opacity-10">{ritual.icon}</div>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto bg-[#F7F5F0] text-[#1A2B24] p-12 md:p-24 rounded-[3rem]">
        <h2 className="text-4xl mb-8 text-center">Consult the <br /><span className="serif italic">Digital Guide.</span></h2>
        <p className="text-[#1A2B24]/60 text-center mb-12">How are you feeling this morning? Tell us, and we will personalize your grounding step.</p>
        
        <div className="space-y-6">
          <textarea 
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="e.g. I have a big deadline and my mind is racing..."
            className="w-full bg-[#1A2B24]/5 border border-[#1A2B24]/10 p-6 rounded-2xl h-40 focus:outline-none focus:border-[#1A2B24]/30"
          />
          <button 
            onClick={handleConsult}
            disabled={loading}
            className="w-full bg-[#1A2B24] text-[#F7F5F0] py-5 rounded-full uppercase tracking-widest text-xs font-bold hover:opacity-90"
          >
            {loading ? 'Consulting...' : 'Personalize My Ritual'}
          </button>
        </div>

        {advice && (
          <div className="mt-12 p-10 border border-[#1A2B24]/10 rounded-2xl bg-white shadow-sm transition-all animate-fade-in">
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-4">Your Morning Mantra</p>
            <p className="text-2xl serif italic mb-8">"{advice.mantra}"</p>
            
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-4">Preparation Note</p>
            <p className="text-sm mb-8 opacity-70">{advice.preparationTip}</p>
            
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-4">Steps to Grounding</p>
            <ul className="space-y-4">
              {advice.steps.map((step: string, idx: number) => (
                <li key={idx} className="flex gap-4 text-sm leading-relaxed">
                  <span className="font-bold">0{idx+1}</span>
                  <span className="opacity-70">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default RitualGuide;
