import React from 'react';

interface FooterProps {
  onOpenModal: (type: 'privacy' | 'safety' | 'volunteer' | 'sponsorship') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  return (
    <footer className="w-full bg-[#0e0e0e] border-t border-white/5 flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-12 gap-8 max-w-[1440px] mx-auto">
      {/* Brand */}
      <div className="font-display text-[24px] font-bold text-[#fff6df] tracking-tight">
        Eclipse '24
      </div>

      {/* Footer Navigation Links */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-8">
        <button
          onClick={() => onOpenModal('privacy')}
          className="font-body text-[12px] text-[#5e5f60] hover:text-[#ffe16d] transition-colors opacity-80 hover:opacity-100 uppercase tracking-widest font-semibold cursor-pointer"
        >
          Privacy Policy
        </button>
        <button
          onClick={() => onOpenModal('safety')}
          className="font-body text-[12px] text-[#5e5f60] hover:text-[#ffe16d] transition-colors opacity-80 hover:opacity-100 uppercase tracking-widest font-semibold cursor-pointer"
        >
          Safety Guidelines
        </button>
        <button
          onClick={() => onOpenModal('volunteer')}
          className="font-body text-[12px] text-[#5e5f60] hover:text-[#ffe16d] transition-colors opacity-80 hover:opacity-100 uppercase tracking-widest font-semibold cursor-pointer"
        >
          Volunteer
        </button>
        <button
          onClick={() => onOpenModal('sponsorship')}
          className="font-body text-[12px] text-[#5e5f60] hover:text-[#ffe16d] transition-colors opacity-80 hover:opacity-100 uppercase tracking-widest font-semibold cursor-pointer"
        >
          Sponsorship
        </button>
      </div>

      {/* Copyright */}
      <div className="font-body text-[12px] text-[#5e5f60] tracking-wider text-center md:text-right">
        © 2024 Celestial Events. Witness the Totality.
      </div>
    </footer>
  );
};
