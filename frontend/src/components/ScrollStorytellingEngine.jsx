import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  CloudRain,
  Droplets,
  Wind,
  AlertTriangle,
  MapPin,
  TrendingUp,
  TrendingDown,
  Truck,
  Users,
  Shield,
  LifeBuoy,
  Volume2,
  VolumeX,
  Play,
  Square,
  CheckCircle2,
  Phone,
  Radio,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Navigation,
  Compass,
  Layers,
  Activity,
  Check,
  Share2,
  Clock,
  Sparkles,
  BarChart3,
  Calendar
} from 'lucide-react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine
} from 'recharts';
import { SEVEN_SISTERS_DATA, COMMAND_INCIDENTS } from './CommandCentre3D/geoUtils';

// Hydrological Barometer Datasets (CWC Monitoring Stations with individual datums)
const riverGaugeStations = [
  {
    id: 'guwahati-pandu',
    name: 'Brahmaputra (Guwahati / Pandu)',
    stationCode: 'CWC-NER-04',
    currentLevel: 49.80,
    dangerLevel: 50.40,
    warningLevel: 49.50,
    trend: 'Rising (+0.12m/hr)',
    isRising: true,
    status: 'WARNING',
    unit: 'meters (MSL)',
    lastUpdated: '12 mins ago',
    history: [
      { time: '00:00', level: 48.90 },
      { time: '04:00', level: 49.15 },
      { time: '08:00', level: 49.40 },
      { time: '12:00', level: 49.65 },
      { time: '16:00', level: 49.80 },
      { time: '20:00 (Fcst)', level: 50.10 }
    ]
  },
  {
    id: 'silchar-annapurna',
    name: 'Barak River (Silchar Annapurna Ghat)',
    stationCode: 'CWC-NER-01',
    currentLevel: 19.83,
    dangerLevel: 19.80,
    warningLevel: 19.20,
    trend: 'Rising (+0.18m/hr)',
    isRising: true,
    status: 'CRITICAL',
    unit: 'meters (MSL)',
    lastUpdated: '8 mins ago',
    history: [
      { time: '00:00', level: 19.10 },
      { time: '04:00', level: 19.35 },
      { time: '08:00', level: 19.55 },
      { time: '12:00', level: 19.72 },
      { time: '16:00', level: 19.83 },
      { time: '20:00 (Fcst)', level: 20.05 }
    ]
  },
  {
    id: 'dibrugarh-matiaghat',
    name: 'Brahmaputra (Dibrugarh Matiaghat)',
    stationCode: 'CWC-NER-02',
    currentLevel: 104.20,
    dangerLevel: 105.70,
    warningLevel: 104.50,
    trend: 'Rising (+0.08m/hr)',
    isRising: true,
    status: 'WATCH',
    unit: 'meters (MSL)',
    lastUpdated: '25 mins ago',
    history: [
      { time: '00:00', level: 103.50 },
      { time: '04:00', level: 103.75 },
      { time: '08:00', level: 103.95 },
      { time: '12:00', level: 104.10 },
      { time: '16:00', level: 104.20 },
      { time: '20:00 (Fcst)', level: 104.45 }
    ]
  },
  {
    id: 'sevoke-gorge',
    name: 'Teesta River (Sevoke Gorge Basin)',
    stationCode: 'CWC-NER-07',
    currentLevel: 114.20,
    dangerLevel: 118.00,
    warningLevel: 116.50,
    trend: 'Falling (-0.05m/hr)',
    isRising: false,
    status: 'NORMAL',
    unit: 'meters (MSL)',
    lastUpdated: '35 mins ago',
    history: [
      { time: '00:00', level: 115.10 },
      { time: '04:00', level: 114.85 },
      { time: '08:00', level: 114.60 },
      { time: '12:00', level: 114.35 },
      { time: '16:00', level: 114.20 },
      { time: '20:00 (Fcst)', level: 114.05 }
    ]
  }
];

// Rainfall Intelligence datasets
const rainfallPeriodData = {
  '24h': [
    { state: 'Assam', rain: 48, normal: 22, anomaly: '+118%' },
    { state: 'Arunachal', rain: 32, normal: 28, anomaly: '+14%' },
    { state: 'Meghalaya', rain: 64, normal: 35, anomaly: '+82%' },
    { state: 'Nagaland', rain: 24, normal: 18, anomaly: '+33%' },
    { state: 'Manipur', rain: 28, normal: 16, anomaly: '+75%' },
    { state: 'Mizoram', rain: 12, normal: 15, anomaly: '-20%' },
    { state: 'Tripura', rain: 18, normal: 16, anomaly: '+12%' }
  ],
  '7d': [
    { state: 'Assam', rain: 284, normal: 140, anomaly: '+102%' },
    { state: 'Arunachal', rain: 198, normal: 165, anomaly: '+20%' },
    { state: 'Meghalaya', rain: 395, normal: 210, anomaly: '+88%' },
    { state: 'Nagaland', rain: 142, normal: 115, anomaly: '+23%' },
    { state: 'Manipur', rain: 168, normal: 110, anomaly: '+52%' },
    { state: 'Mizoram', rain: 88, normal: 95, anomaly: '-7%' },
    { state: 'Tripura', rain: 115, normal: 105, anomaly: '+9%' }
  ],
  '30d': [
    { state: 'Assam', rain: 840, normal: 520, anomaly: '+61%' },
    { state: 'Arunachal', rain: 610, normal: 580, anomaly: '+5%' },
    { state: 'Meghalaya', rain: 1240, normal: 780, anomaly: '+59%' },
    { state: 'Nagaland', rain: 460, normal: 420, anomaly: '+9%' },
    { state: 'Manipur', rain: 510, normal: 430, anomaly: '+18%' },
    { state: 'Mizoram', rain: 320, normal: 360, anomaly: '-11%' },
    { state: 'Tripura', rain: 390, normal: 380, anomaly: '+2%' }
  ]
};

// Emergency Highway Corridors
const highwayCorridors = [
  {
    id: 'NH-27',
    name: 'NH-27 (East-West Highway Corridor)',
    route: 'Siliguri ➔ Guwahati ➔ Nagaon ➔ Lumding ➔ Silchar',
    status: 'CAUTION',
    statusColor: '#F59E0B',
    passability: 68,
    lengthKm: '650 km',
    activeAlert: 'Landslide risk near Dima Hasao section (KM 184-192)',
    transitNotice: 'Single-lane managed convoy for heavy relief trucks.'
  },
  {
    id: 'NH-2',
    name: 'NH-2 (Indo-Myanmar Trade Lifeline)',
    route: 'Dimapur ➔ Kohima ➔ Imphal ➔ Moreh Border',
    status: 'BLOCKED',
    statusColor: '#EF4444',
    passability: 38,
    lengthKm: '310 km',
    activeAlert: 'Severe mudslide at Mao Gate - Highway fully blocked',
    transitNotice: 'Excavators actively clearing 400 metric tonnes of debris.'
  },
  {
    id: 'NH-6',
    name: 'NH-6 (Guwahati-Shillong-Silchar Axis)',
    route: 'Jorabat ➔ Shillong ➔ Jowai ➔ Silchar',
    status: 'OPERATIONAL',
    statusColor: '#20C9BD',
    passability: 92,
    lengthKm: '330 km',
    activeAlert: 'Clear passage; light fog in Meghalaya escarpment',
    transitNotice: 'Full convoy clearance granted by Highway Police.'
  },
  {
    id: 'NH-10',
    name: 'NH-10 (North Bengal & Sikkim Lifeline)',
    route: 'Siliguri ➔ Sevoke ➔ Teesta Bazar ➔ Rangpo',
    status: 'CAUTION',
    statusColor: '#F59E0B',
    passability: 74,
    lengthKm: '115 km',
    activeAlert: 'Waterlogging near 29th Mile Teesta riverbank',
    transitNotice: 'Alternating one-way traffic between 06:00 and 18:00.'
  }
];

// Emergency Fleets & Telemetry
const emergencyFleets = [
  {
    id: 'FLEET-ALPHA-1',
    name: 'Convoy Alpha-1 (NDRF Heavy Rescue)',
    driver: 'Capt. R. Borah',
    phone: '+91 94350 12044',
    payload: 'Boats, Inflatable Rigs & Diving Units',
    location: 'NH-27 Near Nagaon Bypass',
    speed: '54 km/h',
    bearing: 'East (84°)',
    status: 'In Transit to Dhemaji',
    destination: 'Dhemaji HQ',
    telemetryMode: 'Live AWS GPS Stream'
  },
  {
    id: 'FLEET-BRAVO-2',
    name: 'Convoy Bravo-2 (Medical Oxygen & Plasma)',
    driver: 'Sub-Insp. K. Sarma',
    phone: '+91 98640 55192',
    payload: 'Emergency Oxygen Cylinders & First Aid',
    location: 'Shillong Bypass (NH-6)',
    speed: '42 km/h',
    bearing: 'South-East (135°)',
    status: 'En Route to Silchar Medical College',
    destination: 'Silchar SMCH',
    telemetryMode: 'Live AWS GPS Stream'
  },
  {
    id: 'FLEET-CHARLIE-3',
    name: 'Convoy Charlie-3 (PWD Earthmovers)',
    driver: 'Eng. T. Jamir',
    phone: '+91 94360 88211',
    payload: 'Tracked Excavators & Bulldozers',
    location: 'Dimapur Railhead',
    speed: '30 km/h',
    bearing: 'South (180°)',
    status: 'Dispatched to Mao Gate Landslide',
    destination: 'Mao Gate (NH-2)',
    telemetryMode: 'Live AWS GPS Stream'
  },
  {
    id: 'FLEET-DELTA-4',
    name: 'Convoy Delta-4 (Potable Water & Rations)',
    driver: 'Havildar N. Debbarma',
    phone: '+91 94361 44320',
    payload: '15,000 Litres Water & 2,500 Ration Kits',
    location: 'Agartala Central Relief Depot',
    speed: '0 km/h (Staged)',
    bearing: 'Stationary',
    status: 'Standing by for Deployment',
    destination: 'Dharmanagar Buffer',
    telemetryMode: 'Simulated Edge Standby'
  }
];

// Relief Shelters & Evacuation Centers
const reliefCamps = [
  {
    id: 'CAMP-01',
    name: 'Sarusajai Indoor Relief Camp',
    district: 'Guwahati, Kamrup Metro',
    totalCapacity: 1200,
    currentOccupancy: 620,
    availableBeds: 580,
    doctorsOnSite: 4,
    foodStatus: 'Abundant (7 Days Buffer)',
    status: 'ACTIVE'
  },
  {
    id: 'CAMP-02',
    name: 'Haflong District Sports Complex',
    district: 'Haflong, Dima Hasao',
    totalCapacity: 800,
    currentOccupancy: 540,
    availableBeds: 260,
    doctorsOnSite: 2,
    foodStatus: 'Adequate (4 Days Buffer)',
    status: 'ACTIVE'
  },
  {
    id: 'CAMP-03',
    name: 'Silchar Circuit House Community Shelter',
    district: 'Silchar, Cachar',
    totalCapacity: 950,
    currentOccupancy: 780,
    availableBeds: 170,
    doctorsOnSite: 3,
    foodStatus: 'Resupply in Progress',
    status: 'HIGH OCCUPANCY'
  },
  {
    id: 'CAMP-04',
    name: 'Imphal Valley Multipurpose Hall',
    district: 'Imphal West, Manipur',
    totalCapacity: 600,
    currentOccupancy: 210,
    availableBeds: 390,
    doctorsOnSite: 2,
    foodStatus: 'Abundant (10 Days Buffer)',
    status: 'ACTIVE'
  }
];

export const ScrollStorytellingEngine = ({ onFocusState, onSelectIncident }) => {
  const { setActiveTab } = useApp();

  // Selected State Filter
  const [activeStateKey, setActiveStateKey] = useState('assam');
  const [rainfallPeriod, setRainfallPeriod] = useState('24h');
  const [selectedStation, setSelectedStation] = useState(riverGaugeStations[0]);

  // AI Speech Synthesis state
  const [broadcastLang, setBroadcastLang] = useState('en');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Interactive Go-Bag Checklist
  const [goBag, setGoBag] = useState({
    water: true,
    flashlight: true,
    firstaid: false,
    documents: true,
    food: false
  });

  // 1-Tap I Am Safe check-in state
  const [safeStatus, setSafeStatus] = useState(null); // null | 'broadcasting' | 'confirmed'

  const activeState = SEVEN_SISTERS_DATA[activeStateKey] || SEVEN_SISTERS_DATA.assam;

  // Audio advisory playback handler
  const handleToggleAudio = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    const messages = {
      en: `NERIS Emergency Advisory: Continuous monsoonal rainfall active across the Brahmaputra and Barak basins. High alert in Dhemaji and Dima Hasao. Citizens are advised to avoid low-lying river embankments. Dial 112 for emergency rescue.`,
      as: `নেৰিছ জৰুৰী সতৰ্কবাৰ্তা: ব্ৰহ্মপুত্ৰ আৰু বৰাক উপত্যকাত ধাৰাসাৰ বৰষুণ অব্যাহত। ধেমাজি আৰু ডিমা হাচাওত সতৰ্কতা জাৰি কৰা হৈছে। উদ্ধাৰৰ বাবে ১১২ নম্বৰত যোগাযোগ কৰক।`,
      bn: `নেরিস জরুরি সতর্কতা: ব্রহ্মপুত্র ও বরাক অববাহিকায় ভারী বৃষ্টিপাত অব্যাহত। ধেমাজি ও ডিমা হাসাও জেলায় সতর্কতা জারি। জরুরি উদ্ধারের জন্য ১১২ নম্বরে ডায়াল করুন।`,
      hi: `नेरिस आपातकालीन चेतावनी: ब्रह्मपुत्र और बराक बेसिन में लगातार भारी वर्षा जारी है। धेमाजी और दीमा हसाओ में सतर्कता बरतें। सहायता हेतु 112 डायल करें।`
    };

    const text = messages[broadcastLang] || messages.en;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  // 1-Tap I Am Safe Check-in
  const handleSafeCheckIn = () => {
    setSafeStatus('broadcasting');
    setTimeout(() => {
      setSafeStatus('confirmed');
    }, 1200);
  };

  return (
    <div
      style={{
        width: '100%',
        color: '#E5F5F2',
        background: '#071F26',
        position: 'relative',
        zIndex: 20
      }}
      className="neris-scroll-story-engine"
    >
      {/* =========================================================================
          SECTION 2: SEVEN SISTERS REGIONAL INTELLIGENCE (Compact Threat Matrix)
          ========================================================================= */}
      <section
        id="section-regional-threat"
        style={{
          padding: '80px 24px 60px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ marginBottom: '32px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(32, 201, 189, 0.15)',
              border: '1px solid rgba(32, 201, 189, 0.35)',
              color: '#75E5D2',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <Activity size={14} color="#20C9BD" />
            <span>Section 02 • Regional Hazard Intelligence</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#E5F5F2',
              letterSpacing: '-0.01em',
              margin: '0 0 8px 0'
            }}
          >
            Seven Sisters State Threat Matrix
          </h2>

          <p style={{ fontSize: '0.88rem', color: '#91AAA9', maxWidth: '780px', margin: 0 }}>
            Unified composite disaster risk indices for Northeast India. Consolidated from meteorological rainfall telemetry, river basin surcharges, and highway passability metrics.
          </p>
        </div>

        {/* Compact Horizontal Threat Matrix Bars (Inspired by Reference C) */}
        <div
          style={{
            background: 'rgba(18, 60, 67, 0.75)',
            border: '1px solid rgba(117, 229, 210, 0.22)',
            borderRadius: '16px',
            padding: '20px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 12px 36px rgba(7, 31, 38, 0.7)'
          }}
        >
          {/* Header Metric Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '180px 1fr 140px 100px 120px',
              padding: '0 12px 12px',
              borderBottom: '1px solid rgba(117, 229, 210, 0.16)',
              fontSize: '0.70rem',
              fontWeight: 800,
              color: '#91AAA9',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}
            className="hidden md:grid"
          >
            <span>State / Territory</span>
            <span>Composite Risk Barometer (0 - 100)</span>
            <span>Advisory Level</span>
            <span>Rainfall</span>
            <span style={{ textAlign: 'right' }}>Action</span>
          </div>

          {/* State Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
            {Object.keys(SEVEN_SISTERS_DATA).map((key) => {
              const st = SEVEN_SISTERS_DATA[key];
              const isSelected = activeStateKey === key;
              const barColor =
                st.riskScore >= 75 ? '#EF4444' : st.riskScore >= 50 ? '#F59E0B' : '#20C9BD';

              return (
                <div
                  key={key}
                  onClick={() => {
                    setActiveStateKey(key);
                    if (onFocusState) onFocusState(key);
                  }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    alignItems: 'center',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: isSelected ? 'rgba(32, 201, 189, 0.16)' : 'rgba(11, 48, 56, 0.55)',
                    border: isSelected
                      ? '1px solid rgba(117, 229, 210, 0.65)'
                      : '1px solid rgba(117, 229, 210, 0.12)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    gap: '12px'
                  }}
                  className="hover:border-teal-400"
                >
                  {/* State Name & Capital */}
                  <div>
                    <div style={{ fontSize: '0.90rem', fontWeight: 800, color: '#E5F5F2' }}>
                      {st.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#91AAA9' }}>{st.capital}</div>
                  </div>

                  {/* Horizontal Segmented Bar Meter */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        flex: 1,
                        height: '10px',
                        background: 'rgba(7, 31, 38, 0.8)',
                        borderRadius: '999px',
                        overflow: 'hidden',
                        position: 'relative'
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${st.riskScore}%`,
                          background: `linear-gradient(90deg, #087F83, ${barColor})`,
                          borderRadius: '999px',
                          boxShadow: `0 0 10px ${barColor}`
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 800, color: barColor, minWidth: '32px' }}>
                      {st.riskScore}
                    </span>
                  </div>

                  {/* Advisory Tag */}
                  <div>
                    <span
                      style={{
                        fontSize: '0.70rem',
                        fontWeight: 800,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: `${barColor}22`,
                        border: `1px solid ${barColor}66`,
                        color: barColor
                      }}
                    >
                      {st.riskLevel}
                    </span>
                  </div>

                  {/* Weather Snapshot */}
                  <div style={{ fontSize: '0.78rem', color: '#E5F5F2', fontWeight: 600 }}>
                    {st.weather.temp} • {st.weather.rain}
                  </div>

                  {/* Inspect Button */}
                  <div style={{ textAlign: 'right' }}>
                    <button
                      style={{
                        background: 'rgba(32, 201, 189, 0.15)',
                        border: '1px solid rgba(117, 229, 210, 0.35)',
                        padding: '5px 12px',
                        borderRadius: '6px',
                        color: '#75E5D2',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      Focus 3D Map
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: RIVER & HYDROLOGICAL INTELLIGENCE (Time Series Hydrographs)
          ========================================================================= */}
      <section
        id="section-hydrological"
        style={{
          padding: '40px 24px 60px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(32, 201, 189, 0.15)',
              border: '1px solid rgba(32, 201, 189, 0.35)',
              color: '#75E5D2',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <Droplets size={14} color="#20C9BD" />
            <span>Section 03 • Hydrological Monitoring</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#E5F5F2',
              letterSpacing: '-0.01em',
              margin: '0 0 8px 0'
            }}
          >
            Live River Hydrograph Barometer (CWC Telemetry)
          </h2>

          <p style={{ fontSize: '0.88rem', color: '#91AAA9', maxWidth: '780px', margin: 0 }}>
            Real-time water levels from Central Water Commission gauge stations. Individual station scales applied so differing gauge datums are accurately represented.
          </p>
        </div>

        {/* Gauge Station Cards & Time Series Visualizer */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
          {riverGaugeStations.map((station) => {
            const isDanger = station.currentLevel >= station.dangerLevel;
            const isWarning = station.currentLevel >= station.warningLevel;
            const statusColor = isDanger ? '#EF4444' : isWarning ? '#F59E0B' : '#20C9BD';

            return (
              <div
                key={station.id}
                style={{
                  background: 'rgba(18, 60, 67, 0.75)',
                  border: `1px solid ${statusColor}44`,
                  borderRadius: '16px',
                  padding: '20px',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 10px 30px rgba(7, 31, 38, 0.65)'
                }}
              >
                {/* Station Title */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#E5F5F2', margin: 0 }}>
                      {station.name}
                    </h3>
                    <div style={{ fontSize: '0.70rem', color: '#91AAA9' }}>
                      Station: {station.stationCode} • Updated {station.lastUpdated}
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: `${statusColor}22`,
                      border: `1px solid ${statusColor}66`,
                      color: statusColor
                    }}
                  >
                    {station.status}
                  </span>
                </div>

                {/* Level Metrics */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '14px' }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 900, color: statusColor, letterSpacing: '-0.02em' }}>
                    {station.currentLevel.toFixed(2)}m
                  </span>
                  <span style={{ fontSize: '0.74rem', color: '#91AAA9' }}>
                    (Danger: {station.dangerLevel.toFixed(2)}m)
                  </span>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: station.isRising ? '#F87171' : '#34D399', marginLeft: 'auto' }}>
                    {station.trend}
                  </span>
                </div>

                {/* Individual Time-Series Line Chart */}
                <div style={{ height: '140px', width: '100%', marginTop: '10px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={station.history} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(117, 229, 210, 0.1)" />
                      <XAxis dataKey="time" stroke="rgba(229, 245, 242, 0.4)" fontSize={9} />
                      <YAxis
                        stroke="rgba(229, 245, 242, 0.4)"
                        fontSize={9}
                        domain={['dataMin - 0.5', 'dataMax + 0.5']}
                      />
                      <Tooltip
                        contentStyle={{
                          background: 'rgba(11, 48, 56, 0.95)',
                          border: `1px solid ${statusColor}`,
                          borderRadius: '8px',
                          fontSize: '11px',
                          color: '#E5F5F2'
                        }}
                      />
                      <ReferenceLine
                        y={station.dangerLevel}
                        label={{ value: 'Danger', fill: '#EF4444', fontSize: 9 }}
                        stroke="#EF4444"
                        strokeDasharray="4 4"
                      />
                      <Line
                        type="monotone"
                        dataKey="level"
                        stroke={statusColor}
                        strokeWidth={2.5}
                        dot={{ r: 3, fill: statusColor }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: WEATHER & RAINFALL INTELLIGENCE
          ========================================================================= */}
      <section
        id="section-weather"
        style={{
          padding: '40px 24px 60px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: '999px',
                background: 'rgba(32, 201, 189, 0.15)',
                border: '1px solid rgba(32, 201, 189, 0.35)',
                color: '#75E5D2',
                fontSize: '0.74rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '10px'
              }}
            >
              <CloudRain size={14} color="#20C9BD" />
              <span>Section 04 • Precipitation Analytics</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
                fontWeight: 900,
                color: '#E5F5F2',
                margin: 0
              }}
            >
              State-Wise Rainfall Comparison
            </h2>
          </div>

          {/* Period Filter Tabs */}
          <div
            style={{
              display: 'flex',
              background: 'rgba(11, 48, 56, 0.8)',
              padding: '4px',
              borderRadius: '999px',
              border: '1px solid rgba(117, 229, 210, 0.25)'
            }}
          >
            {[
              { key: '24h', label: 'Last 24 Hours' },
              { key: '7d', label: '7-Day Total' },
              { key: '30d', label: '30-Day Monsoon' }
            ].map((p) => (
              <button
                key={p.key}
                onClick={() => setRainfallPeriod(p.key)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontSize: '0.76rem',
                  fontWeight: rainfallPeriod === p.key ? 800 : 600,
                  background: rainfallPeriod === p.key ? 'linear-gradient(135deg, #087F83, #20C9BD)' : 'transparent',
                  border: 'none',
                  color: rainfallPeriod === p.key ? '#FFFFFF' : '#91AAA9',
                  cursor: 'pointer'
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rainfall Bar Chart */}
        <div
          style={{
            background: 'rgba(18, 60, 67, 0.75)',
            border: '1px solid rgba(117, 229, 210, 0.22)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(20px)'
          }}
        >
          <div style={{ height: '240px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rainfallPeriodData[rainfallPeriod]} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(117, 229, 210, 0.1)" />
                <XAxis dataKey="state" stroke="rgba(229, 245, 242, 0.6)" fontSize={11} />
                <YAxis stroke="rgba(229, 245, 242, 0.6)" fontSize={11} unit=" mm" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(11, 48, 56, 0.95)',
                    border: '1px solid #20C9BD',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: '#E5F5F2'
                  }}
                />
                <Bar dataKey="rain" name="Observed Rain (mm)" fill="#20C9BD" radius={[6, 6, 0, 0]} />
                <Bar dataKey="normal" name="Normal Baseline (mm)" fill="#087F83" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: EMERGENCY CORRIDORS & ROUTE INTELLIGENCE
          ========================================================================= */}
      <section
        id="section-corridors"
        style={{
          padding: '40px 24px 60px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(32, 201, 189, 0.15)',
              border: '1px solid rgba(32, 201, 189, 0.35)',
              color: '#75E5D2',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <Navigation size={14} color="#20C9BD" />
            <span>Section 05 • Highway Lifelines</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#E5F5F2',
              margin: '0 0 8px 0'
            }}
          >
            Strategic Transit Corridors & Road Blockages
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#91AAA9', maxWidth: '780px', margin: 0 }}>
            Real-time highway passability along major interstate lifelines. Coordinated with Border Roads Organisation (BRO) and State PWD divisions.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {highwayCorridors.map((c) => (
            <div
              key={c.id}
              style={{
                background: 'rgba(18, 60, 67, 0.75)',
                border: '1px solid rgba(117, 229, 210, 0.22)',
                borderRadius: '14px',
                padding: '18px',
                backdropFilter: 'blur(16px)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#E5F5F2' }}>{c.id}</span>
                <span
                  style={{
                    fontSize: '0.70rem',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: `${c.statusColor}22`,
                    border: `1px solid ${c.statusColor}66`,
                    color: c.statusColor
                  }}
                >
                  {c.status}
                </span>
              </div>

              <div style={{ fontSize: '0.80rem', fontWeight: 700, color: '#20C9BD', marginBottom: '4px' }}>
                {c.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#91AAA9', marginBottom: '12px' }}>
                Route: {c.route} ({c.lengthKm})
              </div>

              {/* Passability Progress Bar */}
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.70rem', color: '#E5F5F2', marginBottom: '4px' }}>
                  <span>Passability Index</span>
                  <span style={{ fontWeight: 800, color: c.statusColor }}>{c.passability}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(7, 31, 38, 0.8)', borderRadius: '999px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${c.passability}%`,
                      background: c.statusColor,
                      boxShadow: `0 0 8px ${c.statusColor}`
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(7, 31, 38, 0.65)',
                  border: '1px solid rgba(117, 229, 210, 0.15)',
                  borderRadius: '8px',
                  padding: '8px 10px',
                  fontSize: '0.72rem',
                  color: '#E5F5F2'
                }}
              >
                ⚠️ {c.activeAlert}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FLEET & LOGISTICS TELEMETRY
          ========================================================================= */}
      <section
        id="section-fleets"
        style={{
          padding: '40px 24px 60px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(32, 201, 189, 0.15)',
              border: '1px solid rgba(32, 201, 189, 0.35)',
              color: '#75E5D2',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <Truck size={14} color="#20C9BD" />
            <span>Section 06 • Emergency Convoys</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#E5F5F2',
              margin: '0 0 8px 0'
            }}
          >
            Active Fleet Telemetry & Resource Dispatches
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#91AAA9', maxWidth: '780px', margin: 0 }}>
            Live status of heavy rescue, medical oxygen, and drinking water convoys across the Northeast corridor network.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {emergencyFleets.map((fleet) => (
            <div
              key={fleet.id}
              style={{
                background: 'rgba(18, 60, 67, 0.75)',
                border: '1px solid rgba(117, 229, 210, 0.22)',
                borderRadius: '14px',
                padding: '18px',
                backdropFilter: 'blur(16px)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#E5F5F2' }}>{fleet.name}</span>
                <span style={{ fontSize: '0.68rem', padding: '2px 6px', borderRadius: '4px', background: 'rgba(32, 201, 189, 0.2)', color: '#75E5D2' }}>
                  {fleet.speed}
                </span>
              </div>

              <div style={{ fontSize: '0.74rem', color: '#20C9BD', fontWeight: 600, marginBottom: '6px' }}>
                Payload: {fleet.payload}
              </div>

              <div style={{ fontSize: '0.72rem', color: '#91AAA9', marginBottom: '4px' }}>
                📍 Current: {fleet.location}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#91AAA9', marginBottom: '10px' }}>
                🎯 Destination: {fleet.destination}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(117, 229, 210, 0.15)', paddingTop: '8px', fontSize: '0.70rem', color: '#91AAA9' }}>
                <span>Driver: {fleet.driver}</span>
                <span style={{ color: '#20C9BD', fontWeight: 700 }}>{fleet.telemetryMode}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 & 8: INCIDENTS, RELIEF CAMPS & EVACUATION
          ========================================================================= */}
      <section
        id="section-relief-camps"
        style={{
          padding: '40px 24px 60px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(32, 201, 189, 0.15)',
              border: '1px solid rgba(32, 201, 189, 0.35)',
              color: '#75E5D2',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <LifeBuoy size={14} color="#20C9BD" />
            <span>Section 07 & 08 • Evacuation & Shelters</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#E5F5F2',
              margin: '0 0 8px 0'
            }}
          >
            Designated Relief Shelters & Capacity
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#91AAA9', maxWidth: '780px', margin: 0 }}>
            Real-time occupancy tracking across district community shelters, indoor stadiums, and medical relief points.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {reliefCamps.map((camp) => {
            const occupancyPct = Math.round((camp.currentOccupancy / camp.totalCapacity) * 100);
            return (
              <div
                key={camp.id}
                style={{
                  background: 'rgba(18, 60, 67, 0.75)',
                  border: '1px solid rgba(117, 229, 210, 0.22)',
                  borderRadius: '14px',
                  padding: '18px',
                  backdropFilter: 'blur(16px)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#E5F5F2' }}>{camp.name}</span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: occupancyPct > 80 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(32, 201, 189, 0.2)',
                      color: occupancyPct > 80 ? '#EF4444' : '#75E5D2'
                    }}
                  >
                    {camp.status}
                  </span>
                </div>

                <div style={{ fontSize: '0.74rem', color: '#91AAA9', marginBottom: '12px' }}>
                  📍 {camp.district}
                </div>

                {/* Occupancy meter */}
                <div style={{ marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.70rem', color: '#E5F5F2', marginBottom: '4px' }}>
                    <span>Occupancy: {camp.currentOccupancy} / {camp.totalCapacity}</span>
                    <span style={{ fontWeight: 800, color: '#20C9BD' }}>{occupancyPct}%</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(7, 31, 38, 0.8)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${occupancyPct}%`,
                        background: occupancyPct > 80 ? '#EF4444' : '#20C9BD'
                      }}
                    />
                  </div>
                </div>

                <div style={{ fontSize: '0.72rem', color: '#75E5D2', fontWeight: 600 }}>
                  Available Beds: {camp.availableBeds} • Doctors on Site: {camp.doctorsOnSite}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: NEWS & AI INTELLIGENCE (Multilingual Speech Broadcast)
          ========================================================================= */}
      <section
        id="section-news-ai"
        style={{
          padding: '40px 24px 60px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(32, 201, 189, 0.15)',
              border: '1px solid rgba(32, 201, 189, 0.35)',
              color: '#75E5D2',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <Sparkles size={14} color="#20C9BD" />
            <span>Section 09 • AI Emergency Broadcast</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#E5F5F2',
              margin: '0 0 8px 0'
            }}
          >
            NERIS AI Voice Broadcast & Official Advisories
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#91AAA9', maxWidth: '780px', margin: 0 }}>
            Multilingual emergency speech synthesis designed for low-bandwidth and field emergency conditions.
          </p>
        </div>

        <div
          style={{
            background: 'rgba(18, 60, 67, 0.75)',
            border: '1px solid rgba(117, 229, 210, 0.22)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(20px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}
        >
          {/* Audio Player Card */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#75E5D2' }}>
                Select Broadcast Language
              </span>

              <div style={{ display: 'flex', gap: '6px' }}>
                {[
                  { code: 'en', label: 'English' },
                  { code: 'as', label: 'অসমীয়া' },
                  { code: 'bn', label: 'বাংলা' },
                  { code: 'hi', label: 'हिंदी' }
                ].map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setBroadcastLang(l.code)}
                    style={{
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '0.72rem',
                      fontWeight: broadcastLang === l.code ? 800 : 500,
                      background: broadcastLang === l.code ? '#20C9BD' : 'rgba(11, 48, 56, 0.8)',
                      color: broadcastLang === l.code ? '#071F26' : '#E5F5F2',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <p style={{ fontSize: '0.82rem', color: '#E5F5F2', lineHeight: '1.6', marginBottom: '20px' }}>
              "NERIS Emergency Advisory: Continuous monsoonal rainfall active across the Brahmaputra and Barak basins. High alert in Dhemaji and Dima Hasao. Citizens are advised to avoid low-lying river embankments. Dial 112 for emergency rescue."
            </p>

            <button
              onClick={handleToggleAudio}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '8px',
                background: isPlayingAudio ? '#EF4444' : 'linear-gradient(135deg, #087F83, #20C9BD)',
                border: 'none',
                color: '#FFFFFF',
                fontSize: '0.84rem',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              {isPlayingAudio ? <Square size={16} /> : <Play size={16} />}
              <span>{isPlayingAudio ? 'Stop Audio Broadcast' : 'Play AI Audio Broadcast'}</span>
            </button>
          </div>

          {/* Official Bulletin Highlights */}
          <div style={{ borderLeft: '1px solid rgba(117, 229, 210, 0.15)', paddingLeft: '24px' }}>
            <h4 style={{ fontSize: '0.86rem', fontWeight: 800, color: '#75E5D2', marginBottom: '12px' }}>
              Official Agency Bulletins (CWC & NDMA)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontSize: '0.78rem', color: '#E5F5F2' }}>
                • <strong>CWC Guwahati:</strong> Brahmaputra at Pandu expected to cross danger mark within 12 hours.
              </div>
              <div style={{ fontSize: '0.78rem', color: '#E5F5F2' }}>
                • <strong>ASDMA Disaster Cell:</strong> 14 relief camps operational in Dhemaji revenue circle.
              </div>
              <div style={{ fontSize: '0.78rem', color: '#E5F5F2' }}>
                • <strong>BRO Project Pushpak:</strong> NH-27 KM 188 single-lane clearance achieved for emergency logistics.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: CITIZEN SAFETY & EMERGENCY ACTIONS (Rapid Safety Hub)
          ========================================================================= */}
      <section
        id="section-citizen-safety"
        style={{
          padding: '40px 24px 80px',
          maxWidth: '1280px',
          margin: '0 auto'
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'rgba(32, 201, 189, 0.15)',
              border: '1px solid rgba(32, 201, 189, 0.35)',
              color: '#75E5D2',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}
          >
            <Radio size={14} color="#20C9BD" />
            <span>Section 10 • Citizen Rapid Safety Hub</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)',
              fontWeight: 900,
              color: '#E5F5F2',
              margin: '0 0 8px 0'
            }}
          >
            Citizen Emergency Response & Immediate Actions
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#91AAA9', maxWidth: '780px', margin: 0 }}>
            Instant safety broadcast, nearest safe shelter navigation, and 24/7 disaster responder hotlines.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {/* 1-Tap "I Am Safe" Card */}
          <div
            style={{
              background: 'rgba(18, 60, 67, 0.85)',
              border: '1px solid rgba(117, 229, 210, 0.3)',
              borderRadius: '16px',
              padding: '20px',
              backdropFilter: 'blur(16px)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Radio size={18} color="#20C9BD" />
              <h3 style={{ fontSize: '0.94rem', fontWeight: 800, margin: 0 }}>1-Tap "I Am Safe" Beacon</h3>
            </div>
            <p style={{ fontSize: '0.76rem', color: '#91AAA9', marginBottom: '16px' }}>
              Broadcast your verified safety status with GPS coordinates to State Emergency Operations (SEOC) & emergency contacts.
            </p>

            <button
              onClick={handleSafeCheckIn}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                background: safeStatus === 'confirmed' ? '#20C9BD' : 'linear-gradient(135deg, #087F83, #20C9BD)',
                border: 'none',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.86rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              {safeStatus === 'confirmed' ? (
                <>
                  <CheckCircle2 size={16} />
                  <span>Safety Verified & Transmitted</span>
                </>
              ) : safeStatus === 'broadcasting' ? (
                <span>Transmitting Beacon...</span>
              ) : (
                <span>Broadcast "I Am Safe"</span>
              )}
            </button>
          </div>

          {/* Nearest Shelter Card */}
          <div
            style={{
              background: 'rgba(18, 60, 67, 0.85)',
              border: '1px solid rgba(117, 229, 210, 0.3)',
              borderRadius: '16px',
              padding: '20px',
              backdropFilter: 'blur(16px)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <MapPin size={18} color="#38BDF8" />
              <h3 style={{ fontSize: '0.94rem', fontWeight: 800, margin: 0 }}>Nearest Safe Shelter</h3>
            </div>
            <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#E5F5F2', marginBottom: '4px' }}>
              Sarusajai Indoor Relief Camp
            </div>
            <p style={{ fontSize: '0.74rem', color: '#91AAA9', marginBottom: '16px' }}>
              1.2 km away • 580 beds free • 24/7 Medical Doctor on site
            </p>

            <button
              onClick={() => setActiveTab('evacuation')}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(32, 201, 189, 0.2)',
                border: '1px solid rgba(117, 229, 210, 0.5)',
                color: '#75E5D2',
                fontWeight: 800,
                fontSize: '0.86rem',
                cursor: 'pointer'
              }}
            >
              Navigate to Shelter ➔
            </button>
          </div>

          {/* Interactive Go-Bag Checklist */}
          <div
            style={{
              background: 'rgba(18, 60, 67, 0.85)',
              border: '1px solid rgba(117, 229, 210, 0.3)',
              borderRadius: '16px',
              padding: '20px',
              backdropFilter: 'blur(16px)'
            }}
          >
            <h3 style={{ fontSize: '0.94rem', fontWeight: 800, marginBottom: '12px', color: '#F59E0B' }}>
              Emergency Go-Bag Checklist
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.76rem' }}>
              {[
                { key: 'water', label: 'Drinking Water (3 Litres per person)' },
                { key: 'flashlight', label: 'Flashlight & Extra Lithium Batteries' },
                { key: 'firstaid', label: 'Essential Medicines & First Aid' },
                { key: 'documents', label: 'ID Documents in Waterproof Polybag' }
              ].map((item) => (
                <label
                  key={item.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    color: goBag[item.key] ? '#E5F5F2' : '#91AAA9'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={goBag[item.key]}
                    onChange={() => setGoBag({ ...goBag, [item.key]: !goBag[item.key] })}
                    style={{ accentColor: '#20C9BD' }}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Emergency Hotlines Card */}
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              borderRadius: '16px',
              padding: '20px',
              backdropFilter: 'blur(16px)'
            }}
          >
            <h3 style={{ fontSize: '0.94rem', fontWeight: 800, marginBottom: '6px', color: '#EF4444' }}>
              Emergency Hotlines (24/7)
            </h3>
            <p style={{ fontSize: '0.74rem', color: '#91AAA9', marginBottom: '14px' }}>
              Toll-free government disaster response helplines.
            </p>

            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href="tel:112"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '10px',
                  borderRadius: '8px',
                  background: '#EF4444',
                  color: '#FFFFFF',
                  fontWeight: 900,
                  fontSize: '0.84rem',
                  textDecoration: 'none'
                }}
              >
                <Phone size={14} />
                <span>112 (NDRF)</span>
              </a>

              <a
                href="tel:1070"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '10px',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#E5F5F2',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  textDecoration: 'none'
                }}
              >
                <span>1070 (SEOC)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
