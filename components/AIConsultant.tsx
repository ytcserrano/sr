
import React, { useState } from 'react';
import { getDesignAdvice } from '../services/geminiService';

const AIConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleConsult = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const advice = await getDesignAdvice(input);
      setResult(advice);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-6 bg-[#143335] text-[#FCFBF6]">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl leading-none mb-8">The AI <br /><span className="serif italic">Ritual</span></h2>
          <p className="opacity-70 mb-10 text-lg">
            Tell us about your dream brand. Our intelligence will meditate on your vision and provide an initial design ritual—a blueprint for your visual soul.
          </p>
          <div className="space-y-4">
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. A minimalist ceramic studio focused on ancient techniques and modern silence..."
              className="w-full bg-transparent border border-[#FCFBF6]/30 p-6 rounded-2xl h-40 focus:border-[#FCFBF6] outline-none transition-colors text-sm leading-relaxed"
            />
            <button 
              onClick={handleConsult}
              disabled={loading}
              className="bg-[#FDCCDD] text-[#143335] px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs disabled:opacity-50 hover:bg-white transition-all w-full md:w-auto"
            >
              {loading ? 'Meditating...' : 'Begin Consultation'}
            </button>
          </div>
        </div>

        <div className={`transition-all duration-1000 transform ${result ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {result && (
            <div className="bg-[#FCFBF6]/5 p-8 md:p-12 rounded-[2rem] border border-[#FCFBF6]/10 backdrop-blur-lg">
              <div className="mb-8">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Recommended Palette</p>
                <div className="flex gap-3">
                  {result.palette.map((color: string, i: number) => (
                    <div key={i} className="group relative">
                      <div className="w-12 h-12 rounded-full border border-[#FCFBF6]/20" style={{ backgroundColor: color }} />
                      <span className="absolute top-14 left-0 text-[8px] opacity-0 group-hover:opacity-100 transition-opacity uppercase">{color}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Typography Vibe</p>
                <p className="text-xl serif italic">{result.typography}</p>
              </div>

              <div className="mb-8">
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Brand Mantra</p>
                <p className="text-lg leading-relaxed">{result.philosophy}</p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-4">Steps to Grounding</p>
                <ul className="space-y-4">
                  {result.ritualSteps.map((step: string, i: number) => (
                    <li key={i} className="flex gap-4 items-start">
                      <span className="text-[10px] font-bold py-1 px-2 border border-[#FCFBF6]/20 rounded-md">0{i+1}</span>
                      <p className="text-sm opacity-80">{step}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
