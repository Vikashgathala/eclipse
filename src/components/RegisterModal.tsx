import React, { useState } from 'react';
import { X, Sparkles, CheckCircle, ShieldCheck, Ticket, Download, QrCode } from 'lucide-react';
import { ECLIPSE_LOCATIONS } from '../data/eclipseData';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({ isOpen, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Dallas / Fort Worth');
  const [passType, setPassType] = useState<'standard' | 'astrophotography' | 'family'>('standard');
  const [needsGlasses, setNeedsGlasses] = useState(true);
  const [registered, setRegistered] = useState(false);
  const [ticketId, setTicketId] = useState('');

  if (!isOpen) return null;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    const generatedId = `ECL24-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketId(generatedId);
    setRegistered(true);
  };

  const handlePrintBadge = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-panel max-w-xl w-full rounded-3xl p-6 md:p-8 relative max-h-[92vh] overflow-y-auto border border-white/20 shadow-[0_0_60px_rgba(255,215,0,0.25)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#d0c6ab] hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close registration"
        >
          <X className="w-6 h-6" />
        </button>

        {!registered ? (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#ffd700]/20 flex items-center justify-center text-[#ffe16d] border border-[#ffd700]/30 shadow-[0_0_15px_rgba(255,215,0,0.3)]">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-[24px] font-bold text-[#fff6df]">
                  Register for Totality '24
                </h3>
                <p className="text-[13px] font-body text-[#d0c6ab]">
                  Secure your official observer credentials & ISO glasses reserve.
                </p>
              </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-[13px] font-body text-[#d0c6ab] mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Elena Rostova"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#353534]/30 border border-white/15 rounded-xl px-4 py-3 text-[#fff6df] placeholder-[#d0c6ab]/40 focus:border-[#ffd700] focus:outline-none transition-colors text-[15px]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-body text-[#d0c6ab] mb-1 font-medium">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="elena@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#353534]/30 border border-white/15 rounded-xl px-4 py-3 text-[#fff6df] placeholder-[#d0c6ab]/40 focus:border-[#ffd700] focus:outline-none transition-colors text-[15px]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-body text-[#d0c6ab] mb-1 font-medium">Viewing Sector / Basecamp</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#1c1b1b] border border-white/15 rounded-xl px-4 py-3 text-[#fff6df] focus:border-[#ffd700] focus:outline-none transition-colors text-[15px] cursor-pointer"
                >
                  {ECLIPSE_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={`${loc.name}, ${loc.state}`}>
                      {loc.name}, {loc.state} ({loc.totalityDuration} Totality)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-body text-[#d0c6ab] mb-2 font-medium">Observer Pass Type</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPassType('standard')}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      passType === 'standard'
                        ? 'bg-[#ffd700] text-[#221b00] border-[#ffd700] font-bold shadow-md'
                        : 'bg-white/5 border-white/10 text-[#d0c6ab]'
                    }`}
                  >
                    <div className="text-[13px] leading-tight">General Public</div>
                    <div className="text-[11px] opacity-80 mt-1">Free Access</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPassType('astrophotography')}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      passType === 'astrophotography'
                        ? 'bg-[#ffd700] text-[#221b00] border-[#ffd700] font-bold shadow-md'
                        : 'bg-white/5 border-white/10 text-[#d0c6ab]'
                    }`}
                  >
                    <div className="text-[13px] leading-tight">Telescope / Astro</div>
                    <div className="text-[11px] opacity-80 mt-1">Lawn Space</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPassType('family')}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      passType === 'family'
                        ? 'bg-[#ffd700] text-[#221b00] border-[#ffd700] font-bold shadow-md'
                        : 'bg-white/5 border-white/10 text-[#d0c6ab]'
                    }`}
                  >
                    <div className="text-[13px] leading-tight">Family Pack</div>
                    <div className="text-[11px] opacity-80 mt-1">4 Glasses Kit</div>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="glasses-check"
                  checked={needsGlasses}
                  onChange={(e) => setNeedsGlasses(e.target.checked)}
                  className="w-4 h-4 rounded border-white/20 text-[#ffd700] focus:ring-0 cursor-pointer"
                />
                <label htmlFor="glasses-check" className="text-[13px] text-[#e5e2e1] cursor-pointer">
                  Reserve certified ISO 12312-2 solar viewing glasses for pickup at check-in
                </label>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-[#ffd700] hover:bg-[#ffe16d] text-[#221b00] font-body text-[16px] py-3.5 rounded-full font-bold shadow-[0_0_25px_rgba(255,215,0,0.35)] transition-all cursor-pointer transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Official Observer Credential</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Official Observer Pass Card */
          <div className="space-y-6 text-center animate-in zoom-in-95 duration-300">
            <div className="inline-flex items-center gap-2 bg-emerald-950/60 text-emerald-300 px-4 py-1.5 rounded-full text-[12px] font-semibold border border-emerald-500/30">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Observer Verified & Confirmed</span>
            </div>

            {/* Visual Pass Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#201f1f] via-[#131313] to-[#2b0052] border border-[#ffd700]/40 shadow-[0_0_40px_rgba(255,215,0,0.2)] text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffd700]/10 rounded-full blur-2xl" />
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[11px] font-bold text-[#ffe16d] tracking-widest uppercase">
                    Official Observation Credential
                  </span>
                  <h4 className="font-display text-[22px] font-bold text-[#fff6df]">
                    {fullName}
                  </h4>
                  <p className="text-[12px] text-[#d0c6ab]">{email}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#dcb8ff] uppercase tracking-wider block font-bold">Pass ID</span>
                  <span className="font-mono text-[13px] text-[#ffe16d] font-bold">{ticketId}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[12px] py-3 my-2 border-y border-white/10">
                <div>
                  <span className="text-[#d0c6ab] block text-[11px]">Location</span>
                  <span className="font-semibold text-[#fff6df]">{location}</span>
                </div>
                <div>
                  <span className="text-[#d0c6ab] block text-[11px]">Pass Category</span>
                  <span className="font-semibold text-[#ffe16d] capitalize">{passType} Pass</span>
                </div>
                <div>
                  <span className="text-[#d0c6ab] block text-[11px]">Date of Totality</span>
                  <span className="font-semibold text-[#fff6df]">April 8, 2024</span>
                </div>
                <div>
                  <span className="text-[#d0c6ab] block text-[11px]">ISO Glasses</span>
                  <span className="font-semibold text-emerald-400">{needsGlasses ? 'Reserved (1 Kit)' : 'BYO Glasses'}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5 text-[11px] text-[#dcb8ff]">
                  <ShieldCheck className="w-4 h-4 text-[#ffd700]" />
                  <span>NASA & AAS Safe Observer Protocol</span>
                </div>
                <QrCode className="w-8 h-8 text-[#fff6df]/80" />
              </div>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={handlePrintBadge}
                className="bg-[#ffd700] text-[#221b00] font-bold px-6 py-2.5 rounded-full text-[14px] flex items-center gap-2 hover:bg-[#ffe16d] transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Save / Print Credential</span>
              </button>
              <button
                onClick={onClose}
                className="bg-white/10 hover:bg-white/15 text-[#fff6df] font-semibold px-6 py-2.5 rounded-full text-[14px] transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
