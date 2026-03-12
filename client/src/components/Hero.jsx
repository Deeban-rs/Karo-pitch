import React from 'react'
import { ArrowRight } from 'lucide-react';

export const HeroCards = () =>{
        return (
    <div className="relative w-full h-[500px] flex items-center justify-center">
                    {/* Main White Card */}
        <div className="absolute z-20 w-[380px] bg-white p-6 rounded-2xl shadow-xl border border-border animate-fade-up [animation-delay:400ms]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-lg font-semibold">Pitch Event #04</h3>
                <span className="text-xs font-semibold px-2 py-1 bg-alt rounded text-muted">LIVE IN 2D</span>
            </div>
        <div className="space-y-4 mb-6">
        {[
            { initial: 'R S', name: 'Kathir Nilavan', company: 'IoStartUp' },
            { initial: 'S', name: 'Ajay', company: 'New.AI' },
            { initial: 'Z', name: 'Sam Tony', company: 'Sam Nuts' },
            ].map((founder, i) => (
        <div key={i} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-alt flex items-center justify-center text-[10px] font-bold text-body">
                {founder.initial}
            </div>
            <div>
                <p className="text-xs font-semibold text-dark">{founder.name}</p>
                <p className="text-[10px] text-muted">{founder.company}</p>
            </div>
        </div>
            ))}
    </div>

    <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-semibold">
            <span>Review Progress</span>
            <span className="text-accent">72% reviewed</span>
        </div>
        <div className="w-full h-1.5 bg-alt rounded-full overflow-hidden">
            <div className="h-full bg-accent w-[72%] rounded-full" />
            </div>
        </div>
    </div>

            {/* Dark Card */}
        <div className="absolute z-30 bottom-12 -right-4 w-48 bg-dark p-5 rounded-xl shadow-2xl animate-fade-up [animation-delay:600ms]">
        <p className="text-3xl font-serif text-white font-bold">50+</p>
        <p className="text-[10px] uppercase tracking-wider text-white/60 font-semibold mt-1">Investors attending</p>
        </div>

            {/* Accent Card */}
        <div className="absolute z-30 top-12 -left-4 w-48 bg-accent p-5 rounded-xl shadow-2xl animate-fade-up [animation-delay:800ms]">
        <p className="text-[10px] uppercase tracking-wider text-white/80 font-semibold mb-1">Funding Access</p>
        <p className="text-3xl font-serif text-white font-bold">₹ Crore+</p>
        </div>
    </div>
    );
};


const Hero = () => {
    return (
    <section className="pt-12 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/5 border border-accent/10 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent">Season 1 Applications Open</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8 text-dark">
            Pitch Your Startup to <span className="text-accent italic">India's Top Investors.</span>
          </h1>
          
          <p className="text-lg text-body/80 mb-10 max-w-xl leading-relaxed">
            Connecting Bharat's most resilient founders from Tier-2 and Tier-3 cities with the capital and mentorship they deserve.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-accent text-white rounded-full font-semibold hover:bg-accent/90 transition-all flex items-center gap-2 shadow-lg shadow-accent/20">
              Apply to Pitch <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 border border-border rounded-full font-semibold hover:bg-alt transition-all">
              Explore Startups
            </button>
          </div>
        </div>

        <div className="hidden lg:block relative">
          <HeroCards />
        </div>
      </div>
    </section>
    )
}

export default Hero