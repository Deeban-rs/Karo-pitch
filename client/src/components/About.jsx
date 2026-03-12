import React from 'react';
import {reavel} from '../hooks/reavel.js';

export const About = () => {
  const [ref, isVisible] = reavel();

  const cities = [
    'Mumbai', 'Jaipur', 'Telungana', 'Lucknow', 'Indore', 'Pune', 
    'Ahmedabad', 'Hyderabad', 'Bhopal', 'Nagpur', 'Chandigarh', 'Kochi'
  ];

  return (
    <section id="about" ref={ref} className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[11px] font-bold uppercase tracking-widest text-accent mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-dark">
            Built for founders that investors never see.
          </h2>
          <div className="space-y-6 text-lg text-body/80 leading-relaxed mb-10">
            <p>
              India's next unicorn isn't just in Bangalore or Gurgaon. It's brewing in the small towns and vibrant cities of Bharat. But access to capital shouldn't be a geographical lottery.
            </p>
            <p>
              Karo Pitch was founded to bridge this gap. We curate high-impact pitch events that bring the boardroom to the grassroots, ensuring every visionary founder gets their fair shot at success.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {['Curated Pitch Events', 'Direct Investor Access', 'Bharat-First Platform', 'By KaroStartup'].map((tag, i) => (
              <span key={i} className="px-4 py-2 bg-white border border-border rounded-full text-xs font-semibold text-body">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-alt p-10 rounded-3xl border border-border">
            <div className="grid grid-cols-3 gap-4 mb-10">
              {cities.map((city, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-xs font-medium text-body">{city}</span>
                </div>
              ))}
            </div>
            
            <div className="pt-8 border-t border-border/50">
              <h4 className="font-serif text-xl font-bold mb-4 text-dark">Our Mission</h4>
              <p className="text-sm text-body/70 leading-relaxed italic">
                "To democratize startup funding by empowering 10,000+ founders from Tier-2 and Tier-3 cities by 2030, turning regional potential into global impact."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
