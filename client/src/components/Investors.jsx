import React from 'react';
import { ArrowRight } from 'lucide-react';
import { reavel } from '../hooks/reavel.js';

const InvestorCard = ({ name, role, sector, initials, bgColor, textColor }) => {
  return (
    <div className="flex-shrink-0 w-64 bg-white p-6 rounded-2xl border border-border hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
      <div className={`w-14 h-14 rounded-full ${bgColor} ${textColor} flex items-center justify-center font-bold text-lg mb-4`}>
        {initials}
      </div>
      <h3 className="font-serif text-lg font-bold text-dark mb-1">{name}</h3>
      <p className="text-xs text-muted mb-4">{role}</p>
      <span className="inline-block px-2 py-1 bg-accent/5 text-accent text-[10px] font-bold rounded uppercase tracking-wider">
        {sector}
      </span>
    </div>
  );
};

export const Investors = () => {
  const [ref, isVisible] = reavel();

  const investors = [
    { name: 'Sam Tony', role: 'Partner at Bharat VC', sector: 'FinTech', initials: 'ST', bgColor: 'bg-[#E8E2D2]', textColor: 'text-[#5D5747]' },
    { name: 'Kathir Nilavan', role: 'Angel Investor', sector: 'D2C', initials: 'KN', bgColor: 'bg-[#D2E8E2]', textColor: 'text-[#475D57]' },
    { name: 'Joel Jude', role: 'MD at Growth Fund', sector: 'SaaS', initials: 'JJ', bgColor: 'bg-[#E2D2E8]', textColor: 'text-[#57475D]' },
    { name: 'Ajay S', role: 'Venture Partner', sector: 'AgriTech', initials: 'AS', bgColor: 'bg-[#F2E8E2]', textColor: 'text-accent' },
    { name: 'Deeban R S', role: 'Early Stage Fund', sector: 'Consumer', initials: 'RS', bgColor: 'bg-alt', textColor: 'text-body' },
  ];

  return (
    <section id="investors" ref={ref} className="py-24 bg-alt">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark">Meet investors looking for the next big startup.</h2>
        </div>

        <div className={`flex flex-wrap justify-center gap-6 mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {investors.map((inv, i) => (
            <InvestorCard key={i} {...inv} />
          ))}
        </div>

        <div className="text-center">
          <a href="#" className="inline-flex items-center gap-2 text-accent font-bold hover:gap-3 transition-all">
            Join the Karo Pitch Investor Network <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};
