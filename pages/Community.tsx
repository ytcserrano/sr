
import React from 'react';

const Community: React.FC = () => {
  return (
    <div className="pt-40 pb-32 px-6 bg-[#1A2B24] text-[#F7F5F0]">
      <div className="max-w-4xl mx-auto text-center mb-32">
        <h1 className="text-5xl md:text-7xl mb-8">Grounded <br /><span className="serif italic">Together.</span></h1>
        <p className="text-[#F7F5F0]/60 text-lg leading-relaxed">
          Discipline is a solitary path, but clarity is a shared destination. 
          The StillRise community is a quiet circle of founders, creators, and early-risers.
        </p>
      </div>

      <div className="max-w-5xl mx-auto space-y-12 mb-32">
        {[
          { date: "Oct 24", prompt: "What is the one task you are avoiding that requires the most clarity?", type: "Ritual Prompt" },
          { date: "Oct 23", prompt: "Name three sounds you only hear before 6:00 AM.", type: "Mindfulness Prompt" },
          { date: "Oct 22", prompt: "How does the first sip of matcha change your physiological state?", type: "Sensing Prompt" }
        ].map((item, i) => (
          <div key={i} className="border-b border-white/10 pb-12 last:border-0">
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#CBBFAD]">{item.type}</span>
              <span className="text-[10px] opacity-30">{item.date}</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-light italic leading-relaxed">"{item.prompt}"</h3>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center bg-[#2F4A3D] p-12 md:p-20 rounded-[3rem] border border-white/5">
        <h2 className="text-3xl mb-6">Upcoming Challenges</h2>
        <p className="opacity-60 mb-10 text-sm">Join the "First 5 Minutes" 7-day challenge starting next month.</p>
        <button className="bg-[#F7F5F0] text-[#1A2B24] px-10 py-4 rounded-full uppercase tracking-widest text-[10px] font-bold hover:bg-[#CBBFAD] transition-all">
          Coming Soon
        </button>
      </div>
    </div>
  );
};

export default Community;
