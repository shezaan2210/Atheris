import React from 'react';
import { ArrowUpRight } from '../icons/Icons';

export const Navbar: React.FC = () => {
  const links = ['Home', 'Voyages', 'Worlds', 'Innovation', 'Plan Launch'];

  return (
    <nav className="fixed top-4 left-0 w-full px-8 lg:px-16 z-50 flex items-center justify-between">
      <div className="w-12 h-12 liquid-glass rounded-full flex items-center justify-center font-heading italic text-2xl text-white">
        a
      </div>
      
      <div className="hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center gap-1">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">
            {link}
          </a>
        ))}
        <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1 ml-2 whitespace-nowrap">
          Claim a Spot <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      <div className="w-12 h-12 invisible"></div>
    </nav>
  );
};