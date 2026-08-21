import React, { useState } from 'react';
import { X, Shield, Users, HeartHandshake, CheckCircle2 } from 'lucide-react';

interface InfoModalsProps {
  modalType: 'privacy' | 'safety' | 'volunteer' | 'sponsorship' | null;
  onClose: () => void;
}

export const InfoModals: React.FC<InfoModalsProps> = ({ modalType, onClose }) => {
  const [submittedVolunteer, setSubmittedVolunteer] = useState(false);
  const [submittedSponsor, setSubmittedSponsor] = useState(false);

  if (!modalType) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-panel max-w-2xl w-full rounded-3xl p-6 md:p-8 relative max-h-[90vh] overflow-y-auto border border-white/20 shadow-[0_0_60px_rgba(255,215,0,0.2)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#d0c6ab] hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Privacy Policy */}
        {modalType === 'privacy' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#5a3481] flex items-center justify-center text-[#dcb8ff]">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-display text-[22px] font-bold text-[#fff6df]">Privacy Policy</h3>
            </div>
            <p className="text-[14px] text-[#d0c6ab] leading-relaxed">
              At Eclipse '24, we respect your privacy. All observer notification sign-ups and location preferences are stored securely and used exclusively to deliver eclipse safety bulletins, weather cloud cover updates, and astronomical timeline alerts.
            </p>
            <div className="space-y-2 text-[13px] text-[#e5e2e1]">
              <p>• <strong>Data Storage:</strong> Email addresses and preferred viewing zones are kept strictly confidential.</p>
              <p>• <strong>No Third-Party Sharing:</strong> We do not sell or monetize personal observer telemetry.</p>
              <p>• <strong>Opt-Out:</strong> Every bulletin includes an instant one-click unsubscribe mechanism.</p>
            </div>
            <div className="pt-4 text-right">
              <button
                onClick={onClose}
                className="bg-[#ffd700] text-[#221b00] px-6 py-2 rounded-full font-bold text-[14px] cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        )}

        {/* Safety Guidelines */}
        {modalType === 'safety' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#ffd700]/20 flex items-center justify-center text-[#ffe16d]">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-display text-[22px] font-bold text-[#fff6df]">Safety & Solar Observation Protocol</h3>
            </div>
            <div className="space-y-3 text-[14px] text-[#e5e2e1] leading-relaxed">
              <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl">
                <strong className="text-rose-300 block mb-1">Standard Rule:</strong>
                Never look directly at the sun with the naked eye during any partial phase of a solar eclipse. Permanent retinal damage occurs painlessly within seconds.
              </div>
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl">
                <strong className="text-emerald-300 block mb-1">Totality Exception:</strong>
                Only during the brief window of 100% totality (when the Moon completely covers the bright face of the Sun) is it safe to remove solar glasses to view the solar corona.
              </div>
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                <strong className="text-[#ffe16d] block mb-1">ISO 12312-2 Certification:</strong>
                Always verify that your eclipse shades or handheld viewers bear the official ISO 12312-2 certification emblem and come from reputable vendors recognized by the American Astronomical Society (AAS).
              </div>
            </div>
            <div className="pt-4 text-right">
              <button
                onClick={onClose}
                className="bg-[#ffd700] text-[#221b00] px-6 py-2 rounded-full font-bold text-[14px] cursor-pointer"
              >
                Close Guidelines
              </button>
            </div>
          </div>
        )}

        {/* Volunteer */}
        {modalType === 'volunteer' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#5a3481] flex items-center justify-center text-[#dcb8ff]">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-display text-[22px] font-bold text-[#fff6df]">Volunteer at Eclipse '24 Basecamps</h3>
            </div>

            {submittedVolunteer ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-display text-[20px] font-bold text-[#fff6df]">Application Received!</h4>
                <p className="text-[14px] text-[#d0c6ab]">
                  Thank you for helping guide fellow stargazers safely during this historic totality event. Our volunteer coordinator will reach out within 48 hours.
                </p>
                <button
                  onClick={onClose}
                  className="bg-[#ffd700] text-[#221b00] px-6 py-2 rounded-full font-bold text-[14px] cursor-pointer mt-4"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmittedVolunteer(true);
                }}
                className="space-y-4"
              >
                <p className="text-[14px] text-[#d0c6ab]">
                  Join hundreds of amateur astronomers, park stewards, and science educators stationed at official viewing sites across North America.
                </p>
                <div>
                  <label className="block text-[13px] text-[#d0c6ab] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full bg-[#353534]/40 border border-white/15 rounded-xl px-4 py-2.5 text-[#fff6df] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] text-[#d0c6ab] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full bg-[#353534]/40 border border-white/15 rounded-xl px-4 py-2.5 text-[#fff6df] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] text-[#d0c6ab] mb-1">Volunteer Role Interest</label>
                  <select className="w-full bg-[#1c1b1b] border border-white/15 rounded-xl px-4 py-2.5 text-[#fff6df] text-[14px]">
                    <option value="safety">ISO Glasses Distribution & Safety Marshal</option>
                    <option value="astronomy">Telescope Station Guide & Speaker</option>
                    <option value="crowd">Basecamp Wayfinding & Logistics</option>
                    <option value="media">Photography & Live Stream Assistance</option>
                  </select>
                </div>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-full text-[14px] text-[#d0c6ab] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#ffd700] text-[#221b00] px-6 py-2 rounded-full font-bold text-[14px] hover:bg-[#ffe16d] cursor-pointer"
                  >
                    Submit Volunteer Interest
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Sponsorship */}
        {modalType === 'sponsorship' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#5a3481] flex items-center justify-center text-[#dcb8ff]">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-display text-[22px] font-bold text-[#fff6df]">Partnership & Sponsorship</h3>
            </div>

            {submittedSponsor ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#ffd700] mx-auto" />
                <h4 className="font-display text-[20px] font-bold text-[#fff6df]">Partnership Inquiry Sent</h4>
                <p className="text-[14px] text-[#d0c6ab]">
                  We will share our festival media kit, broadcast reach figures, and telescope pavilion sponsorship packages shortly.
                </p>
                <button
                  onClick={onClose}
                  className="bg-[#ffd700] text-[#221b00] px-6 py-2 rounded-full font-bold text-[14px] cursor-pointer mt-4"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmittedSponsor(true);
                }}
                className="space-y-4"
              >
                <p className="text-[14px] text-[#d0c6ab]">
                  Partner with the biggest astronomical gathering of the decade. Support free educational glasses distribution to local school districts along the totality line.
                </p>
                <div>
                  <label className="block text-[13px] text-[#d0c6ab] mb-1">Company / Organization</label>
                  <input
                    type="text"
                    required
                    placeholder="Organization Name"
                    className="w-full bg-[#353534]/40 border border-white/15 rounded-xl px-4 py-2.5 text-[#fff6df] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] text-[#d0c6ab] mb-1">Contact Email</label>
                  <input
                    type="email"
                    required
                    placeholder="partner@company.com"
                    className="w-full bg-[#353534]/40 border border-white/15 rounded-xl px-4 py-2.5 text-[#fff6df] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] text-[#d0c6ab] mb-1">Sponsorship Tier</label>
                  <select className="w-full bg-[#1c1b1b] border border-white/15 rounded-xl px-4 py-2.5 text-[#fff6df] text-[14px]">
                    <option value="glasses">Educational Glasses Sponsor (10,000+ K-12 Kits)</option>
                    <option value="pavilion">Astronomy Pavilion Title Sponsor</option>
                    <option value="livestream">Global Eclipse Broadcast Streaming Partner</option>
                  </select>
                </div>
                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-full text-[14px] text-[#d0c6ab] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#ffd700] text-[#221b00] px-6 py-2 rounded-full font-bold text-[14px] hover:bg-[#ffe16d] cursor-pointer"
                  >
                    Send Sponsor Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
