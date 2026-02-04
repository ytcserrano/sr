
import React from 'react';

const Services: React.FC = () => {
  const serviceList = [
    { title: 'Visual Identity', desc: 'Crafting the soul of your brand through color, type, and form.' },
    { title: 'Digital Design', desc: 'High-performance websites designed with human connection in mind.' },
    { title: 'Strategic Consulting', desc: 'Guiding brands towards authentic and long-term positioning.' },
    { title: 'Photography', desc: 'Capturing moments that tell the silent story of your craft.' }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div className="sticky top-32">
          <h2 className="text-4xl md:text-6xl uppercase tracking-tighter mb-8">Our <br /><span className="serif italic">Offerings</span></h2>
          <p className="text-lg opacity-70 leading-relaxed max-w-md">
            We don't just design; we curate rituals. Every touchpoint is an opportunity to bring your audience into a moment of focus and clarity.
          </p>
        </div>
        <div className="divide-y divide-[#143335]/10">
          {serviceList.map((service, idx) => (
            <div key={idx} className="py-12 group">
              <span className="text-xs font-bold opacity-30 block mb-4">0{idx + 1}</span>
              <h3 className="text-2xl md:text-3xl mb-4 group-hover:translate-x-2 transition-transform duration-500">{service.title}</h3>
              <p className="text-sm opacity-60 max-w-md">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
