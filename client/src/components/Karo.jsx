import React from 'react';
import { reavel } from '../hooks/reavel.js';

export const Karo = () => {
  const [ref, isVisible] = reavel();

  return (
    <section ref={ref} className="py-24 bg-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
          <span className="text-[11px] font-bold uppercase tracking-widest text-accent mb-4 block">The Ecosystem</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            5 years of building India's startup story.
          </h2>
          <p className="text-lg text-white/60 leading-relaxed mb-12 max-w-lg">
            Karo Pitch is powered by KaroStartup, India's leading platform for founder education and community building. We don't just connect you to investors; we prepare you for the journey.
          </p>
          
          <div className="grid grid-cols-2 border-l border-t border-white/10">
            {[
              { val: '5,000+', label: 'Stories' },
              { val: '1M+', label: 'Community' },
              { val: '5 Yrs', label: 'Trust' },
              { val: 'Pan India', label: 'Reach' },
            ].map((metric, i) => (
              <div key={i} className="p-8 border-r border-b border-white/10">
                <p className="text-2xl font-serif font-bold mb-1">{metric.val}</p>
                <p className="text-[10px] uppercase tracking-wider text-white/40 font-bold">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
          <div className="bg-white/5 p-12 rounded-3xl border border-white/10 relative">
            <span className="absolute top-8 left-8 text-8xl font-serif text-accent/20 leading-none">"</span>
            <div className="relative z-10">
              <p className="text-2xl font-serif italic leading-relaxed text-white/90 mb-8">
                KaroStartup has been instrumental in bringing the spotlight to founders from cities like Jaipur and Indore. Karo Pitch is the natural next step in that evolution.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">KS</div>
                <div>
                  <p className="font-bold">Editorial Team</p>
                  <p className="text-xs text-white/40 uppercase tracking-wider">KaroStartup.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 flex flex-wrap gap-4">
            {['karostartup.com', '@karopitch', 'LinkedIn', 'YouTube'].map((link, i) => (
              <a key={i} href="#" className="px-5 py-2 rounded-full border border-white/10 text-xs font-semibold hover:bg-white/5 transition-all">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
