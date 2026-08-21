/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { InteractiveEclipseSimulator } from './components/InteractiveEclipseSimulator';
import { ScheduleSection } from './components/ScheduleSection';
import { SafetySection } from './components/SafetySection';
import { PathMapSection } from './components/PathMapSection';
import { AlertsFormSection } from './components/AlertsFormSection';
import { Footer } from './components/Footer';
import { RegisterModal } from './components/RegisterModal';
import { InfoModals } from './components/InfoModals';

export default function App() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [infoModalType, setInfoModalType] = useState<'privacy' | 'safety' | 'volunteer' | 'sponsorship' | null>(null);
  const [selectedAlertCity, setSelectedAlertCity] = useState<string>('');
  const [activeSection, setActiveSection] = useState<string>('hero');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleCitySelectFromMap = (cityName: string) => {
    setSelectedAlertCity(cityName);
    scrollToSection('alerts');
  };

  return (
    <div className="bg-[#131313] text-[#e5e2e1] min-h-screen relative overflow-x-hidden selection:bg-[#ffd700]/30 selection:text-[#fff6df]">
      {/* Deep Space & Atmospheric Glow Backdrops */}
      <div className="fixed inset-0 z-[-1] bg-[#050505] pointer-events-none" />
      <div className="fixed inset-0 z-[-1] atmospheric-glow pointer-events-none" />

      {/* Main Navbar */}
      <Navbar
        onOpenRegister={() => setIsRegisterOpen(true)}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* Hero Section */}
      <HeroSection
        onExploreExperience={() => scrollToSection('experience')}
        onExploreMap={() => scrollToSection('map')}
      />

      {/* Live Countdown Section */}
      <CountdownSection />

      {/* Interactive Totality Simulator Experience */}
      <InteractiveEclipseSimulator />

      {/* Observation Schedule */}
      <ScheduleSection />

      {/* Safety First 3-Card Section */}
      <SafetySection />

      {/* The Path of Totality Map Section */}
      <PathMapSection onSelectCityForAlerts={handleCitySelectFromMap} />

      {/* Join the Observation Alerts Form */}
      <AlertsFormSection initialLocation={selectedAlertCity} />

      {/* Footer */}
      <Footer onOpenModal={(type) => setInfoModalType(type)} />

      {/* Registration Modal */}
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />

      {/* Footer Informational Modals */}
      <InfoModals
        modalType={infoModalType}
        onClose={() => setInfoModalType(null)}
      />
    </div>
  );
}
