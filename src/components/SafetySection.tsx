import React, { useState } from 'react';
import { Eye, AlertTriangle, Camera, ShieldCheck, Check, X as XIcon, ChevronRight, HelpCircle } from 'lucide-react';
import { SAFETY_TOPICS } from '../data/eclipseData';
import { SafetyTopic } from '../types';

interface SafetySectionProps {
  onSelectTopic?: (topic: SafetyTopic) => void;
}

export const SafetySection: React.FC<SafetySectionProps> = ({ onSelectTopic }) => {
  const [selectedTopic, setSelectedTopic] = useState<SafetyTopic | null>(null);
  const [activeTab, setActiveTab] = useState<'tips' | 'checker'>('tips');
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleCardClick = (topicId: string) => {
    const found = SAFETY_TOPICS.find((t) => t.id === topicId);
    if (found) {
      setSelectedTopic(found);
      if (onSelectTopic) onSelectTopic(found);
    }
  };

  const verifySolarFilter = (type: string) => {
    if (type === 'iso') {
      setTestResult('safe');
    } else {
      setTestResult('unsafe');
    }
  };

  return (
    <section id="safety" className="py-20 md:py-32 px-6 md:px-16 max-w-[1440px] mx-auto">
      {/* Heading */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-[#ffd700]/10 text-[#ffe16d] px-4 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-widest mb-4 border border-[#ffd700]/20">
          <ShieldCheck className="w-4 h-4" />
          <span>Eye Protection Protocols</span>
        </div>
        <h2 className="font-display text-[32px] md:text-[48px] text-[#fff6df] font-bold mb-4 tracking-tight leading-tight">
          Safety First
        </h2>
        <p className="font-body text-[16px] md:text-[18px] text-[#d0c6ab] max-w-2xl mx-auto leading-relaxed">
          Protect your vision during the partial phases of the eclipse.
        </p>
      </div>

      {/* 3 Interactive Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1: ISO Glasses */}
        <div
          id="safety-card-glasses"
          onClick={() => handleCardClick('iso-glasses')}
          className="glass-panel-interactive rounded-2xl p-8 flex flex-col items-center text-center group cursor-pointer relative overflow-hidden"
        >
          <div className="w-16 h-16 rounded-full bg-[#5a3481] flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(90,52,129,0.7)] group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(206,163,249,0.6)] transition-all">
            <Eye className="text-[#dcb8ff] w-8 h-8 group-hover:text-[#fff6df] transition-colors" />
          </div>
          <h3 className="font-display text-[20px] font-bold text-[#fff6df] mb-3 group-hover:text-[#ffe16d] transition-colors">
            Use ISO-certified glasses
          </h3>
          <p className="font-body text-[15px] md:text-[16px] text-[#d0c6ab] leading-relaxed mb-6">
            Only use viewing devices that meet international safety standards.
          </p>
          <div className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#dcb8ff] group-hover:text-[#ffe16d] transition-colors">
            <span>View ISO 12312-2 Specs</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 2: Never look directly */}
        <div
          id="safety-card-direct"
          onClick={() => handleCardClick('never-direct')}
          className="glass-panel-interactive rounded-2xl p-8 flex flex-col items-center text-center group cursor-pointer relative overflow-hidden"
        >
          <div className="w-16 h-16 rounded-full bg-[#ffd700]/20 flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(255,215,0,0.3)] border border-[#ffd700]/30 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(255,215,0,0.6)] transition-all">
            <AlertTriangle className="text-[#ffe16d] w-8 h-8 group-hover:text-[#fff6df] transition-colors" />
          </div>
          <h3 className="font-display text-[20px] font-bold text-[#fff6df] mb-3 group-hover:text-[#ffe16d] transition-colors">
            Never look directly
          </h3>
          <p className="font-body text-[15px] md:text-[16px] text-[#d0c6ab] leading-relaxed mb-6">
            Looking at the sun without protection causes permanent damage.
          </p>
          <div className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#ffe16d] group-hover:text-[#fff6df] transition-colors">
            <span>Retinal Danger Facts</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 3: Check your equipment */}
        <div
          id="safety-card-equipment"
          onClick={() => handleCardClick('check-equipment')}
          className="glass-panel-interactive rounded-2xl p-8 flex flex-col items-center text-center group cursor-pointer relative overflow-hidden"
        >
          <div className="w-16 h-16 rounded-full bg-[#5a3481] flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(90,52,129,0.7)] group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(206,163,249,0.6)] transition-all">
            <Camera className="text-[#dcb8ff] w-8 h-8 group-hover:text-[#fff6df] transition-colors" />
          </div>
          <h3 className="font-display text-[20px] font-bold text-[#fff6df] mb-3 group-hover:text-[#ffe16d] transition-colors">
            Check your equipment
          </h3>
          <p className="font-body text-[15px] md:text-[16px] text-[#d0c6ab] leading-relaxed mb-6">
            Ensure cameras and telescopes have appropriate solar filters.
          </p>
          <div className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#dcb8ff] group-hover:text-[#ffe16d] transition-colors">
            <span>Optics & Filter Guide</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Interactive Safety Verification & Deep-Dive Modal */}
      {selectedTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="glass-panel max-w-2xl w-full rounded-3xl p-6 md:p-8 relative max-h-[90vh] overflow-y-auto border border-white/20 shadow-[0_0_50px_rgba(255,215,0,0.2)]">
            <button
              onClick={() => setSelectedTopic(null)}
              className="absolute top-6 right-6 text-[#d0c6ab] hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <XIcon className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#5a3481] flex items-center justify-center text-[#dcb8ff]">
                {selectedTopic.id === 'iso-glasses' && <Eye className="w-6 h-6" />}
                {selectedTopic.id === 'never-direct' && <AlertTriangle className="w-6 h-6 text-[#ffe16d]" />}
                {selectedTopic.id === 'check-equipment' && <Camera className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-display text-[22px] font-bold text-[#fff6df]">
                  {selectedTopic.title}
                </h3>
                <p className="text-[13px] text-[#d0c6ab]">Critical Guidelines & Scientific Standards</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              {selectedTopic.details.map((detail, idx) => (
                <p key={idx} className="text-[15px] font-body text-[#e5e2e1] leading-relaxed bg-white/5 p-3.5 rounded-xl border border-white/5">
                  {detail}
                </p>
              ))}
            </div>

            {/* Dos and Don'ts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4">
                <h4 className="font-display text-[14px] font-bold text-emerald-400 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> Recommended Practice
                </h4>
                <ul className="space-y-2 text-[13px] text-emerald-200/90 font-body">
                  {selectedTopic.doList.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-950/30 border border-rose-500/30 rounded-xl p-4">
                <h4 className="font-display text-[14px] font-bold text-rose-400 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                  <XIcon className="w-4 h-4" /> Dangerous Mistakes
                </h4>
                <ul className="space-y-2 text-[13px] text-rose-200/90 font-body">
                  {selectedTopic.dontList.map((item, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-rose-400 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setSelectedTopic(null)}
                className="bg-[#ffd700] text-[#221b00] font-body text-[14px] font-bold px-6 py-2.5 rounded-full hover:bg-[#ffe16d] transition-all cursor-pointer"
              >
                Understood & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
