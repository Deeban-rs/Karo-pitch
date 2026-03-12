import React from 'react';
import { ArrowRight } from 'lucide-react';
import { reavel } from '../hooks/reavel.js';

export const Cta = () => {
  const [ref, isVisible] = reavel();

  return (
    <section ref={ref} className="py-32 bg-bg-warm">
      <div className={`max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-4xl md:text-6xl font-bold text-dark mb-8">Ready to pitch your startup?</h2>
        <p className="text-xl text-body/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          Applications for Season 1 are closing soon. Don't miss your chance to present your vision to India's most active investors.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button className="px-10 py-5 bg-accent text-white rounded-full font-bold hover:bg-accent/90 transition-all flex items-center gap-2 shadow-xl shadow-accent/20 text-lg">
            Apply Now <ArrowRight size={20} />
          </button>
          <button className="px-10 py-5 border-2 border-accent text-accent rounded-full font-bold hover:bg-accent/5 transition-all text-lg">
            Partner With Us
          </button>
        </div>
        
        <div className="text-sm text-muted font-medium">
          Questions? Reach out at <a href="mailto:hello@karopitch.com" className="text-dark hover:text-accent underline underline-offset-4">hello@karopitch.com</a> or call +91 98765 43210
        </div>
      </div>
    </section>
  );
};
