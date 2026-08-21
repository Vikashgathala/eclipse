import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Glasses, Sparkles, Sun, Eye, Info } from 'lucide-react';
import { ECLIPSE_PHASES } from '../data/eclipseData';

export const InteractiveEclipseSimulator: React.FC = () => {
  const [phaseIndex, setPhaseIndex] = useState(4); // Default to Totality
  const [isPlaying, setIsPlaying] = useState(false);
  const [solarFilterMode, setSolarFilterMode] = useState<'naked-eye' | 'solar-glasses'>('naked-eye');

  const currentPhase = ECLIPSE_PHASES[phaseIndex];

  // Auto-play loop
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setPhaseIndex((prev) => {
          if (prev >= ECLIPSE_PHASES.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Calculate moon offset based on phase
  // Phase 0: c1 (offset x -120px)
  // Phase 1: shadow bands (offset x -70px)
  // Phase 2: bailys-beads (offset x -20px)
  // Phase 3: diamond ring (offset x -8px)
  // Phase 4: totality (offset x 0px)
  // Phase 5: ring-exit (offset x +12px)
  // Phase 6: c4 (offset x +130px)
  const getMoonOffsets = () => {
    switch (phaseIndex) {
      case 0: return { x: -90, y: 0 };
      case 1: return { x: -50, y: 0 };
      case 2: return { x: -18, y: 0 };
      case 3: return { x: -8, y: 0 };
      case 4: return { x: 0, y: 0 };
      case 5: return { x: 12, y: 0 };
      case 6: return { x: 95, y: 0 };
      default: return { x: 0, y: 0 };
    }
  };

  const moonOffset = getMoonOffsets();
  const isTotality = phaseIndex === 4;
  const isDiamondRing = phaseIndex === 3 || phaseIndex === 5;
  const isBailysBeads = phaseIndex === 2;

  return (
    <section id="experience" className="py-20 md:py-28 px-6 md:px-16 max-w-[1440px] mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-[#5a3481]/50 text-[#efdbff] px-4 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-widest mb-4 border border-white/10">
          <Sparkles className="w-4 h-4 text-[#ffd700]" />
          <span>Interactive Totality Simulator</span>
        </div>
        <h2 className="font-display text-[32px] md:text-[48px] text-[#fff6df] font-bold mb-4 tracking-tight">
          Experience the Phenomenon
        </h2>
        <p className="font-body text-[16px] md:text-[18px] text-[#d0c6ab] max-w-2xl mx-auto">
          Scrub through each astronomical phase from First Contact to Total Darkness and Corona emergence.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-6 md:p-12 border border-white/20 shadow-[0_0_60px_rgba(45,0,84,0.4)] relative overflow-hidden max-w-5xl mx-auto">
        {/* Background glow depends on totality */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${
            isTotality ? 'opacity-100' : 'opacity-30'
          } atmospheric-glow`}
        />

        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 relative z-10 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="text-[14px] font-body text-[#d0c6ab]">Viewing Mode:</span>
            <div className="inline-flex rounded-xl bg-white/5 p-1 border border-white/10">
              <button
                onClick={() => setSolarFilterMode('naked-eye')}
                className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                  solarFilterMode === 'naked-eye'
                    ? 'bg-[#ffd700] text-[#221b00] shadow-[0_0_10px_rgba(255,215,0,0.3)]'
                    : 'text-[#d0c6ab] hover:text-[#fff6df]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Naked Eye / Corona</span>
              </button>
              <button
                onClick={() => setSolarFilterMode('solar-glasses')}
                className={`px-3.5 py-1.5 text-[12px] font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                  solarFilterMode === 'solar-glasses'
                    ? 'bg-[#ffd700] text-[#221b00] shadow-[0_0_10px_rgba(255,215,0,0.3)]'
                    : 'text-[#d0c6ab] hover:text-[#fff6df]'
                }`}
              >
                <Glasses className="w-3.5 h-3.5" />
                <span>ISO Solar Filter</span>
              </button>
            </div>
          </div>

          {/* Play/Pause Simulator */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-[#5a3481] hover:bg-[#6e419c] text-[#fff6df] px-4 py-2 rounded-full text-[13px] font-semibold flex items-center gap-2 border border-white/15 transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isPlaying ? 'Pause' : 'Auto Play'}</span>
            </button>
            <button
              onClick={() => {
                setIsPlaying(false);
                setPhaseIndex(0);
              }}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#d0c6ab] border border-white/10 transition-colors cursor-pointer"
              title="Reset to First Contact"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Visual Stage */}
        <div className="relative h-[320px] sm:h-[380px] md:h-[420px] rounded-2xl bg-[#090909] border border-white/10 flex items-center justify-center overflow-hidden mb-8 shadow-inner">
          {/* Starfield simulation in background */}
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              isTotality ? 'opacity-80' : 'opacity-10'
            }`}
            style={{
              backgroundImage: `radial-gradient(1px 1px at 20px 30px, #ffffff, rgba(0,0,0,0)),
                                radial-gradient(1px 1px at 80px 140px, #ffffff, rgba(0,0,0,0)),
                                radial-gradient(2px 2px at 160px 70px, #ffe16d, rgba(0,0,0,0)),
                                radial-gradient(1px 1px at 240px 220px, #ffffff, rgba(0,0,0,0)),
                                radial-gradient(2px 2px at 320px 110px, #dcb8ff, rgba(0,0,0,0)),
                                radial-gradient(1.5px 1.5px at 450px 290px, #ffffff, rgba(0,0,0,0)),
                                radial-gradient(1px 1px at 560px 90px, #ffffff, rgba(0,0,0,0))`,
              backgroundRepeat: 'repeat',
              backgroundSize: '300px 300px',
            }}
          />

          {/* Planet Jupiter / Venus indicator during Totality */}
          {isTotality && (
            <div className="absolute top-10 right-16 sm:right-28 flex flex-col items-center animate-pulse">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffe16d] shadow-[0_0_12px_#ffe16d]" />
              <span className="text-[10px] text-[#ffe16d] font-semibold mt-1 tracking-wider uppercase">Venus Visible</span>
            </div>
          )}

          {/* Solar Corona Glow Effect */}
          {isTotality && solarFilterMode === 'naked-eye' && (
            <div className="absolute w-72 h-72 rounded-full corona-pulse pointer-events-none">
              {/* Outer soft coronal streamers */}
              <div className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45)_0%,rgba(255,215,0,0.25)_40%,transparent_75%)] blur-md" />
              <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.75)_0%,rgba(233,196,0,0.4)_50%,transparent_80%)]" />
              {/* Solar Prominence Red Flares */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-500 rounded-full blur-[1px] shadow-[0_0_8px_#ef4444]" />
              <div className="absolute bottom-4 right-10 w-2.5 h-2.5 bg-rose-500 rounded-full blur-[1px] shadow-[0_0_8px_#f43f5e]" />
            </div>
          )}

          {/* Diamond Ring Burst */}
          {isDiamondRing && (
            <div
              className={`absolute w-12 h-12 rounded-full bg-white shadow-[0_0_50px_#ffffff,0_0_80px_#ffd700] z-20 animate-ping ${
                phaseIndex === 3 ? 'top-[35%] right-[32%]' : 'bottom-[35%] left-[32%]'
              }`}
            />
          )}

          {/* Baily's Beads Glitter */}
          {isBailysBeads && (
            <div className="absolute w-48 h-48 rounded-full pointer-events-none z-20 flex items-center justify-center">
              <div className="absolute -right-1 top-1/3 w-2 h-2 rounded-full bg-[#ffd700] shadow-[0_0_10px_#ffd700]" />
              <div className="absolute -right-0.5 top-1/2 w-1.5 h-1.5 rounded-full bg-[#fff6df] shadow-[0_0_8px_#fff]" />
            </div>
          )}

          {/* The Sun Disk */}
          <div
            className={`relative w-44 h-44 sm:w-52 sm:h-52 rounded-full transition-all duration-700 flex items-center justify-center ${
              solarFilterMode === 'solar-glasses'
                ? 'bg-[#ff9900] shadow-[0_0_35px_rgba(255,153,0,0.6)]'
                : isTotality
                ? 'bg-black shadow-[0_0_50px_rgba(255,255,255,0.8),0_0_100px_rgba(255,215,0,0.4)] ring-2 ring-white/60'
                : 'bg-[#fff6df] shadow-[0_0_60px_rgba(255,215,0,0.8)]'
            }`}
          >
            {/* The Moon Disk (Casting Shadow) */}
            <div
              className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#0e0e0e] transition-transform duration-500 ease-out shadow-2xl"
              style={{
                transform: `translate(${moonOffset.x}px, ${moonOffset.y}px)`,
              }}
            />
          </div>

          {/* Safe/Unsafe Banner inside viewer */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <div className="bg-[#131313]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[12px] font-body flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${currentPhase.glassesRequired ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
              <span className="text-[#fff6df] font-semibold">{currentPhase.safetyInstruction}</span>
            </div>
            <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] text-[#d0c6ab]">
              Offset: {currentPhase.timeOffsetMinutes > 0 ? `+${currentPhase.timeOffsetMinutes}m` : `${currentPhase.timeOffsetMinutes}m`}
            </div>
          </div>
        </div>

        {/* Phase Selector Scrub Bar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-[13px] font-body text-[#d0c6ab]">
            <span className="font-semibold text-[#ffe16d]">Phase {phaseIndex + 1} of {ECLIPSE_PHASES.length}</span>
            <span>{currentPhase.name}</span>
          </div>

          {/* Interactive Scrub Dots */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {ECLIPSE_PHASES.map((phase, idx) => (
              <button
                key={phase.id}
                onClick={() => {
                  setIsPlaying(false);
                  setPhaseIndex(idx);
                }}
                className={`p-3 rounded-xl text-left transition-all border cursor-pointer ${
                  phaseIndex === idx
                    ? 'bg-[#ffd700] text-[#221b00] border-[#ffd700] shadow-[0_0_15px_rgba(255,215,0,0.4)] font-bold'
                    : 'bg-white/5 hover:bg-white/10 text-[#d0c6ab] hover:text-[#fff6df] border-white/10'
                }`}
              >
                <div className="text-[11px] uppercase tracking-wider opacity-80 mb-1">Step {idx + 1}</div>
                <div className="text-[13px] font-semibold leading-tight line-clamp-1">{phase.title}</div>
              </button>
            ))}
          </div>

          {/* Current Phase In-depth Explanation Card */}
          <div className="mt-6 bg-white/5 rounded-2xl p-5 border border-white/10">
            <h4 className="font-display text-[18px] font-bold text-[#ffe16d] mb-1.5 flex items-center gap-2">
              <span>{currentPhase.title}</span>
              {isTotality && (
                <span className="text-[11px] bg-[#ffd700]/20 text-[#ffe16d] px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-[#ffd700]/30 font-semibold">
                  Peak Moment
                </span>
              )}
            </h4>
            <p className="text-[15px] font-body text-[#e5e2e1] leading-relaxed">
              {currentPhase.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
