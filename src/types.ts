export interface EclipseLocation {
  id: string;
  name: string;
  state: string;
  country: string;
  totalityTime: string;
  totalityDuration: string;
  partialStart: string;
  partialEnd: string;
  historicalClearSky: number; // percentage
  xPercent: number; // For map pin positioning (0-100)
  yPercent: number; // For map pin positioning (0-100)
  highlight: string;
  lat: number;
  lng: number;
}

export interface EclipsePhase {
  id: string;
  name: string;
  title: string;
  timeOffsetMinutes: number;
  description: string;
  safetyInstruction: string;
  visualEffect: 'full-sun' | 'partial' | 'crescent' | 'bailys-beads' | 'diamond-ring' | 'totality' | 'ring-exit' | 'partial-exit';
  glassesRequired: boolean;
}

export interface RegistrationData {
  id: string;
  email: string;
  firstName: string;
  location: string;
  receiveWeatherAlerts: boolean;
  receiveSafetyGuides: boolean;
  registeredAt: string;
  ticketNumber: string;
}

export interface SafetyTopic {
  id: string;
  title: string;
  icon: string;
  summary: string;
  details: string[];
  doList: string[];
  dontList: string[];
}
