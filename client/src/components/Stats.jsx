import React from 'react';
import { reavel} from '../hooks/reavel.js';

export const Stats = () => {
  const [ref, isVisible] = reavel();

  const stats = [
    { value: '5,000+', label: 'Startup Stories' },
    { value: '1M+', label: 'Founder Community' },
    { value: '50+', label: 'Active Investors' },
    { value: '5 Yrs', label: 'Building Trust' },
  ];

  return (
    <section ref={ref} className="bg-dark py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {stats.map((stat, i) => (
            <div key={i} className="text-center lg:text-left">
              <p className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
