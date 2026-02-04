
import React, { useState } from 'react';

const ProductPage: React.FC = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="pt-40 pb-32 px-6 bg-[#F7F5F0] text-[#1A2B24]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        <div className="space-y-6">
          <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1515696955266-4f67e13219e8?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover" 
              alt="First Quiet Pouch" 
            />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="aspect-square bg-white rounded-2xl overflow-hidden opacity-50"><img src="https://images.unsplash.com/photo-1594439313-6fad02872377?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover" /></div>
            <div className="aspect-square bg-white rounded-2xl overflow-hidden opacity-50"><img src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover" /></div>
          </div>
        </div>

        <div className="sticky top-40 h-fit">
          <div className="mb-2 uppercase tracking-[0.2em] text-[10px] font-bold opacity-40">Single Product Release</div>
          <h1 className="text-4xl md:text-6xl mb-4 leading-tight">
            StillRise "First Quiet" <br />
            Ceremonial Matcha 30G.
          </h1>
          <p className="text-xl serif italic mb-8">$60.00</p>
          
          <div className="bg-[#1A2B24]/5 p-6 rounded-2xl mb-10 border border-[#1A2B24]/5">
            <p className="text-sm font-semibold mb-2">Preorder Information</p>
            <p className="text-xs opacity-60 leading-relaxed">
              This is a launch preorder. Products are scheduled to ship in about 4 weeks (USA only). 
              Refunds are available until your order is dispatched.
            </p>
          </div>

          <div className="flex gap-4 mb-10">
            <div className="flex border border-[#1A2B24]/20 rounded-full px-6 py-4 items-center gap-6">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="opacity-40 hover:opacity-100">-</button>
              <span className="text-sm font-bold w-4 text-center">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="opacity-40 hover:opacity-100">+</button>
            </div>
            <button className="flex-grow bg-[#1A2B24] text-[#F7F5F0] py-4 rounded-full uppercase tracking-widest text-xs font-bold hover:opacity-90 transition-all shadow-xl active:scale-95">
              Preorder Now
            </button>
          </div>

          <div className="space-y-6 border-t border-[#1A2B24]/10 pt-10">
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2 opacity-40">Vibe</h4>
              <p className="text-sm opacity-80">Vibrant emerald powder with notes of umami and a clean, sweet finish. A true Uji masterpiece.</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2 opacity-40">Specs</h4>
              <ul className="text-sm opacity-80 list-disc list-inside">
                <li>30 Gram Pouch (approx. 20-30 servings)</li>
                <li>100% First Flush Tencha</li>
                <li>Stone Ground in Uji, Japan</li>
                <li>Nitrogen-flushed pouches help reduce oxidation and protect color and flavor</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
