import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Download, Check } from 'lucide-react';
import { SCHEDULE_EVENTS } from '../data/eclipseData';

export const ScheduleSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'main' | 'stages'>('main');
  const [downloadedCal, setDownloadedCal] = useState(false);

  const handleDownloadCalendar = () => {
    // Generate an .ics calendar file
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Eclipse 2024//Witness Totality//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Total Solar Eclipse 2024 Totality Watch',
      'DESCRIPTION:Witness the Great North American Eclipse Totality. Observe coronal streamers and diamond ring effect.',
      'DTSTART:20240408T173000Z',
      'DTEND:20240408T203000Z',
      'LOCATION:North American Path of Totality',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'eclipse-2024-totality.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadedCal(true);
    setTimeout(() => setDownloadedCal(false), 3000);
  };

  return (
    <section id="schedule" className="py-20 md:py-28 px-6 md:px-16 max-w-[1440px] mx-auto">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-[#5a3481]/50 text-[#efdbff] px-4 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-widest mb-4 border border-white/10">
          <Calendar className="w-4 h-4 text-[#ffd700]" />
          <span>Timeline of Astronomical Events</span>
        </div>
        <h2 className="font-display text-[32px] md:text-[48px] text-[#fff6df] font-bold mb-4 tracking-tight">
          Observation Schedule
        </h2>
        <p className="font-body text-[16px] md:text-[18px] text-[#d0c6ab] max-w-2xl mx-auto">
          Synchronized minute-by-minute itinerary for observers, photographers, and festival attendees.
        </p>
      </div>

      <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-6 md:p-12 border border-white/15 shadow-[0_0_50px_rgba(45,0,84,0.3)]">
        {/* Header Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div>
            <h3 className="font-display text-[20px] font-bold text-[#fff6df]">
              Festival Day Protocol — April 8, 2024
            </h3>
            <p className="text-[13px] font-body text-[#d0c6ab]">Times adjusted for Central Daylight Time (CDT)</p>
          </div>
          <button
            onClick={handleDownloadCalendar}
            className="inline-flex items-center gap-2 bg-[#ffd700] hover:bg-[#ffe16d] text-[#221b00] px-5 py-2.5 rounded-full text-[13px] font-bold shadow-[0_0_15px_rgba(255,215,0,0.3)] transition-all transform active:scale-95 cursor-pointer"
          >
            {downloadedCal ? (
              <>
                <Check className="w-4 h-4" />
                <span>Calendar (.ics) Saved</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Add to Calendar (.ics)</span>
              </>
            )}
          </button>
        </div>

        {/* Timeline items */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-gradient-to-b before:from-[#ffd700] before:via-[#dcb8ff] before:to-[#5a3481]">
          {SCHEDULE_EVENTS.map((event, index) => {
            const isTotalityEvent = event.phase.includes('Totality');
            return (
              <div key={index} className="relative pl-10 group">
                {/* Timeline node */}
                <div
                  className={`absolute left-1 top-1.5 w-6 h-6 rounded-full flex items-center justify-center -translate-x-1/2 border-2 transition-all ${
                    isTotalityEvent
                      ? 'bg-[#ffd700] border-white ring-4 ring-[#ffd700]/40 shadow-[0_0_15px_#ffd700]'
                      : 'bg-[#131313] border-[#dcb8ff] group-hover:border-[#ffd700]'
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isTotalityEvent ? 'bg-[#221b00]' : 'bg-[#dcb8ff]'
                    }`}
                  />
                </div>

                <div
                  className={`p-5 rounded-2xl transition-all border ${
                    isTotalityEvent
                      ? 'bg-gradient-to-r from-[#ffd700]/15 to-transparent border-[#ffd700]/40 shadow-[0_0_25px_rgba(255,215,0,0.15)]'
                      : 'bg-white/5 hover:bg-white/10 border-white/5'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-display text-[15px] font-bold text-[#ffe16d] flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#ffd700]" />
                      {event.time}
                    </span>
                    <span className="text-[12px] font-body text-[#dcb8ff] flex items-center gap-1 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
                      <MapPin className="w-3 h-3 text-[#dcb8ff]" />
                      {event.location}
                    </span>
                  </div>
                  <h4 className="font-display text-[18px] font-bold text-[#fff6df] mb-1">
                    {event.phase}
                  </h4>
                  <p className="font-body text-[14px] text-[#d0c6ab] leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
