import React, { useState } from 'react';
import { MapPin, Sun, Clock, CloudSun, Compass, Info, CheckCircle } from 'lucide-react';
import { ECLIPSE_LOCATIONS } from '../data/eclipseData';
import { EclipseLocation } from '../types';

interface PathMapSectionProps {
  onSelectCityForAlerts?: (cityName: string) => void;
}

export const PathMapSection: React.FC<PathMapSectionProps> = ({ onSelectCityForAlerts }) => {
  const [selectedLocation, setSelectedLocation] = useState<EclipseLocation>(ECLIPSE_LOCATIONS[1]); // Dallas default
  const [hoveredLocation, setHoveredLocation] = useState<EclipseLocation | null>(null);

  const activeLoc = hoveredLocation || selectedLocation;

  return (
    <section id="map" className="py-20 md:py-32 px-6 md:px-16 max-w-[1440px] mx-auto relative">
      {/* Heading */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-[#5a3481]/60 text-[#efdbff] px-4 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-widest mb-4 border border-white/10">
          <Compass className="w-4 h-4 text-[#dcb8ff]" />
          <span>North American Eclipse Track</span>
        </div>
        <h2 className="font-display text-[32px] md:text-[48px] text-[#fff6df] font-bold mb-4 tracking-tight leading-tight">
          The Path of Totality
        </h2>
        <p className="font-body text-[16px] md:text-[18px] text-[#d0c6ab] max-w-2xl mx-auto leading-relaxed">
          Explore prime viewing locations across North America.
        </p>
      </div>

      {/* Map Display Frame with Interactive Overlay */}
      <div className="relative w-full h-[520px] md:h-[620px] rounded-3xl overflow-hidden glass-panel border border-white/20 shadow-[0_0_50px_rgba(45,0,84,0.3)]">
        {/* Background stylized North America Eclipse Map */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-screen transition-transform duration-700 hover:scale-102"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuB6hTdJrcG5lPhNCNskNd1jueAkcc8P--E2SVfPWCNjGR_bVJaAWRlfoSFHKsvFkfo8GJvR9cQKYKuBKrBBVqJvHKGWY4svKfxHxafl_iOKbwhFXnBmlKsJ01QJ7y_czXMfyfBXG_KZW5TCSe8cfkQZUSOsgrwlBfBw02co4BLlNYRKwe4GuLVFCgGjyOIYLRQda5Kg633dtfaP7ZDoaP2b8D3ULdlyNmMqgY4A-bqqmIIUtvhYhciwAg')`,
          }}
        />

        {/* Ambient gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-[#0e0e0e]/40 pointer-events-none" />
        <div className="absolute inset-0 atmospheric-glow pointer-events-none opacity-60" />

        {/* Interactive Location Pins on Map */}
        {ECLIPSE_LOCATIONS.map((loc) => {
          const isSelected = selectedLocation.id === loc.id;
          return (
            <div
              key={loc.id}
              style={{
                left: `${loc.xPercent}%`,
                top: `${loc.yPercent}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              onMouseEnter={() => setHoveredLocation(loc)}
              onMouseLeave={() => setHoveredLocation(null)}
              onClick={() => setSelectedLocation(loc)}
            >
              <button
                className={`relative flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isSelected ? 'scale-125' : 'hover:scale-115'
                }`}
                aria-label={`Select ${loc.name}`}
              >
                {/* Ping animation ring */}
                <span
                  className={`absolute w-8 h-8 rounded-full animate-ping opacity-60 ${
                    isSelected ? 'bg-[#ffd700]' : 'bg-[#dcb8ff]'
                  }`}
                />
                
                {/* Solid center dot */}
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shadow-lg border-2 border-[#131313] transition-colors ${
                    isSelected
                      ? 'bg-[#ffd700] text-[#221b00] ring-4 ring-[#ffd700]/40'
                      : 'bg-[#5a3481] text-[#fff6df] hover:bg-[#ffd700]'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </span>

                {/* City name tooltip on map */}
                <span
                  className={`hidden md:block absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide transition-all ${
                    isSelected
                      ? 'bg-[#ffd700] text-[#221b00] shadow-[0_0_15px_rgba(255,215,0,0.5)]'
                      : 'bg-[#131313]/80 text-[#d0c6ab] backdrop-blur-md border border-white/10'
                  }`}
                >
                  {loc.name}
                </span>
              </button>
            </div>
          );
        })}

        {/* Selected City Detail Overlay Panel (Bottom Left on Desktop, Bottom Card on Mobile) */}
        <div className="absolute bottom-4 left-4 right-4 md:right-auto md:max-w-md z-30">
          <div className="glass-panel rounded-2xl p-5 md:p-6 border border-white/20 shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="text-[11px] font-body font-semibold uppercase tracking-widest text-[#dcb8ff]">
                  {activeLoc.state}, {activeLoc.country}
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#fff6df]">
                  {activeLoc.name}
                </h3>
              </div>
              <div className="bg-[#ffd700]/20 text-[#ffe16d] px-3 py-1 rounded-full text-[12px] font-bold border border-[#ffd700]/30 shadow-[0_0_10px_rgba(255,215,0,0.2)]">
                {activeLoc.totalityDuration}
              </div>
            </div>

            <p className="text-[13px] font-body text-[#d0c6ab] mb-4 leading-relaxed line-clamp-2 md:line-clamp-none">
              {activeLoc.highlight}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-2 text-[12px] font-body mb-4 bg-white/5 p-3 rounded-xl border border-white/5">
              <div className="flex items-center gap-2 text-[#e5e2e1]">
                <Clock className="w-3.5 h-3.5 text-[#ffd700]" />
                <span>Totality: <strong className="text-[#ffe16d]">{activeLoc.totalityTime}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-[#e5e2e1]">
                <CloudSun className="w-3.5 h-3.5 text-[#dcb8ff]" />
                <span>Clear Sky: <strong className="text-[#dcb8ff]">{activeLoc.historicalClearSky}%</strong></span>
              </div>
            </div>

            {/* Actions inside card */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
              <span className="text-[11px] text-[#d0c6ab]/70">
                Coords: {activeLoc.lat.toFixed(2)}°N, {Math.abs(activeLoc.lng).toFixed(2)}°W
              </span>
              {onSelectCityForAlerts && (
                <button
                  onClick={() => onSelectCityForAlerts(activeLoc.name)}
                  className="bg-[#ffd700] hover:bg-[#ffe16d] text-[#221b00] px-4 py-1.5 rounded-full text-[12px] font-bold transition-all cursor-pointer shadow-[0_0_10px_rgba(255,215,0,0.3)]"
                >
                  Select for Alerts
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Location selector strip on top right */}
        <div className="hidden lg:flex absolute top-4 right-4 z-30 flex-col gap-1.5 max-h-[300px] overflow-y-auto pr-1">
          <span className="text-[11px] font-semibold text-[#dcb8ff] uppercase tracking-wider px-2 py-0.5">
            Path Cities ({ECLIPSE_LOCATIONS.length})
          </span>
          {ECLIPSE_LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setSelectedLocation(loc)}
              className={`px-3 py-1.5 rounded-lg text-left text-[12px] transition-all flex items-center justify-between gap-3 cursor-pointer ${
                selectedLocation.id === loc.id
                  ? 'bg-[#ffd700] text-[#221b00] font-bold shadow-[0_0_15px_rgba(255,215,0,0.3)]'
                  : 'glass-panel text-[#d0c6ab] hover:text-[#fff6df] hover:bg-white/10'
              }`}
            >
              <span>{loc.name}, {loc.state}</span>
              <span className="text-[11px] opacity-80">{loc.totalityDuration}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
