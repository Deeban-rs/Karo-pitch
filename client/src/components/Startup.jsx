import React from 'react';
import { MapPin } from 'lucide-react';
import { reavel } from '../hooks/reavel.js';

const StartupCard = ({ name, category, location, desc, initials }) => {
  return (
    <div className="group relative bg-white p-8 rounded-2xl border border-border hover:-translate-y-1 hover:shadow-xl transition-all duration-500 overflow-hidden">
      <div className="absolute top-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-700" />
      
      <div className="w-12 h-12 bg-alt rounded-xl flex items-center justify-center font-bold text-body mb-6">
        {initials}
      </div>
      
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-serif text-xl font-bold text-dark">{name}</h3>
        <span className="px-2 py-1 bg-accent/5 text-accent text-[10px] font-bold rounded uppercase tracking-wider">
          {category}
        </span>
      </div>
      
      <p className="text-sm text-muted leading-relaxed mb-6">{desc}</p>
      
      <div className="flex items-center gap-1.5 text-xs font-medium text-body/60">
        <MapPin size={14} className="text-accent" />
        {location}
      </div>
    </div>
  );
};

export const Startup = () => {
  const [ref, isVisible] = reavel();

  const startups = [
    { name: 'Smart', category: 'D2C/FMCG', location: 'Chennai, TN', desc: 'Hyperlocal grocery delivery platform for Tier-2 cities.', initials: 'SM' },
    { name: 'Farm.AI', category: 'AgriTech/SaaS', location: 'Tanjavur, TN', desc: 'AI-driven crop advisory and marketplace for farmers.', initials: 'FA' },
    { name: 'Sam Nuts', category: 'D2C/Snacking', location: 'Bengaluru, KA', desc: 'Premium dry fruits and traditional snacks brand.', initials: 'SN' },
    { name: 'KPM', category: 'Manufacturing/B2B', location: 'Neyveli, TN', desc: 'Digital supply chain for textile manufacturers.', initials: 'KP' },
    { name: 'SkillBridge', category: 'EdTech/Consumer', location: 'Hyderabad, TG', desc: 'Vocational training platform for regional languages.', initials: 'SB' },
    { name: 'WellLocal', category: 'HealthTech/MSME', location: 'Kochi, KL', desc: 'Connecting local clinics with digital health records.', initials: 'WL' },
  ];

  return (
    <section id="startups" ref={ref} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark">Startups that pitched. Startups that raised.</h2>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {startups.map((startup, i) => (
            <StartupCard key={i} {...startup} />
          ))}
        </div>
      </div>
    </section>
  );
};
