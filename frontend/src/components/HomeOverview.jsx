import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  Polygon,
  Tooltip,
  useMap
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useApp } from '../context/AppContext';
import { nerStateBoundaries } from '../data/nerBoundaries';
import { nerStates, majorCorridors, hubLocations } from '../data/nerData';
import { CitizenHomeOverview } from './CitizenHome/CitizenHomeOverview';
import {
  Map,
  Navigation,
  Truck,
  AlertTriangle,
  BarChart3,
  Bell,
  Newspaper,
  Home,
  Radio,
  Activity,
  ShieldCheck,
  Compass,
  ArrowRight,
  Droplets,
  Wind,
  CheckCircle2,
  RefreshCw,
  Volume2,
  VolumeX,
  Play,
  Square,
  Phone,
  MapPin,
  Thermometer,
  Layers,
  Send,
  HeartPulse,
  Info,
  ExternalLink,
  Sparkles,
  Clock,
  Sliders,
  Check,
  RotateCcw,
  ShieldAlert,
  Globe,
  Eye,
  Maximize2
} from 'lucide-react';

// Basemap Tile Providers for Leaflet
const BASEMAP_TILES = {
  terrain: {
    id: 'terrain',
    name: '⛰️ Terrain',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    subdomains: '',
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri, USGS, NOAA'
  },
  satellite: {
    id: 'satellite',
    name: '🛰️ Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    subdomains: '',
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri, Maxar'
  }
};

// Custom SVG Markers
const createSvgIcon = (svgString, color, size = 32) => {
  if (typeof window === 'undefined' || !L || typeof L.divIcon !== 'function') return null;
  try {
    return L.divIcon({
      html: `<div style="
        background-color: ${color};
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 14px ${color}, 0 2px 6px rgba(0,0,0,0.6);
        border: 2px solid white;
        transition: transform 0.2s ease;
      ">${svgString}</div>`,
      className: 'ner-custom-marker',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -size / 2]
    });
  } catch {
    return null;
  }
};

// State Centroid Badge for Clean Tactical Overview
const createStateBadgeIcon = (state, isSelected, isHovered) => {
  if (typeof window === 'undefined' || !L || typeof L.divIcon !== 'function') return null;
  try {
    const bg = isSelected ? '#20C9BD' : (isHovered ? 'rgba(16, 185, 129, 0.95)' : 'rgba(10, 28, 22, 0.92)');
    const border = isSelected ? '#75E5D2' : (isHovered ? '#75E5D2' : state.color || '#20C9BD');
    const shadow = isSelected
      ? '0 0 18px rgba(16, 185, 129, 0.8), 0 4px 12px rgba(0,0,0,0.7)'
      : '0 4px 12px rgba(0,0,0,0.6)';

    return L.divIcon({
      html: `<div style="
        background: ${bg};
        color: #FFFFFF;
        border: 1.5px solid ${border};
        padding: 3px 9px;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 800;
        white-space: nowrap;
        box-shadow: ${shadow};
        display: inline-flex;
        align-items: center;
        gap: 5px;
        cursor: pointer;
        backdrop-filter: blur(10px);
        transform: translate(-50%, -50%);
        transition: all 0.2s ease;
        letter-spacing: 0.02em;
      ">
        <span style="display:inline-block; width:7px; height:7px; border-radius:50%; background:${state.color || '#20C9BD'}; box-shadow: 0 0 6px ${state.color || '#20C9BD'};"></span>
        <span>${state.name}</span>
      </div>`,
      className: 'ner-state-badge',
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });
  } catch {
    return null;
  }
};

// Map View Center / Fly-to Controller
function MapViewCenter({ center, zoom }) {
  const map = useMap();
  const lastTargetRef = useRef({ lat: null, lng: null, zoom: null });

  useEffect(() => {
    map.invalidateSize();
    const t1 = setTimeout(() => map.invalidateSize(), 150);
    const t2 = setTimeout(() => map.invalidateSize(), 500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [map]);

  useEffect(() => {
    if (!center || !Array.isArray(center) || center.length < 2) return;
    const lat = Number(center[0]);
    const lng = Number(center[1]);
    const z = Number(zoom);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
    if (
      lastTargetRef.current.lat === lat &&
      lastTargetRef.current.lng === lng &&
      lastTargetRef.current.zoom === z
    ) {
      return;
    }
    lastTargetRef.current = { lat, lng, zoom: z };
    map.flyTo([lat, lng], z, { duration: 0.8, easeLinearity: 0.3 });
  }, [center, zoom, map]);

  return null;
}

// ============================================================================
// CITIZEN HOME OVERVIEW IS IMPORTED FROM ./CitizenHome/CitizenHomeOverview
// ============================================================================

// ============================================================================
// MAIN COMPONENT EXPORT
// ============================================================================
export const HomeOverview = () => {
  const {
    user,
    setActiveTab,
    broadcastAlerts,
    offlineQueue,
    fleets,
    incidents,
    nerStates: nerStatesContext,
    stateFilter,
    setStateFilter,
    sendTelemetryPing,
    goBagChecklist,
    setGoBagChecklist,
    toggleGoBagItem
  } = useApp();

  const isCitizen = Boolean(
    user?.isPublic ||
    user?.role?.toLowerCase().includes('citizen') ||
    user?.role?.toLowerCase().includes('tourist')
  );

  // Simulation scenario
  const [simulationScenario, setSimulationScenario] = useState('monsoon'); // nominal, monsoon, critical
  const [selectedStateId, setSelectedStateId] = useState('assam');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [safeCheckInStatus, setSafeCheckInStatus] = useState(null);
  const [lastCheckInTime, setLastCheckInTime] = useState(null);

  // Audio Speech Synthesis state
  const [selectedVoiceLang, setSelectedVoiceLang] = useState('en');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);

  // Synchronized Citizen Go-Bag checklist across Home & Evacuation Center
  const goBagList = goBagChecklist || {
    water: true,
    torch: true,
    meds: false,
    docs: true,
    food: false
  };
  const setGoBagList = (updater) => {
    if (typeof updater === 'function') {
      setGoBagChecklist((prev) => {
        const next = updater(prev);
        try { localStorage.setItem('neris_gobag_checklist', JSON.stringify(next)); } catch (e) {}
        return next;
      });
    } else {
      setGoBagChecklist(updater);
      try { localStorage.setItem('neris_gobag_checklist', JSON.stringify(updater)); } catch (e) {}
    }
  };

  // Officer GIS Map & Workspace Controls
  const [mapTileStyle, setMapTileStyle] = useState('terrain'); // terrain, satellite
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [showStateBadges, setShowStateBadges] = useState(true);
  const [showCorridors, setShowCorridors] = useState(true);
  const [showRiverSensors, setShowRiverSensors] = useState(true);
  const [showIncidents, setShowIncidents] = useState(true);
  const [showFleets, setShowFleets] = useState(true);

  // Inspector Focus Selection
  const [selectedEntity, setSelectedEntity] = useState({
    type: 'state',
    data: nerStateBoundaries[0]
  });

  // Map Center and Zoom
  const [mapCenter, setMapCenter] = useState([26.2006, 92.9376]); // NER Region default center
  const [mapZoom, setMapZoom] = useState(7);
  const [hoveredStateId, setHoveredStateId] = useState(null);

  // Scenario telemetry data
  const scenarioData = {
    nominal: {
      score: 28,
      level: 'NOMINAL / STABLE',
      color: '#20C9BD',
      glow: 'rgba(16, 185, 129, 0.25)',
      description: 'Regional river basins within standard buffer levels. Highway corridors operational.',
      surcharge: '+0.4m',
      landslideProb: '12%',
      passability: '96%',
      alertState: 'Green'
    },
    monsoon: {
      score: 68,
      level: 'MONSOON SURGE WATCH',
      color: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.28)',
      description: 'Brahmaputra and Barak basins approaching danger thresholds. Surcharge in Dima Hasao.',
      surcharge: '+3.2m',
      landslideProb: '74%',
      passability: '72%',
      alertState: 'Amber'
    },
    critical: {
      score: 91,
      level: 'RED EMERGENCY ALERT',
      color: '#EF4444',
      glow: 'rgba(239, 68, 68, 0.35)',
      description: 'Severe multi-district flash inundation. Major landslide cutoffs along NH-2 & NH-27.',
      surcharge: '+5.8m',
      landslideProb: '93%',
      passability: '41%',
      alertState: 'Red'
    }
  };

  const currentScenario = scenarioData[simulationScenario];

  // 8 Northeast States Data
  const sisterStatesData = useMemo(() => [
    {
      id: 'assam',
      name: 'Assam',
      lat: 26.1433,
      lng: 91.7898,
      zoom: 8,
      hazard: 'Flood Watch',
      hazardType: 'flood',
      riskPct: simulationScenario === 'critical' ? 94 : simulationScenario === 'monsoon' ? 76 : 32,
      temp: '27°C',
      rain: '48 mm/24h',
      status: 'Warning',
      corridor: 'NH-27 Dima Hasao',
      color: '#F59E0B'
    },
    {
      id: 'arunachal',
      name: 'Arunachal',
      lat: 27.0844,
      lng: 93.6053,
      zoom: 8,
      hazard: 'Landslide Risk',
      hazardType: 'landslide',
      riskPct: simulationScenario === 'critical' ? 88 : simulationScenario === 'monsoon' ? 68 : 25,
      temp: '17°C',
      rain: '62 mm/24h',
      status: 'Caution',
      corridor: 'NH-13 Sela Pass',
      color: '#F97316'
    },
    {
      id: 'meghalaya',
      name: 'Meghalaya',
      lat: 25.5788,
      lng: 91.8933,
      zoom: 9,
      hazard: 'Downpour 88mm',
      hazardType: 'rain',
      riskPct: simulationScenario === 'critical' ? 82 : simulationScenario === 'monsoon' ? 62 : 20,
      temp: '20°C',
      rain: '88 mm/24h',
      status: 'Caution',
      corridor: 'NH-44 Sonapur',
      color: '#38BDF8'
    },
    {
      id: 'nagaland',
      name: 'Nagaland',
      lat: 25.6751,
      lng: 94.1086,
      zoom: 9,
      hazard: 'Mao Gate Cutoff',
      hazardType: 'landslide',
      riskPct: simulationScenario === 'critical' ? 91 : simulationScenario === 'monsoon' ? 71 : 35,
      temp: '21°C',
      rain: '34 mm/24h',
      status: 'Blocked',
      corridor: 'NH-2 Kohima',
      color: '#EF4444'
    },
    {
      id: 'manipur',
      name: 'Manipur',
      lat: 24.8170,
      lng: 93.9368,
      zoom: 9,
      hazard: 'Highway Choke',
      hazardType: 'blocked',
      riskPct: simulationScenario === 'critical' ? 89 : simulationScenario === 'monsoon' ? 65 : 30,
      temp: '23°C',
      rain: '38 mm/24h',
      status: 'Disrupted',
      corridor: 'NH-37 Imphal Road',
      color: '#EF4444'
    },
    {
      id: 'mizoram',
      name: 'Mizoram',
      lat: 23.7271,
      lng: 92.7176,
      zoom: 9,
      hazard: 'Light Rain',
      hazardType: 'rain',
      riskPct: simulationScenario === 'critical' ? 55 : simulationScenario === 'monsoon' ? 34 : 18,
      temp: '22°C',
      rain: '16 mm/24h',
      status: 'Normal',
      corridor: 'NH-54 Aizawl',
      color: '#20C9BD'
    },
    {
      id: 'tripura',
      name: 'Tripura',
      lat: 23.8315,
      lng: 91.2868,
      zoom: 9,
      hazard: 'Clear Passage',
      hazardType: 'clear',
      riskPct: simulationScenario === 'critical' ? 48 : simulationScenario === 'monsoon' ? 26 : 14,
      temp: '29°C',
      rain: '12 mm/24h',
      status: 'Normal',
      corridor: 'NH-8 Agartala',
      color: '#20C9BD'
    },
    {
      id: 'sikkim',
      name: 'Sikkim',
      lat: 27.3389,
      lng: 88.6065,
      zoom: 9,
      hazard: 'Teesta Surge',
      hazardType: 'flood',
      riskPct: simulationScenario === 'critical' ? 79 : simulationScenario === 'monsoon' ? 52 : 22,
      temp: '15°C',
      rain: '28 mm/24h',
      status: 'Caution',
      corridor: 'NH-10 Sevoke',
      color: '#F59E0B'
    }
  ], [simulationScenario]);

  // River sensors with geospatial coordinates
  const riverSensors = useMemo(() => [
    {
      id: 'river-brahmaputra-guwahati',
      name: 'Brahmaputra (Guwahati / Pandu)',
      station: 'Pandu Station #04',
      lat: 26.175,
      lng: 91.705,
      currentLevel: simulationScenario === 'critical' ? 50.72 : simulationScenario === 'monsoon' ? 49.80 : 47.90,
      dangerLevel: 50.40,
      warningLevel: 49.68,
      trend: simulationScenario === 'nominal' ? 'Falling (-0.05m/hr)' : 'Rising (+0.12m/hr)',
      status: simulationScenario === 'critical' ? 'CRITICAL SURCHARGE' : simulationScenario === 'monsoon' ? 'WARNING LEVEL' : 'NORMAL'
    },
    {
      id: 'river-barak-silchar',
      name: 'Barak River (Silchar Annapurna Ghat)',
      station: 'Silchar Ghat #01',
      lat: 24.833,
      lng: 92.793,
      currentLevel: simulationScenario === 'critical' ? 20.35 : simulationScenario === 'monsoon' ? 19.83 : 18.20,
      dangerLevel: 19.80,
      warningLevel: 19.20,
      trend: simulationScenario === 'nominal' ? 'Stable' : 'Rising (+0.18m/hr)',
      status: simulationScenario === 'nominal' ? 'NORMAL' : 'DANGER SURPASS'
    },
    {
      id: 'river-brahmaputra-dibrugarh',
      name: 'Brahmaputra (Dibrugarh Matiaghat)',
      station: 'Dibrugarh #02',
      lat: 27.485,
      lng: 94.912,
      currentLevel: simulationScenario === 'critical' ? 105.85 : simulationScenario === 'monsoon' ? 104.20 : 102.10,
      dangerLevel: 105.70,
      warningLevel: 104.00,
      trend: simulationScenario === 'nominal' ? 'Stable' : 'Rising (+0.08m/hr)',
      status: simulationScenario === 'critical' ? 'CRITICAL' : simulationScenario === 'monsoon' ? 'WARNING' : 'NORMAL'
    },
    {
      id: 'river-teesta-sevoke',
      name: 'Teesta River (Sevoke Gorge)',
      station: 'Teesta Basin #07',
      lat: 26.890,
      lng: 88.470,
      currentLevel: simulationScenario === 'critical' ? 117.40 : simulationScenario === 'monsoon' ? 114.20 : 111.50,
      dangerLevel: 118.00,
      warningLevel: 115.50,
      trend: 'Controlled Discharge',
      status: 'CONTROLLED'
    }
  ], [simulationScenario]);

  // Multilingual voice broadcasts
  const voiceBroadcasts = {
    en: {
      langName: 'English',
      label: 'English Advisory',
      text: 'NERIS Emergency Advisory: Monsoonal rainfall continues across the Brahmaputra and Barak river basins. Water levels near Guwahati and Silchar are near warning marks. Convoys and citizens should avoid low-lying river embankments. Dial 112 for rapid emergency rescue.'
    },
    as: {
      langName: 'অসমীয়া',
      label: 'Assamese Advisory',
      text: 'নেৰিচ জৰুৰী সতৰ্কবাৰ্তা: ব্ৰহ্মপুত্ৰ আৰু বৰাক উপত্যকাত প্ৰবল বৰষুণৰ ফলত নদ-নদীৰ পানীৰ স্তৰ বৃদ্ধি পাইছে। গুৱাহাটী আৰু শিলচৰৰ নদী কাষৰীয়া এলেকাৰ লোকসকলে সাৱধানতা অৱলম্বন কৰক। জৰুৰীকালীন সাহায্যৰ বাবে ১১২ নম্বৰত যোগাযোগ কৰক।'
    },
    bn: {
      langName: 'বাংলা',
      label: 'Bengali Advisory',
      text: 'নেরিস জরুরি সতর্কবার্তা: ভারী বৃষ্টির কারণে বরাক ও ব্রহ্মপুত্র নদী তীরবর্তী এলাকাগুলোতে পানির স্তর দ্রুত বাড়ছে। শিলচর এবং পার্শ্ববর্তী অঞ্চলের মানুষজনকে নিরাপদ আশ্রয়ে থাকার অনুরোধ করা হচ্ছে। জরুরি সহায়তার জন্য ১১২ ডায়াল করুন।'
    },
    hi: {
      langName: 'हिंदी',
      label: 'Hindi Advisory',
      text: 'नेरिस आपदा आपातकालीन सूचना: पूर्वोत्तर क्षेत्र में भारी बारिश के कारण ब्रह्मपुत्र और बराक नदी का जलस्तर चेतावनी निशान के समीप है। बाढ़ संभावित क्षेत्रों से दूर रहें और किसी भी आपात स्थिति में तुरंत 112 डायल करें।'
    }
  };

  // Trigger Native Speech Synthesis
  const handleToggleVoiceBroadcast = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      setAudioProgress(0);
      return;
    }

    window.speechSynthesis.cancel();
    const broadcast = voiceBroadcasts[selectedVoiceLang];
    const utterance = new SpeechSynthesisUtterance(broadcast.text);

    if (selectedVoiceLang === 'as' || selectedVoiceLang === 'bn') {
      utterance.lang = 'bn-IN';
    } else if (selectedVoiceLang === 'hi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-IN';
    }

    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => {
      setIsPlayingAudio(false);
      setAudioProgress(0);
    };
    utterance.onerror = () => {
      setIsPlayingAudio(false);
      setAudioProgress(0);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleSafeCheckIn = () => {
    setSafeCheckInStatus('checking');
    setTimeout(() => {
      setSafeCheckInStatus('confirmed');
      setLastCheckInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setTimeout(() => setSafeCheckInStatus(null), 5000);
    }, 1200);
  };

  const handleRefreshPulse = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 900);
  };

  // State selection handler: updates filter, pans map, and selects entity
  const handleSelectState = (stateObj) => {
    setSelectedStateId(stateObj.id);
    if (setStateFilter) setStateFilter(stateObj.id);

    const boundary = nerStateBoundaries.find((b) => b.id === stateObj.id);
    setSelectedEntity({
      type: 'state',
      data: boundary || stateObj
    });

    if (stateObj.lat && stateObj.lng) {
      setMapCenter([stateObj.lat, stateObj.lng]);
      setMapZoom(stateObj.zoom || 8);
    } else if (boundary && boundary.centroid) {
      setMapCenter(boundary.centroid);
      setMapZoom(8);
    }
  };

  // Reset Map View to Northeast regional overview
  const handleResetMapView = () => {
    setSelectedStateId('all');
    if (setStateFilter) setStateFilter('all');
    setMapCenter([26.2006, 92.9376]);
    setMapZoom(7);
    setSelectedEntity({
      type: 'overview',
      data: {
        title: 'Northeast Regional Command Overview',
        totalIncidents: incidents?.length || 6,
        activeConvoys: fleets?.length || 18,
        activeStates: 8,
        criticalBasins: 'Brahmaputra & Barak'
      }
    });
  };

  // Prepare custom map icons
  const truckIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>',
    '#06B6D4',
    30
  ), []);

  const landslideIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    '#EF4444',
    30
  ), []);

  const floodIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
    '#38BDF8',
    30
  ), []);

  const riverIcon = useMemo(() => createSvgIcon(
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
    '#0284C7',
    28
  ), []);

  // Officer Command Modules List (Level 6)
  const officerCommandModules = [
    {
      id: 'planner',
      title: 'AI Route Optimiser',
      desc: 'Risk-weighted routing avoiding landslides and inundated highways.',
      icon: Navigation,
      badge: 'Dijkstra + Risk',
      color: '#087F83'
    },
    {
      id: 'map',
      title: 'GIS Radar & Hazards',
      desc: 'Full situational overlay with 8 state boundaries, active convoys & weather.',
      icon: Map,
      badge: 'Live Layers',
      color: '#75E5D2'
    },
    {
      id: 'news',
      title: 'News & Bulletins',
      desc: 'Disaster bulletins, IMD rainfall charts, and multilingual broadcasts.',
      icon: Newspaper,
      badge: 'Verified Feeds',
      color: '#38BDF8'
    },
    {
      id: 'fleet',
      title: 'Fleet Telemetry',
      desc: 'Track relief trucks, fuel reserves, payload tonnages & convoy speed.',
      icon: Truck,
      badge: `${fleets?.length || 18} Convoys`,
      color: '#06B6D4'
    },
    {
      id: 'incidents',
      title: 'Field Incident Report',
      desc: 'Log road blockages, bridge collapses & offline IndexedDB reports.',
      icon: AlertTriangle,
      badge: `${offlineQueue?.length || 0} Queued`,
      color: '#F59E0B'
    },
    {
      id: 'analytics',
      title: 'Logistics Analytics',
      desc: 'Stockpile burn rates, relief demand forecasts, and delivery SLA.',
      icon: BarChart3,
      badge: 'Demand AI',
      color: '#A855F7'
    },
    {
      id: 'alerts',
      title: 'Alert Center Broadcast',
      desc: 'Issue state-wide emergency broadcasts and high-priority CAP alerts.',
      icon: Bell,
      badge: 'Broadcast Tool',
      color: '#EF4444'
    }
  ];

  // Circle gauge calculations
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentScenario.score / 100) * circumference;

  // --------------------------------------------------------------------------
  // CITIZEN VIEW: Return untouched citizen UI if user is Citizen
  // --------------------------------------------------------------------------
  if (isCitizen) {
    return (
      <CitizenHomeOverview
        simulationScenario={simulationScenario}
        setSimulationScenario={setSimulationScenario}
        scenarioData={scenarioData}
        currentScenario={currentScenario}
        sisterStatesData={sisterStatesData}
        selectedStateId={selectedStateId}
        setSelectedStateId={setSelectedStateId}
        setStateFilter={setStateFilter}
        riverSensors={riverSensors}
        voiceBroadcasts={voiceBroadcasts}
        selectedVoiceLang={selectedVoiceLang}
        setSelectedVoiceLang={setSelectedVoiceLang}
        isPlayingAudio={isPlayingAudio}
        handleToggleVoiceBroadcast={handleToggleVoiceBroadcast}
        handleRefreshPulse={handleRefreshPulse}
        isRefreshing={isRefreshing}
        safeCheckInStatus={safeCheckInStatus}
        handleSafeCheckIn={handleSafeCheckIn}
        lastCheckInTime={lastCheckInTime}
        goBagList={goBagList}
        setGoBagList={setGoBagList}
        broadcastAlerts={broadcastAlerts}
        setActiveTab={setActiveTab}
      />
    );
  }

  // --------------------------------------------------------------------------
  // OFFICER VIEW: NORTHEAST REGIONAL EMERGENCY COMMAND CENTRE
  // --------------------------------------------------------------------------
  return (
    <div
      className="officer-command-center-container"
      style={{
        padding: '20px 24px 40px',
        maxWidth: '1440px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '22px',
        color: '#FFFFFF'
      }}
    >
      {/* ================================================================== */}
      {/* LEVEL 1: SLIM REGIONAL COMMAND OVERVIEW HEADER                     */}
      {/* ================================================================== */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          borderRadius: '20px',
          padding: '20px 24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          color: '#082B29'
        }}
      >
        {/* Top Header Card */}
        <div
          className="soft-surface neris-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '14px',
            background: '#F7F8F2',
            padding: '16px 20px',
            borderRadius: '16px',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)'
          }}
        >
          {/* Identity & Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(40, 122, 69, 0.12)',
                border: '1.5px solid #287A45',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#287A45',
                boxShadow: '0 2px 8px rgba(40, 122, 69, 0.2)'
              }}
            >
              <ShieldAlert size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 900,
                    color: '#082B29',
                    margin: 0,
                    letterSpacing: '-0.01em'
                  }}
                >
                  NORTHEAST REGIONAL COMMAND CENTRE
                </h1>
                <span
                  style={{
                    fontSize: '0.64rem',
                    fontWeight: 900,
                    padding: '2px 8px',
                    borderRadius: '20px',
                    background: `${currentScenario.color}25`,
                    color: currentScenario.color,
                    border: `1px solid ${currentScenario.color}66`,
                    letterSpacing: '0.04em'
                  }}
                >
                  {currentScenario.level}
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.76rem',
                  color: '#718477',
                  margin: '2px 0 0',
                  fontWeight: 600
                }}
              >
                Integrated Emergency Operations • 8 Sister States • SEOC Live Uplink
              </p>
            </div>
          </div>

          {/* Telemetry Badges & Refresh */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '0.76rem',
              flexWrap: 'wrap'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                background: '#FFFFFF',
                padding: '6px 12px',
                borderRadius: '10px',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#287A45',
                  boxShadow: '0 0 8px #287A45',
                  animation: 'pulse 1.8s infinite'
                }}
              />
              <span style={{ color: '#287A45', fontWeight: 800 }}>SAT-7 RELAY ONLINE</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: '#FFFFFF',
                padding: '6px 12px',
                borderRadius: '10px',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                color: '#082B29',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#0284C7', fontWeight: 700 }}>
                <Droplets size={13} /> 54 Basin Feeds
              </span>
              <span style={{ color: 'rgba(8, 43, 41, 0.20)' }}>|</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#D97706', fontWeight: 700 }}>
                <Wind size={13} /> 14 km/h NE
              </span>
              <span style={{ color: 'rgba(8, 43, 41, 0.20)' }}>|</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#287A45', fontWeight: 700 }}>
                <ShieldCheck size={13} /> 8/8 Hubs Sync
              </span>
            </div>

            <button
              onClick={handleRefreshPulse}
              title="Refresh Telemetry Pulse"
              aria-label="Refresh Telemetry Pulse"
              style={{
                background: '#287A45',
                border: 'none',
                borderRadius: '10px',
                padding: '7px 14px',
                color: '#FFFFFF',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.74rem',
                fontWeight: 800,
                boxShadow: '0 2px 8px rgba(40, 122, 69, 0.3)',
                transition: 'all 0.18s ease'
              }}
            >
              <RefreshCw size={12} className={isRefreshing ? 'spin-animation' : ''} />
              <span>Sync Live</span>
            </button>
          </div>
        </div>

        {/* Bottom Filter & Warning Banner */}
        <div
          className="soft-surface neris-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
            background: '#F7F8F2',
            padding: '12px 18px',
            borderRadius: '14px',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)'
          }}
        >
          {/* Quick State Selector Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }}>
            <span style={{ fontSize: '0.72rem', color: '#718477', fontWeight: 700, whiteSpace: 'nowrap' }}>
              Region Filter:
            </span>
            <button
              onClick={handleResetMapView}
              style={{
                background: selectedStateId === 'all' ? '#082B29' : '#FFFFFF',
                color: selectedStateId === 'all' ? '#D6FB00' : '#082B29',
                border: `1.5px solid ${selectedStateId === 'all' ? '#082B29' : 'rgba(8, 43, 41, 0.12)'}`,
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
              }}
            >
              All 8 NER States
            </button>
            {sisterStatesData.map((st) => {
              const isSelected = selectedStateId === st.id;
              return (
                <button
                  key={st.id}
                  data-testid={`state-pill-${st.id}`}
                  onClick={() => handleSelectState(st)}
                  style={{
                    background: isSelected ? '#082B29' : '#FFFFFF',
                    color: isSelected ? '#D6FB00' : '#082B29',
                    border: `1.5px solid ${isSelected ? '#082B29' : 'rgba(8, 43, 41, 0.12)'}`,
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    fontSize: '0.70rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                >
                  {st.name}
                </button>
              );
            })}
          </div>

          {/* Quick Warning Notice */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.73rem',
              color: '#92400E',
              background: '#FEF3C7',
              border: '1px solid #FDE68A',
              padding: '4px 10px',
              borderRadius: '8px'
            }}
          >
            <AlertTriangle size={13} color="#D97706" />
            <span style={{ fontWeight: 800, color: '#B45309' }}>HIGH PRIORITY:</span>
            <span style={{ color: '#92400E', fontWeight: 600 }}>
              Brahmaputra basin waterlogging & NH-2 Mao Gate cutoff. 2 convoys rerouted.
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* LEVEL 2: MAIN NORTHEAST GIS INTELLIGENCE WORKSPACE (CENTERPIECE)   */}
      {/* ================================================================== */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 350px',
          gap: '18px',
          alignItems: 'stretch'
        }}
      >
        {/* Main Map Canvas with Floating HUD */}
        <div
          style={{
            position: 'relative',
            background: '#04181B',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(214, 251, 0, 0.22)',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.65)',
            height: '560px',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Top Floating HUD: Layer Toggles & Basemap Switcher */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              right: '12px',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pointerEvents: 'none'
            }}
          >
            {/* Left HUD: Interactive Layer Toggles */}
            <div
              style={{
                pointerEvents: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(10, 28, 22, 0.92)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                padding: '6px 10px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.5)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginRight: '6px', color: '#75E5D2', fontSize: '0.72rem', fontWeight: 800 }}>
                <Layers size={14} />
                <span>LAYERS:</span>
              </div>

              {[
                { label: 'Corridors', active: showCorridors, toggle: () => setShowCorridors(!showCorridors), color: '#38BDF8' },
                { label: 'Rivers', active: showRiverSensors, toggle: () => setShowRiverSensors(!showRiverSensors), color: '#20C9BD' },
                { label: 'Incidents', active: showIncidents, toggle: () => setShowIncidents(!showIncidents), color: '#EF4444' },
                { label: 'Convoys', active: showFleets, toggle: () => setShowFleets(!showFleets), color: '#06B6D4' }
              ].map((layer) => (
                <button
                  key={layer.label}
                  onClick={layer.toggle}
                  style={{
                    background: layer.active ? `${layer.color}25` : 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${layer.active ? layer.color : 'rgba(255, 255, 255, 0.12)'}`,
                    color: layer.active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            {/* Right HUD: Basemap Switcher & Reset */}
            <div
              style={{
                pointerEvents: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(10, 28, 22, 0.92)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                padding: '6px 10px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.5)'
              }}
            >
              {[
                { id: 'dark', label: 'Dark' },
                { id: 'satellite', label: 'Satellite' },
                { id: 'osm', label: 'Street' }
              ].map((bm) => (
                <button
                  key={bm.id}
                  onClick={() => setMapTileStyle(bm.id)}
                  style={{
                    background: mapTileStyle === bm.id ? 'rgba(16, 185, 129, 0.3)' : 'transparent',
                    border: `1px solid ${mapTileStyle === bm.id ? '#20C9BD' : 'transparent'}`,
                    color: mapTileStyle === bm.id ? '#75E5D2' : 'rgba(255, 255, 255, 0.7)',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {bm.label}
                </button>
              ))}

              <button
                onClick={handleResetMapView}
                title="Reset View to All 8 States"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#FFFFFF',
                  padding: '4px 6px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>

          {/* Leaflet Map Canvas */}
          <div style={{ flex: 1, width: '100%', height: '100%' }}>
            <MapContainer
              center={mapCenter}
              zoom={mapZoom}
              style={{ width: '100%', height: '100%', background: '#041618' }}
              zoomControl={false}
              attributionControl={false}
            >
              <MapViewCenter center={mapCenter} zoom={mapZoom} />

              {/* Dynamic Basemap Layer */}
              <TileLayer
                key={`home-basemap-${mapTileStyle}`}
                url={BASEMAP_TILES[mapTileStyle]?.url || BASEMAP_TILES.terrain.url}
                maxZoom={BASEMAP_TILES[mapTileStyle]?.maxZoom || 18}
                detectRetina={true}
              />
              {mapTileStyle === 'terrain' && (
                <TileLayer
                  key="home-terrain-hillshade"
                  url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}"
                  maxNativeZoom={13}
                  maxZoom={18}
                  opacity={0.42}
                />
              )}

              {/* 1. State Boundaries Polygons */}
              {showBoundaries &&
                nerStateBoundaries.map((state) => {
                  const isSelected = selectedStateId === state.id;
                  const isHovered = hoveredStateId === state.id;

                  return (
                    <React.Fragment key={state.id}>
                      <Polygon
                        positions={state.coordinates}
                        pathOptions={{
                          color: isSelected ? '#75E5D2' : (isHovered ? '#20C9BD' : state.color || '#20C9BD'),
                          weight: isSelected ? 3.5 : (isHovered ? 2.5 : 1.5),
                          fillColor: state.color || '#20C9BD',
                          fillOpacity: isSelected ? 0.32 : (isHovered ? 0.22 : 0.08),
                          dashArray: isSelected ? undefined : '4, 4'
                        }}
                        eventHandlers={{
                          click: () => {
                            setSelectedStateId(state.id);
                            if (setStateFilter) setStateFilter(state.id);
                            setSelectedEntity({ type: 'state', data: state });
                            if (state.centroid) {
                              setMapCenter(state.centroid);
                              setMapZoom(8);
                            }
                          },
                          mouseover: () => setHoveredStateId(state.id),
                          mouseout: () => setHoveredStateId(null)
                        }}
                      >
                        <Tooltip sticky direction="top" opacity={0.92}>
                          <div style={{ fontSize: '11px', fontWeight: 800, padding: '2px 4px' }}>
                            <div>{state.name}</div>
                            <div style={{ color: state.color, fontSize: '10px' }}>{state.advisory}</div>
                          </div>
                        </Tooltip>
                      </Polygon>

                      {/* State Centroid Badge */}
                      {showStateBadges && state.centroid && (
                        <Marker
                          position={state.centroid}
                          icon={createStateBadgeIcon(state, isSelected, isHovered)}
                          eventHandlers={{
                            click: () => {
                              setSelectedStateId(state.id);
                              if (setStateFilter) setStateFilter(state.id);
                              setSelectedEntity({ type: 'state', data: state });
                              setMapCenter(state.centroid);
                              setMapZoom(8);
                            }
                          }}
                        />
                      )}
                    </React.Fragment>
                  );
                })}

              {/* 2. Major Transport Corridors (Live Incident Status) */}
              {showCorridors &&
                majorCorridors.map((corr) => {
                  const corrState = String(corr.state || '').toLowerCase().replace(' pradesh', '').trim();
                  const corrId = String(corr.id || '').toLowerCase();
                  const matchingLive = (incidents || []).filter((inc) => {
                    const incState = String(inc.state || '').toLowerCase().replace(' pradesh', '').trim();
                    const text = `${inc.title || ''} ${inc.locationName || ''} ${inc.description || ''}`.toLowerCase();
                    return (corrId && text.includes(corrId)) || incState === corrState;
                  });
                  const directCritical = matchingLive.some((inc) => {
                    const text = `${inc.title || ''} ${inc.locationName || ''} ${inc.description || ''}`.toLowerCase();
                    return corrId && text.includes(corrId) && String(inc.severity).toUpperCase() === 'CRITICAL';
                  });
                  const liveStatus = matchingLive.length === 0 ? 'clear' : (directCritical ? 'blocked' : 'caution');
                  const liveAlert = matchingLive.length > 0 ? `${matchingLive.length} live advisory/incident(s)` : 'Clear — No active hazards';
                  const isBlocked = liveStatus === 'blocked';
                  const isCaution = liveStatus === 'caution';
                  const strokeColor = isBlocked ? '#EF4444' : isCaution ? '#F59E0B' : '#20C9BD';

                  return (
                    <Polyline
                      key={corr.id}
                      positions={corr.coordinates}
                      pathOptions={{
                        color: strokeColor,
                        weight: isBlocked ? 5 : 4,
                        opacity: 0.9,
                        dashArray: isBlocked ? '6, 6' : undefined
                      }}
                      eventHandlers={{
                        click: () => {
                          setSelectedEntity({ type: 'corridor', data: { ...corr, status: liveStatus, activeAlert: liveAlert } });
                        }
                      }}
                    >
                      <Tooltip sticky direction="top" opacity={0.95}>
                        <div style={{ fontSize: '11px', fontWeight: 800 }}>
                          <div>{corr.name}</div>
                          <div style={{ color: strokeColor }}>Status: {liveStatus.toUpperCase()} ({liveAlert})</div>
                        </div>
                      </Tooltip>
                    </Polyline>
                  );
                })}

              {/* 3. River Monitoring Gauges */}
              {showRiverSensors &&
                riverSensors.map((sensor) => (
                  <Marker
                    key={sensor.id}
                    position={[sensor.lat, sensor.lng]}
                    icon={riverIcon}
                    eventHandlers={{
                      click: () => {
                        setSelectedEntity({ type: 'river', data: sensor });
                        setMapCenter([sensor.lat, sensor.lng]);
                        setMapZoom(9);
                      }
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -14]} opacity={0.95}>
                      <div style={{ fontSize: '11px', fontWeight: 800 }}>
                        <div>{sensor.name}</div>
                        <div style={{ color: '#38BDF8' }}>Level: {sensor.currentLevel.toFixed(2)}m (Danger: {sensor.dangerLevel}m)</div>
                      </div>
                    </Tooltip>
                  </Marker>
                ))}

              {/* 4. Active Field Incidents */}
              {showIncidents &&
                incidents?.map((inc) => {
                  if (!inc.lat || !inc.lng) return null;
                  const isFlood = inc.type === 'flood';
                  const icon = isFlood ? floodIcon : landslideIcon;

                  return (
                    <Marker
                      key={inc.id}
                      position={[inc.lat, inc.lng]}
                      icon={icon}
                      eventHandlers={{
                        click: () => {
                          setSelectedEntity({ type: 'incident', data: inc });
                          setMapCenter([inc.lat, inc.lng]);
                          setMapZoom(10);
                        }
                      }}
                    >
                      <Tooltip direction="top" offset={[0, -15]} opacity={0.95}>
                        <div style={{ fontSize: '11px', fontWeight: 800 }}>
                          <div>{inc.title}</div>
                          <div style={{ color: '#EF4444' }}>{inc.severity} • {inc.locationName || inc.state}</div>
                        </div>
                      </Tooltip>
                    </Marker>
                  );
                })}

              {/* 5. Active Relief Convoys */}
              {showFleets &&
                fleets?.map((fleet) => {
                  if (!fleet.lat || !fleet.lng) return null;
                  return (
                    <Marker
                      key={fleet.id}
                      position={[fleet.lat, fleet.lng]}
                      icon={truckIcon}
                      eventHandlers={{
                        click: () => {
                          setSelectedEntity({ type: 'fleet', data: fleet });
                          setMapCenter([fleet.lat, fleet.lng]);
                          setMapZoom(10);
                        }
                      }}
                    >
                      <Tooltip direction="top" offset={[0, -15]} opacity={0.95}>
                        <div style={{ fontSize: '11px', fontWeight: 800 }}>
                          <div>Convoy {fleet.id}</div>
                          <div style={{ color: '#06B6D4' }}>{fleet.payload} • {fleet.speedKm || 35} km/h</div>
                        </div>
                      </Tooltip>
                    </Marker>
                  );
                })}
            </MapContainer>
          </div>

          {/* Bottom Floating Legend HUD */}
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '12px',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'rgba(10, 28, 22, 0.92)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              padding: '6px 12px',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              fontSize: '0.68rem',
              color: 'rgba(255, 255, 255, 0.85)',
              boxShadow: '0 4px 14px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444' }} />
              <span>Blocked / Danger</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B' }} />
              <span>Caution / Landslide</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#06B6D4' }} />
              <span>Active Convoy</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38BDF8' }} />
              <span>River Station</span>
            </div>
          </div>
        </div>

        {/* Right Side: Contextual Tactical Inspector */}
        <div
          style={{
            background: '#072428',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1.5px solid rgba(214, 251, 0, 0.22)',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.55)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          {/* Header */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={18} color="#20C9BD" />
                <h3 style={{ fontSize: '0.95rem', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
                  TACTICAL INSPECTOR
                </h3>
              </div>
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: '6px',
                  background: 'rgba(16, 185, 129, 0.2)',
                  color: '#75E5D2',
                  border: '1px solid rgba(16, 185, 129, 0.4)'
                }}
              >
                {selectedEntity?.type?.toUpperCase() || 'OVERVIEW'}
              </span>
            </div>
            <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.1)', margin: '8px 0 14px' }} />

            {/* Dynamic Inspector Content */}
            {selectedEntity?.type === 'state' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 900, color: selectedEntity.data.color || '#20C9BD' }}>
                    {selectedEntity.data.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#718477' }}>
                    Capital: {selectedEntity.data.capital || 'Regional SEOC Hub'}
                  </div>
                </div>

                <div
                  style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Current Advisory:</span>
                    <span style={{ color: '#FBBF24', fontWeight: 700 }}>
                      {selectedEntity.data.advisory || 'Monsoon Surveillance'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Network Stability:</span>
                    <span style={{ color: '#75E5D2', fontWeight: 700 }}>92% Operable</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>SDRF Readiness:</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 700 }}>Battalion Pre-positioned</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.75rem', color: '#082B29', margin: 0, lineHeight: 1.45 }}>
                  State emergency coordination grid active. Satellite telemetry synched with State Disaster Management Authority.
                </p>
              </div>
            )}

            {selectedEntity?.type === 'corridor' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#FFFFFF' }}>
                    {selectedEntity.data.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#F59E0B', fontWeight: 700 }}>
                    Route: {selectedEntity.data.route}
                  </div>
                </div>

                <div
                  style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Operational Status:</span>
                    <span style={{ color: selectedEntity.data.status === 'blocked' ? '#EF4444' : '#F59E0B', fontWeight: 800 }}>
                      {selectedEntity.data.status.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Corridor Length:</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 700 }}>{selectedEntity.data.lengthKm} km</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Active Alert:</span>
                    <span style={{ color: '#F87171', fontWeight: 700 }}>{selectedEntity.data.activeAlert}</span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('planner')}
                  style={{
                    width: '100%',
                    background: 'rgba(59, 130, 246, 0.25)',
                    border: '1px solid #3B82F6',
                    borderRadius: '10px',
                    padding: '9px',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Navigation size={14} />
                  <span>Launch Dijkstra Reroute Engine</span>
                </button>
              </div>
            )}

            {selectedEntity?.type === 'river' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#38BDF8' }}>
                    {selectedEntity.data.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#718477' }}>
                    {selectedEntity.data.station}
                  </div>
                </div>

                <div
                  style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Current Gauge Level:</span>
                    <span style={{ color: selectedEntity.data.currentLevel >= selectedEntity.data.dangerLevel ? '#EF4444' : '#F59E0B', fontWeight: 800 }}>
                      {selectedEntity.data.currentLevel.toFixed(2)}m
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Danger Mark:</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 700 }}>{selectedEntity.data.dangerLevel}m</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Discharge Rate:</span>
                    <span style={{ color: '#38BDF8', fontWeight: 700 }}>{selectedEntity.data.trend}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Status:</span>
                    <span style={{ color: '#FBBF24', fontWeight: 800 }}>{selectedEntity.data.status}</span>
                  </div>
                </div>
              </div>
            )}

            {selectedEntity?.type === 'incident' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#EF4444' }}>
                    {selectedEntity.data.title}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#718477' }}>
                    Location: {selectedEntity.data.locationName || selectedEntity.data.state}
                  </div>
                </div>

                <div
                  style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Severity:</span>
                    <span style={{ color: '#EF4444', fontWeight: 800 }}>{selectedEntity.data.severity}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Reporter:</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 700 }}>{selectedEntity.data.reporter || 'Field SDRF'}</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.4 }}>
                    {selectedEntity.data.description}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('incidents')}
                  style={{
                    width: '100%',
                    background: '#D97706',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '9px',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    cursor: 'pointer'
                  }}
                >
                  Open Incident Dispatch Workspace
                </button>
              </div>
            )}

            {selectedEntity?.type === 'fleet' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#06B6D4' }}>
                    Convoy {selectedEntity.data.id}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#718477' }}>
                    Payload: {selectedEntity.data.payload}
                  </div>
                </div>

                <div
                  style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Transit Speed:</span>
                    <span style={{ color: '#75E5D2', fontWeight: 800 }}>{selectedEntity.data.speedKm || 38} km/h</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Cold-Chain Temp:</span>
                    <span style={{ color: '#38BDF8', fontWeight: 800 }}>{selectedEntity.data.cargoTempC || 3.2}°C</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Destination:</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 700 }}>{selectedEntity.data.destination || 'Guwahati Hub'}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => sendTelemetryPing?.(selectedEntity.data.id)}
                    style={{
                      flex: 1,
                      background: '#0891B2',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px',
                      color: '#FFF',
                      fontWeight: 800,
                      fontSize: '0.72rem',
                      cursor: 'pointer'
                    }}
                  >
                    Ping GPS
                  </button>
                  <button
                    onClick={() => setActiveTab('fleet')}
                    style={{
                      flex: 1,
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '8px',
                      padding: '8px',
                      color: '#FFF',
                      fontWeight: 800,
                      fontSize: '0.72rem',
                      cursor: 'pointer'
                    }}
                  >
                    View Fleet
                  </button>
                </div>
              </div>
            )}

            {(!selectedEntity || selectedEntity?.type === 'overview') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '0.98rem', fontWeight: 900, color: '#75E5D2' }}>
                  Regional Overview
                </div>
                <div
                  style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Active Field Incidents:</span>
                    <span style={{ color: '#EF4444', fontWeight: 800 }}>{incidents?.length || 6} Critical/Active</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Convoys in Transit:</span>
                    <span style={{ color: '#06B6D4', fontWeight: 800 }}>{fleets?.length || 18} Tracked</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Inundated Corridors:</span>
                    <span style={{ color: '#F59E0B', fontWeight: 800 }}>NH-2 & NH-27</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: '#718477' }}>Monitored Basins:</span>
                    <span style={{ color: '#38BDF8', fontWeight: 800 }}>Brahmaputra, Barak, Teesta</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.75rem', color: '#718477', margin: 0, lineHeight: 1.45 }}>
                  Click any state polygon, corridor polyline, river station, or convoy marker to inspect tactical metrics and trigger actions.
                </p>
              </div>
            )}
          </div>

          {/* Quick Inspector Footer Action */}
          <button
            onClick={() => setActiveTab('map')}
            style={{
              width: '100%',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid #20C9BD',
              borderRadius: '10px',
              padding: '10px',
              color: '#75E5D2',
              fontWeight: 800,
              fontSize: '0.76rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              transition: 'all 0.18s ease'
            }}
          >
            <span>Open Fullscreen GIS Workspace</span>
            <ExternalLink size={14} />
          </button>
        </div>
      </section>

      {/* ================================================================== */}
      {/* LEVEL 3: CONTEXTUAL REGIONAL INTELLIGENCE & 8-STATE THREAT MATRIX  */}
      {/* ================================================================== */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '22px 24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          color: '#082B29'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
          <h2
            style={{
              fontSize: '1.12rem',
              fontWeight: 900,
              color: '#082B29',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Compass size={18} color="#287A45" />
            <span>Northeast 8-State Threat Matrix</span>
            <span
              style={{
                fontSize: '0.64rem',
                fontWeight: 900,
                padding: '2px 8px',
                borderRadius: '12px',
                background: '#EAF7EF',
                color: '#287A45',
                border: '1px solid #BBF7D0'
              }}
            >
              MAP SYNCED
            </span>
          </h2>
          <span style={{ fontSize: '0.74rem', color: '#718477', fontWeight: 600 }}>
            Select state to fly map & inspect tactical telemetry
          </span>
        </div>

        {/* 8 State Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '12px'
          }}
        >
          {sisterStatesData.map((st) => {
            const isSelected = selectedStateId === st.id;
            return (
              <div
                key={st.id}
                data-testid={`state-card-${st.id}`}
                onClick={() => handleSelectState(st)}
                className={`neris-card-interactive ${isSelected ? 'neris-card-selected' : ''}`}
                style={{
                  background: isSelected ? '#082B29' : '#F7F8F2',
                  border: isSelected ? '1.5px solid #082B29' : '1px solid rgba(8, 43, 41, 0.10)',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  boxShadow: isSelected
                    ? '0 6px 20px rgba(8, 43, 41, 0.25)'
                    : '0 4px 14px rgba(8, 43, 41, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 900, color: isSelected ? '#D6FB00' : '#082B29' }}>
                    {st.name}
                  </span>
                  <span
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      padding: '1px 6px',
                      borderRadius: '8px',
                      background: `${st.color}20`,
                      color: st.color,
                      border: `1px solid ${st.color}44`
                    }}
                  >
                    {st.riskPct}%
                  </span>
                </div>

                <div style={{ fontSize: '0.70rem', color: isSelected ? '#EAF1E8' : '#287A45', fontWeight: 700 }}>
                  {st.hazard}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.68rem', color: isSelected ? '#BAC8BE' : '#718477' }}>
                  <span>{st.temp}</span>
                  <span>{st.rain}</span>
                </div>

                <div style={{ fontSize: '0.64rem', color: isSelected ? '#BAC8BE' : '#718477', borderTop: isSelected ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(8, 43, 41, 0.08)', paddingTop: '4px', marginTop: '2px' }}>
                  {st.corridor}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================== */}
      {/* LEVEL 4: ENVIRONMENTAL MONITORING (AI RISK & RIVER HYDROGRAPHS)    */}
      {/* ================================================================== */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '20px',
          color: '#082B29'
        }}
      >
        {/* Left: Northeast Composite AI Risk Barometer */}
        <div
          className="soft-surface neris-card"
          style={{
            background: '#F7F8F2',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            borderRadius: '18px',
            padding: '20px 22px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '16px',
            color: '#082B29'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} color="#287A45" />
              <h3 style={{ fontSize: '1.02rem', fontWeight: 900, color: '#082B29', margin: 0 }}>
                Northeast Composite AI Risk Index
              </h3>
            </div>
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '10px',
                background: `${currentScenario.color}25`,
                color: currentScenario.color,
                border: `1px solid ${currentScenario.color}66`
              }}
            >
              {currentScenario.level}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Radial Dial */}
            <div style={{ position: 'relative', width: '120px', height: '120px', flexShrink: 0 }}>
              <svg width="120" height="120" viewBox="0 0 136 136">
                <circle cx="68" cy="68" r={radius} fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="10" />
                <circle
                  cx="68"
                  cy="68"
                  r={radius}
                  fill="none"
                  stroke={currentScenario.color}
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  transform="rotate(-90 68 68)"
                  style={{
                    transition: 'stroke-dashoffset 0.8s ease, stroke 0.4s ease',
                    filter: `drop-shadow(0 0 8px ${currentScenario.color})`
                  }}
                />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center'
                }}
              >
                <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#082B29', lineHeight: 1 }}>
                  {currentScenario.score}
                </span>
                <span style={{ fontSize: '0.62rem', color: '#718477', fontWeight: 700 }}>
                  / 100 RISK
                </span>
              </div>
            </div>

            {/* Description & Simulation Switcher */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p style={{ fontSize: '0.80rem', color: '#082B29', margin: 0, lineHeight: 1.45 }}>
                {currentScenario.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                <span style={{ fontSize: '0.68rem', color: '#718477', fontWeight: 600 }}>
                  Simulate:
                </span>
                {[
                  { id: 'nominal', label: 'Nominal (28)', color: '#287A45' },
                  { id: 'monsoon', label: 'Monsoon (68)', color: '#D97706' },
                  { id: 'critical', label: 'Critical (91)', color: '#DC2626' }
                ].map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => setSimulationScenario(sc.id)}
                    style={{
                      background: simulationScenario === sc.id ? `${sc.color}22` : '#FFFFFF',
                      border: `1px solid ${simulationScenario === sc.id ? sc.color : 'rgba(8, 43, 41, 0.15)'}`,
                      borderRadius: '8px',
                      padding: '3px 8px',
                      color: simulationScenario === sc.id ? sc.color : '#082B29',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Telemetry Metrics */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              background: '#EAF1E8',
              borderRadius: '14px',
              padding: '12px 14px',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#0284C7', fontSize: '0.70rem', fontWeight: 700 }}>
                <Droplets size={12} /> River Surcharge
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#082B29' }}>{currentScenario.surcharge}</div>
              <div style={{ fontSize: '0.62rem', color: '#718477' }}>Above Danger Mark</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#EA580C', fontSize: '0.70rem', fontWeight: 700 }}>
                <Activity size={12} /> Landslide Risk
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#082B29' }}>{currentScenario.landslideProb}</div>
              <div style={{ fontSize: '0.62rem', color: '#718477' }}>Dima Hasao & Sela Pass</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#287A45', fontSize: '0.70rem', fontWeight: 700 }}>
                <Compass size={12} /> Passability
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#082B29' }}>{currentScenario.passability}</div>
              <div style={{ fontSize: '0.62rem', color: '#718477' }}>NH-27 & NH-10 Operable</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#7C3AED', fontSize: '0.70rem', fontWeight: 700 }}>
                <ShieldCheck size={12} /> SDRF Readiness
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#082B29' }}>8 SDRF Bases</div>
              <div style={{ fontSize: '0.62rem', color: '#718477' }}>Pre-Positioned Boats</div>
            </div>
          </div>
        </div>

        {/* Right: Live River Hydrograph Barometer */}
        <div
          className="soft-surface neris-card"
          style={{
            background: '#F7F8F2',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            borderRadius: '18px',
            padding: '20px 22px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
            color: '#082B29'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Droplets size={18} color="#0284C7" />
              <h3 style={{ fontSize: '1.02rem', fontWeight: 900, color: '#082B29', margin: 0 }}>
                Live River Hydrograph Barometer
              </h3>
            </div>
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '10px',
                background: 'rgba(56, 189, 248, 0.2)',
                color: '#38BDF8'
              }}
            >
              CWC FEED
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {riverSensors.map((river) => {
              const pctOfDanger = Math.min(100, Math.round((river.currentLevel / river.dangerLevel) * 100));
              const isOver = river.currentLevel >= river.dangerLevel;
              const isNear = river.currentLevel >= river.warningLevel;
              const barColor = isOver ? '#EF4444' : isNear ? '#F59E0B' : '#20C9BD';

              return (
                <div
                  key={river.name}
                  onClick={() => {
                    setSelectedEntity({ type: 'river', data: river });
                    setMapCenter([river.lat, river.lng]);
                    setMapZoom(9);
                  }}
                  style={{
                    background: 'rgba(0, 0, 0, 0.28)',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    cursor: 'pointer',
                    transition: 'border-color 0.18s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFFFFF' }}>
                      {river.name}
                    </span>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: barColor }}>
                      {river.currentLevel.toFixed(2)}m (Danger: {river.dangerLevel}m)
                    </span>
                  </div>

                  <div
                    style={{
                      width: '100%',
                      height: '6px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}
                  >
                    <div
                      style={{
                        width: `${pctOfDanger}%`,
                        height: '100%',
                        background: barColor,
                        borderRadius: '4px',
                        transition: 'width 0.6s ease'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px', fontSize: '0.64rem', color: '#718477' }}>
                    <span>{river.station}</span>
                    <span>{river.trend}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* LEVEL 5: OPERATIONAL TACTICAL INTELLIGENCE HUB                     */}
      {/* ================================================================== */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '22px 24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          color: '#082B29'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={20} color="#287A45" />
            <h3 style={{ fontSize: '1.12rem', fontWeight: 900, color: '#082B29', margin: 0 }}>
              Officer Tactical Operations Hub
            </h3>
          </div>
          <span style={{ fontSize: '0.74rem', color: '#718477', fontWeight: 600 }}>
            Real-time Command & Telemetry Actions
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px'
          }}
        >
          {/* 1. Convoy Telemetry Pulse */}
          <div
            style={{
              background: '#F7F8F2',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              borderRadius: '16px',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#22D3EE', fontWeight: 800, fontSize: '0.86rem', marginBottom: '4px' }}>
                <Truck size={18} />
                <span>Convoy Telemetry Pulse</span>
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#082B29' }}>
                {fleets?.[0]?.id || 'NER-MED-8041'} (Vaccines)
              </div>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: '2px 0 0' }}>
                Speed: {fleets?.[0]?.speedKm || 38} km/h • Cold Chain: {fleets?.[0]?.cargoTempC || 3.2}°C
              </p>
            </div>

            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => sendTelemetryPing?.(fleets?.[0]?.id || 'NER-MED-8041')}
                style={{
                  flex: 1,
                  background: '#0891B2',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px',
                  color: '#FFF',
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  cursor: 'pointer'
                }}
              >
                Ping GPS
              </button>
              <button
                onClick={() => setActiveTab('fleet')}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  color: '#FFF',
                  fontSize: '0.72rem',
                  cursor: 'pointer'
                }}
              >
                All 18
              </button>
            </div>
          </div>

          {/* 2. AI Dijkstra Rerouter */}
          <div
            style={{
              background: 'rgba(59, 130, 246, 0.14)',
              border: '1px solid rgba(59, 130, 246, 0.35)',
              borderRadius: '16px',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60A5FA', fontWeight: 800, fontSize: '0.86rem', marginBottom: '4px' }}>
                <Navigation size={18} />
                <span>AI Dijkstra Rerouter</span>
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#082B29' }}>
                NH-27 Dima Hasao Bypass
              </div>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: '2px 0 0' }}>
                Risk reduction: -42% hazard avoidance via Lumding route
              </p>
            </div>

            <button
              onClick={() => setActiveTab('planner')}
              style={{
                width: '100%',
                background: 'rgba(59, 130, 246, 0.25)',
                border: '1px solid #3B82F6',
                borderRadius: '10px',
                padding: '8px',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.75rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <span>Launch Reroute Engine</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* 3. Field Incident Dispatch */}
          <div
            style={{
              background: 'rgba(245, 158, 11, 0.14)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              borderRadius: '16px',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#FBBF24', fontWeight: 800, fontSize: '0.86rem', marginBottom: '4px' }}>
                <AlertTriangle size={18} />
                <span>Field Incident Dispatch</span>
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#082B29' }}>
                {offlineQueue?.length || 0} Reports Queued / {incidents?.length || 5} Active
              </div>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: '2px 0 0' }}>
                IndexedDB offline sync ready for zero-network conditions
              </p>
            </div>

            <button
              onClick={() => setActiveTab('incidents')}
              style={{
                width: '100%',
                background: '#D97706',
                border: 'none',
                borderRadius: '10px',
                padding: '8px',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.75rem',
                cursor: 'pointer'
              }}
            >
              Log New Road Blockage
            </button>
          </div>

          {/* 4. CAP Emergency Alert */}
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              borderRadius: '16px',
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#F87171', fontWeight: 800, fontSize: '0.86rem', marginBottom: '4px' }}>
                <Bell size={18} />
                <span>CAP Emergency Alert</span>
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#082B29' }}>
                State-Wide Push Notification
              </div>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: '2px 0 0' }}>
                Issue priority CAP alert to all 8 Northeast state portals
              </p>
            </div>

            <button
              onClick={() => setActiveTab('alerts')}
              style={{
                width: '100%',
                background: '#DC2626',
                border: 'none',
                borderRadius: '10px',
                padding: '8px',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.75rem',
                cursor: 'pointer'
              }}
            >
              Draft Emergency Broadcast
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* LEVEL 6: COMMUNICATIONS & COMMAND ACCESS                           */}
      {/* ================================================================== */}
      <section
        className="neris-section-container"
        style={{
          background: '#EAF1E8',
          borderRadius: '20px',
          padding: '24px',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          border: '1px solid rgba(8, 43, 41, 0.12)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '20px',
          color: '#082B29'
        }}
      >
        {/* Multilingual AI Voice Broadcast */}
        <div
          className="soft-surface neris-card"
          style={{
            background: '#F7F8F2',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            borderRadius: '18px',
            padding: '20px 22px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
            color: '#082B29'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Volume2 size={18} color="#287A45" />
                <h3 style={{ fontSize: '1.02rem', fontWeight: 900, color: '#082B29', margin: 0 }}>
                  NERIS AI Voice Broadcast
                </h3>
              </div>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: 'rgba(192, 132, 252, 0.2)',
                  color: '#C084FC'
                }}
              >
                SPEECH AI
              </span>
            </div>

            <p style={{ fontSize: '0.78rem', color: '#082B29', margin: '0 0 12px', lineHeight: 1.4 }}>
              Multilingual emergency audio advisory designed for low-bandwidth and offline voice alerts across the North-East.
            </p>

            {/* Language Switcher Tabs */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
              {Object.entries(voiceBroadcasts).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedVoiceLang(key);
                    if (isPlayingAudio) {
                      window.speechSynthesis.cancel();
                      setIsPlayingAudio(false);
                    }
                  }}
                  style={{
                    background: selectedVoiceLang === key ? '#287A45' : '#FFFFFF',
                    border: `1px solid ${selectedVoiceLang === key ? '#287A45' : 'rgba(8, 43, 41, 0.15)'}`,
                    borderRadius: '8px',
                    padding: '4px 10px',
                    color: selectedVoiceLang === key ? '#FFFFFF' : '#082B29',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {item.langName}
                </button>
              ))}
            </div>

            {/* Script preview */}
            <div
              style={{
                background: '#EAF1E8',
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                fontSize: '0.75rem',
                color: '#082B29',
                lineHeight: 1.45,
                minHeight: '60px'
              }}
            >
              {voiceBroadcasts[selectedVoiceLang].text}
            </div>
          </div>

          {/* Controls & Equalizer */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '6px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <button
              onClick={handleToggleVoiceBroadcast}
              style={{
                background: isPlayingAudio ? '#EF4444' : '#8B5CF6',
                border: 'none',
                borderRadius: '12px',
                padding: '9px 18px',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.78rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: isPlayingAudio ? '0 0 16px rgba(239, 68, 68, 0.5)' : '0 0 16px rgba(139, 92, 246, 0.4)',
                transition: 'all 0.2s ease'
              }}
            >
              {isPlayingAudio ? (
                <>
                  <Square size={14} />
                  <span>Stop Advisory</span>
                </>
              ) : (
                <>
                  <Play size={14} />
                  <span>Play AI Audio Advisory</span>
                </>
              )}
            </button>

            {/* Visual Equalizer Bars */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '22px' }}>
              {[18, 12, 22, 14, 20, 10, 16].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: '3px',
                    height: isPlayingAudio ? `${h}px` : '4px',
                    background: '#C084FC',
                    borderRadius: '2px',
                    transition: 'height 0.15s ease'
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Officer Command Module Launcher Dock */}
        <div
          style={{
            background: 'rgba(10, 28, 22, 0.88)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            borderRadius: '18px',
            padding: '20px 22px',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Compass size={18} color="#20C9BD" />
                <h3 style={{ fontSize: '0.98rem', fontWeight: 900, color: '#FFFFFF', margin: 0 }}>
                  Command Module Dock
                </h3>
              </div>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: 'rgba(16, 185, 129, 0.2)',
                  color: '#75E5D2'
                }}
              >
                7 WORKSPACES
              </span>
            </div>

            <p style={{ fontSize: '0.78rem', color: '#718477', margin: '0 0 12px', lineHeight: 1.4 }}>
              Direct launcher to specialized operational consoles across Northeast Emergency Management.
            </p>

            {/* Quick Launcher Dock Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                gap: '8px'
              }}
            >
              {officerCommandModules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <button
                    key={mod.id}
                    onClick={() => setActiveTab(mod.id)}
                    style={{
                      background: 'rgba(0, 0, 0, 0.28)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      padding: '10px 12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.18s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = mod.color;
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.currentTarget.style.background = 'rgba(0, 0, 0, 0.28)';
                    }}
                  >
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: `${mod.color}22`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: mod.color,
                        flexShrink: 0
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25 }}>
                        {mod.title}
                      </div>
                      <div style={{ fontSize: '0.62rem', color: mod.color, fontWeight: 700, marginTop: '2px' }}>
                        {mod.badge}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ fontSize: '0.70rem', color: 'rgba(255, 255, 255, 0.55)', textAlign: 'right' }}>
            NERIS National Disaster Management Grid • Standard Operating Protocol
          </div>
        </div>
      </section>
    </div>
  );
};
