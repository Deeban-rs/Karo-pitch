import React from 'react';
import { ArrowRight } from 'lucide-react';
import { reavel } from '../hooks/reavel.js';

const CategoryCard = ({ icon, title, desc }) => {
  return (
    <div className="bg-white p-8 rounded-2xl border border-border hover:border-accent/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300">
      <div className="text-3xl mb-6">{icon}</div>
      <h3 className="font-serif text-xl font-bold mb-3 text-dark">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{desc}</p>
    </div>
  );
};

export const Apply = () => {
  const [ref, isVisible] = reavel();

  const categories = [
    { icon: '🛍️', title: 'D2C Brands', desc: 'Direct-to-consumer startups building the next generation of Indian brands.' },
    { icon: '🏭', title: 'MSMEs', desc: 'Small and medium enterprises looking to scale through technology and capital.' },
    { icon: '📱', title: 'Consumer Startups', desc: 'Apps and platforms solving everyday problems for the Indian consumer.' },
    { icon: '💻', title: 'SaaS Startups', desc: 'Software solutions built in Bharat for the global or domestic market.' },
    { icon: '⚙️', title: 'Manufacturing', desc: 'Founders building physical products and hardware with a "Make in India" vision.' },
    { icon: '🌾', title: 'Bharat-Focused', desc: 'Startups specifically solving problems for rural and semi-urban India.' },
  ];

  return (
    <section ref={ref} className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark">Who can apply?</h2>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((cat, i) => (
            <CategoryCard key={i} {...cat} />
          ))}
        </div>

        <div className="text-center">
          <button className="px-8 py-4 bg-accent text-white rounded-full font-semibold hover:bg-accent/90 transition-all inline-flex items-center gap-2 shadow-lg shadow-accent/20">
            Apply to Pitch <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};
