import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, BellRing, Sparkles, ChevronDown } from 'lucide-react';
import { ECLIPSE_LOCATIONS } from '../data/eclipseData';

interface AlertsFormSectionProps {
  initialLocation?: string;
}

export const AlertsFormSection: React.FC<AlertsFormSectionProps> = ({ initialLocation }) => {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [location, setLocation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialLocation) {
      // Find matching state or name
      const match = ECLIPSE_LOCATIONS.find((l) => l.name.toLowerCase().includes(initialLocation.toLowerCase()));
      if (match) {
        setLocation(match.state.toLowerCase());
      } else {
        setLocation('tx');
      }
    }
  }, [initialLocation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!firstName.trim()) {
      setErrorMsg('Please enter your first name.');
      return;
    }
    if (!location) {
      setErrorMsg('Please select your preferred viewing location.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    // Simulate fast cloud alert registration
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  const handleReset = () => {
    setEmail('');
    setFirstName('');
    setLocation('');
    setIsSuccess(false);
    setErrorMsg('');
  };

  return (
    <section id="alerts" className="py-20 md:py-32 px-6 md:px-16 max-w-[1440px] mx-auto mb-24">
      <div className="glass-panel rounded-3xl p-8 md:p-16 max-w-3xl mx-auto relative overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(45,0,84,0.3)]">
        {/* Golden radial background glow in top right */}
        <div className="absolute -right-32 -top-32 w-64 h-64 bg-[#ffd700]/20 rounded-full blur-[100px] pointer-events-none" />

        {isSuccess ? (
          <div className="text-center py-8 space-y-6 relative z-10 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-[#ffd700]/20 text-[#ffe16d] flex items-center justify-center mx-auto border border-[#ffd700]/40 shadow-[0_0_30px_rgba(255,215,0,0.4)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-display text-[28px] md:text-[32px] text-[#fff6df] font-bold mb-2">
                Observation Alerts Activated!
              </h3>
              <p className="font-body text-[16px] text-[#d0c6ab] max-w-md mx-auto">
                Welcome aboard, <strong className="text-[#ffe16d]">{firstName}</strong>. We've registered <strong className="text-[#ffe16d]">{email}</strong> for high-priority cloud forecasts and eclipse timing alerts for <span className="capitalize">{location}</span>.
              </p>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 max-w-md mx-auto text-left text-[13px] text-[#e5e2e1] space-y-2">
              <div className="flex items-center gap-2 text-[#ffd700] font-semibold">
                <BellRing className="w-4 h-4" />
                <span>Upcoming Automated Dispatches:</span>
              </div>
              <p>• 72-Hour Weather & Satellite Cloud Model Analysis</p>
              <p>• 24-Hour Solar Activity & Corona Streamer Bulletin</p>
              <p>• T-1 Hour First Contact (C1) Live Countdown Signal</p>
            </div>

            <button
              onClick={handleReset}
              className="bg-white/10 hover:bg-white/15 text-[#fff6df] px-8 py-3 rounded-full text-[14px] font-semibold transition-all border border-white/20 cursor-pointer"
            >
              Register Another Observer
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-display text-[28px] md:text-[36px] text-[#fff6df] font-bold mb-4 text-center tracking-tight">
              Join the Observation
            </h2>
            <p className="font-body text-[15px] md:text-[16px] text-[#d0c6ab] mb-8 text-center max-w-xl mx-auto leading-relaxed">
              Sign up for critical event alerts, weather updates, and safety information leading up to the eclipse.
            </p>

            {errorMsg && (
              <div className="mb-6 p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-[14px] text-center">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {/* Email Address */}
              <div>
                <input
                  id="alert-email"
                  className="w-full bg-[#353534]/30 border-0 border-b border-white/20 focus:border-[#ffe16d] focus:ring-0 focus:outline-none text-[#fff6df] px-4 py-4 font-body text-[16px] placeholder-[#d0c6ab]/40 transition-colors rounded-t-lg"
                  placeholder="Your Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {/* First Name & Location Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  id="alert-firstname"
                  className="w-full bg-[#353534]/30 border-0 border-b border-white/20 focus:border-[#ffe16d] focus:ring-0 focus:outline-none text-[#fff6df] px-4 py-4 font-body text-[16px] placeholder-[#d0c6ab]/40 transition-colors rounded-t-lg"
                  placeholder="First Name"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />

                <div className="relative">
                  <select
                    id="alert-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-[#353534]/30 border-0 border-b border-white/20 focus:border-[#ffe16d] focus:ring-0 focus:outline-none text-[#fff6df] px-4 py-4 font-body text-[16px] transition-colors appearance-none rounded-t-lg cursor-pointer"
                    required
                  >
                    <option value="" disabled className="bg-[#1c1b1b] text-[#d0c6ab]">
                      Preferred Viewing Location
                    </option>
                    <option value="tx" className="bg-[#1c1b1b] text-[#fff6df]">Texas (Dallas / Austin / Kerrville)</option>
                    <option value="ar" className="bg-[#1c1b1b] text-[#fff6df]">Arkansas (Little Rock / Hot Springs)</option>
                    <option value="in" className="bg-[#1c1b1b] text-[#fff6df]">Indiana (Indianapolis)</option>
                    <option value="oh" className="bg-[#1c1b1b] text-[#fff6df]">Ohio (Cleveland / Akron)</option>
                    <option value="ny" className="bg-[#1c1b1b] text-[#fff6df]">New York (Buffalo / Niagara / Rochester)</option>
                    <option value="vt_me" className="bg-[#1c1b1b] text-[#fff6df]">Vermont & Maine</option>
                    <option value="canada" className="bg-[#1c1b1b] text-[#fff6df]">Canada (Montreal / Newfoundland)</option>
                    <option value="mexico" className="bg-[#1c1b1b] text-[#fff6df]">Mexico (Mazatlán / Torreón)</option>
                  </select>
                  <ChevronDown className="w-5 h-5 text-[#d0c6ab] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 text-center">
                <button
                  id="alerts-submit-btn"
                  className="w-full md:w-auto bg-[#ffd700] text-[#221b00] font-body text-[18px] px-12 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(255,215,0,0.25)] hover:shadow-[0_0_30px_rgba(255,215,0,0.45)] hover:bg-[#ffe16d] transition-all transform hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Registering...' : 'Get Alerts'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
};
