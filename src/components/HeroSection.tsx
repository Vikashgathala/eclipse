import React from 'react';
import { Calendar, Play, MapPin, Compass } from 'lucide-react';

interface HeroSectionProps {
  onExploreExperience: () => void;
  onExploreMap: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreExperience,
  onExploreMap,
}) => {
  return (
    <header
      id="hero"
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background Solar Eclipse Image */}
      <div
        className="absolute inset-0 z-[-2] bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDHhNt2EidoCaGosMX4jF6Zajlu_-g9dkkHO07nVmUsBnsVmui5R4WeORseIPNHyOA4y71jrrhf__Y3LY6oeagNM_sNEDH4vFB52l5QH4yM4q1jZuEhXKvg-lZAyO0qPDC0Wq-ZLSJ_Bc2UtjOUhY5aMeqN4KN2pWHGdbOt7jgQvJq-tE9t5MYXO6z1qgVyGQg9fVkr_O_74DlNsJa5UtOzjMi7t1wOnhikIf3xkkD4w1ZKWSmX2r3NOw')`,
          opacity: 0.72,
        }}
      />

      {/* Atmospheric dark gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#131313]/40 via-[#050505]/60 to-[#131313] z-[-1]" />
      <div className="absolute inset-0 atmospheric-glow pointer-events-none z-[-1]" />

      <div className="relative z-10 text-center px-6 md:px-16 w-full max-w-[1440px] mx-auto flex flex-col items-center">
        {/* Date Badge */}
        <div className="inline-flex items-center gap-2 bg-[#5a3481]/80 text-[#efdbff] px-5 py-1.5 rounded-full font-body text-[12px] font-semibold uppercase tracking-[0.2em] mb-6 border border-white/20 shadow-[0_0_20px_rgba(90,52,129,0.5)] backdrop-blur-md">
          <Calendar className="w-3.5 h-3.5 text-[#dcb8ff]" />
          <span>April 8, 2024</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-display text-[44px] sm:text-[60px] md:text-[80px] lg:text-[88px] text-[#fff6df] mb-6 text-glow leading-[1.08] font-black tracking-tight max-w-5xl">
          WITNESS THE <br />
          <span className="text-[#ffe16d] drop-shadow-[0_0_35px_rgba(255,215,0,0.7)]">TOTALITY</span>
        </h1>

        {/* Subtitle */}
        <p className="font-body text-[16px] sm:text-[18px] md:text-[20px] text-[#d0c6ab] max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          Witness the Great North American Eclipse in its full glory. A once-in-a-generation astronomical event.
        </p>

        {/* Quick action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            id="hero-experience-btn"
            onClick={onExploreExperience}
            className="bg-[#ffd700] text-[#221b00] font-body text-[16px] px-8 py-3.5 rounded-full font-bold shadow-[0_0_25px_rgba(255,215,0,0.35)] hover:shadow-[0_0_35px_rgba(255,215,0,0.6)] hover:bg-[#ffe16d] transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Interactive Totality Simulator</span>
          </button>

          <button
            id="hero-map-btn"
            onClick={onExploreMap}
            className="glass-panel text-[#fff6df] hover:text-[#ffe16d] font-body text-[16px] px-7 py-3.5 rounded-full font-medium transition-all hover:bg-white/10 hover:border-[#ffd700]/40 flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          >
            <MapPin className="w-4 h-4 text-[#ffd700]" />
            <span>Explore Path of Totality</span>
          </button>
        </div>

        {/* Floating Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 max-w-3xl w-full">
          <div className="glass-panel rounded-2xl py-3 px-4 text-center border-white/10">
            <span className="block text-[20px] md:text-[24px] font-display font-bold text-[#ffe16d]">4m 28s</span>
            <span className="text-[12px] font-body text-[#d0c6ab] uppercase tracking-wider">Max Totality</span>
          </div>
          <div className="glass-panel rounded-2xl py-3 px-4 text-center border-white/10">
            <span className="block text-[20px] md:text-[24px] font-display font-bold text-[#dcb8ff]">115 Miles</span>
            <span className="text-[12px] font-body text-[#d0c6ab] uppercase tracking-wider">Path Width</span>
          </div>
          <div className="glass-panel rounded-2xl py-3 px-4 text-center border-white/10">
            <span className="block text-[20px] md:text-[24px] font-display font-bold text-[#ffe16d]">31.6 Million</span>
            <span className="text-[12px] font-body text-[#d0c6ab] uppercase tracking-wider">In Path Path</span>
          </div>
          <div className="glass-panel rounded-2xl py-3 px-4 text-center border-white/10">
            <span className="block text-[20px] md:text-[24px] font-display font-bold text-[#dcb8ff]">1,500+ mph</span>
            <span className="text-[12px] font-body text-[#d0c6ab] uppercase tracking-wider">Shadow Speed</span>
          </div>
        </div>
      </div>
    </header>
  );
};
