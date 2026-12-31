/* =====================================================================
   Car Home — Original Clean-Room Dashboard Controller (Zero Deps)
   Inspired by lightweight aftermarket Android car home screens.
   ===================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'carHomeApp.v1';

  /* ---------- Crisp Original SVG Icons ---------- */
  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.2 8.2 0 1 1 9.5 4a6.6 6.6 0 0 0 10.5 10.5z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 8.6 3.8 3.8 0 0 0 7 18z"/></svg>',
    rain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 14h10a3.8 3.8 0 0 0 .7-7.5A5.2 5.2 0 0 0 7.5 5.3 3.5 3.5 0 0 0 7 14z"/><path d="M8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3"/></svg>',
    fog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 9h16M3 13h14M6 17h15"/></svg>',
    storm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13h10a3.8 3.8 0 0 0 .7-7.5A5.2 5.2 0 0 0 7.5 4.3 3.5 3.5 0 0 0 7 13z"/><path d="M13 13l-2.5 4.5H13L11 21.5"/></svg>',
    snow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 14h10a3.8 3.8 0 0 0 .7-7.5A5.2 5.2 0 0 0 7.5 5.3 3.5 3.5 0 0 0 7 14z"/><circle cx="9" cy="18" r="0.9" fill="currentColor"/><circle cx="12.5" cy="20" r="0.9" fill="currentColor"/><circle cx="16" cy="18" r="0.9" fill="currentColor"/></svg>',
    pump: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15"/><path d="M4 20h12"/><rect x="7.5" y="6" width="5" height="4" rx="0.5"/><path d="M15 9h1.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V8.5l-2.5-2.5"/></svg>',
    paper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6V3z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    park: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.5 16V8h3.2a2.5 2.5 0 0 1 0 5H9.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.2l5 2.8-5 2.8V9.2z" fill="currentColor" stroke="none"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
    radio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M6 8l10-4"/><circle cx="8.5" cy="14" r="2.3"/><path d="M14 12.5h4M14 15.5h4"/></svg>',
    bluetooth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7l10 10-5 4V3l5 4L7 17"/></svg>',
    apps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13l2-5.5A2 2 0 0 1 7.9 6h8.2a2 2 0 0 1 1.9 1.5L20 13"/><rect x="3" y="13" width="18" height="5" rx="2"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/></svg>',
    engine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11v5M7 9v9M7 13h2l2-3h5l2 2h2v4h-2l-2 2h-5l-2-2H7"/><path d="M10 7h6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M4.2 7l1.7 1M18.1 16l1.7 1M4.2 17l1.7-1M18.1 8l1.7-1M3 12h2M19 12h2"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L5 20l7-3.6L19 20 12 3z"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L4 19h2.8l1.6-3.4h7.2L17.2 19H20L12 3zm-2.3 10L12 8.1l2.3 4.9H9.7z"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10v10h14V10M3 10l2-6h14l2 6H3z"/><path d="M10 20v-5h4v5"/></svg>',
    diag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>',
    tpms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4.5V4.5L8 9H4z"/><path d="M16.5 8.2a5.5 5.5 0 0 1 0 7.6M19.2 5.6a9 9 0 0 1 0 12.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4.5V4.5L8 9H4z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    play: '<path d="M7 4.8v14.4L19.5 12 7 4.8z" fill="currentColor"/>',
    pause: '<rect x="6.5" y="4.5" width="4.2" height="15" rx="1" fill="currentColor"/><rect x="13.3" y="4.5" width="4.2" height="15" rx="1" fill="currentColor"/>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4.5 4.5L19 7"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
  };

  /* ---------- Car Colors & Original Vector Shapes ---------- */
  const CAR_COLORS = [
    { id: 'white',  label: 'White',  body: '#eceeef', shade: '#c7ccd0', roof: '#f7f8f8' },
    { id: 'silver', label: 'Silver', body: '#c4c9cf', shade: '#9299a2', roof: '#dfe3e7' },
    { id: 'grey',   label: 'Grey',   body: '#6e757d', shade: '#4c5259', roof: '#858d96' },
    { id: 'black',  label: 'Black',  body: '#2f3439', shade: '#1a1d20', roof: '#464d54' },
    { id: 'red',    label: 'Red',    body: '#c82b34', shade: '#8d1920', roof: '#de454e' },
    { id: 'blue',   label: 'Blue',   body: '#2c63a8', shade: '#1d4272', roof: '#447ec6' },
    { id: 'green',  label: 'Green',  body: '#5b712f', shade: '#3c4b1e', roof: '#718a3d' },
    { id: 'orange', label: 'Orange', body: '#d8782b', shade: '#9c5218', roof: '#ea9349' }
  ];

  function renderCarSvg(shape, colorId) {
    const c = CAR_COLORS.find((x) => x.id === colorId) || CAR_COLORS[1];
    if (shape === 'suv') {
      return `<svg viewBox="0 0 220 110" aria-hidden="true">
        <rect x="64" y="13" width="90" height="4" rx="2" fill="#4b5157"/>
        <rect x="76" y="16" width="5" height="6" fill="#3a3f44"/>
        <rect x="136" y="16" width="5" height="6" fill="#3a3f44"/>
        <path d="M18 68 C18 56 26 48 44 45 L62 24 C67 19 74 18 86 18 L156 18 C166 18 172 22 178 34 L190 48 C196 52 199 58 199 67 C199 74 195 78 186 78 L28 78 C21 78 18 74 18 68 Z" fill="${c.body}"/>
        <path d="M18 68 C18 74 22 78 28 78 L186 78 C194 78 199 74 199 67 L18 67 Z" fill="${c.shade}" opacity="0.55"/>
        <path d="M62 24 L158 24 C166 24 170 28 175 37 L48 42 Z" fill="${c.roof}" opacity="0.28"/>
        <path d="M65 25 L108 25 L108 45 L48 45 Z" fill="#1d252d"/>
        <path d="M114 25 L154 25 C160 25 164 28 168 45 L114 45 Z" fill="#1d252d"/>
        <path d="M18 53 L34 50 C36 50 37 54 34 56 L18 58 Z" fill="#f7f2dc"/>
        <path d="M190 48 L199 52 L199 62 L189 60 Z" fill="#d93232"/>
        <line x1="108" y1="45" x2="108" y2="75" stroke="#000" stroke-opacity="0.16" stroke-width="1.5"/>
        <rect x="26" y="75" width="166" height="4" rx="2" fill="#232629"/>
        ${wheelSvg(55, 78, 19)}${wheelSvg(159, 78, 19)}
      </svg>`;
    }
    if (shape === 'sedan') {
      return `<svg viewBox="0 0 220 110" aria-hidden="true">
        <path d="M14 70 C14 59 24 52 50 49 L80 30 C92 23 108 22 126 22 C142 22 154 27 166 44 L192 49 C202 52 206 59 206 69 C206 75 201 78 192 78 L26 78 C18 78 14 75 14 70 Z" fill="${c.body}"/>
        <path d="M14 67 L206 67 C206 74 201 78 192 78 L26 78 C18 78 14 74 14 67 Z" fill="${c.shade}" opacity="0.55"/>
        <path d="M84 31 C94 26 108 25 124 25 C139 25 149 29 159 44 L64 46 Z" fill="#1d252d"/>
        <rect x="112" y="25" width="5" height="22" fill="${c.body}"/>
        <path d="M15 56 L35 53 C38 53 38 58 34 60 L15 61 Z" fill="#f7f2dc"/>
        <path d="M192 50 L205 54 L205 62 L191 60 Z" fill="#d93232"/>
        <rect x="24" y="75" width="170" height="4" rx="2" fill="#232629"/>
        ${wheelSvg(57, 78, 17.5)}${wheelSvg(163, 78, 17.5)}
      </svg>`;
    }
    // Default: Hatchback
    return `<svg viewBox="0 0 220 110" aria-hidden="true">
      <path d="M22 69 C22 57 32 49 54 45 L78 26 C88 19 102 18 124 18 C144 18 158 22 170 36 L186 50 C193 55 196 61 196 69 C196 75 191 78 182 78 L34 78 C26 78 22 75 22 69 Z" fill="${c.body}"/>
      <path d="M22 66 L196 66 C196 74 191 78 182 78 L34 78 C26 78 22 74 22 66 Z" fill="${c.shade}" opacity="0.55"/>
      <path d="M80 28 C89 23 102 22 122 22 C139 22 151 26 161 39 L63 42 Z" fill="#1d252d"/>
      <rect x="114" y="22" width="5" height="22" fill="${c.body}"/>
      <path d="M23 55 L40 52 C43 52 43 57 38 59 L23 60 Z" fill="#f7f2dc"/>
      <path d="M181 48 L193 54 L193 62 L180 59 Z" fill="#d93232"/>
      <rect x="30" y="75" width="158" height="4" rx="2" fill="#232629"/>
      ${wheelSvg(60, 78, 18.5)}${wheelSvg(159, 78, 18.5)}
    </svg>`;
  }

  function wheelSvg(cx, cy, r) {
    return `<g transform="translate(${cx},${cy})">
      <circle r="${r}" fill="var(--tyre-rubber)"/>
      <circle r="${(r * 0.64).toFixed(1)}" fill="var(--alloy-outer)"/>
      <circle r="${(r * 0.50).toFixed(1)}" fill="var(--alloy-inner)"/>
      <path d="M0 -${(r * 0.55).toFixed(1)} L0 ${(r * 0.55).toFixed(1)} M-${(r * 0.52).toFixed(1)} -${(r * 0.16).toFixed(1)} L${(r * 0.52).toFixed(1)} ${(r * 0.16).toFixed(1)} M-${(r * 0.52).toFixed(1)} ${(r * 0.16).toFixed(1)} L${(r * 0.52).toFixed(1)} -${(r * 0.16).toFixed(1)}" stroke="var(--alloy-spoke)" stroke-width="2.4" stroke-linecap="round"/>
      <circle r="${(r * 0.19).toFixed(1)}" fill="var(--alloy-hub)"/>
    </g>`;
  }

  /* ---------- Dock Shortcut Catalog ---------- */
  const SHORTCUTS = {
    videos:    { label: 'Videos',      icon: 'video',     run: () => window.open('https://www.youtube.com', '_blank', 'noopener') },
    music:     { label: 'Music',       icon: 'music',     run: () => document.getElementById('localAudioInput').click() },
    fuellog:   { label: 'Fuel log',    icon: 'pump',      run: () => openPanel('fuel') },
    docs:      { label: 'Documents',   icon: 'paper',     run: () => openPanel('docs') },
    radio:     { label: 'Radio',       icon: 'radio',     run: () => showToast('FM radio requires hardware tuner on head unit') },
    bluetooth: { label: 'Bluetooth',   icon: 'bluetooth', run: () => showToast('Bluetooth audio ready — connect in device settings') },
    yourcar:   { label: 'Your car',    icon: 'car',       run: () => openPanel('car') },
    engine:    { label: 'Engine data', icon: 'engine',    run: () => openPanel('engine') },
    tpms:      { label: 'TREEL TPMS',  icon: 'tpms',      run: () => openPanel('tpms') },
    settings:  { label: 'Settings',    icon: 'settings',  run: () => openPanel('settings') },
    weather:   { label: 'Weather',     icon: 'sun',       run: () => openPanel('weather') },
    auto:      { label: 'Auto',        icon: 'auto',      run: () => showToast('Open Headunit / Android Auto bridge') }
  };

  /* ---------- Simulated Standard OBD-II Fault Codes ---------- */
  const FAULT_CODES = [
    {
      code: 'P0300',
      title: 'Random or multiple cylinder misfire',
      causes: 'Worn spark plugs, ignition coils, vacuum leak, or dirty fuel injectors.',
      severity: 'caution',
      advice: 'Avoid hard acceleration; have it inspected soon.'
    },
    {
      code: 'P0171',
      title: 'System too lean (Bank 1)',
      causes: 'Vacuum leak, clogged fuel filter, weak fuel pump, or dirty MAF sensor.',
      severity: 'caution',
      advice: 'Safe for short gentle trips; book a checkup.'
    },
    {
      code: 'P0420',
      title: 'Catalyst efficiency below threshold',
      causes: 'Aging catalytic converter, exhaust leak, or faulty oxygen sensor.',
      severity: 'ok',
      advice: 'Usually safe to drive, though fuel economy may drop.'
    },
    {
      code: 'P0217',
      title: 'Engine over-temperature condition',
      causes: 'Low coolant, stuck thermostat, radiator fan fault, or water pump issue.',
      severity: 'stop',
      advice: 'Pull over safely and turn off the engine right away.'
    }
  ];

  /* ---------- Weather Presets ---------- */
  const WEATHER_PRESETS = {
    clear:  { temp: 21, desc: 'Clear',        icon: 'sun',   aqi: 62, aqiLabel: 'AQI moderate', color: '#8fd14f', alert: false },
    good:   { temp: 24, desc: 'Sunny',        icon: 'sun',   aqi: 34, aqiLabel: 'AQI good',     color: '#5fc269', alert: false },
    fog:    { temp: 13, desc: 'Fog alert',    icon: 'fog',   aqi: 148, aqiLabel: 'AQI poor',    color: '#e69d3f', alert: true },
    rain:   { temp: 18, desc: 'Rain alert',   icon: 'rain',  aqi: 41, aqiLabel: 'AQI good',     color: '#5fc269', alert: true },
    storm:  { temp: 19, desc: 'Storm alert',  icon: 'storm', aqi: 55, aqiLabel: 'AQI moderate', color: '#8fd14f', alert: true },
    snow:   { temp: -1, desc: 'Snow & ice',   icon: 'snow',  aqi: 28, aqiLabel: 'AQI good',     color: '#5fc269', alert: true }
  };

  /* ---------- Playlist (built-in ambient demo + local files) ---------- */
  const DEFAULT_TRACKS = [
    { title: 'Evening Drive', sub: 'Playing in Music player', freq: 196 },
    { title: 'Night Highway', sub: 'Playing in Music player', freq: 174.61 },
    { title: 'Sunday Coast',  sub: 'Playing in Music player', freq: 220 }
  ];

  /* ---------- Default Persisted State ---------- */
  function createDefaults() {
    const in12Days = new Date(Date.now() + 12 * 86400000).toISOString().slice(0, 10);
    const in84Days = new Date(Date.now() + 84 * 86400000).toISOString().slice(0, 10);
    const in5Years = new Date(Date.now() + 1825 * 86400000).toISOString().slice(0, 10);
    return {
      mode: 'dark',                 // 'dark' | 'light'
      hasFuelLog: true,             // true = Fuel Log mode | false = Clock + distance mode
      unit: 'kmh',                  // 'kmh' | 'mph'
      speedLimit: 80,               // in km/h
      simSpeed: 0,                  // 0 = parked, >0 = driving preview
      liveGps: false,
      carShape: 'hatchback',        // 'hatchback' | 'suv' | 'sedan'
      carColor: 'silver',
      customCarPhoto: '',
      currency: '₹',
      currencyUserSelected: false,
      tankCapacityL: 42,
      fuelPct: 58,                  // 0..100
      avgMileageKmL: 15.8,
      monthSpend: 1280,
      odometerKm: 27600,
      nextServiceKm: 30000,
      lastFilledDate: new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10),
      fuelEntries: [
        { date: new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10), litres: 28.5, cost: 480, odo: 27600 },
        { date: new Date(Date.now() - 14 * 86400000).toISOString().slice(0, 10), litres: 31.0, cost: 520, odo: 27145 }
      ],
      insuranceDate: in12Days,
      documents: {
        insurance: { number: '', expiry: in12Days, photo: '' },
        puc:       { number: '', expiry: in84Days, photo: '' },
        rc:        { number: '', expiry: in5Years, photo: '' }
      },
      tripKmToday: 0,
      tripKmWeek: 0,
      tripKmTotal: 0,
      workAddress: 'Work',
      homeAddress: 'Home',
      mapSource: 'carplay',         // 'carplay' | 'google' | 'custom'
      customMapUrl: '',
      showAndroidAuto: false,
      dockSlots: ['videos', 'music', 'fuellog', 'bluetooth'],
      startupEnabled: false,        // user can toggle on & replay anytime
      welcomeVoice: 'off',          // 'off' | 'tts' | 'custom'
      welcomeDelaySec: 1,
      weatherMode: 'auto',          // 'auto' | 'androidauto' | 'live' | 'sample'
      weatherPreset: 'clear',
      tpms: {
        sourceMode: 'auto',         // 'auto' | 'android' | 'carplay' | 'sample'
        unit: 'psi',                // 'psi' | 'bar'
        lowPsi: 28,
        highPsi: 40,
        highTempC: 60,
        fl: { psi: 33, temp: 31, bat: 92 },
        fr: { psi: 33, temp: 32, bat: 90 },
        rl: { psi: 32, temp: 30, bat: 88 },
        rr: { psi: 32, temp: 31, bat: 89 }
      },
      engineSizeL: 1.0,
      setupDone: { home: false, location: false, weather: false, car: false, fuel: false }
    };
  }

  let state = loadState();
  const DEFAULT_ANDROID_APPS = [
    { name: 'Google Maps',   pkg: 'com.google.android.apps.maps', icon: 'map',      url: 'https://maps.google.com' },
    { name: 'YouTube',       pkg: 'com.google.android.youtube',   icon: 'video',    url: 'https://youtube.com' },
    { name: 'Spotify',       pkg: 'com.spotify.music',            icon: 'music',    url: 'https://open.spotify.com' },
    { name: 'Phone',         pkg: 'com.android.dialer',           icon: 'diag',     url: 'tel:' },
    { name: 'FM Radio',      pkg: 'com.android.fmradio',          icon: 'radio',    url: '' },
    { name: 'Bluetooth',     pkg: 'com.android.bluetooth',        icon: 'bluetooth', url: '' },
    { name: 'JK Tyre TREEL', pkg: 'com.treel.jktyre',             icon: 'tpms',     url: 'https://play.google.com/store/search?q=JK%20Tyre%20TREEL' },
    { name: 'Android Auto',  pkg: 'com.google.android.projection.gearhead', icon: 'auto', url: '' },
    { name: 'CarPlay / ZLink', pkg: 'com.zjinnova.zlink',         icon: 'car',      url: '' },
    { name: 'Chrome',        pkg: 'com.android.chrome',           icon: 'store',    url: 'https://www.google.com' },
    { name: 'File Manager',  pkg: 'com.android.documentsui',      icon: 'paper',    url: '' },
    { name: 'System Settings', pkg: 'com.android.settings',       icon: 'settings', url: '' }
  ];

  let activePanel = null;           // null | 'car' | 'engine' | 'fuel' | 'docs' | 'docpreview' | 'tpms' | 'weather' | 'apps' | 'settings' | 'store' | 'diag' | 'setup' | 'dockpicker'
  let activeAppsTab = 'dashboard';  // 'dashboard' | 'android'
  let androidAppQuery = '';
  let androidAppsList = null;       // Pushed by AndroidAppsBridge when wrapped natively
  let activeDocTab = 'insurance';   // 'insurance' | 'puc' | 'rc'
  let uploadingDocKey = null;       // 'insurance' | 'puc' | 'rc'
  let previewingDocKey = null;      // 'insurance' | 'puc' | 'rc'
  let mapViewMode = 'closed';       // 'closed' | 'split' | 'full'
  let mapDestKey = 'here';          // 'here' | 'work' | 'home' | 'fuel' | 'parking'
  let editingDockSlot = -1;
  let currentTrackIndex = 0;
  let localTracks = [];             // File objects / blob URLs chosen this session
  let carPlayMedia = null;          // { title, artist, source, playing } pushed by CarPlay bridge
  let isPlaying = true;
  let isMuted = false;
  let gpsSpeedKmh = null;
  let gpsWatchId = null;
  let lastGpsPos = null;
  let tripKm = 12.3;
  let tripSeconds = 25 * 60;
  let drivingTimer = null;
  let parkingTimerStart = null;
  let parkingTimerInterval = null;
  let liveWeather = null;
  let androidAutoWeather = null;  // Pushed by Android Auto / CarPlay bridge
  let tpmsBridgeData = null;      // Pushed by JK Tyre TREEL Android app / CarPlay bridge
  let tpmsUpdatedAt = null;
  let weatherUpdatedAt = null;
  let weatherTimer = null;
  let scannedFaults = [];
  let gaugeDisplayedPct = state.hasFuelLog ? state.fuelPct / 100 : 0;
  let gaugeAnimFrame = null;
  let toastTimer = null;
  let audioCtx = null;
  let synthGain = null;
  let synthOscs = [];
  const audioEl = new Audio();
  audioEl.preload = 'auto';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaults();
      const parsed = JSON.parse(raw);
      const defs = createDefaults();
      const merged = Object.assign(defs, parsed, {
        setupDone: Object.assign(defs.setupDone, parsed.setupDone || {}),
        tpms: Object.assign(defs.tpms, parsed.tpms || {}),
        documents: {
          insurance: Object.assign(defs.documents.insurance, (parsed.documents && parsed.documents.insurance) || {}),
          puc:       Object.assign(defs.documents.puc,       (parsed.documents && parsed.documents.puc)       || {}),
          rc:        Object.assign(defs.documents.rc,        (parsed.documents && parsed.documents.rc)        || {})
        }
      });
      // Keep legacy insuranceDate synced into documents.insurance.expiry
      if (parsed.insuranceDate && !(parsed.documents && parsed.documents.insurance && parsed.documents.insurance.expiry)) {
        merged.documents.insurance.expiry = parsed.insuranceDate;
      }
      // Migrate older default '$' to '₹' unless the user explicitly chose another currency
      if (!parsed.currencyUserSelected && merged.currency === '$') {
        merged.currency = '₹';
      }
      return merged;
    } catch (_) {
      return createDefaults();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast('Storage full — try removing a large custom photo');
    }
  }

  /* ---------- DOM References ---------- */
  const $ = (id) => document.getElementById(id);
  const dashboard = $('dashboard');
  const heroCard = $('heroCard');
  const gaugeCanvas = $('gaugeCanvas');
  const overlayPanel = $('overlayPanel');
  const overlayTitle = $('overlayTitle');
  const overlayBody = $('overlayBody');

  /* ---------- Helpers ---------- */
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function formatSpeed(kmh) {
    return state.unit === 'mph' ? Math.round(kmh * 0.621371) : Math.round(kmh);
  }

  function speedUnitLabel() {
    return state.unit === 'mph' ? 'mph' : 'km/h';
  }

  function formatDist(km) {
    const val = state.unit === 'mph' ? km * 0.621371 : km;
    return `${Math.round(val)} ${state.unit === 'mph' ? 'mi' : 'km'}`;
  }

  function formatDistDec(km) {
    const val = state.unit === 'mph' ? km * 0.621371 : km;
    return `${val.toFixed(1)} ${state.unit === 'mph' ? 'mi' : 'km'}`;
  }

  function formatMoney(n) {
    return `${state.currency}${Math.round(n).toLocaleString()}`;
  }

  function daysBetween(dateStr) {
    if (!dateStr) return null;
    const d = new Date(dateStr + 'T00:00:00');
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((d - today) / 86400000);
  }

  function getCurrentSpeedKmh() {
    if (state.liveGps && gpsSpeedKmh !== null) return gpsSpeedKmh;
    return Number(state.simSpeed) || 0;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  /* ---------- Dot-Matrix Concentric Gauge Renderer ---------- */
  function drawDotArcGauge(canvas, fillRatio, opts = {}) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    const cs = getComputedStyle(document.documentElement);
    const litColor = cs.getPropertyValue('--gauge-lit').trim() || '#e03e40';
    const unlitColor = cs.getPropertyValue('--gauge-unlit').trim() || '#383030';
    const labelColor = cs.getPropertyValue('--text-sub').trim() || '#a99f98';

    const cx = w * 0.5;
    const cy = h * 0.55;
    const outerR = Math.min(w * 0.45, h * 0.49);

    // 4 concentric rings of small pill dots sweeping over top (~224 deg)
    const startDeg = 158;
    const endDeg = 382;
    const spanDeg = endDeg - startDeg;
    const ringCount = 4;
    const ringStep = outerR * 0.048;
    const pillW = Math.max(2.6 * dpr, outerR * 0.028);
    const pillH = Math.max(3.6 * dpr, outerR * 0.036);
    const segments = opts.segments || 64;

    const clamped = Math.max(0, Math.min(1, fillRatio));
    const litCount = Math.round(segments * clamped);

    for (let s = 0; s < segments; s++) {
      const t = s / (segments - 1);
      const angle = ((startDeg + spanDeg * t) * Math.PI) / 180;
      const isLit = !opts.ambientOnly && s < litCount;
      ctx.fillStyle = isLit ? litColor : unlitColor;

      for (let r = 0; r < ringCount; r++) {
        const radius = outerR - r * ringStep;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle + Math.PI / 2);
        roundRect(ctx, -pillW / 2, -pillH / 2, pillW, pillH, pillW * 0.42);
        ctx.fill();
        ctx.restore();
      }
    }

    // Draw E and F anchored precisely beneath the arc endpoints
    if (!opts.ambientOnly && !opts.hideLabels) {
      const midR = outerR - ((ringCount - 1) * ringStep) / 2;
      const leftRad = (startDeg * Math.PI) / 180;
      const rightRad = (endDeg * Math.PI) / 180;
      const lx = cx + Math.cos(leftRad) * midR;
      const ly = cy + Math.sin(leftRad) * midR + outerR * 0.125;
      const rx = cx + Math.cos(rightRad) * midR;
      const ry = cy + Math.sin(rightRad) * midR + outerR * 0.125;
      const fontSize = Math.max(11 * dpr, outerR * 0.105);
      ctx.fillStyle = labelColor;
      ctx.font = `600 ${fontSize}px "Bahnschrift", "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('E', lx, ly);
      ctx.fillText('F', rx, ry);
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function animateGaugeTo(targetRatio) {
    if (gaugeAnimFrame) cancelAnimationFrame(gaugeAnimFrame);
    const start = gaugeDisplayedPct;
    const diff = targetRatio - start;
    if (Math.abs(diff) < 0.004) {
      gaugeDisplayedPct = targetRatio;
      drawDotArcGauge(gaugeCanvas, gaugeDisplayedPct, { ambientOnly: !state.hasFuelLog });
      return;
    }
    const startTime = performance.now();
    const duration = 380;
    function step(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      gaugeDisplayedPct = start + diff * eased;
      drawDotArcGauge(gaugeCanvas, gaugeDisplayedPct, { ambientOnly: !state.hasFuelLog });
      if (p < 1) {
        gaugeAnimFrame = requestAnimationFrame(step);
      } else {
        gaugeAnimFrame = null;
      }
    }
    gaugeAnimFrame = requestAnimationFrame(step);
  }

  /* ---------- UI Rendering ---------- */
  function applyTheme() {
    document.documentElement.setAttribute('data-mode', state.mode);
    const bgHex = state.mode === 'light' ? '#b8bcb3' : '#0b0909';
    $('metaThemeColor').setAttribute('content', bgHex);
    drawDotArcGauge(gaugeCanvas, gaugeDisplayedPct, { ambientOnly: !state.hasFuelLog });
  }

  function renderCarVisual() {
    const artWrap = $('carArtWrap');
    const photoEl = $('customCarPhoto');
    if (state.customCarPhoto) {
      artWrap.innerHTML = '';
      artWrap.style.display = 'none';
      artWrap.hidden = true;
      photoEl.src = state.customCarPhoto;
      photoEl.style.display = 'block';
      photoEl.hidden = false;
    } else {
      photoEl.removeAttribute('src');
      photoEl.style.display = 'none';
      photoEl.hidden = true;
      artWrap.style.display = 'flex';
      artWrap.hidden = false;
      artWrap.innerHTML = renderCarSvg(state.carShape, state.carColor);
    }
  }

  function renderHero() {
    const speedKmh = getCurrentSpeedKmh();
    const isDriving = speedKmh > 0.5;
    heroCard.classList.toggle('is-driving', isDriving);

    const speedNum = $('speedNum');
    speedNum.textContent = formatSpeed(speedKmh);
    speedNum.classList.toggle('over-limit', speedKmh > state.speedLimit);
    $('speedUnit').textContent = speedUnitLabel();
    $('driveChipText').textContent = isDriving ? (state.liveGps && gpsSpeedKmh !== null ? 'GPS' : 'Driving') : 'Parked';

    const showEF = state.hasFuelLog;

    if (showEF) {
      const litresLeft = (state.tankCapacityL * state.fuelPct) / 100;
      const rangeKm = litresLeft * state.avgMileageKmL;
      $('heroBig').textContent = formatDist(rangeKm);
      $('heroSub').textContent = 'of fuel left';
      animateGaugeTo(state.fuelPct / 100);

      if (isDriving) {
        const mins = Math.max(1, Math.round(tripSeconds / 60));
        const fuelUsed = tripKm / Math.max(1, state.avgMileageKmL);
        $('stat1Val').textContent = formatDistDec(tripKm);
        $('stat1Lbl').textContent = 'this trip';
        $('stat2Val').textContent = `${mins} min`;
        $('stat2Lbl').textContent = 'time';
        $('stat3Val').textContent = `${fuelUsed.toFixed(1)} L`;
        $('stat3Lbl').textContent = 'fuel used';
      } else {
        const toService = Math.max(0, state.nextServiceKm - state.odometerKm);
        $('stat1Val').textContent = state.avgMileageKmL.toFixed(1);
        $('stat1Lbl').textContent = 'km per litre';
        $('stat2Val').textContent = formatMoney(state.monthSpend);
        $('stat2Lbl').textContent = 'this month';
        $('stat3Val').textContent = formatDist(toService);
        $('stat3Lbl').textContent = 'to service';
      }
    } else {
      updateClockInHero();
      animateGaugeTo(0);
      $('stat1Val').textContent = formatDist(state.tripKmToday);
      $('stat1Lbl').textContent = 'today';
      $('stat2Val').textContent = formatDist(state.tripKmWeek);
      $('stat2Lbl').textContent = 'last 7 days';
      $('stat3Val').textContent = formatDist(state.tripKmTotal);
      $('stat3Lbl').textContent = 'since installed';
    }
  }

  function updateClockInHero() {
    if (state.hasFuelLog) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    $('heroBig').textContent = `${hh}:${mm}`;
    $('heroSub').textContent = now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  }

  function getActiveWeather() {
    if (androidAutoWeather && state.weatherMode !== 'sample') {
      return androidAutoWeather;
    }
    if ((state.weatherMode === 'live' || state.weatherMode === 'auto') && liveWeather) {
      return liveWeather;
    }
    const base = WEATHER_PRESETS[state.weatherPreset] || WEATHER_PRESETS.clear;
    if (state.mode === 'light' && base.aqi <= 100 && base.aqi > 50) {
      return Object.assign({}, base, { color: '#5d9418' });
    }
    return base;
  }

  function getWeatherSourceLabel() {
    if (androidAutoWeather && state.weatherMode !== 'sample') {
      return androidAutoWeather.source || 'Android Auto';
    }
    if ((state.weatherMode === 'live' || state.weatherMode === 'auto') && liveWeather) {
      return `Live GPS • Open-Meteo${weatherUpdatedAt ? ' (' + weatherUpdatedAt + ')' : ''}`;
    }
    if (state.weatherMode === 'androidauto') {
      return 'Waiting for Android Auto bridge';
    }
    return 'Offline sample preview';
  }

  function renderCenterColumn() {
    // Map card subtitle
    const sub = $('mapSubtitle');
    if (sub) {
      sub.textContent = state.mapSource === 'custom' && state.customMapUrl
        ? 'CarPlay bridge • Custom URL'
        : state.mapSource === 'carplay'
          ? (hasExternalBridge() ? 'Connected to CarPlay' : 'CarPlay • Google Maps')
          : 'Google Maps • Tap to expand';
    }

    // Android Auto button visibility
    $('androidAutoBtn').hidden = !state.showAndroidAuto;

    // AQI + Weather
    const w = getActiveWeather();
    $('aqiVal').textContent = w.aqi;
    $('aqiLabel').textContent = w.aqiLabel;
    $('aqiStripe').style.background = w.color;
    $('weatherGlyph').innerHTML = ICONS[w.icon] || ICONS.sun;
    $('weatherTemp').textContent = `${Math.round(w.temp)}°`;
    const descEl = $('weatherDesc');
    descEl.textContent = w.desc;
    descEl.classList.toggle('alert-text', !!w.alert);

    // Contextual stacked actions
    const isDriving = getCurrentSpeedKmh() > 0.5;
    const topTitle = $('actionTopTitle');
    const topSub = $('actionTopSub');
    const topIcon = $('actionTopIcon');
    const botBtn = $('actionBottomBtn');
    // Restore default 2-column layout first so actionBottomTitle/Sub/Icon always exist
    if (botBtn && botBtn.dataset.customLayout === 'docs') {
      botBtn.classList.remove('is-docs-row');
      botBtn.innerHTML = `<div class="action-copy"><span class="action-title" id="actionBottomTitle"></span><span class="action-sub" id="actionBottomSub"></span></div><span class="action-icon" id="actionBottomIcon" aria-hidden="true"></span>`;
      delete botBtn.dataset.customLayout;
    }
    const botTitle = $('actionBottomTitle');
    const botSub = $('actionBottomSub');
    const botIcon = $('actionBottomIcon');
    topSub.className = 'action-sub';
    if (botSub) botSub.className = 'action-sub';

    if (isDriving) {
      topTitle.textContent = 'Fuel station';
      topSub.textContent = 'Nearest on the map';
      topIcon.innerHTML = ICONS.pump;
      botTitle.textContent = 'Parking';
      botSub.textContent = 'Nearest on the map';
      botIcon.innerHTML = ICONS.park;
    } else if (state.hasFuelLog) {
      const filledAgo = daysBetween(state.lastFilledDate);
      const agoText = filledAgo === 0 ? 'Last filled today'
        : filledAgo === -1 ? 'Last filled yesterday'
        : filledAgo < 0 ? `Last filled ${Math.abs(filledAgo)} days ago`
        : 'Tap to record a fill-up';
      topTitle.textContent = 'Log fuel';
      topSub.textContent = agoText;
      topIcon.innerHTML = ICONS.pump;

      const docMini = (name, dateStr) => {
        const d = daysBetween(dateStr);
        let cls = '';
        let txt = 'Valid';
        if (d === null) { cls = 'unset'; txt = 'Set date'; }
        else if (d < 0) { cls = 'danger'; txt = 'Expired'; }
        else if (d <= 30) { cls = 'warn'; txt = `${d} days left`; }
        else if (d > 365) { txt = `${Math.floor(d / 365)} yr left`; }
        else { txt = `${d} days`; }
        return `<div class="doc-mini-cell"><span class="doc-mini-name">${name}</span><span class="doc-mini-status ${cls}">${txt}</span></div>`;
      };
      const insExp = (state.documents && state.documents.insurance && state.documents.insurance.expiry) || state.insuranceDate;
      const pucExp = state.documents && state.documents.puc && state.documents.puc.expiry;
      const rcExp = state.documents && state.documents.rc && state.documents.rc.expiry;
      botBtn.dataset.customLayout = 'docs';
      botBtn.classList.add('is-docs-row');
      botBtn.innerHTML = `
        <div class="docs-row-top">
          <span class="action-title">Documents</span>
          <span class="action-icon" aria-hidden="true">${ICONS.paper}</span>
        </div>
        <div class="docs-mini-grid">
          ${docMini('Insurance', insExp)}
          ${docMini('PUC', pucExp)}
          ${docMini('RC', rcExp)}
        </div>
      `;
    } else {
      topTitle.textContent = 'Parking timer';
      topSub.textContent = parkingTimerStart ? formatParkingElapsed() : 'Tap to start';
      if (parkingTimerStart) topSub.classList.add('warn-text');
      topIcon.innerHTML = ICONS.clock;
      botTitle.textContent = 'Fuel station';
      botSub.textContent = 'Nearest on the map';
      botIcon.innerHTML = ICONS.pump;
    }
  }

  function formatParkingElapsed() {
    if (!parkingTimerStart) return 'Tap to start';
    const secs = Math.floor((Date.now() - parkingTimerStart) / 1000);
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)} — tap to stop` : `${pad(m)}:${pad(s)} — tap to stop`;
  }

  function renderSideColumn() {
    // Music meta (CarPlay bridge > local files > default placeholder)
    const track = getActiveTrack();
    $('musicTitle').textContent = track.title;
    $('musicSub').textContent = track.sub;
    const cpDot = $('carplayDot');
    if (cpDot) cpDot.classList.toggle('connected', hasExternalBridge() || !!carPlayMedia);
    $('playPauseIcon').innerHTML = isPlaying ? ICONS.pause : ICONS.play;
    syncMediaSessionMeta(track);

    // Mute button
    const muteBtn = $('muteBtn');
    muteBtn.classList.toggle('is-muted', isMuted);
    muteBtn.setAttribute('aria-pressed', String(isMuted));
    $('muteIcon').innerHTML = isMuted ? ICONS.soundOff : ICONS.soundOn;
    $('muteLabel').textContent = isMuted ? 'Muted' : 'Mute';

    renderTpmsCard();

    // 6-button Quick Dock
    const dock = $('dockCard');
    dock.innerHTML = '';
    state.dockSlots.forEach((key, idx) => {
      const def = SHORTCUTS[key] || SHORTCUTS.videos;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dock-tile';
      btn.title = `${def.label} (hold to change)`;
      btn.innerHTML = `<span class="dock-tile-icon">${ICONS[def.icon]}</span><span class="dock-tile-label">${escapeHtml(def.label)}</span>`;
      attachTapOrHold(btn, () => def.run(), () => {
        editingDockSlot = idx;
        openPanel('dockpicker');
      });
      dock.appendChild(btn);
    });

    // Slot 5: Light / Dark toggle
    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'dock-tile';
    const nextLight = state.mode === 'dark';
    themeBtn.innerHTML = `<span class="dock-tile-icon">${nextLight ? ICONS.sun : ICONS.moon}</span><span class="dock-tile-label">${nextLight ? 'Light' : 'Dark'}</span>`;
    themeBtn.addEventListener('click', () => {
      state.mode = nextLight ? 'light' : 'dark';
      saveState();
      applyTheme();
      renderCenterColumn();
      renderSideColumn();
      if (activePanel === 'car') renderPanelContent('car');
      else if (activePanel === 'tpms') renderPanelContent('tpms');
    });
    dock.appendChild(themeBtn);

    // Slot 6: All apps (switches to Close when overlay open)
    const appsBtn = document.createElement('button');
    appsBtn.type = 'button';
    appsBtn.className = 'dock-tile' + (activePanel ? ' is-close' : '');
    appsBtn.innerHTML = `<span class="dock-tile-icon">${activePanel ? ICONS.close : ICONS.apps}</span><span class="dock-tile-label">${activePanel ? 'Close' : 'All apps'}</span>`;
    appsBtn.addEventListener('click', () => {
      if (activePanel) closePanel();
      else openPanel('apps');
    });
    dock.appendChild(appsBtn);
  }

  /* ---------- JK Tyre TREEL TPMS Helpers ---------- */
  function getActiveTpms() {
    if (tpmsBridgeData && state.tpms.sourceMode !== 'sample') return tpmsBridgeData;
    return {
      fl: state.tpms.fl,
      fr: state.tpms.fr,
      rl: state.tpms.rl,
      rr: state.tpms.rr,
      source: state.tpms.sourceMode === 'android' ? 'Waiting App' : state.tpms.sourceMode === 'carplay' ? 'Waiting CarPlay' : 'Sample',
      live: false
    };
  }

  function formatTpmsVal(psi) {
    if (state.tpms.unit === 'bar') return (psi * 0.0689476).toFixed(1);
    return Math.round(psi);
  }

  function tpmsStatusOf(wheel) {
    const p = Number(wheel.psi) || 0;
    const t = Number(wheel.temp) || 0;
    const light = state.mode === 'light';
    if (p <= state.tpms.lowPsi - 4 || p >= state.tpms.highPsi + 4 || t >= state.tpms.highTempC + 10) {
      return { cls: 'danger', color: light ? '#a81e23' : '#e23f42', label: 'Critical' };
    }
    if (p < state.tpms.lowPsi || p > state.tpms.highPsi || t >= state.tpms.highTempC) {
      return { cls: 'warn', color: light ? '#8c4f04' : '#e6a847', label: 'Check' };
    }
    return { cls: '', color: light ? '#1f732a' : '#5fc269', label: 'OK' };
  }

  function renderTpmsCard() {
    const data = getActiveTpms();
    const dot = $('tpmsSrcDot');
    const txt = $('tpmsSrcText');
    if (dot) dot.classList.toggle('live', !!data.live);
    if (txt) txt.textContent = data.source || 'Sample';

    [
      ['FL', 'tpmsFL', 'tyreShapeFL', data.fl],
      ['FR', 'tpmsFR', 'tyreShapeFR', data.fr],
      ['RL', 'tpmsRL', 'tyreShapeRL', data.rl],
      ['RR', 'tpmsRR', 'tyreShapeRR', data.rr]
    ].forEach(([lbl, id, rectId, w]) => {
      const el = $(id);
      const rect = $(rectId);
      if (!el || !w) return;
      const st = tpmsStatusOf(w);
      el.className = 'tpms-wheel-readout' + (st.cls ? ' ' + st.cls : '');
      const unitTxt = state.tpms.unit === 'bar' ? ' bar' : '';
      el.innerHTML = `<span class="tpms-psi">${formatTpmsVal(w.psi)}${unitTxt}</span><span class="tpms-meta">${lbl} • ${Math.round(w.temp)}°</span>`;
      if (rect) rect.setAttribute('fill', st.color);
    });
  }

  function openTreelAndroidApp() {
    try {
      if (window.TreelBridge && typeof window.TreelBridge.openTreel === 'function') {
        if (window.TreelBridge.openTreel()) {
          showToast('Opening JK Tyre TREEL app...');
          return;
        }
      }
    } catch (_) {}
    // Attempts Android intent URL for JK Tyre TREEL app, falls back to Play Store
    const isAndroid = /android/i.test(navigator.userAgent);
    if (isAndroid) {
      window.location.href = 'intent://#Intent;package=com.treel.jktyre;end';
      showToast('Opening JK Tyre TREEL app...');
    } else {
      window.open('https://play.google.com/store/search?q=JK%20Tyre%20TREEL', '_blank', 'noopener');
      showToast('Opened JK Tyre TREEL app link');
    }
  }

  async function scanTreelBle() {
    if (!('bluetooth' in navigator)) {
      showToast('Web Bluetooth not available — use TREEL Android bridge');
      return;
    }
    try {
      showToast('Scanning for BLE TPMS sensor...');
      const dev = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['battery_service']
      });
      showToast(`Found sensor: ${dev.name || 'TPMS device'}`);
    } catch (_) {
      showToast('BLE scan cancelled or unsupported on this browser');
    }
  }

  function requestTpmsFromBridge() {
    try {
      const b = window.TreelBridge || window.AndroidAutoBridge || window.CarPlayBridge;
      if (b && typeof b.getTpms === 'function') {
        const res = b.getTpms();
        if (res) {
          const parsed = typeof res === 'string' ? JSON.parse(res) : res;
          window.carHomeSetTpms(parsed);
          return true;
        }
      }
      if (b && typeof b.requestTpms === 'function') {
        b.requestTpms();
        return true;
      }
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ source: 'car-home', type: 'treel:request_tpms' }, '*');
      }
    } catch (_) {}
    return false;
  }

  function attachTapOrHold(el, onTap, onHold) {
    let holdTimer = null;
    let held = false;
    el.addEventListener('pointerdown', (e) => {
      if (e.button === 2) return;
      held = false;
      holdTimer = setTimeout(() => {
        held = true;
        onHold();
      }, 520);
    });
    const clear = () => {
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
    };
    el.addEventListener('pointerup', () => {
      clear();
      if (!held) onTap();
    });
    el.addEventListener('pointerleave', clear);
    el.addEventListener('pointercancel', clear);
    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      clear();
      onHold();
    });
  }

  function renderAll() {
    applyTheme();
    renderCarVisual();
    renderHero();
    renderCenterColumn();
    renderSideColumn();
  }

  /* ---------- Overlay Panels ---------- */
  function openPanel(name) {
    activePanel = name;
    dashboard.setAttribute('data-panel-open', 'true');
    overlayPanel.hidden = false;
    renderPanelContent(name);
    renderSideColumn();
  }

  function closePanel() {
    activePanel = null;
    dashboard.setAttribute('data-panel-open', 'false');
    overlayPanel.hidden = true;
    renderSideColumn();
    drawDotArcGauge(gaugeCanvas, gaugeDisplayedPct, { ambientOnly: !state.hasFuelLog });
  }

  function getAndroidApps() {
    if (Array.isArray(androidAppsList) && androidAppsList.length) {
      return { apps: androidAppsList, isNative: true };
    }
    try {
      const b = window.AndroidAppsBridge;
      if (b && typeof b.listApps === 'function') {
        const res = b.listApps();
        const parsed = typeof res === 'string' ? JSON.parse(res) : res;
        if (Array.isArray(parsed) && parsed.length) {
          androidAppsList = parsed;
          return { apps: parsed, isNative: true };
        }
      }
    } catch (_) {}
    return { apps: DEFAULT_ANDROID_APPS, isNative: false };
  }

  function launchAndroidApp(app) {
    try {
      const b = window.AndroidAppsBridge;
      if (b && typeof b.launchApp === 'function' && app.pkg) {
        b.launchApp(app.pkg);
        showToast(`Opening ${app.name}...`);
        return;
      }
      if (window.parent && window.parent !== window && app.pkg) {
        window.parent.postMessage({ source: 'car-home', type: 'android:launch_app', pkg: app.pkg, name: app.name }, '*');
      }
    } catch (_) {}

    const isAndroid = /android/i.test(navigator.userAgent);
    if (isAndroid && app.pkg) {
      window.location.href = `intent://#Intent;package=${encodeURIComponent(app.pkg)};end`;
      showToast(`Opening ${app.name}...`);
    } else if (app.url) {
      window.open(app.url, '_blank', 'noopener');
      showToast(`Opened ${app.name}`);
    } else {
      showToast(`${app.name} requires Android head unit launcher`);
    }
  }

  function renderPanelContent(name) {
    overlayBody.scrollTop = 0;
    if (name === 'car') {
      overlayTitle.textContent = 'Your car';
      const shapes = [
        { id: 'hatchback', name: 'Hatchback' },
        { id: 'suv', name: 'SUV' },
        { id: 'sedan', name: 'Sedan' }
      ];
      overlayBody.innerHTML = `
        <div class="car-shapes-grid">
          ${shapes.map((s) => `
            <button class="car-shape-btn ${state.carShape === s.id && !state.customCarPhoto ? 'active' : ''}" data-shape="${s.id}" type="button">
              <div class="car-shape-preview">${renderCarSvg(s.id, state.carColor)}</div>
              <span class="car-shape-name">${s.name}</span>
            </button>
          `).join('')}
        </div>
        <div class="car-colors-row">
          ${CAR_COLORS.map((c) => `
            <button class="swatch-btn ${state.carColor === c.id ? 'active' : ''}" data-color="${c.id}" type="button">
              <span class="swatch-circle" style="background:${c.body}"></span>
              <span class="swatch-label">${c.label}</span>
            </button>
          `).join('')}
        </div>
        <button class="panel-row" id="pickCarPhotoBtn" type="button">
          <div class="panel-row-copy">
            <span class="panel-row-title">Use your own picture</span>
            <span class="panel-row-sub">A picture with a plain background works best — it is removed automatically</span>
          </div>
          <span class="action-icon">${ICONS.upload}</span>
        </button>
        ${state.customCarPhoto ? `
          <div class="panel-row">
            <div class="panel-row-copy">
              <span class="panel-row-title">Custom picture active</span>
              <span class="panel-row-sub">Stored only on this device</span>
            </div>
            <button class="panel-btn-pill danger" id="removeCarPhotoBtn" type="button">Remove</button>
          </div>
        ` : ''}
      `;
      overlayBody.querySelectorAll('[data-shape]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.carShape = btn.dataset.shape;
          state.customCarPhoto = '';
          state.setupDone.car = true;
          saveState();
          renderCarVisual();
          renderPanelContent('car');
        });
      });
      overlayBody.querySelectorAll('[data-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.carColor = btn.dataset.color;
          state.customCarPhoto = '';
          state.setupDone.car = true;
          saveState();
          renderCarVisual();
          renderPanelContent('car');
        });
      });
      $('pickCarPhotoBtn').addEventListener('click', () => $('carPhotoInput').click());
      const rmBtn = $('removeCarPhotoBtn');
      if (rmBtn) {
        rmBtn.addEventListener('click', () => {
          state.customCarPhoto = '';
          saveState();
          renderCarVisual();
          renderPanelContent('car');
        });
      }
      return;
    }

    if (name === 'engine') {
      overlayTitle.textContent = 'Engine data';
      const spd = getCurrentSpeedKmh();
      const rpm = spd > 0 ? Math.round(950 + spd * 24) : 780;
      const coolant = spd > 70 ? 96 : 88;
      const voltage = spd > 0 ? 14.1 : 12.6;
      const load = spd > 0 ? Math.min(100, Math.round(28 + spd * 1.15)) : 18;
      const lph = spd > 0 ? (0.8 + (spd / 100) * 5.2 * (state.engineSizeL / 1.2)).toFixed(1) : (0.6 * state.engineSizeL).toFixed(1);

      overlayBody.innerHTML = `
        <div class="panel-status-bar">
          <span>Simulated OBD-II readings (connect ELM327 in native Android builds)</span>
          <span class="panel-row-action">${spd > 0 ? 'Driving' : 'Idle'}</span>
        </div>
        <div class="engine-grid">
          <div class="engine-cell">
            <span class="engine-val ${coolant >= 105 ? 'is-danger' : ''}">${coolant}°</span>
            <span class="engine-lbl">Engine temperature</span>
          </div>
          <div class="engine-cell">
            <span class="engine-val ${voltage < 12.0 ? 'is-warn' : ''}">${voltage.toFixed(1)} V</span>
            <span class="engine-lbl">Battery</span>
          </div>
          <div class="engine-cell">
            <span class="engine-val">${rpm} rpm</span>
            <span class="engine-lbl">Engine speed</span>
          </div>
          <div class="engine-cell">
            <span class="engine-val">${load}%</span>
            <span class="engine-lbl">Engine load</span>
          </div>
          <div class="engine-cell">
            <span class="engine-val">${lph} L/h</span>
            <span class="engine-lbl">Fuel use</span>
          </div>
          <div class="engine-cell">
            <span class="engine-val">${formatSpeed(spd)} ${speedUnitLabel()}</span>
            <span class="engine-lbl">Speed</span>
          </div>
        </div>
        <button class="panel-row" id="checkFaultsBtn" type="button">
          <div class="panel-row-copy">
            <span class="panel-row-title">Fault codes</span>
            <span class="panel-row-sub">${scannedFaults.length ? `${scannedFaults.length} simulated code(s) found — tap to clear` : 'The car reports no faults'}</span>
          </div>
          <span class="panel-row-action">${scannedFaults.length ? 'Clear' : 'Check'}</span>
        </button>
        ${scannedFaults.map((f) => `
          <div class="fault-item">
            <div class="fault-code-head">
              <span>${f.code} — ${escapeHtml(f.title)}</span>
              <span class="fault-badge ${f.severity}">${f.severity === 'stop' ? 'Stop' : f.severity === 'caution' ? 'Check soon' : 'OK to drive'}</span>
            </div>
            <div class="panel-row-sub"><strong>Common causes:</strong> ${escapeHtml(f.causes)}</div>
            <div class="panel-row-sub">${escapeHtml(f.advice)}</div>
          </div>
        `).join('')}
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">Engine size</span>
            <span class="panel-row-sub">Used to estimate fuel use of a petrol engine</span>
          </div>
          <select id="engineSizeSelect" class="inline-select">
            ${[0.8, 1.0, 1.2, 1.5, 1.8, 2.0, 2.5].map((s) => `<option value="${s}" ${Number(state.engineSizeL) === s ? 'selected' : ''}>${s.toFixed(1)} litres</option>`).join('')}
          </select>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">Simulate driving speed</span>
            <span class="panel-row-sub">Slide above 0 to watch the car slide away and speedometer appear</span>
          </div>
          <div class="inline-range-wrap">
            <input type="range" id="engineSpeedSlider" min="0" max="140" value="${Math.round(state.simSpeed)}" />
            <span class="inline-range-val" id="engineSpeedVal">${formatSpeed(state.simSpeed)} ${speedUnitLabel()}</span>
          </div>
        </div>
      `;
      $('checkFaultsBtn').addEventListener('click', () => {
        if (scannedFaults.length) {
          scannedFaults = [];
          showToast('Fault preview cleared');
        } else {
          scannedFaults = [FAULT_CODES[Math.floor(Math.random() * FAULT_CODES.length)]];
          showToast(`Sample fault code: ${scannedFaults[0].code}`);
        }
        renderPanelContent('engine');
      });
      $('engineSizeSelect').addEventListener('change', (e) => {
        state.engineSizeL = Number(e.target.value);
        saveState();
        renderPanelContent('engine');
      });
      $('engineSpeedSlider').addEventListener('input', (e) => {
        state.simSpeed = Number(e.target.value);
        $('engineSpeedVal').textContent = `${formatSpeed(state.simSpeed)} ${speedUnitLabel()}`;
        renderHero();
        renderCenterColumn();
        saveState();
      });
      return;
    }

    if (name === 'fuel') {
      overlayTitle.textContent = 'Fuel log';
      overlayBody.innerHTML = `
        <div class="form-grid">
          <div class="field">
            <label for="fuelPctInput">Current tank level (${Math.round(state.fuelPct)}%)</label>
            <input type="range" id="fuelPctInput" min="2" max="100" value="${Math.round(state.fuelPct)}" />
          </div>
          <div class="field">
            <label for="mileageInput">Mileage (km per litre)</label>
            <input type="number" id="mileageInput" step="0.1" min="1" value="${state.avgMileageKmL}" />
          </div>
          <div class="field">
            <label for="logLitres">Fill-up litres</label>
            <input type="number" id="logLitres" step="0.1" min="1" placeholder="e.g. 28.5" />
          </div>
          <div class="field">
            <label for="logCost">Cost (${state.currency})</label>
            <input type="number" id="logCost" step="1" min="1" placeholder="e.g. 480" />
          </div>
          <div class="field">
            <label for="logOdo">Odometer (km)</label>
            <input type="number" id="logOdo" value="${state.odometerKm}" />
          </div>
          <div class="field">
            <label for="insuranceDateInput">Insurance expiry date</label>
            <input type="date" id="insuranceDateInput" value="${state.insuranceDate || ''}" />
          </div>
          <div class="field field-full" style="flex-direction:row; justify-content:flex-end; gap:10px;">
            <button class="panel-btn-pill primary" id="saveFuelFillBtn" type="button">Record fill-up</button>
          </div>
        </div>
        <div class="panel-status-bar">
          <span>Recent fill-ups</span>
          <span>This month: ${formatMoney(state.monthSpend)}</span>
        </div>
        ${state.fuelEntries.slice(0, 6).map((en) => `
          <div class="panel-row">
            <div class="panel-row-copy">
              <span class="panel-row-title">${en.litres} L • ${formatMoney(en.cost)}</span>
              <span class="panel-row-sub">${escapeHtml(en.date)} • ${Number(en.odo).toLocaleString()} km</span>
            </div>
          </div>
        `).join('')}
      `;
      $('fuelPctInput').addEventListener('input', (e) => {
        state.fuelPct = Number(e.target.value);
        e.target.previousElementSibling.textContent = `Current tank level (${Math.round(state.fuelPct)}%)`;
        renderHero();
        saveState();
      });
      $('mileageInput').addEventListener('change', (e) => {
        const v = parseFloat(e.target.value);
        if (v > 0) { state.avgMileageKmL = v; saveState(); renderHero(); }
      });
      $('insuranceDateInput').addEventListener('change', (e) => {
        state.insuranceDate = e.target.value;
        if (state.documents && state.documents.insurance) {
          state.documents.insurance.expiry = e.target.value;
        }
        saveState();
        renderCenterColumn();
      });
      $('saveFuelFillBtn').addEventListener('click', () => {
        const litres = parseFloat($('logLitres').value) || 0;
        const cost = parseFloat($('logCost').value) || 0;
        const odo = parseFloat($('logOdo').value) || state.odometerKm;
        if (litres <= 0 || cost <= 0) {
          showToast('Enter litres and cost to record a fill-up');
          return;
        }
        const todayStr = new Date().toISOString().slice(0, 10);
        const prevOdo = state.fuelEntries[0] ? state.fuelEntries[0].odo : state.odometerKm;
        if (odo > prevOdo && litres > 0) {
          state.avgMileageKmL = Math.max(2, Number(((odo - prevOdo) / litres).toFixed(1)));
        }
        state.fuelEntries.unshift({ date: todayStr, litres, cost, odo });
        state.lastFilledDate = todayStr;
        state.odometerKm = Math.max(state.odometerKm, odo);
        state.monthSpend += cost;
        state.fuelPct = Math.min(100, Math.max(state.fuelPct, Math.round((litres / state.tankCapacityL) * 100)));
        state.setupDone.fuel = true;
        saveState();
        renderAll();
        renderPanelContent('fuel');
        showToast('Fill-up saved');
      });
      return;
    }

    if (name === 'docs') {
      overlayTitle.textContent = 'Documents';
      const metaList = [
        { key: 'insurance', tab: 'Insurance', title: 'Motor Insurance', sub: 'Keep your active policy handy for roadside checks', numLabel: 'Policy number', numPh: 'e.g. POL-98765432', dateLabel: 'Expiry date' },
        { key: 'puc',       tab: 'PUC',       title: 'PUC Certificate', sub: 'Pollution Under Control validity & copy', numLabel: 'Certificate number', numPh: 'e.g. PUC-123456', dateLabel: 'Expiry date' },
        { key: 'rc',        tab: 'RC',        title: 'Registration (RC)', sub: 'Vehicle Registration Certificate & number', numLabel: 'Registration number', numPh: 'e.g. DL 01 AB 1234', dateLabel: 'Valid until' }
      ];
      const statusOf = (dateStr) => {
        const d = daysBetween(dateStr);
        if (d === null) return { cls: 'unset', short: 'Not set', headline: 'Expiry date not set', badgeCls: 'caution', badge: 'Set date' };
        if (d < 0) return { cls: 'danger', short: 'Expired', headline: `Expired ${Math.abs(d)} day${Math.abs(d) === 1 ? '' : 's'} ago`, badgeCls: 'stop', badge: 'Expired' };
        if (d <= 30) return { cls: 'warn', short: `${d} days`, headline: `Expires in ${d} day${d === 1 ? '' : 's'}`, badgeCls: 'caution', badge: 'Renew soon' };
        if (d > 365) return { cls: '', short: `${Math.floor(d / 365)} yr left`, headline: `Valid for ${Math.floor(d / 365)} years`, badgeCls: 'ok', badge: 'Valid' };
        return { cls: '', short: `${d} days`, headline: `Valid for ${d} days`, badgeCls: 'ok', badge: 'Valid' };
      };
      const cur = metaList.find((x) => x.key === activeDocTab) || metaList[0];
      const doc = state.documents[cur.key] || { number: '', expiry: '', photo: '' };
      const st = statusOf(doc.expiry);

      overlayBody.innerHTML = `
        <div class="doc-tabs" role="tablist" aria-label="Document type">
          ${metaList.map((m) => {
            const ms = statusOf((state.documents[m.key] || {}).expiry);
            return `
              <button class="doc-tab ${m.key === cur.key ? 'active' : ''}" data-doc-tab="${m.key}" role="tab" aria-selected="${m.key === cur.key}" type="button">
                <span class="doc-tab-title">${m.tab}</span>
                <span class="doc-tab-stat ${ms.cls}">${ms.short}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div class="doc-focus-body">
          <div class="doc-status-banner ${st.cls}">
            <div>
              <div class="doc-banner-main">${st.headline}</div>
              <div class="doc-banner-sub">${cur.title} — ${cur.sub}</div>
            </div>
            <span class="fault-badge ${st.badgeCls}">${st.badge}</span>
          </div>

          <div class="doc-fields-grid">
            <div class="field">
              <label for="docNum_${cur.key}">${cur.numLabel}</label>
              <input type="text" id="docNum_${cur.key}" data-doc-num="${cur.key}" placeholder="${cur.numPh}" value="${escapeHtml(doc.number || '')}" />
            </div>
            <div class="field">
              <label for="docDate_${cur.key}">${cur.dateLabel}</label>
              <input type="date" id="docDate_${cur.key}" data-doc-date="${cur.key}" value="${escapeHtml(doc.expiry || '')}" />
            </div>
          </div>

          ${doc.photo ? `
            <div class="doc-saved-card">
              <img class="doc-saved-thumb" id="docThumbView" src="${doc.photo}" alt="${cur.title} copy" />
              <div class="doc-saved-info">
                <div>
                  <strong>${cur.tab} copy saved</strong>
                  <div class="doc-banner-sub">Stored locally on this device (offline ready)</div>
                </div>
                <div class="doc-btn-group">
                  <button class="panel-btn-pill primary" data-doc-view="${cur.key}" type="button">View full screen</button>
                  <button class="panel-btn-pill" data-doc-upload="${cur.key}" type="button">Replace</button>
                  <button class="panel-btn-pill danger" data-doc-rm="${cur.key}" type="button">Remove</button>
                </div>
              </div>
            </div>
          ` : `
            <button class="doc-upload-zone" data-doc-upload="${cur.key}" type="button">
              ${ICONS.upload}
              <strong>Upload ${cur.tab} photo</strong>
              <span>Saved offline on this device for quick access</span>
            </button>
          `}
        </div>
      `;

      overlayBody.querySelectorAll('[data-doc-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeDocTab = btn.dataset.docTab;
          renderPanelContent('docs');
        });
      });
      overlayBody.querySelectorAll('[data-doc-num]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          state.documents[e.target.dataset.docNum].number = e.target.value.trim();
          saveState();
        });
      });
      overlayBody.querySelectorAll('[data-doc-date]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          const k = e.target.dataset.docDate;
          state.documents[k].expiry = e.target.value;
          if (k === 'insurance') state.insuranceDate = e.target.value;
          saveState();
          renderCenterColumn();
          renderPanelContent('docs');
        });
      });
      overlayBody.querySelectorAll('[data-doc-upload]').forEach((btn) => {
        btn.addEventListener('click', () => {
          uploadingDocKey = btn.dataset.docUpload;
          $('docFileInput').click();
        });
      });
      const thumb = $('docThumbView');
      if (thumb) {
        thumb.addEventListener('click', () => {
          previewingDocKey = cur.key;
          openPanel('docpreview');
        });
      }
      overlayBody.querySelectorAll('[data-doc-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          previewingDocKey = btn.dataset.docView;
          openPanel('docpreview');
        });
      });
      overlayBody.querySelectorAll('[data-doc-rm]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.documents[btn.dataset.docRm].photo = '';
          saveState();
          renderPanelContent('docs');
          showToast('Document copy removed');
        });
      });
      return;
    }

    if (name === 'docpreview') {
      const titles = { insurance: 'Insurance copy', puc: 'PUC certificate', rc: 'RC copy' };
      const doc = state.documents[previewingDocKey] || {};
      overlayTitle.textContent = titles[previewingDocKey] || 'Document';
      overlayBody.innerHTML = `
        <div class="doc-preview-wrap">
          ${doc.photo ? `<img class="doc-preview-img" src="${doc.photo}" alt="${titles[previewingDocKey] || 'Document'}" />` : '<div class="panel-row-sub">No image saved</div>'}
          <div class="doc-btn-group">
            ${doc.number ? `<span class="doc-pill">${escapeHtml(doc.number)}</span>` : ''}
            <button class="panel-btn-pill primary" id="docBackBtn" type="button">Back to Documents</button>
          </div>
        </div>
      `;
      $('docBackBtn').addEventListener('click', () => openPanel('docs'));
      return;
    }

    if (name === 'tpms') {
      overlayTitle.textContent = 'JK Tyre TREEL TPMS';
      const data = getActiveTpms();
      const unitLbl = state.tpms.unit === 'bar' ? 'bar' : 'psi';
      const wheelCard = (pos, w) => {
        const st = tpmsStatusOf(w);
        return `
          <div class="tpms-big-card ${st.cls}">
            <div class="tpms-big-pos">${pos} • ${st.label}</div>
            <div class="tpms-big-val">${formatTpmsVal(w.psi)} ${unitLbl}</div>
            <div class="tpms-big-sub">${Math.round(w.temp)}°C${w.bat ? ` • ${w.bat}% bat` : ''}</div>
          </div>
        `;
      };
      const flSt = tpmsStatusOf(data.fl).color;
      const frSt = tpmsStatusOf(data.fr).color;
      const rlSt = tpmsStatusOf(data.rl).color;
      const rrSt = tpmsStatusOf(data.rr).color;

      overlayBody.innerHTML = `
        <div class="panel-status-bar">
          <span>Source: <strong>${escapeHtml(data.source || 'Sample')}</strong>${tpmsUpdatedAt ? ` (${tpmsUpdatedAt})` : ''}</span>
          <select id="tpmsSourceSel" class="inline-select" style="min-width:130px;">
            <option value="auto" ${state.tpms.sourceMode === 'auto' ? 'selected' : ''}>Auto (AA / App)</option>
            <option value="android" ${state.tpms.sourceMode === 'android' ? 'selected' : ''}>Android TREEL App</option>
            <option value="carplay" ${state.tpms.sourceMode === 'carplay' ? 'selected' : ''}>CarPlay Bridge</option>
            <option value="sample" ${state.tpms.sourceMode === 'sample' ? 'selected' : ''}>Sample</option>
          </select>
        </div>
        <div class="tpms-panel-grid">
          <div class="tpms-big-col">
            ${wheelCard('Front Left', data.fl)}
            ${wheelCard('Rear Left', data.rl)}
          </div>
          <svg class="tpms-big-svg" viewBox="0 0 64 116" aria-hidden="true">
            <rect x="2" y="16" width="9" height="22" rx="3" fill="${flSt}" />
            <rect x="53" y="16" width="9" height="22" rx="3" fill="${frSt}" />
            <rect x="2" y="76" width="9" height="22" rx="3" fill="${rlSt}" />
            <rect x="53" y="76" width="9" height="22" rx="3" fill="${rrSt}" />
            <rect x="13" y="8" width="38" height="100" rx="14" fill="currentColor" opacity="0.16" stroke="currentColor" stroke-opacity="0.38" stroke-width="1.5" />
            <path d="M18 32 C22 24 42 24 46 32 L44 46 C38 42 26 42 20 46 Z" fill="currentColor" opacity="0.28" />
            <path d="M20 74 C26 78 38 78 44 74 L46 86 C42 93 22 93 18 86 Z" fill="currentColor" opacity="0.22" />
          </svg>
          <div class="tpms-big-col">
            ${wheelCard('Front Right', data.fr)}
            ${wheelCard('Rear Right', data.rr)}
          </div>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">Connect JK Tyre TREEL</span>
            <span class="panel-row-sub">Browsers can't read CarPlay or the TREEL Android app directly. Open the app, scan BLE (Chromium), or push live readings via <code>window.carHomeSetTpms(...)</code>.</span>
          </div>
          <div class="doc-btn-group">
            <button class="panel-btn-pill" id="tpmsScanBleBtn" type="button">Scan BLE</button>
            <button class="panel-btn-pill primary" id="tpmsOpenAppBtn" type="button">Open TREEL</button>
          </div>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">Pressure unit & low alert</span>
            <span class="panel-row-sub">Wheel turns amber below low threshold (${state.tpms.lowPsi} psi)</span>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <select id="tpmsUnitSel" class="inline-select" style="min-width:80px;">
              <option value="psi" ${state.tpms.unit === 'psi' ? 'selected' : ''}>PSI</option>
              <option value="bar" ${state.tpms.unit === 'bar' ? 'selected' : ''}>Bar</option>
            </select>
            <input type="number" id="tpmsLowInp" min="15" max="45" value="${state.tpms.lowPsi}" style="width:74px;" />
          </div>
        </div>
      `;
      $('tpmsSourceSel').addEventListener('change', (e) => {
        state.tpms.sourceMode = e.target.value;
        saveState();
        if (state.tpms.sourceMode !== 'sample') requestTpmsFromBridge();
        renderTpmsCard();
        renderPanelContent('tpms');
      });
      $('tpmsUnitSel').addEventListener('change', (e) => {
        state.tpms.unit = e.target.value;
        saveState();
        renderTpmsCard();
        renderPanelContent('tpms');
      });
      $('tpmsLowInp').addEventListener('change', (e) => {
        state.tpms.lowPsi = Math.max(15, Math.min(45, Number(e.target.value) || 28));
        saveState();
        renderTpmsCard();
        renderPanelContent('tpms');
      });
      $('tpmsOpenAppBtn').addEventListener('click', openTreelAndroidApp);
      $('tpmsScanBleBtn').addEventListener('click', scanTreelBle);
      return;
    }

    if (name === 'weather') {
      overlayTitle.textContent = 'Weather & Air';
      const w = getActiveWeather();
      const srcLabel = getWeatherSourceLabel();
      overlayBody.innerHTML = `
        <div class="panel-status-bar">
          <span>${escapeHtml(srcLabel)}</span>
          <span class="panel-row-action">${w.aqi} • ${w.aqiLabel}</span>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">Source</span>
            <span class="panel-row-sub">Use Android Auto bridge (when wrapped natively) or live GPS via Open-Meteo</span>
          </div>
          <select id="weatherSourceSelect" class="inline-select">
            <option value="auto" ${state.weatherMode === 'auto' || state.weatherMode === 'live' ? 'selected' : ''}>Auto (AA → Live)</option>
            <option value="androidauto" ${state.weatherMode === 'androidauto' ? 'selected' : ''}>Android Auto</option>
            <option value="sample" ${state.weatherMode === 'sample' ? 'selected' : ''}>Sample</option>
          </select>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">Refresh live Weather & AQI</span>
            <span class="panel-row-sub">Checks Android Auto bridge first, then Open-Meteo (~1 km rounded location)</span>
          </div>
          <button class="panel-btn-pill primary" id="fetchLiveWeatherBtn" type="button">Refresh</button>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">Android Auto bridge note</span>
            <span class="panel-row-sub">Browsers cannot read Android Auto directly. A native head-unit wrapper can push live weather via <code>window.carHomeSetWeather(...)</code> or <code>postMessage</code>.</span>
          </div>
        </div>
        <div class="panel-status-bar"><span>Preview weather & alert states</span></div>
        <div class="picker-grid">
          ${Object.entries(WEATHER_PRESETS).map(([k, p]) => `
            <button class="picker-item ${state.weatherMode === 'sample' && state.weatherPreset === k ? 'selected' : ''}" data-preset="${k}" type="button">
              ${ICONS[p.icon]}<span>${p.desc} (${p.temp}°)</span>
            </button>
          `).join('')}
        </div>
      `;
      $('weatherSourceSelect').addEventListener('change', (e) => {
        state.weatherMode = e.target.value;
        saveState();
        renderCenterColumn();
        if (state.weatherMode === 'auto') fetchLiveWeather(true);
        else if (state.weatherMode === 'androidauto') requestAndroidAutoWeather();
        renderPanelContent('weather');
      });
      $('fetchLiveWeatherBtn').addEventListener('click', () => {
        if (!requestAndroidAutoWeather()) fetchLiveWeather(false);
      });
      overlayBody.querySelectorAll('[data-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.weatherMode = 'sample';
          state.weatherPreset = btn.dataset.preset;
          saveState();
          renderCenterColumn();
          renderPanelContent('weather');
        });
      });
      return;
    }

    if (name === 'apps') {
      overlayTitle.textContent = 'All apps';
      const dashTiles = [
        { label: 'Your car',        icon: 'car',      fn: () => openPanel('car') },
        { label: 'Engine data',     icon: 'engine',   fn: () => openPanel('engine') },
        { label: 'TREEL TPMS',      icon: 'tpms',     fn: () => openPanel('tpms') },
        { label: 'Fuel log',        icon: 'pump',     fn: () => openPanel('fuel') },
        { label: 'Documents',       icon: 'paper',    fn: () => openPanel('docs') },
        { label: 'Maps',            icon: 'map',      fn: () => setMapViewMode('split', 'here') },
        { label: 'Weather',         icon: 'sun',      fn: () => openPanel('weather') },
        { label: 'Videos',          icon: 'video',    fn: () => window.open('https://www.youtube.com', '_blank', 'noopener') },
        { label: 'Music files',     icon: 'music',    fn: () => $('localAudioInput').click() },
        { label: 'Settings',        icon: 'settings', fn: () => openPanel('settings') },
        { label: 'Set up guide',    icon: 'tick',     fn: () => openPanel('setup') },
        { label: 'Free apps',       icon: 'store',    fn: () => openPanel('store') },
        { label: 'Diagnostics',     icon: 'diag',     fn: () => openPanel('diag') },
        { label: 'Replay intro',    icon: 'car',      fn: () => { closePanel(); playStartupAnimation(); } }
      ];
      const androidInfo = getAndroidApps();
      const q = androidAppQuery.trim().toLowerCase();
      const filteredAndroid = q
        ? androidInfo.apps.filter((a) => (a.name || '').toLowerCase().includes(q) || (a.pkg || '').toLowerCase().includes(q))
        : androidInfo.apps;

      overlayBody.innerHTML = `
        <div class="apps-tabs" role="tablist" aria-label="App categories">
          <button class="apps-tab ${activeAppsTab === 'dashboard' ? 'active' : ''}" data-apps-tab="dashboard" role="tab" aria-selected="${activeAppsTab === 'dashboard'}" type="button">
            <span>Dashboard</span>
            <span class="apps-tab-count">${dashTiles.length}</span>
          </button>
          <button class="apps-tab ${activeAppsTab === 'android' ? 'active' : ''}" data-apps-tab="android" role="tab" aria-selected="${activeAppsTab === 'android'}" type="button">
            <span>Android Apps</span>
            <span class="apps-tab-count">${androidInfo.apps.length}</span>
          </button>
        </div>
        ${activeAppsTab === 'dashboard' ? `
          <div class="apps-grid">${dashTiles.map((t, i) => `
            <button class="app-tile" data-app-idx="${i}" type="button">
              <span class="app-tile-icon">${ICONS[t.icon]}</span>
              <span class="app-tile-name">${t.label}</span>
            </button>`).join('')}
          </div>
        ` : `
          <div class="apps-toolbar">
            <input type="text" class="apps-search" id="androidAppSearch" placeholder="Search Android car apps..." value="${escapeHtml(androidAppQuery)}" />
            <button class="panel-btn-pill" id="refreshAndroidAppsBtn" type="button">Refresh</button>
          </div>
          <div class="apps-note">
            ${androidInfo.isNative
              ? 'Showing all installed apps from your Android head unit.'
              : 'Showing common Android car apps. Inside a native Android WebView wrapper, push every installed app via <code>window.carHomeSetAndroidApps([...])</code>.'}
          </div>
          <div class="apps-grid">${filteredAndroid.map((a, i) => {
            const iconHtml = a.iconUrl
              ? `<img src="${escapeHtml(a.iconUrl)}" alt="" style="width:30px;height:30px;border-radius:7px;object-fit:contain;" />`
              : (ICONS[a.icon] || ICONS.apps);
            return `
              <button class="app-tile" data-android-idx="${i}" type="button" title="${escapeHtml(a.pkg || a.name)}">
                <span class="app-tile-icon">${iconHtml}</span>
                <span class="app-tile-name">${escapeHtml(a.name)}</span>
              </button>`;
          }).join('') || '<div class="panel-row-sub" style="grid-column:1/-1;text-align:center;padding:24px;">No matching apps found</div>'}
          </div>
        `}
      `;

      overlayBody.querySelectorAll('[data-apps-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeAppsTab = btn.dataset.appsTab;
          renderPanelContent('apps');
        });
      });
      if (activeAppsTab === 'dashboard') {
        overlayBody.querySelectorAll('[data-app-idx]').forEach((btn) => {
          btn.addEventListener('click', () => dashTiles[Number(btn.dataset.appIdx)].fn());
        });
      } else {
        const search = $('androidAppSearch');
        if (search) {
          search.addEventListener('input', (e) => {
            androidAppQuery = e.target.value;
            renderPanelContent('apps');
            const ref = $('androidAppSearch');
            if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
          });
        }
        const refresh = $('refreshAndroidAppsBtn');
        if (refresh) {
          refresh.addEventListener('click', () => {
            androidAppsList = null;
            const info = getAndroidApps();
            showToast(info.isNative ? `Loaded ${info.apps.length} Android apps` : 'No Android launcher bridge — showing default car apps');
            renderPanelContent('apps');
          });
        }
        overlayBody.querySelectorAll('[data-android-idx]').forEach((btn) => {
          btn.addEventListener('click', () => launchAndroidApp(filteredAndroid[Number(btn.dataset.androidIdx)]));
        });
      }
      return;
    }

    if (name === 'settings') {
      overlayTitle.textContent = 'Settings';
      overlayBody.innerHTML = `
        <button class="panel-row" id="setOpenCar" type="button">
          <div class="panel-row-copy"><span class="panel-row-title">Your car</span><span class="panel-row-sub">Shape, color, or your own picture</span></div>
          <span class="panel-row-action">Open</span>
        </button>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Fuel Log display</span><span class="panel-row-sub">Show fuel gauge & stats, or clock & distance</span></div>
          ${toggleHtml('toggleFuelLog', state.hasFuelLog)}
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Live GPS speed</span><span class="panel-row-sub">Uses device location while page is open</span></div>
          ${toggleHtml('toggleGps', state.liveGps)}
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Simulated speed</span><span class="panel-row-sub">Test driving view without moving</span></div>
          <div class="inline-range-wrap">
            <input type="range" id="simSpeedSlider" min="0" max="140" value="${Math.round(state.simSpeed)}" />
            <span class="inline-range-val" id="simSpeedVal">${formatSpeed(state.simSpeed)} ${speedUnitLabel()}</span>
          </div>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Speed unit & limit</span><span class="panel-row-sub">Speed turns red above your limit</span></div>
          <div style="display:flex; gap:8px; align-items:center;">
            <select id="unitSelect" class="inline-select" style="min-width:86px;">
              <option value="kmh" ${state.unit === 'kmh' ? 'selected' : ''}>km/h</option>
              <option value="mph" ${state.unit === 'mph' ? 'selected' : ''}>mph</option>
            </select>
            <input type="number" id="limitInput" value="${state.speedLimit}" min="20" max="240" style="width:78px;" />
          </div>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Show Android Auto button</span><span class="panel-row-sub">Shows an Auto button next to Map</span></div>
          ${toggleHtml('toggleAA', state.showAndroidAuto)}
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Start-up animation</span><span class="panel-row-sub">Car drives in and dots light up when opened</span></div>
          ${toggleHtml('toggleStartup', state.startupEnabled)}
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Welcome voice</span><span class="panel-row-sub">Greeting on launch using device voice</span></div>
          <select id="welcomeSelect" class="inline-select">
            <option value="off" ${state.welcomeVoice === 'off' ? 'selected' : ''}>Off</option>
            <option value="tts" ${state.welcomeVoice === 'tts' ? 'selected' : ''}>Device voice</option>
          </select>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Currency</span><span class="panel-row-sub">Shown on monthly fuel spend</span></div>
          <select id="currencySelect" class="inline-select" style="min-width:80px;">
            ${['₹', '$', '€', '£'].map((sym) => `<option value="${sym}" ${state.currency === sym ? 'selected' : ''}>${sym}</option>`).join('')}
          </select>
        </div>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Map source</span><span class="panel-row-sub">Google Maps live view or CarPlay / bridge URL</span></div>
          <select id="mapSourceSelect" class="inline-select">
            <option value="carplay" ${state.mapSource === 'carplay' ? 'selected' : ''}>CarPlay / Google</option>
            <option value="google" ${state.mapSource === 'google' ? 'selected' : ''}>Google Maps</option>
            <option value="custom" ${state.mapSource === 'custom' ? 'selected' : ''}>Custom URL</option>
          </select>
        </div>
        <div class="form-grid">
          <div class="field"><label for="workAddrInput">Work address / search</label><input type="text" id="workAddrInput" value="${escapeHtml(state.workAddress)}" /></div>
          <div class="field"><label for="homeAddrInput">Home address / search</label><input type="text" id="homeAddrInput" value="${escapeHtml(state.homeAddress)}" /></div>
          <div class="field field-full"><label for="customMapUrlInput">CarPlay / Headunit map stream URL (optional, used when Map source = Custom URL)</label><input type="text" id="customMapUrlInput" placeholder="http://localhost:8080/map" value="${escapeHtml(state.customMapUrl || '')}" /></div>
        </div>
        <button class="panel-row" id="setOpenSetup" type="button">
          <div class="panel-row-copy"><span class="panel-row-title">Set up Car Home</span><span class="panel-row-sub">5-step checklist</span></div>
          <span class="panel-row-action">Open</span>
        </button>
        <button class="panel-row" id="setOpenStore" type="button">
          <div class="panel-row-copy"><span class="panel-row-title">Recommended apps</span><span class="panel-row-sub">Separate free apps for videos, music and file sharing</span></div>
          <span class="panel-row-action">Open</span>
        </button>
        <button class="panel-row" id="setOpenDiag" type="button">
          <div class="panel-row-copy"><span class="panel-row-title">Diagnostics</span><span class="panel-row-sub">Check screen, GPS, audio, storage & network</span></div>
          <span class="panel-row-action">Open</span>
        </button>
        <div class="panel-row">
          <div class="panel-row-copy"><span class="panel-row-title">Reset all settings</span><span class="panel-row-sub">Restores defaults and clears saved fill-ups</span></div>
          <button class="panel-btn-pill danger" id="resetDefaultsBtn" type="button">Reset</button>
        </div>
      `;
      $('setOpenCar').addEventListener('click', () => openPanel('car'));
      $('setOpenSetup').addEventListener('click', () => openPanel('setup'));
      $('setOpenStore').addEventListener('click', () => openPanel('store'));
      $('setOpenDiag').addEventListener('click', () => openPanel('diag'));
      bindToggle('toggleFuelLog', () => { state.hasFuelLog = !state.hasFuelLog; saveState(); renderAll(); renderPanelContent('settings'); });
      bindToggle('toggleGps', () => { toggleGps(!state.liveGps); renderPanelContent('settings'); });
      bindToggle('toggleAA', () => { state.showAndroidAuto = !state.showAndroidAuto; saveState(); renderCenterColumn(); renderPanelContent('settings'); });
      bindToggle('toggleStartup', () => { state.startupEnabled = !state.startupEnabled; saveState(); renderPanelContent('settings'); });
      $('simSpeedSlider').addEventListener('input', (e) => {
        state.simSpeed = Number(e.target.value);
        $('simSpeedVal').textContent = `${formatSpeed(state.simSpeed)} ${speedUnitLabel()}`;
        renderHero();
        renderCenterColumn();
        saveState();
      });
      $('unitSelect').addEventListener('change', (e) => { state.unit = e.target.value; saveState(); renderHero(); renderPanelContent('settings'); });
      $('limitInput').addEventListener('change', (e) => { state.speedLimit = Math.max(20, Number(e.target.value) || 80); saveState(); renderHero(); });
      $('welcomeSelect').addEventListener('change', (e) => { state.welcomeVoice = e.target.value; saveState(); if (state.welcomeVoice === 'tts') speakWelcome(); });
      $('currencySelect').addEventListener('change', (e) => { state.currency = e.target.value; state.currencyUserSelected = true; saveState(); renderHero(); });
      $('mapSourceSelect').addEventListener('change', (e) => { state.mapSource = e.target.value; saveState(); renderCenterColumn(); if (mapViewMode !== 'closed') updateMapEmbed(); });
      $('customMapUrlInput').addEventListener('change', (e) => { state.customMapUrl = e.target.value.trim(); saveState(); if (mapViewMode !== 'closed') updateMapEmbed(); });
      $('workAddrInput').addEventListener('change', (e) => { state.workAddress = e.target.value.trim() || 'Work'; saveState(); });
      $('homeAddrInput').addEventListener('change', (e) => { state.homeAddress = e.target.value.trim() || 'Home'; saveState(); });
      $('resetDefaultsBtn').addEventListener('click', () => {
        state = createDefaults();
        localStorage.removeItem(STORAGE_KEY);
        renderAll();
        renderPanelContent('settings');
        showToast('Settings reset to defaults');
      });
      return;
    }

    if (name === 'store') {
      overlayTitle.textContent = 'Recommended apps';
      const apps = [
        { name: 'NewPipe',   desc: 'Online videos, for when you are parked', licence: 'GPL-3.0',    url: 'https://github.com/TeamNewPipe/NewPipe' },
        { name: 'Metrolist', desc: 'Online music player',                    licence: 'GPL-3.0',    url: 'https://github.com/MetrolistGroup/Metrolist' },
        { name: 'Auxio',     desc: 'Music saved on the display',             licence: 'GPL-3.0',    url: 'https://github.com/OxygenCobalt/Auxio' },
        { name: 'LocalSend', desc: 'Share files from your phone over Wi-Fi', licence: 'Apache-2.0', url: 'https://github.com/localsend/localsend' }
      ];
      overlayBody.innerHTML = `
        <div class="panel-status-bar"><span>Separate free apps by their own authors (links open GitHub)</span></div>
        ${apps.map((a) => `
          <a class="panel-row" href="${a.url}" target="_blank" rel="noopener" style="text-decoration:none; color:inherit;">
            <div class="panel-row-copy">
              <span class="panel-row-title">${a.name}</span>
              <span class="panel-row-sub">${a.desc} • ${a.licence}</span>
            </div>
            <span class="panel-row-action">Open</span>
          </a>
        `).join('')}
      `;
      return;
    }

    if (name === 'diag') {
      overlayTitle.textContent = 'Diagnostics';
      const checks = [
        { name: 'Screen & orientation', val: `${window.innerWidth}×${window.innerHeight} (${window.innerWidth >= window.innerHeight ? 'landscape' : 'portrait'})`, ok: true },
        { name: 'Network status',       val: navigator.onLine ? 'Online' : 'Offline', ok: navigator.onLine },
        { name: 'Location / GPS API',   val: 'geolocation' in navigator ? 'Available' : 'Not supported', ok: 'geolocation' in navigator },
        { name: 'Web Audio engine',     val: ('AudioContext' in window || 'webkitAudioContext' in window) ? 'Ready' : 'Unavailable', ok: true },
        { name: 'Local storage',        val: (() => { try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); return 'Writable'; } catch (_) { return 'Blocked'; } })(), ok: true },
        { name: 'Offline PWA cache',    val: ('serviceWorker' in navigator && location.protocol.startsWith('http')) ? 'Supported' : 'Requires http/https server', ok: 'serviceWorker' in navigator }
      ];
      overlayBody.innerHTML = checks.map((c) => `
        <div class="panel-row">
          <div class="panel-row-copy">
            <span class="panel-row-title">${c.name}</span>
            <span class="panel-row-sub">${c.val}</span>
          </div>
          <span class="fault-badge ${c.ok ? 'ok' : 'caution'}">${c.ok ? 'OK' : 'Check'}</span>
        </div>
      `).join('');
      return;
    }

    if (name === 'setup') {
      overlayTitle.textContent = 'Set up Car Home';
      const steps = [
        { key: 'home',     title: '1. Add to home screen', sub: 'Install this PWA from your browser menu for full-screen kiosk use', action: () => { state.setupDone.home = true; saveState(); renderPanelContent('setup'); } },
        { key: 'location', title: '2. Allow GPS speed',    sub: 'Optional live speedometer and distance counter', action: () => { state.setupDone.location = true; toggleGps(true); renderPanelContent('setup'); } },
        { key: 'weather',  title: '3. Load weather & AQI', sub: 'Fetches from Open-Meteo using position rounded to ~1 km', action: () => { state.setupDone.weather = true; saveState(); fetchLiveWeather(); renderPanelContent('setup'); } },
        { key: 'car',      title: '4. Pick your car',      sub: 'Choose Hatchback, SUV, Sedan, color, or upload your own photo', action: () => openPanel('car') },
        { key: 'fuel',     title: '5. Set fuel & service', sub: 'Enter your tank level, mileage, and insurance date', action: () => openPanel('fuel') }
      ];
      overlayBody.innerHTML = steps.map((st, idx) => `
        <button class="panel-row" data-setup-idx="${idx}" type="button">
          <span class="step-tick ${state.setupDone[st.key] ? 'done' : ''}">${ICONS.tick}</span>
          <div class="panel-row-copy">
            <span class="panel-row-title">${st.title}</span>
            <span class="panel-row-sub">${st.sub}</span>
          </div>
          <span class="panel-row-action">${state.setupDone[st.key] ? 'Done' : 'Set up'}</span>
        </button>
      `).join('');
      overlayBody.querySelectorAll('[data-setup-idx]').forEach((btn) => {
        btn.addEventListener('click', () => steps[Number(btn.dataset.setupIdx)].action());
      });
      return;
    }

    if (name === 'dockpicker') {
      overlayTitle.textContent = 'Choose button';
      const current = state.dockSlots[editingDockSlot];
      overlayBody.innerHTML = `
        <div class="panel-status-bar"><span>Pick what quick button #${editingDockSlot + 1} opens</span></div>
        <div class="picker-grid">
          ${Object.entries(SHORTCUTS).map(([k, v]) => `
            <button class="picker-item ${current === k ? 'selected' : ''}" data-pick-key="${k}" type="button">
              ${ICONS[v.icon]}<span>${v.label}</span>
            </button>
          `).join('')}
        </div>
      `;
      overlayBody.querySelectorAll('[data-pick-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.dockSlots[editingDockSlot] = btn.dataset.pickKey;
          saveState();
          closePanel();
          showToast(`Button updated to ${SHORTCUTS[btn.dataset.pickKey].label}`);
        });
      });
    }
  }

  function toggleHtml(id, checked) {
    return `<button class="toggle-switch" id="${id}" type="button" role="switch" aria-checked="${checked ? 'true' : 'false'}"></button>`;
  }

  function bindToggle(id, handler) {
    const el = $(id);
    if (el) el.addEventListener('click', handler);
  }

  /* ---------- Half-Screen & Full-Screen Map Split (CarPlay / Google Maps) ---------- */
  function setMapViewMode(mode, destKey) {
    mapViewMode = mode;
    if (destKey) mapDestKey = destKey;

    if (mode !== 'closed' && activePanel) {
      closePanel();
    }

    const panel = $('mapSplitPanel');
    dashboard.setAttribute('data-map-split', mode === 'split' ? 'true' : 'false');
    dashboard.setAttribute('data-map-full', mode === 'full' ? 'true' : 'false');
    panel.hidden = mode === 'closed';

    if (mode !== 'closed') {
      updateMapEmbed();
    }

    requestAnimationFrame(() => {
      drawDotArcGauge(gaugeCanvas, gaugeDisplayedPct, { ambientOnly: !state.hasFuelLog });
    });
  }

  function resolveMapQuery(destKey) {
    if (destKey === 'work') return state.workAddress || 'Work';
    if (destKey === 'home') return state.homeAddress || 'Home';
    if (destKey === 'fuel') return 'petrol pump near me';
    if (destKey === 'parking') return 'parking near me';
    if (lastGpsPos) return `${lastGpsPos.lat.toFixed(5)},${lastGpsPos.lon.toFixed(5)}`;
    return 'New Delhi, India';
  }

  function buildEmbedUrl(destKey) {
    if (state.mapSource === 'custom' && state.customMapUrl) {
      return state.customMapUrl;
    }
    const q = encodeURIComponent(resolveMapQuery(destKey));
    return `https://maps.google.com/maps?q=${q}&z=14&output=embed`;
  }

  function updateMapEmbed() {
    const frame = $('mapEmbedFrame');
    const offline = $('mapOfflineNote');
    const pill = $('mapSourcePill');
    const title = $('mapSplitTitle');

    const destTitles = {
      here: 'Google Maps',
      work: `Route to ${state.workAddress || 'Work'}`,
      home: `Route to ${state.homeAddress || 'Home'}`,
      fuel: 'Nearest Fuel',
      parking: 'Nearest Parking'
    };
    title.textContent = destTitles[mapDestKey] || 'Google Maps';
    pill.textContent = state.mapSource === 'custom' && state.customMapUrl
      ? 'CarPlay Stream'
      : state.mapSource === 'carplay'
        ? (hasExternalBridge() ? 'CarPlay Live' : 'CarPlay • Web')
        : 'Live Map';

    document.querySelectorAll('[data-map-dest]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mapDest === mapDestKey);
    });

    if (!navigator.onLine && !(state.mapSource === 'custom' && state.customMapUrl.includes('localhost'))) {
      offline.hidden = false;
      frame.hidden = true;
      return;
    }
    offline.hidden = true;
    frame.hidden = false;
    const url = buildEmbedUrl(mapDestKey);
    if (frame.dataset.loadedUrl !== url) {
      frame.src = url;
      frame.dataset.loadedUrl = url;
    }
  }

  /* ---------- Maps Navigation (External Fallback) ---------- */
  function openMaps(query) {
    const q = query ? `?api=1&destination=${encodeURIComponent(query)}` : '';
    const url = query
      ? `https://www.google.com/maps/dir/${q}`
      : 'https://www.google.com/maps';
    window.open(url, '_blank', 'noopener');
  }

  function openMapsSearch(term) {
    window.open(`https://www.google.com/maps/search/${encodeURIComponent(term)}`, '_blank', 'noopener');
  }

  /* ---------- Live Weather (Open-Meteo, rounded ~1 km) ---------- */
  function wmoToInfo(code) {
    if (code === 0) return { desc: 'Clear', icon: 'sun', alert: false };
    if (code <= 2) return { desc: 'Partly cloudy', icon: 'cloud', alert: false };
    if (code === 3) return { desc: 'Cloudy', icon: 'cloud', alert: false };
    if (code === 45 || code === 48) return { desc: 'Fog alert', icon: 'fog', alert: true };
    if (code >= 51 && code <= 67) return { desc: 'Rain alert', icon: 'rain', alert: true };
    if (code >= 71 && code <= 77) return { desc: 'Snow alert', icon: 'snow', alert: true };
    if (code >= 80 && code <= 82) return { desc: 'Showers', icon: 'rain', alert: true };
    if (code >= 85 && code <= 86) return { desc: 'Snow alert', icon: 'snow', alert: true };
    if (code >= 95) return { desc: 'Storm alert', icon: 'storm', alert: true };
    return { desc: 'Clear', icon: 'sun', alert: false };
  }

  function aqiToMeta(aqi) {
    if (aqi <= 50) return { label: 'AQI good', color: '#5fc269' };
    if (aqi <= 100) return { label: 'AQI moderate', color: '#8fd14f' };
    if (aqi <= 150) return { label: 'AQI sensitive', color: '#e6b83f' };
    if (aqi <= 200) return { label: 'AQI poor', color: '#e69d3f' };
    return { label: 'AQI severe', color: '#e23f42' };
  }

  function requestAndroidAutoWeather() {
    try {
      const bridge = window.AndroidAutoBridge || window.CarPlayBridge;
      if (bridge && typeof bridge.getWeather === 'function') {
        const res = bridge.getWeather();
        if (res) {
          const parsed = typeof res === 'string' ? JSON.parse(res) : res;
          window.carHomeSetWeather(parsed);
          return true;
        }
      }
      if (bridge && typeof bridge.requestWeather === 'function') {
        bridge.requestWeather();
        return true;
      }
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ source: 'car-home', type: 'androidauto:request_weather' }, '*');
      }
    } catch (_) {}
    return false;
  }

  function fetchLiveWeather(silent) {
    if (requestAndroidAutoWeather()) {
      if (!silent) showToast('Requested Weather & AQI from Android Auto');
      return;
    }
    if (!('geolocation' in navigator)) {
      if (!silent) showToast('Location not available — using fallback weather');
      return;
    }
    if (!navigator.onLine) {
      if (!silent) showToast('Offline — showing saved/sample weather');
      return;
    }
    if (!silent) showToast('Fetching live Weather & AQI...');
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const lat = Number(pos.coords.latitude.toFixed(2));
        const lon = Number(pos.coords.longitude.toFixed(2));
        const [wRes, aRes] = await Promise.all([
          fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`),
          fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi`)
        ]);
        const wJson = await wRes.json();
        const aJson = await aRes.json();
        const info = wmoToInfo(wJson.current.weather_code);
        const aqiVal = Math.round(aJson.current.us_aqi || 50);
        const aqiMeta = aqiToMeta(aqiVal);
        liveWeather = {
          temp: Math.round(wJson.current.temperature_2m),
          desc: info.desc,
          icon: info.icon,
          alert: info.alert,
          aqi: aqiVal,
          aqiLabel: aqiMeta.label,
          color: aqiMeta.color
        };
        const now = new Date();
        weatherUpdatedAt = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        if (state.weatherMode !== 'androidauto') {
          state.weatherMode = 'auto';
          saveState();
        }
        renderCenterColumn();
        if (activePanel === 'weather') renderPanelContent('weather');
        if (!silent) showToast('Live Weather & AQI updated');
      } catch (_) {
        if (!silent) showToast('Could not reach Open-Meteo — showing sample data');
      }
    }, () => {
      if (!silent) showToast('Location permission needed for live weather');
    }, { maximumAge: 600000, timeout: 8000 });
  }

  /* ---------- Live GPS Speedometer ---------- */
  function toggleGps(enable) {
    state.liveGps = enable;
    if (gpsWatchId !== null) {
      navigator.geolocation.clearWatch(gpsWatchId);
      gpsWatchId = null;
    }
    if (enable && 'geolocation' in navigator) {
      gpsWatchId = navigator.geolocation.watchPosition((pos) => {
        const spdMs = pos.coords.speed;
        gpsSpeedKmh = (typeof spdMs === 'number' && !isNaN(spdMs) && spdMs >= 0) ? spdMs * 3.6 : 0;
        if (lastGpsPos) {
          const dKm = haversineKm(lastGpsPos.lat, lastGpsPos.lon, pos.coords.latitude, pos.coords.longitude);
          if (dKm > 0.005 && dKm < 2) {
            tripKm += dKm;
            state.tripKmToday += dKm;
            state.tripKmWeek += dKm;
            state.tripKmTotal += dKm;
          }
        }
        lastGpsPos = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        renderHero();
        renderCenterColumn();
      }, () => {
        gpsSpeedKmh = null;
        showToast('GPS signal unavailable');
      }, { enableHighAccuracy: true, maximumAge: 1000 });
      showToast('Live GPS speed enabled');
    } else {
      gpsSpeedKmh = null;
      lastGpsPos = null;
    }
    saveState();
    renderHero();
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  /* ---------- Custom Car Photo Plain-Background Cutout ---------- */
  function processCarPhoto(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 460;
        const scale = Math.min(1, maxW / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        // Edge flood-fill removal for plain studio backgrounds
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        const corners = [
          [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]
        ].map(([x, y]) => {
          const idx = (y * w + x) * 4;
          return [d[idx], d[idx + 1], d[idx + 2], d[idx + 3]];
        });
        const bgA = corners.reduce((s, p) => s + p[3], 0) / 4;
        // Only remove background if image corners are opaque (skip already-transparent PNGs)
        if (bgA > 180) {
          const bgR = corners.reduce((s, p) => s + p[0], 0) / 4;
          const bgG = corners.reduce((s, p) => s + p[1], 0) / 4;
          const bgB = corners.reduce((s, p) => s + p[2], 0) / 4;

          const visited = new Uint8Array(w * h);
          const queue = [];
          const tol = 46;
          const dist = (idx) => Math.hypot(d[idx] - bgR, d[idx + 1] - bgG, d[idx + 2] - bgB);

          const pushIfBg = (x, y) => {
            const p = y * w + x;
            if (visited[p]) return;
            if (dist(p * 4) < tol) {
              visited[p] = 1;
              queue.push(p);
            }
          };
          for (let x = 0; x < w; x++) { pushIfBg(x, 0); pushIfBg(x, h - 1); }
          for (let y = 0; y < h; y++) { pushIfBg(0, y); pushIfBg(w - 1, y); }

          while (queue.length) {
            const p = queue.pop();
            const idx = p * 4;
            const delta = dist(idx);
            d[idx + 3] = delta < tol * 0.72 ? 0 : Math.round(((delta - tol * 0.72) / (tol * 0.28)) * 255);
            const x = p % w;
            const y = (p - x) / w;
            if (x > 0) pushIfBg(x - 1, y);
            if (x < w - 1) pushIfBg(x + 1, y);
            if (y > 0) pushIfBg(x, y - 1);
            if (y < h - 1) pushIfBg(x, y + 1);
          }
          ctx.putImageData(imgData, 0, 0);
        }

        // Prefer compact WebP if PNG exceeds localStorage budget
        let dataUrl = c.toDataURL('image/png');
        if (dataUrl.length > 900000) {
          const webp = c.toDataURL('image/webp', 0.85);
          if (webp && webp.startsWith('data:image/webp')) dataUrl = webp;
        }
        state.customCarPhoto = dataUrl;
        state.setupDone.car = true;
        saveState();
        renderCarVisual();
        if (activePanel === 'car') renderPanelContent('car');
        showToast('Custom car photo applied');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function processDocPhoto(file, docKey) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        let dataUrl = c.toDataURL('image/webp', 0.8);
        if (!dataUrl || !dataUrl.startsWith('data:image/webp')) {
          dataUrl = c.toDataURL('image/jpeg', 0.8);
        }
        state.documents[docKey].photo = dataUrl;
        saveState();
        if (activePanel === 'docs') renderPanelContent('docs');
        const label = docKey === 'puc' ? 'PUC' : docKey === 'rc' ? 'RC' : 'Insurance';
        showToast(`${label} copy saved on device`);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- CarPlay / Android Auto Media Bridge + Local Audio ---------- */
  function hasExternalBridge() {
    return !!(window.CarPlayBridge || window.AndroidAutoBridge);
  }

  function sendBridgeCommand(action, extra = {}) {
    const bridge = window.CarPlayBridge || window.AndroidAutoBridge;
    try {
      if (bridge) {
        if (action === 'play' && typeof bridge.play === 'function') bridge.play();
        else if (action === 'pause' && typeof bridge.pause === 'function') bridge.pause();
        else if (action === 'prev' && typeof bridge.prev === 'function') bridge.prev();
        else if (action === 'next' && typeof bridge.next === 'function') bridge.next();
        else if (action === 'mute' && typeof bridge.setMuted === 'function') bridge.setMuted(!!extra.muted);
        else if (typeof bridge.command === 'function') bridge.command(action, extra);
      }
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(Object.assign({ source: 'car-home', type: 'carplay:command', action }, extra), '*');
      }
    } catch (_) {}
  }

  function syncMediaSessionMeta(track) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title || 'Car Home',
        artist: track.sub || 'CarPlay music'
      });
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    } catch (_) {}
  }

  function bindCarPlayListeners() {
    // Allow native Android/iOS head unit WebView to push CarPlay media & map updates directly
    window.carHomeSetMedia = (info) => {
      if (!info) return;
      carPlayMedia = {
        title: info.title || 'CarPlay Audio',
        sub: info.artist ? `${info.artist} • ${info.source || 'CarPlay'}` : (info.source || 'CarPlay music'),
        isCarPlay: true
      };
      if (typeof info.playing === 'boolean') isPlaying = info.playing;
      renderSideColumn();
      renderCenterColumn();
    };

    window.carHomeSetWeather = (info) => {
      if (!info || typeof info !== 'object') return;
      const aqiVal = Math.round(Number(info.aqi ?? 50));
      const aqiMeta = aqiToMeta(aqiVal);
      const codeInfo = typeof info.weatherCode === 'number' ? wmoToInfo(info.weatherCode) : null;
      const iconKey = ICONS[info.icon] ? info.icon : (codeInfo ? codeInfo.icon : 'sun');
      androidAutoWeather = {
        temp: Math.round(Number(info.temp ?? 21)),
        desc: info.desc || (codeInfo ? codeInfo.desc : 'Clear'),
        icon: iconKey,
        alert: typeof info.alert === 'boolean' ? info.alert : (codeInfo ? codeInfo.alert : false),
        aqi: aqiVal,
        aqiLabel: info.aqiLabel || aqiMeta.label,
        color: info.color || aqiMeta.color,
        source: info.source || 'Android Auto'
      };
      const now = new Date();
      weatherUpdatedAt = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (state.weatherMode === 'sample') state.weatherMode = 'auto';
      renderCenterColumn();
      if (activePanel === 'weather') renderPanelContent('weather');
    };

    window.carHomeSetTpms = (info) => {
      if (!info || typeof info !== 'object') return;
      const norm = (w, fb) => ({
        psi: Number((w && w.psi) ?? fb.psi),
        temp: Number((w && w.temp) ?? fb.temp),
        bat: w && w.bat != null ? Number(w.bat) : fb.bat
      });
      tpmsBridgeData = {
        fl: norm(info.fl, state.tpms.fl),
        fr: norm(info.fr, state.tpms.fr),
        rl: norm(info.rl, state.tpms.rl),
        rr: norm(info.rr, state.tpms.rr),
        source: info.source || 'TREEL App',
        live: true
      };
      const now = new Date();
      tpmsUpdatedAt = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      renderTpmsCard();
      if (activePanel === 'tpms') renderPanelContent('tpms');
    };

    window.carHomeSetAndroidApps = (apps) => {
      if (!Array.isArray(apps)) return;
      androidAppsList = apps;
      if (activePanel === 'apps') renderPanelContent('apps');
    };

    window.addEventListener('message', (event) => {
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'carplay:media') {
        window.carHomeSetMedia(msg);
      } else if (msg.type === 'androidauto:weather' || msg.type === 'carplay:weather') {
        window.carHomeSetWeather(msg);
      } else if (msg.type === 'treel:tpms' || msg.type === 'androidauto:tpms' || msg.type === 'carplay:tpms') {
        window.carHomeSetTpms(msg);
      } else if (msg.type === 'android:apps' && Array.isArray(msg.apps)) {
        window.carHomeSetAndroidApps(msg.apps);
      } else if (msg.type === 'carplay:map') {
        if (msg.url) {
          state.mapSource = 'custom';
          state.customMapUrl = msg.url;
          saveState();
          renderCenterColumn();
        }
        if (mapViewMode !== 'closed') updateMapEmbed();
      }
    });

    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.setActionHandler('play', () => {
          isPlaying = true; sendBridgeCommand('play'); renderSideColumn(); syncAudioPlayback();
        });
        navigator.mediaSession.setActionHandler('pause', () => {
          isPlaying = false; sendBridgeCommand('pause'); renderSideColumn(); syncAudioPlayback();
        });
        navigator.mediaSession.setActionHandler('previoustrack', () => {
          sendBridgeCommand('prev');
          if (!carPlayMedia) {
            const total = localTracks.length || DEFAULT_TRACKS.length;
            currentTrackIndex = (currentTrackIndex - 1 + total) % total;
          }
          renderSideColumn(); syncAudioPlayback();
        });
        navigator.mediaSession.setActionHandler('nexttrack', () => {
          sendBridgeCommand('next');
          if (!carPlayMedia) {
            const total = localTracks.length || DEFAULT_TRACKS.length;
            currentTrackIndex = (currentTrackIndex + 1) % total;
          }
          renderSideColumn(); syncAudioPlayback();
        });
      } catch (_) {}
    }
  }

  function getActiveTrack() {
    if (carPlayMedia) return carPlayMedia;
    if (localTracks.length) {
      const f = localTracks[currentTrackIndex % localTracks.length];
      return { title: f.name.replace(/\.[^.]+$/, ''), sub: 'Local audio file', isLocal: true, file: f };
    }
    const base = DEFAULT_TRACKS[currentTrackIndex % DEFAULT_TRACKS.length];
    return {
      title: base.title,
      sub: hasExternalBridge() ? 'CarPlay music' : 'CarPlay music • Ready',
      freq: base.freq
    };
  }

  function stopSynth() {
    synthOscs.forEach((o) => { try { o.stop(); } catch (_) {} });
    synthOscs = [];
  }

  function syncAudioPlayback() {
    const track = getActiveTrack();
    if (track.isLocal) {
      stopSynth();
      if (audioEl.dataset.srcName !== track.file.name) {
        audioEl.src = URL.createObjectURL(track.file);
        audioEl.dataset.srcName = track.file.name;
      }
      audioEl.muted = isMuted;
      if (isPlaying) audioEl.play().catch(() => {});
      else audioEl.pause();
      return;
    }
    audioEl.pause();
    if (!isPlaying || isMuted) {
      stopSynth();
      return;
    }
    // Keep silent until user interacts (browser autoplay policy)
    if (!audioCtx) return;
    stopSynth();
    try {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      synthGain = audioCtx.createGain();
      synthGain.gain.value = 0.025;
      synthGain.connect(audioCtx.destination);
      [track.freq, track.freq * 1.25, track.freq * 1.5].forEach((f) => {
        const osc = audioCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        osc.connect(synthGain);
        osc.start();
        synthOscs.push(osc);
      });
    } catch (_) {}
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
  }

  /* ---------- Start-up Splash Animation & Welcome Voice ---------- */
  function playStartupAnimation() {
    const overlay = $('startupOverlay');
    const canvas = $('startupCanvas');
    const car = $('startupCar');
    car.innerHTML = state.customCarPhoto
      ? `<img src="${state.customCarPhoto}" style="max-width:100%;max-height:110px;object-fit:contain;" alt="Car" />`
      : renderCarSvg(state.carShape, state.carColor);
    // Reset CSS animation
    car.style.animation = 'none';
    void car.offsetWidth;
    car.style.animation = '';
    overlay.hidden = false;
    overlay.classList.remove('fading');

    let stopped = false;
    const start = performance.now();
    function tick(now) {
      if (stopped) return;
      const p = Math.min(1, (now - start) / 1400);
      drawDotArcGauge(canvas, p * (state.hasFuelLog ? state.fuelPct / 100 : 1), { ambientOnly: false, hideLabels: true });
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(dismiss, 350);
    }
    requestAnimationFrame(tick);

    const dismiss = () => {
      if (stopped) return;
      stopped = true;
      overlay.classList.add('fading');
      setTimeout(() => { overlay.hidden = true; }, 430);
    };
    overlay.onclick = dismiss;
  }

  function speakWelcome() {
    if (state.welcomeVoice !== 'tts' || !('speechSynthesis' in window)) return;
    setTimeout(() => {
      const u = new SpeechSynthesisUtterance('Welcome. Have a safe drive.');
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    }, (state.welcomeDelaySec || 1) * 1000);
  }

  /* ---------- Event Wiring ---------- */
  function wireEvents() {
    $('heroTapBtn').addEventListener('click', () => openPanel('engine'));
    $('heroDriveChip').addEventListener('click', (e) => {
      e.stopPropagation();
      if (getCurrentSpeedKmh() > 0.5) {
        state.simSpeed = 0;
        if (state.liveGps) gpsSpeedKmh = 0;
      } else {
        state.simSpeed = 46;
      }
      saveState();
      renderHero();
      renderCenterColumn();
      showToast(state.simSpeed > 0 ? 'Driving preview (46 km/h)' : 'Parked view');
    });

    $('openMapBtn').addEventListener('click', () => setMapViewMode('split', 'here'));
    $('mapMaximizeBtn').addEventListener('click', () => setMapViewMode('split', 'here'));
    $('mapMinimizeBtn').addEventListener('click', () => {
      setMapViewMode(mapViewMode === 'full' ? 'split' : 'closed');
    });
    $('mapFullToggleBtn').addEventListener('click', () => {
      setMapViewMode(mapViewMode === 'full' ? 'split' : 'full');
    });
    $('mapExternalBtn').addEventListener('click', () => {
      const q = resolveMapQuery(mapDestKey);
      if (mapDestKey === 'here') openMaps('');
      else if (mapDestKey === 'fuel' || mapDestKey === 'parking') openMapsSearch(q);
      else openMaps(q);
    });
    $('mapOfflineOpenBtn').addEventListener('click', () => openMaps(''));
    document.querySelectorAll('[data-map-dest]').forEach((btn) => {
      btn.addEventListener('click', () => setMapViewMode(mapViewMode === 'closed' ? 'split' : mapViewMode, btn.dataset.mapDest));
    });

    $('navWorkBtn').addEventListener('click', () => setMapViewMode('split', 'work'));
    $('navHomeBtn').addEventListener('click', () => setMapViewMode('split', 'home'));
    $('androidAutoBtn').addEventListener('click', () => showToast('Android Auto / CarPlay bridge ready'));
    $('envCardBtn').addEventListener('click', () => openPanel('weather'));

    $('actionTopBtn').addEventListener('click', () => {
      if (getCurrentSpeedKmh() > 0.5) {
        setMapViewMode('split', 'fuel');
      } else if (state.hasFuelLog) {
        openPanel('fuel');
      } else {
        if (parkingTimerStart) {
          parkingTimerStart = null;
          clearInterval(parkingTimerInterval);
          parkingTimerInterval = null;
          showToast('Parking timer stopped');
        } else {
          parkingTimerStart = Date.now();
          parkingTimerInterval = setInterval(renderCenterColumn, 1000);
          showToast('Parking timer started');
        }
        renderCenterColumn();
      }
    });

    $('actionBottomBtn').addEventListener('click', () => {
      if (getCurrentSpeedKmh() > 0.5 || !state.hasFuelLog) {
        setMapViewMode('split', getCurrentSpeedKmh() > 0.5 ? 'parking' : 'fuel');
      } else {
        openPanel('docs');
      }
    });

    $('overlayCloseBtn').addEventListener('click', closePanel);
    $('tpmsCardBtn').addEventListener('click', () => openPanel('tpms'));

    $('musicMetaBtn').addEventListener('click', () => $('localAudioInput').click());
    $('prevTrackBtn').addEventListener('click', () => {
      ensureAudioCtx();
      sendBridgeCommand('prev');
      if (!carPlayMedia) {
        const total = localTracks.length || DEFAULT_TRACKS.length;
        currentTrackIndex = (currentTrackIndex - 1 + total) % total;
      }
      renderSideColumn();
      syncAudioPlayback();
    });
    $('nextTrackBtn').addEventListener('click', () => {
      ensureAudioCtx();
      sendBridgeCommand('next');
      if (!carPlayMedia) {
        const total = localTracks.length || DEFAULT_TRACKS.length;
        currentTrackIndex = (currentTrackIndex + 1) % total;
      }
      renderSideColumn();
      syncAudioPlayback();
    });
    $('playPauseBtn').addEventListener('click', () => {
      ensureAudioCtx();
      isPlaying = !isPlaying;
      sendBridgeCommand(isPlaying ? 'play' : 'pause');
      renderSideColumn();
      syncAudioPlayback();
      if (hasExternalBridge()) {
        showToast(isPlaying ? 'CarPlay: Playing' : 'CarPlay: Paused');
      }
    });
    $('muteBtn').addEventListener('click', () => {
      isMuted = !isMuted;
      sendBridgeCommand('mute', { muted: isMuted });
      renderSideColumn();
      syncAudioPlayback();
    });

    audioEl.addEventListener('ended', () => {
      if (localTracks.length) {
        currentTrackIndex = (currentTrackIndex + 1) % localTracks.length;
        renderSideColumn();
        syncAudioPlayback();
      }
    });

    $('carPhotoInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) processCarPhoto(file);
      e.target.value = '';
    });

    $('docFileInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file && uploadingDocKey) {
        processDocPhoto(file, uploadingDocKey);
      }
      e.target.value = '';
    });

    $('localAudioInput').addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length) {
        localTracks = files;
        currentTrackIndex = 0;
        isPlaying = true;
        renderSideColumn();
        syncAudioPlayback();
        showToast(`Loaded ${files.length} audio file(s)`);
      }
      e.target.value = '';
    });

    window.addEventListener('resize', () => {
      drawDotArcGauge(gaugeCanvas, gaugeDisplayedPct, { ambientOnly: !state.hasFuelLog });
    });

    // Periodic tick for clock (No Fuel Log mode) & simulated trip progress
    setInterval(() => {
      updateClockInHero();
      if (state.simSpeed > 0 && !(state.liveGps && gpsSpeedKmh !== null)) {
        tripSeconds += 1;
        tripKm += state.simSpeed / 3600;
        if (activePanel !== 'engine') renderHero();
      }
    }, 1000);
  }

  /* ---------- Init ---------- */
  function init() {
    bindCarPlayListeners();
    wireEvents();
    renderAll();
    requestAnimationFrame(() => {
      drawDotArcGauge(gaugeCanvas, gaugeDisplayedPct, { ambientOnly: !state.hasFuelLog });
    });
    if (state.tpms.sourceMode !== 'sample') requestTpmsFromBridge();
    if (state.liveGps) toggleGps(true);
    if (state.weatherMode === 'auto' || state.weatherMode === 'live') {
      fetchLiveWeather(true);
      weatherTimer = setInterval(() => {
        if (state.weatherMode === 'auto' || state.weatherMode === 'live') fetchLiveWeather(true);
      }, 15 * 60 * 1000);
    } else if (state.weatherMode === 'androidauto') {
      requestAndroidAutoWeather();
    }
    if (state.startupEnabled) playStartupAnimation();
    if (state.welcomeVoice !== 'off') speakWelcome();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  init();
})();
