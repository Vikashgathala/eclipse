import { EclipseLocation, EclipsePhase, SafetyTopic } from '../types';

export const ECLIPSE_LOCATIONS: EclipseLocation[] = [
  {
    id: 'mazatlan',
    name: 'Mazatlán',
    state: 'Sinaloa',
    country: 'Mexico',
    totalityTime: '11:07 AM MST',
    totalityDuration: '4m 17s',
    partialStart: '9:51 AM MST',
    partialEnd: '12:32 PM MST',
    historicalClearSky: 82,
    xPercent: 28,
    yPercent: 78,
    highlight: 'First point of totality landfall on mainland North America with optimal coastal clear skies.',
    lat: 23.2494,
    lng: -106.4111,
  },
  {
    id: 'dallas',
    name: 'Dallas / Fort Worth',
    state: 'Texas',
    country: 'USA',
    totalityTime: '1:40 PM CDT',
    totalityDuration: '3m 51s',
    partialStart: '12:23 PM CDT',
    partialEnd: '3:02 PM CDT',
    historicalClearSky: 60,
    xPercent: 43,
    yPercent: 68,
    highlight: 'Major metropolitan hub with world-class observatory events and public astronomy parks.',
    lat: 32.7767,
    lng: -96.7970,
  },
  {
    id: 'little-rock',
    name: 'Little Rock',
    state: 'Arkansas',
    country: 'USA',
    totalityTime: '1:51 PM CDT',
    totalityDuration: '2m 20s',
    partialStart: '12:33 PM CDT',
    partialEnd: '3:11 PM CDT',
    historicalClearSky: 56,
    xPercent: 51,
    yPercent: 64,
    highlight: 'High elevation viewing points in the Ouachita Mountains and riverfront parks.',
    lat: 34.7465,
    lng: -92.2896,
  },
  {
    id: 'indianapolis',
    name: 'Indianapolis',
    state: 'Indiana',
    country: 'USA',
    totalityTime: '3:06 PM EDT',
    totalityDuration: '3m 50s',
    partialStart: '1:50 PM EDT',
    partialEnd: '4:23 PM EDT',
    historicalClearSky: 52,
    xPercent: 61,
    yPercent: 53,
    highlight: 'Official NASA broadcast site at Indianapolis Motor Speedway with full festival access.',
    lat: 39.7684,
    lng: -86.1581,
  },
  {
    id: 'cleveland',
    name: 'Cleveland',
    state: 'Ohio',
    country: 'USA',
    totalityTime: '3:13 PM EDT',
    totalityDuration: '3m 49s',
    partialStart: '1:59 PM EDT',
    partialEnd: '4:29 PM EDT',
    historicalClearSky: 48,
    xPercent: 67,
    yPercent: 48,
    highlight: 'Total Eclipse Fest with Great Lakes Science Center and Lake Erie panoramic horizon.',
    lat: 41.4993,
    lng: -81.6944,
  },
  {
    id: 'niagara',
    name: 'Niagara Falls / Buffalo',
    state: 'New York',
    country: 'USA',
    totalityTime: '3:18 PM EDT',
    totalityDuration: '3m 45s',
    partialStart: '2:04 PM EDT',
    partialEnd: '4:32 PM EDT',
    historicalClearSky: 45,
    xPercent: 74,
    yPercent: 44,
    highlight: 'Iconic world wonder framing the dark corona above the roaring falls.',
    lat: 43.0962,
    lng: -79.0377,
  },
  {
    id: 'montreal',
    name: 'Montreal',
    state: 'Quebec',
    country: 'Canada',
    totalityTime: '3:26 PM EDT',
    totalityDuration: '1m 27s',
    partialStart: '2:14 PM EDT',
    partialEnd: '4:36 PM EDT',
    historicalClearSky: 50,
    xPercent: 81,
    yPercent: 38,
    highlight: 'First total solar eclipse over Montreal since 1932, visible from Parc Jean-Drapeau.',
    lat: 45.5017,
    lng: -73.5673,
  },
  {
    id: 'gander',
    name: 'Gander / Newfoundland',
    state: 'Newfoundland',
    country: 'Canada',
    totalityTime: '5:12 PM NDT',
    totalityDuration: '2m 13s',
    partialStart: '4:07 PM NDT',
    partialEnd: '6:14 PM NDT',
    historicalClearSky: 42,
    xPercent: 91,
    yPercent: 30,
    highlight: 'Final North American land point before the shadow sweeps out across the Atlantic Ocean.',
    lat: 48.9565,
    lng: -54.6089,
  }
];

export const ECLIPSE_PHASES: EclipsePhase[] = [
  {
    id: 'c1',
    name: 'First Contact (C1)',
    title: 'Partial Eclipse Begins',
    timeOffsetMinutes: -68,
    description: 'The edge of the Moon first touches the solar disk. The sun slowly transforms into a crescent over the next 70 minutes.',
    safetyInstruction: 'Must wear ISO 12312-2 certified eclipse glasses at all times.',
    visualEffect: 'partial',
    glassesRequired: true,
  },
  {
    id: 'shadow-bands',
    name: 'Shadow Bands & Temperature Drop',
    title: 'Atmospheric Shifts',
    timeOffsetMinutes: -5,
    description: 'Ambient temperature drops 5–15°F. Shadows sharpen drastically. Faint undulating light bands ripple across the ground.',
    safetyInstruction: 'Keep certified eclipse glasses securely in place.',
    visualEffect: 'crescent',
    glassesRequired: true,
  },
  {
    id: 'bailys-beads',
    name: "Baily's Beads",
    title: 'Lunar Topography Beams',
    timeOffsetMinutes: -1,
    description: 'Sunlight streams through lunar valleys along the Moon’s rugged limb, forming brilliant points of light like a pearl necklace.',
    safetyInstruction: 'Keep certified eclipse glasses on. Do not remove yet.',
    visualEffect: 'bailys-beads',
    glassesRequired: true,
  },
  {
    id: 'diamond-ring-1',
    name: 'The Diamond Ring Effect',
    title: 'Final Glimmer Before Totality',
    timeOffsetMinutes: -0.2,
    description: 'A single brilliant burst of solar radiance blazes along the rim while the corona starts to glow, mimicking a giant celestial ring.',
    safetyInstruction: 'Wait until the final bead vanishes before removing glasses.',
    visualEffect: 'diamond-ring',
    glassesRequired: true,
  },
  {
    id: 'totality',
    name: 'Totality (C2 to C3)',
    title: 'Total Solar Eclipse & Solar Corona',
    timeOffsetMinutes: 0,
    description: 'Day turns to twilight. Stars and planets (Jupiter, Venus) emerge. The pearly white solar corona and ruby-red solar prominences become visible to the naked eye.',
    safetyInstruction: 'SAFE to view directly with naked eyes ONLY during 100% totality.',
    visualEffect: 'totality',
    glassesRequired: false,
  },
  {
    id: 'diamond-ring-2',
    name: 'Second Diamond Ring',
    title: 'Sun Re-emerges (Third Contact)',
    timeOffsetMinutes: 3.5,
    description: 'Totality ends as the first burst of raw sunlight breaks through the opposite lunar edge.',
    safetyInstruction: 'PUT ECLIPSE GLASSES BACK ON IMMEDIATELY!',
    visualEffect: 'ring-exit',
    glassesRequired: true,
  },
  {
    id: 'c4',
    name: 'Fourth Contact (C4)',
    title: 'Partial Eclipse Concludes',
    timeOffsetMinutes: 70,
    description: 'The Moon completely departs the solar disk, restoring normal full daylight.',
    safetyInstruction: 'Eclipse complete. Normal daylight resumes.',
    visualEffect: 'full-sun',
    glassesRequired: false,
  }
];

export const SAFETY_TOPICS: SafetyTopic[] = [
  {
    id: 'iso-glasses',
    title: 'Use ISO-certified glasses',
    icon: 'visibility',
    summary: 'Only use viewing devices that meet international ISO 12312-2 safety standards.',
    details: [
      'Genuine eclipse glasses are thousands of times darker than regular sunglasses and block 99.999% of visible light plus 100% of harmful UV and IR radiation.',
      'Check the inside frame for ISO 12312-2 certification and manufacturer accreditation (e.g., American Paper Optics, Rainbow Symphony, Thousand Oaks Optical).',
      'Inspect before use: Discard immediately if lenses have pinholes, scratches, tears, or looseness from the frame.'
    ],
    doList: [
      'Look for the official ISO 12312-2 label printed on the frame',
      'Inspect lenses under a standard household lamp first (only filament should barely be visible)',
      'Supervise children closely during all phases of observation'
    ],
    dontList: [
      'NEVER use ordinary sunglasses, polarized glasses, or stacked dark shades',
      'NEVER look through optical viewfinders while wearing glasses (concentrated beams burn through filters)',
      'NEVER use damaged, creased, or punctured filters'
    ]
  },
  {
    id: 'never-direct',
    title: 'Never look directly',
    icon: 'do_not_disturb_on',
    summary: 'Looking at the sun without protection causes permanent retinal solar retinopathy.',
    details: [
      'The retina has no pain receptors. Solar retinopathy (photochemical macular damage) occurs without immediate discomfort, causing permanent blind spots.',
      'Even when the sun is 99% eclipsed, the remaining 1% sliver emits concentrated radiation capable of scorching retinal cells in a fraction of a second.',
      'Only during 100% totality (when the sun is completely covered by the Moon) is it safe to view without glasses.'
    ],
    doList: [
      'Keep your protective glasses on whenever ANY part of the bright solar disk is visible',
      'Turn your face away from the sun before removing or adjusting your solar glasses',
      'Use pinhole projection or colander projection as a safe indirect viewing alternative'
    ],
    dontList: [
      'NEVER stare at the crescent sun during partial phases',
      'NEVER assume cloud cover acts as a safe solar filter (UV penetrates clouds)',
      'NEVER use unverified online DIY films, CDs, or smoked glass'
    ]
  },
  {
    id: 'check-equipment',
    title: 'Check your equipment',
    icon: 'camera',
    summary: 'Ensure cameras, binoculars, and telescopes have front-aperture solar filters.',
    details: [
      'Optical lenses act as magnifying glasses that focus intense solar heat onto sensors or human eyes, destroying sensors in seconds or causing instant blindness.',
      'Always mount approved solar filters onto the FRONT (objective lens) of telescopes or telephoto lenses, NEVER at the eyepiece.',
      'Do not rely on software electronic viewfinders or smartphone sensors without certified solar clip-on filters.'
    ],
    doList: [
      'Secure front-element solar filters tightly with safety tape to prevent accidental slippage',
      'Use a sturdy tripod and solar finder scope rather than sighting down the optical barrel',
      'Remove telephoto front filters ONLY during totality, and replace them before third contact'
    ],
    dontList: [
      'NEVER use eyepiece-mounted solar screw-on filters (heat cracks the glass)',
      'NEVER look through unfiltered optical finderscopes',
      'NEVER point unprotected camera sensors at the partial sun during long exposures'
    ]
  }
];

export const SCHEDULE_EVENTS = [
  {
    time: '10:00 AM CDT',
    phase: 'Gates & Solar Village Open',
    description: 'Astronomer meet-and-greets, ISO filter certification checks, and telescope alignment stations.',
    location: 'Observation Lawn'
  },
  {
    time: '12:20 PM CDT',
    phase: 'First Contact (C1) Watch',
    description: 'First lunar bite appears on the solar limb. Solar live-streams broadcast on mega displays.',
    location: 'Main Stage & Fields'
  },
  {
    time: '1:15 PM CDT',
    phase: 'Atmospheric Phenomena Briefing',
    description: 'Observation of pinhole shadow crescents under tree canopies and shadow band detection screens.',
    location: 'Science Pavilion'
  },
  {
    time: '1:38 PM CDT',
    phase: 'Diamond Ring & Totality Countdown',
    description: 'Baily’s beads, temperature drop, chromatic corona revelation, 360-degree sunset colors on horizon.',
    location: 'All Viewing Sectors'
  },
  {
    time: '1:44 PM CDT',
    phase: 'Post-Totality Debrief & Astronomy Keynote',
    description: 'Astrophotography review, solar physics lecture, and commemorative certificate stampings.',
    location: 'Amphitheater'
  }
];
