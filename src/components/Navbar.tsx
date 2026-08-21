import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenRegister: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRegister, activeSection, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'experience', label: 'Experience' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'safety', label: 'Safety' },
    { id: 'map', label: 'Map' },
  ];

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#131313]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(233,196,0,0.12)]'
          : 'bg-[#131313]/30 backdrop-blur-md border-b border-white/5 shadow-[0_0_20px_rgba(233,196,0,0.08)]'
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-16 py-4 max-w-[1440px] mx-auto">
        {/* Brand Logo */}
        <button
          onClick={(e) => handleNavClick(e, 'hero')}
          className="text-left font-display text-[24px] font-bold text-[#ffe16d] uppercase tracking-tighter hover:opacity-90 transition-opacity flex items-center gap-2 group cursor-pointer"
        >
          <span>Eclipse '24</span>
          <span className="w-2 h-2 rounded-full bg-[#ffd700] shadow-[0_0_8px_#ffd700] group-hover:scale-125 transition-transform"></span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-2 items-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`font-body text-[16px] transition-all duration-300 px-4 py-2 rounded-lg font-medium ${
                  isActive
                    ? 'text-[#fff6df] bg-white/10 shadow-[0_0_15px_rgba(255,215,0,0.15)] border border-white/15'
                    : 'text-[#d0c6ab] hover:text-[#fff6df] hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            id="nav-register-btn"
            onClick={onOpenRegister}
            className="bg-[#ffd700] text-[#221b00] font-body text-[16px] px-6 py-2.5 rounded-full font-bold shadow-[0_0_20px_rgba(255,215,0,0.35)] hover:shadow-[0_0_30px_rgba(255,215,0,0.6)] hover:bg-[#ffe16d] transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Register Now</span>
          </button>
        </div>

        {/* Mobile menu toggle button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#fff6df] p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#131313]/95 backdrop-blur-2xl border-b border-white/15 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="font-body text-[18px] text-[#e5e2e1] hover:text-[#ffe16d] py-2.5 px-3 rounded-lg hover:bg-white/5 transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegister();
              }}
              className="w-full bg-[#ffd700] text-[#221b00] font-body text-[16px] py-3 rounded-full font-bold shadow-[0_0_20px_rgba(255,215,0,0.3)] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Register Now</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
