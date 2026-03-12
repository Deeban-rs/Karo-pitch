import React from 'react';
import { Instagram, Linkedin, Youtube, Twitter, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-12 bg-alt border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <a href="/" className="text-xl font-serif font-bold tracking-tight text-dark">
            Karo<span className="text-accent">Pitch</span>
          </a>
          
          <div className="flex items-center gap-6 text-body/60">
            <a href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Youtube size={20} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Mail size={20} /></a>
          </div>
          
          <p className="text-sm text-muted font-medium">
            © {new Date().getFullYear()} KaroStartup. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
