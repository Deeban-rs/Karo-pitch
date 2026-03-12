import React from 'react';
import { ClipboardList, Star, Mic2, Rocket } from 'lucide-react';
import { reavel } from '../hooks/reavel.js';

const StepCard = ({ number, icon, title, desc, delay }) => {
  return (
    <div className={`group bg-white p-10 border-r border-border last:border-r-0 hover:bg-bg-warm transition-all duration-500`}>
      <div className="relative mb-12">
        <span className="absolute -top-6 -left-2 text-7xl font-serif font-bold text-accent/10 group-hover:text-accent/20 transition-colors">
          {number}
        </span>
        <div className="relative z-10 w-14 h-14 bg-[#F2E8E2] rounded-2xl flex items-center justify-center text-accent">
          {icon}
        </div>
      </div>
      <h3 className="font-serif text-xl font-bold mb-4 text-dark">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{desc}</p>
    </div>
  );
};

export const Uses = () => {
  const [ref, isVisible] = reavel();

  const steps = [
    {
      number: '01',
      icon: <ClipboardList size={24} />,
      title: 'Apply with your pitch deck',
      desc: 'Submit your business plan and deck through our simple application portal.',
      delay: '0ms'
    },
    {
      number: '02',
      icon: <Star size={24} />,
      title: 'Get shortlisted',
      desc: 'Our panel of experts reviews every application to find the most promising ventures.',
      delay: '100ms'
    },
    {
      number: '03',
      icon: <Mic2 size={24} />,
      title: 'Pitch live to investors',
      desc: 'Present your vision to a curated room of active angel investors and VCs.',
      delay: '200ms'
    },
    {
      number: '04',
      icon: <Rocket size={24} />,
      title: 'Raise and scale',
      desc: 'Secure funding, gain mentorship, and take your startup to the next level.',
      delay: '300ms'
    }
  ];

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-alt">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark">Four steps from founder to funded.</h2>
        </div>
        
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 rounded-3xl overflow-hidden border border-border transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {steps.map((step, i) => (
            <StepCard key={i} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};
