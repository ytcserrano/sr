
import React from 'react';

interface LegalPageProps {
  title: string;
  type: 'faq' | 'about' | 'shipping' | 'privacy' | 'terms' | 'contact';
}

const LegalPage: React.FC<LegalPageProps> = ({ title, type }) => {
  return (
    <div className="pt-48 pb-32 px-6 bg-[#F7F5F0] text-[#1A2B24]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl mb-16 leading-tight">{title}</h1>
        
        <div className="prose prose-stone max-w-none text-sm leading-[1.8] opacity-80 space-y-8">
          {type === 'about' && (
            <>
              <p className="text-xl serif italic leading-relaxed">We believe mornings are for focus, not for noise.</p>
              <p>StillRise was born out of a necessity for discipline in a hyper-connected world. We found that the simple act of sifting, whisking, and sipping matcha provided a biological and psychological reset that coffee could never match.</p>
              <p>Our founder, a designer and early-riser, spent 12 months sourcing the perfect balance of umami and a clean, sweet finish from small-lot farmers in Uji. The result is "First Quiet"—a matcha intended for those who treat their mornings as sacred time.</p>
            </>
          )}
          
          {type === 'faq' && (
            <div className="space-y-12">
              <div>
                <h3 className="text-xl serif italic mb-4">When will I receive my preorder?</h3>
                <p>We are currently in production. Your matcha is scheduled to ship in about 4 weeks. You will receive a tracking number once it leaves our facility in the USA.</p>
              </div>
              <div>
                <h3 className="text-xl serif italic mb-4">Is this ceremonial grade?</h3>
                <p>Yes. It is 100% ceremonial-grade, first-flush matcha sourced from Uji, Japan. No additives, no fillers.</p>
              </div>
              <div>
                <h3 className="text-xl serif italic mb-4">Do you ship internationally?</h3>
                <p>For our initial launch, we are shipping to the USA only. We hope to expand soon.</p>
              </div>
            </div>
          )}

          {type === 'shipping' && (
            <div className="space-y-12">
              <div>
                <h3 className="text-xl serif italic mb-4">Shipping Rules</h3>
                <p>Free USA shipping on all preorders. We currently use USPS Ground Advantage. Ships in about 4 weeks.</p>
              </div>
              <div>
                <h3 className="text-xl serif italic mb-4">Refund Policy</h3>
                <p>Since this is a preorder model, we allow full refunds up until the day your item ships. Once shipped, all sales are final due to the food-grade nature of our product.</p>
              </div>
            </div>
          )}

          {type === 'contact' && (
            <div className="space-y-8">
              <p>For support, inquiries, or ritual guidance, reach out to us at:</p>
              <p className="text-2xl serif italic">hello@stillrise.com</p>
              <p>Or message us on Instagram @stillrise_matcha.</p>
            </div>
          )}

          {(type === 'privacy' || type === 'terms') && (
            <p>Our policies are built on the same principles as our tea: clarity and respect. We never sell your data, and we treat every customer like a member of our quiet morning circle. Please contact hello@stillrise.com for a full legal breakdown.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
