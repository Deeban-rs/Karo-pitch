import React, { useState, useEffect } from 'react';

export const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`glass-nav ${isScrolled ? 'glass-nav-scrolled py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <a href="/" className="text-2xl font-serif font-bold tracking-tight text-dark">
            Karo<span className="text-accent">Pitch</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-body/80">
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#how-it-works" className="hover:text-accent transition-colors">How It Works</a>
            <a href="#investors" className="hover:text-accent transition-colors">Investors</a>
            <a href="#startups" className="hover:text-accent transition-colors">Startups</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-5 py-2.5 text-sm font-semibold border border-border rounded-full hover:bg-alt transition-all">
            Explore Startups
          </button>
          <button className="px-5 py-2.5 text-sm font-semibold bg-accent text-white rounded-full hover:bg-accent/90 transition-all shadow-sm">
            Apply to Pitch
          </button>
        </div>
      </div>
    </nav>
  );
};
