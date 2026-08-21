import React, { useState, useEffect } from 'react';
import { Clock, RefreshCw, Zap, Bell, CheckCircle } from 'lucide-react';

export const CountdownSection: React.FC = () => {
  // Mode: 'event-target' (matching the exact iconic countdown in the mock) or 'next-eclipse' (Aug 12, 2026)
  const [mode, setMode] = useState<'iconic' | 'next-eclipse'>('iconic');
  
  // Iconic fixed values from the mock
  const [days, setDays] = useState(42);
  const [hours, setHours] = useState(14);
  const [minutes, setMinutes] = useState(59);
  const [seconds, setSeconds] = useState(38);
  const [isReminderSet, setIsReminderSet] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (mode === 'iconic') {
        // Ticking down smoothly
        setSeconds((prevSec) => {
          if (prevSec > 0) return prevSec - 1;
          setMinutes((prevMin) => {
            if (prevMin > 0) return prevMin - 1;
            setHours((prevHr) => {
              if (prevHr > 0) return prevHr - 1;
              setDays((prevD) => Math.max(0, prevD - 1));
              return 23;
            });
            return 59;
          });
          return 59;
        });
      } else {
        // Calculate until August 12, 2026 17:45:00 UTC (Next Major Total Eclipse)
        const nextEclipseDate = new Date('2026-08-12T17:45:00Z').getTime();
        const now = Date.now();
        const diff = Math.max(0, nextEclipseDate - now);

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        setDays(d);
        setHours(h);
        setMinutes(m);
        setSeconds(s);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [mode]);

  const handleToggleMode = (newMode: 'iconic' | 'next-eclipse') => {
    setMode(newMode);
    if (newMode === 'iconic') {
      setDays(42);
      setHours(14);
      setMinutes(59);
      setSeconds(38);
    }
  };

  const handleQuickReminder = () => {
    setIsReminderSet(true);
    setTimeout(() => setIsReminderSet(false), 3500);
  };

  return (
    <section id="countdown-section" className="py-20 md:py-32 px-6 md:px-16 max-w-[1440px] mx-auto">
      <div className="glass-panel rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto shadow-[0_0_50px_rgba(45,0,84,0.4)] relative overflow-hidden border border-white/15">
        {/* Ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#5a3481]/25 rounded-full blur-[90px] pointer-events-none" />

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-8 relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#dcb8ff] animate-ping" />
            <h2 className="font-display text-[20px] md:text-[24px] text-[#dcb8ff] font-bold uppercase tracking-[0.25em]">
              Time Until Totality
            </h2>
          </div>
          <p className="text-[14px] font-body text-[#d0c6ab]/80">
            {mode === 'iconic'
              ? 'Great North American Total Solar Eclipse Synchronized Timeframe'
              : 'Live Countdown to the Next Worldwide Total Eclipse (Aug 12, 2026 - Iceland & Spain)'}
          </p>
        </div>

        {/* Countdown Digits */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 md:gap-8 relative z-10 my-4">
          {/* Days */}
          <div className="flex flex-col items-center min-w-[90px] sm:min-w-[120px]">
            <span className="font-display text-[54px] sm:text-[72px] md:text-[80px] text-[#ffe16d] text-glow font-black leading-none tracking-tight">
              {days.toString().padStart(2, '0')}
            </span>
            <span className="font-body text-[12px] md:text-[14px] text-[#d0c6ab] mt-3 uppercase tracking-widest font-semibold">
              Days
            </span>
          </div>

          <div className="font-display text-[44px] md:text-[64px] text-[#d0c6ab]/40 hidden sm:block pb-6">:</div>

          {/* Hours */}
          <div className="flex flex-col items-center min-w-[90px] sm:min-w-[120px]">
            <span className="font-display text-[54px] sm:text-[72px] md:text-[80px] text-[#ffe16d] text-glow font-black leading-none tracking-tight">
              {hours.toString().padStart(2, '0')}
            </span>
            <span className="font-body text-[12px] md:text-[14px] text-[#d0c6ab] mt-3 uppercase tracking-widest font-semibold">
              Hours
            </span>
          </div>

          <div className="font-display text-[44px] md:text-[64px] text-[#d0c6ab]/40 hidden sm:block pb-6">:</div>

          {/* Minutes */}
          <div className="flex flex-col items-center min-w-[90px] sm:min-w-[120px]">
            <span className="font-display text-[54px] sm:text-[72px] md:text-[80px] text-[#ffe16d] text-glow font-black leading-none tracking-tight">
              {minutes.toString().padStart(2, '0')}
            </span>
            <span className="font-body text-[12px] md:text-[14px] text-[#d0c6ab] mt-3 uppercase tracking-widest font-semibold">
              Minutes
            </span>
          </div>

          <div className="font-display text-[44px] md:text-[64px] text-[#d0c6ab]/40 hidden md:block pb-6">:</div>

          {/* Seconds Ticker */}
          <div className="flex flex-col items-center min-w-[90px] sm:min-w-[120px]">
            <span className="font-display text-[54px] sm:text-[72px] md:text-[80px] text-[#efdbff] text-glow-subtle font-black leading-none tracking-tight">
              {seconds.toString().padStart(2, '0')}
            </span>
            <span className="font-body text-[12px] md:text-[14px] text-[#dcb8ff] mt-3 uppercase tracking-widest font-semibold">
              Seconds
            </span>
          </div>
        </div>

        {/* Controls and Options */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-left relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-[13px] text-[#d0c6ab] font-medium">Timer Mode:</span>
            <div className="inline-flex rounded-lg bg-white/5 p-1 border border-white/10">
              <button
                onClick={() => handleToggleMode('iconic')}
                className={`px-3 py-1 text-[12px] font-semibold rounded-md transition-all cursor-pointer ${
                  mode === 'iconic'
                    ? 'bg-[#ffd700] text-[#221b00] shadow-sm'
                    : 'text-[#d0c6ab] hover:text-[#fff6df]'
                }`}
              >
                Iconic 2024 View
              </button>
              <button
                onClick={() => handleToggleMode('next-eclipse')}
                className={`px-3 py-1 text-[12px] font-semibold rounded-md transition-all cursor-pointer ${
                  mode === 'next-eclipse'
                    ? 'bg-[#ffd700] text-[#221b00] shadow-sm'
                    : 'text-[#d0c6ab] hover:text-[#fff6df]'
                }`}
              >
                Next Major Eclipse (2026)
              </button>
            </div>
          </div>

          <button
            onClick={handleQuickReminder}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#ffd700] hover:text-[#ffe16d] bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-[#ffd700]/30 transition-all cursor-pointer"
          >
            {isReminderSet ? (
              <>
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-green-300">Observation Alert Synced!</span>
              </>
            ) : (
              <>
                <Bell className="w-4 h-4" />
                <span>Sync Eclipse Alarm</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
