import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, Tooltip, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { majorCorridors, hubLocations } from '../data/nerData';
import { nerStateBoundaries } from '../data/nerBoundaries';
import nerGeoJSON from '../data/nerGeoJSON.json';
import { localizedCorridors, localizedFleets } from '../data/localizedData';
import {
  Layers,
  AlertTriangle,
  Truck,
  CloudRain,
  Navigation,
  ShieldAlert,
  Inbox,
  HelpCircle,
  Info,
  Sparkles,
  Building2,
  ChevronLeft,
  ChevronRight,
  Sliders,
  X,
  Compass,
  MapPin,
  Phone,
  CheckCircle2,
  Activity,
  ArrowRight,
  Map,
  Globe,
  Maximize2,
  RotateCcw,
  Eye,
  EyeOff,
  ShieldCheck
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Basemap Tile Providers for Leaflet
const BASEMAP_TILES = {
  osm: {
    id: 'osm',
    name: '🗺️ Leaflet OSM',
    tag: 'Standard Map',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    subdomains: 'abc',
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  },
  easy: {
    id: 'easy',
    name: '🌟 Clean View',
    tag: 'High Contrast',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    subdomains: 'abcd',
    maxZoom: 19,
    attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  },
  satellite: {
    id: 'satellite',
    name: '🛰️ Satellite',
    tag: 'Terrain & Rivers',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    subdomains: '',
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics'
  },
  dark: {
    id: 'dark',
    name: '🌒 Tactical Dark',
    tag: 'Glowing HUD',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    subdomains: 'abcd',
    maxZoom: 19,
    attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }
};

// State Centroid Badge for Clean & Easy Overview
const createStateBadgeIcon = (state, isSelected, isHovered) => {
  if (typeof window === 'undefined' || !L || typeof L.divIcon !== 'function') return null;
  try {
    const bg = isSelected ? '#20C9BD' : (isHovered ? 'rgba(16, 185, 129, 0.9)' : 'rgba(10, 28, 22, 0.92)');
    const border = isSelected ? '#75E5D2' : (isHovered ? '#75E5D2' : state.color);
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
        <span style="display:inline-block; width:7px; height:7px; border-radius:50%; background:${state.color}; box-shadow: 0 0 6px ${state.color};"></span>
        <span>${state.name}</span>
      </div>`,
      className: 'ner-state-badge',
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });
  } catch (err) {
    return null;
  }
};

// Custom SVG Markers
const createSvgIcon = (svgString, color) => {
  if (typeof window === 'undefined' || !L || typeof L.divIcon !== 'function') return null;
  try {
    return L.divIcon({
      html: `<div style="
        background-color: ${color};
        width: 34px;
        height: 34px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 14px ${color};
        border: 2px solid white;
      ">${svgString}</div>`,
      className: 'custom-leaflet-marker',
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -17]
    });
  } catch (err) {
    return null;
  }
};

function MapViewCenter({ center, zoom }) {
  const map = useMap();
  const lastTargetRef = React.useRef({ lat: null, lng: null, zoom: null });

  useEffect(() => {
    // Force Leaflet to compute actual pixel geometry on mount & resizing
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

export const GISMap = () => {
  const { t, lang, stateFilter, setStateFilter, incidents, fleets, nerStates, triggerSOSAlert, theme, user } = useApp();

  const isCitizen = Boolean(
    user?.isPublic ||
    user?.role?.toLowerCase().includes('citizen') ||
    user?.role?.toLowerCase().includes('tourist')
  );

  const isDark = theme === 'dark';

  const truckIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>',
    '#06B6D4'
  ), []);

  const landslideIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    '#EF4444'
  ), []);

  const floodIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
    '#20C9BD'
  ), []);

  const shelterIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    '#20C9BD'
  ), []);

  const hubIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M3 21h18"></path><path d="M3 10h18"></path><path d="M5 6l7-3 7 3"></path><path d="M4 10v11"></path><path d="M20 10v11"></path></svg>',
    '#8B5CF6'
  ), []);

  // Strict Northeast India coordinates bounds (Assam, Arunachal, Meghalaya, Manipur, Mizoram, Nagaland, Tripura, Sikkim)
  const northEastBounds = [
    [21.5, 87.8], // Southwest bound (South of Tripura/Mizoram, West of Sikkim)
    [29.8, 97.6]  // Northeast bound (North of Arunachal, East border of Arunachal)
  ];
  const defaultNortheastCenter = [26.2006, 92.9376]; // Centered right in Assam/Nagaon gateway
  const defaultNortheastZoom = 7;

  // Basemap & Layer Visibility: Citizens see ONLY hazards & shelters (never convoys). Officers see both.
  const [mapTileStyle, setMapTileStyle] = useState('osm'); // Default: Leaflet OpenStreetMap
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [showStateBadges, setShowStateBadges] = useState(true);
  const [hoveredStateId, setHoveredStateId] = useState(null);
  const [showIncidents, setShowIncidents] = useState(true);
  const [showFleets, setShowFleets] = useState(!isCitizen); // OFF for citizen, ON for officer
  const [showCorridors, setShowCorridors] = useState(true);
  const [showShelters, setShowShelters] = useState(true);
  const [activeBottomTab, setActiveBottomTab] = useState('hazards'); // hazards, convoys, corridors

  const designatedShelters = [
    {
      id: 'SHELTER-AS-01',
      name: 'Sarusajai Multi-Purpose Relief Center',
      city: 'Guwahati',
      state: 'assam',
      address: 'Sarusajai Stadium Complex, NH-27, Guwahati',
      capacity: '620 Free / 850 Beds',
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via GS Road -> NH-27 (Green Corridor Clear)',
      facilities: '24/7 Medical Ward, Clean Water, Kitchen, SDRF Base',
      phone: '+91 94350 12345',
      lat: 26.1158,
      lng: 91.7584
    },
    {
      id: 'SHELTER-AS-02',
      name: 'Silchar Medical College Emergency Safe Shelter',
      city: 'Silchar',
      state: 'assam',
      address: 'Ghungoor, Silchar, Cachar District',
      capacity: '90 Free / 500 Beds',
      status: 'HIGH OCCUPANCY',
      safeRoute: 'Via Cachar Bypass High Ridge (Avoid Riverbank)',
      facilities: 'Trauma ICU, Surgery Unit, Drinking Water, Boat Dock',
      phone: '+91 94351 98765',
      lat: 24.7865,
      lng: 92.7932
    },
    {
      id: 'SHELTER-ML-01',
      name: 'Tura Multi-Purpose Community Facility',
      city: 'Tura',
      state: 'meghalaya',
      address: 'Dakopgre Higher Ground, Tura',
      capacity: '310 Free / 450 Beds',
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Tura-Dalu Road Ridge Route',
      facilities: 'SDRF Base, Sanitation Kits, 14-Day Food Stock',
      phone: '+91 98620 44556',
      lat: 25.5141,
      lng: 90.2033
    },
    {
      id: 'SHELTER-AR-01',
      name: 'Naharlagun Stadium Emergency Highland Camp',
      city: 'Naharlagun / Itanagar',
      state: 'arunachal',
      address: 'Model Village Ground, Naharlagun',
      capacity: '420 Free / 600 Beds',
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via NH-415 Highland Bypass',
      facilities: 'Mobile Hospital Unit, Satellite Comms, Blankets',
      phone: '+91 94360 88214',
      lat: 27.1066,
      lng: 93.6936
    },
    {
      id: 'SHELTER-SK-01',
      name: 'Paljor Safe Highland Evacuation Center',
      city: 'Gangtok',
      state: 'sikkim',
      address: 'Paljor Stadium Indoor Arena, Gangtok',
      capacity: '290 Free / 400 Beds',
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Indira Bypass (Avoid Teesta Basin)',
      facilities: 'High Altitude Shelters, Oxygen, Army Cell',
      phone: '+91 94340 33129',
      lat: 27.3314,
      lng: 88.6138
    },
    {
      id: 'SHELTER-MN-01',
      name: 'Khuman Lampak Disaster Assembly Complex',
      city: 'Imphal',
      state: 'manipur',
      address: 'Sports Complex, Imphal East',
      capacity: '380 Free / 700 Beds',
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Dingku Road -> NH-102',
      facilities: 'Water Purification, JNIMS Clinic, Bunkers',
      phone: '+91 98622 99001',
      lat: 24.8170,
      lng: 93.9482
    },
    {
      id: 'SHELTER-TR-01',
      name: 'Pragna Bhavan Safe Relief Complex',
      city: 'Agartala',
      state: 'tripura',
      address: 'VIP Road, Kunjaban, Agartala',
      capacity: '460 Free / 550 Beds',
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via VIP Road Highland Link',
      facilities: 'Medical Staff, RO Water, Child Welfare',
      phone: '+91 94361 77200',
      lat: 23.8560,
      lng: 91.2868
    },
    {
      id: 'SHELTER-MZ-01',
      name: 'Hawla Indoor Stadium Emergency Shelter',
      city: 'Aizawl',
      state: 'mizoram',
      address: 'Republic Veng, Aizawl',
      capacity: '275 Free / 350 Beds',
      status: 'OPEN & OPERATIONAL',
      safeRoute: 'Via Treasury Square Ridge Road',
      facilities: 'Thermal Bedding, Oxygen, Civil Defence Kitchen',
      phone: '+91 98625 33110',
      lat: 23.7271,
      lng: 92.7176
    }
  ];

  const [selectedItem, setSelectedItem] = useState(null);
  const [aiIntelligence, setAiIntelligence] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    setAiIntelligence(null);
  }, [selectedItem]);

  const handleGenerateAI = async () => {
    if (!selectedItem || selectedItem.type !== 'incident') return;
    setLoadingAi(true);
    setAiIntelligence(null);
    try {
      const res = await api.getIncidentAIIntelligence(selectedItem.data.id, selectedItem.data);
      setAiIntelligence(res);
    } catch (err) {
      setAiIntelligence({
        available: false,
        error_message: err.message || 'AI Hazard Analysis connection error.'
      });
    } finally {
      setLoadingAi(false);
    }
  };

  const currentStateObj = nerStates.find((s) => s.id === stateFilter) || nerStates[0];
  
  let rawLat = Number(currentStateObj?.lat);
  let rawLng = Number(currentStateObj?.lng);
  let activeCenter = [
    Number.isFinite(rawLat) ? rawLat : defaultNortheastCenter[0],
    Number.isFinite(rawLng) ? rawLng : defaultNortheastCenter[1]
  ];
  let activeZoom = Math.round(currentStateObj?.zoom || defaultNortheastZoom);

  if (selectedItem && selectedItem.data) {
    if (selectedItem.type === 'corridor' && selectedItem.data.coordinates?.length) {
      const firstCoord = selectedItem.data.coordinates[0];
      if (Array.isArray(firstCoord) && Number.isFinite(Number(firstCoord[0])) && Number.isFinite(Number(firstCoord[1]))) {
        activeCenter = [Number(firstCoord[0]), Number(firstCoord[1])];
        activeZoom = 8;
      }
    } else {
      const itemLat = Number(selectedItem.data.lat ?? selectedItem.data.latitude);
      const itemLng = Number(selectedItem.data.lng ?? selectedItem.data.longitude);
      if (Number.isFinite(itemLat) && Number.isFinite(itemLng)) {
        activeCenter = [itemLat, itemLng];
        activeZoom = 10;
      }
    }
  }

  const filteredIncidents = incidents.filter(
    (inc) => stateFilter === 'all' || inc.state === stateFilter
  );

  const filteredFleets = fleets.filter(
    (f) => stateFilter === 'all' || f.state === stateFilter
  );

  const filteredCorridors = majorCorridors.filter(
    (c) => stateFilter === 'all' || c.state === stateFilter
  );

  const getCorridorColor = (status) => {
    switch (status) {
      case 'clear': return '#20C9BD';
      case 'caution': return '#F59E0B';
      case 'blocked': return '#EF4444';
      default: return '#20C9BD';
    }
  };

  return (
    <div
      className="gis-widescreen-wrapper"
      style={{
        padding: '20px 24px',
        maxWidth: '1440px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        color: '#FFFFFF'
      }}
    >
      {/* 1. WIDESCREEN MAP CONTAINER (STRICT NORTH-EAST BOUNDS) */}
      <div
        className="map-container-box"
        style={{
          position: 'relative',
          width: '100%',
          height: '600px',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(16, 185, 129, 0.45)',
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.45)',
          background: 'rgba(10, 26, 20, 0.90)'
        }}
      >
        {/* Floating North-East 8-State & Tactical Map Controls */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            right: '12px',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: 'rgba(10, 28, 22, 0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            borderRadius: '14px',
            padding: '10px 14px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)'
          }}
        >
          {/* Row 1: 8 North Eastern Sister State Pills + Reset View Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflowX: 'auto', maxWidth: 'calc(100% - 130px)' }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#75E5D2', letterSpacing: '0.05em', marginRight: '4px', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Compass size={12} /> NER REGION:
              </span>
              <button
                onClick={() => {
                  setStateFilter('all');
                  setSelectedItem(null);
                }}
                style={{
                  background: stateFilter === 'all' ? '#20C9BD' : 'rgba(255, 255, 255, 0.08)',
                  border: stateFilter === 'all' ? '1px solid #75E5D2' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '7px',
                  padding: '4px 11px',
                  color: '#FFF',
                  fontSize: '0.73rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: stateFilter === 'all' ? '0 0 10px rgba(16, 185, 129, 0.5)' : 'none',
                  transition: 'all 0.18s ease'
                }}
              >
                All 8 States
              </button>
              {nerStates?.filter(s => s.id !== 'all').map((st) => {
                const isActive = stateFilter === st.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => {
                      setStateFilter(st.id);
                      setSelectedItem(null);
                    }}
                    style={{
                      background: isActive ? '#20C9BD' : 'rgba(255, 255, 255, 0.08)',
                      border: isActive ? '1px solid #75E5D2' : '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '7px',
                      padding: '4px 10px',
                      color: '#FFF',
                      fontSize: '0.73rem',
                      fontWeight: isActive ? 800 : 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      boxShadow: isActive ? '0 0 10px rgba(16, 185, 129, 0.5)' : 'none',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    {st.name}
                  </button>
                );
              })}
            </div>

            {/* Reset View Button */}
            <button
              onClick={() => {
                setStateFilter('all');
                setSelectedItem(null);
              }}
              title="Reset zoom to view all 8 North Eastern states"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '7px',
                padding: '4px 10px',
                color: '#CBD5E1',
                fontSize: '0.72rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                whiteSpace: 'nowrap'
              }}
            >
              <RotateCcw size={12} />
              <span>Reset NER View</span>
            </button>
          </div>

          {/* Row 2: "Easy View" Basemap Switcher + Boundary & Layer Toggles */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '6px' }}>
            {/* Basemap Switcher (Easy View, Satellite, Tactical Dark, Standard) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ fontSize: '0.66rem', fontWeight: 800, color: '#94A3B8', letterSpacing: '0.04em', marginRight: '2px' }}>
                MAP STYLE:
              </span>
              {Object.values(BASEMAP_TILES).map((tile) => {
                const isActive = mapTileStyle === tile.id;
                return (
                  <button
                    key={tile.id}
                    onClick={() => setMapTileStyle(tile.id)}
                    style={{
                      background: isActive ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255, 255, 255, 0.06)',
                      border: `1px solid ${isActive ? '#20C9BD' : 'rgba(255, 255, 255, 0.12)'}`,
                      borderRadius: '6px',
                      padding: '3px 8px',
                      color: isActive ? '#75E5D2' : 'rgba(255, 255, 255, 0.75)',
                      fontSize: '0.70rem',
                      fontWeight: isActive ? 800 : 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>{tile.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Overlays: State Boundaries, State Labels, Hazards, Corridors, Shelters, Convoys */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              {/* Highlight State Borders Toggle */}
              <button
                onClick={() => setShowBoundaries(prev => !prev)}
                title="Highlight accurate 8-state borders"
                style={{
                  background: showBoundaries ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                  border: `1px solid ${showBoundaries ? '#20C9BD' : 'rgba(255, 255, 255, 0.15)'}`,
                  borderRadius: '6px',
                  padding: '3px 8px',
                  color: showBoundaries ? '#75E5D2' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.70rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <ShieldCheck size={12} color={showBoundaries ? '#20C9BD' : '#94A3B8'} />
                <span>Borders {showBoundaries ? 'ON' : 'OFF'}</span>
              </button>

              {/* State Badges / Labels Toggle */}
              <button
                onClick={() => setShowStateBadges(prev => !prev)}
                title="Toggle State Labels"
                style={{
                  background: showStateBadges ? 'rgba(56, 189, 248, 0.22)' : 'rgba(255, 255, 255, 0.06)',
                  border: `1px solid ${showStateBadges ? '#38BDF8' : 'rgba(255, 255, 255, 0.15)'}`,
                  borderRadius: '6px',
                  padding: '3px 8px',
                  color: showStateBadges ? '#38BDF8' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.70rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <MapPin size={12} color={showStateBadges ? '#38BDF8' : '#94A3B8'} />
                <span>Labels</span>
              </button>

              {/* Hazards Toggle */}
              <button
                onClick={() => setShowIncidents(prev => !prev)}
                style={{
                  background: showIncidents ? 'rgba(239, 68, 68, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                  border: `1px solid ${showIncidents ? '#EF4444' : 'rgba(255, 255, 255, 0.15)'}`,
                  borderRadius: '6px',
                  padding: '3px 8px',
                  color: showIncidents ? '#F87171' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.70rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <AlertTriangle size={12} color="#EF4444" />
                <span>Hazards ({filteredIncidents.length})</span>
              </button>

              {/* Corridors Toggle */}
              <button
                onClick={() => setShowCorridors(prev => !prev)}
                style={{
                  background: showCorridors ? 'rgba(56, 189, 248, 0.22)' : 'rgba(255, 255, 255, 0.06)',
                  border: `1px solid ${showCorridors ? '#38BDF8' : 'rgba(255, 255, 255, 0.15)'}`,
                  borderRadius: '6px',
                  padding: '3px 8px',
                  color: showCorridors ? '#38BDF8' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.70rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Navigation size={12} />
                <span>Corridors</span>
              </button>

              {/* Shelters Toggle */}
              <button
                onClick={() => setShowShelters(prev => !prev)}
                style={{
                  background: showShelters ? 'rgba(16, 185, 129, 0.22)' : 'rgba(255, 255, 255, 0.06)',
                  border: `1px solid ${showShelters ? '#20C9BD' : 'rgba(255, 255, 255, 0.15)'}`,
                  borderRadius: '6px',
                  padding: '3px 8px',
                  color: showShelters ? '#75E5D2' : 'rgba(255, 255, 255, 0.7)',
                  fontSize: '0.70rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>🏠 Shelters</span>
              </button>

              {/* Convoys Toggle (ONLY FOR OFFICERS) */}
              {!isCitizen && (
                <button
                  onClick={() => setShowFleets(prev => !prev)}
                  style={{
                    background: showFleets ? 'rgba(6, 182, 212, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                    border: `1px solid ${showFleets ? '#06B6D4' : 'rgba(255, 255, 255, 0.15)'}`,
                    borderRadius: '6px',
                    padding: '3px 8px',
                    color: showFleets ? '#22D3EE' : 'rgba(255, 255, 255, 0.7)',
                    fontSize: '0.70rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Truck size={12} />
                  <span>Convoys ({filteredFleets.length})</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Widescreen Leaflet Map */}
        <MapContainer
          center={activeCenter}
          zoom={activeZoom}
          minZoom={6}
          maxZoom={19}
          scrollWheelZoom={true}
          style={{ width: '100%', height: '600px', borderRadius: '18px' }}
        >
          <MapViewCenter center={activeCenter} zoom={activeZoom} />

          <TileLayer
            key={`basemap-${mapTileStyle}`}
            attribution={BASEMAP_TILES[mapTileStyle]?.attribution}
            url={BASEMAP_TILES[mapTileStyle]?.url}
            subdomains={BASEMAP_TILES[mapTileStyle]?.subdomains || 'abc'}
            maxZoom={BASEMAP_TILES[mapTileStyle]?.maxZoom || 19}
          />

          {/* 8 Official North Eastern State Boundaries Marked via Leaflet GeoJSON */}
          {showBoundaries && (
            <GeoJSON
              key={`geojson-boundaries-${stateFilter}-${mapTileStyle}`}
              data={nerGeoJSON}
              style={(feature) => {
                const isSelected = stateFilter === feature?.properties?.id;
                const isAll = stateFilter === 'all';
                const stColor = feature?.properties?.color || '#20C9BD';

                return {
                  color: isSelected ? '#20C9BD' : stColor,
                  weight: isSelected ? 4.5 : (isAll ? 3.2 : 2.0),
                  opacity: isSelected ? 1 : (isAll ? 0.95 : 0.4),
                  fillColor: isSelected ? '#20C9BD' : stColor,
                  fillOpacity: isSelected ? 0.28 : (isAll ? 0.12 : 0.03)
                };
              }}
              onEachFeature={(feature, layer) => {
                const props = feature?.properties || {};
                const { name, capital, advisory, color, id } = props;

                // Tooltip on state boundary hover
                layer.bindTooltip(
                  `<div style="font-family: inherit; font-size: 12px; color: #0F172A; padding: 3px 6px; min-width: 160px;">
                    <div style="font-weight: 800; font-size: 13px; color: ${color};">
                      📍 ${name}
                    </div>
                    <div style="color: #64748B; font-size: 11px; margin-top: 2px;">Capital: <strong>${capital}</strong></div>
                    <div style="color: #DC2626; font-size: 11px; font-weight: 700; margin-top: 3px;">⚠️ ${advisory}</div>
                    <div style="color: #059669; font-size: 10px; font-weight: 600; margin-top: 3px;">Click to filter & focus state</div>
                  </div>`,
                  { sticky: true, opacity: 0.96 }
                );

                // Click & hover interactions
                layer.on({
                  click: () => {
                    if (id) {
                      setStateFilter(id);
                      setSelectedItem(null);
                    }
                  },
                  mouseover: (e) => {
                    const l = e.target;
                    l.setStyle({
                      weight: 4.8,
                      fillOpacity: 0.26,
                      opacity: 1
                    });
                  },
                  mouseout: (e) => {
                    const l = e.target;
                    const isSelected = stateFilter === id;
                    const isAll = stateFilter === 'all';
                    l.setStyle({
                      color: isSelected ? '#20C9BD' : color,
                      weight: isSelected ? 4.5 : (isAll ? 3.2 : 2.0),
                      opacity: isSelected ? 1 : (isAll ? 0.95 : 0.4),
                      fillColor: isSelected ? '#20C9BD' : color,
                      fillOpacity: isSelected ? 0.28 : (isAll ? 0.12 : 0.03)
                    });
                  }
                });
              }}
            />
          )}

          {/* Centroid State Badges for Easy Orientation */}
          {showStateBadges && nerGeoJSON.features.map((f) => {
            const props = f.properties;
            const isSelected = stateFilter === props.id;
            return (
              <Marker
                key={`badge-${props.id}`}
                position={props.centroid}
                icon={createStateBadgeIcon(props, isSelected, hoveredStateId === props.id)}
                eventHandlers={{
                  click: () => {
                    setStateFilter(props.id);
                    setSelectedItem(null);
                  }
                }}
              >
                <Tooltip direction="bottom" offset={[0, 8]}>
                  <span style={{ fontSize: '0.74rem' }}>{props.name} • {props.advisory}</span>
                </Tooltip>
              </Marker>
            );
          })}

          {/* Highway Corridors */}
          {showCorridors && filteredCorridors.map((c) => (
            <Polyline
              key={c.id}
              positions={c.coordinates}
              pathOptions={{
                color: getCorridorColor(c.status),
                weight: selectedItem?.data?.id === c.id ? 7 : 5,
                opacity: 0.85,
                dashArray: c.status === 'blocked' ? '8, 8' : undefined
              }}
              eventHandlers={{
                click: () => setSelectedItem({ type: 'corridor', data: c })
              }}
            >
              <Popup>
                <div style={{ color: '#F8FAFC', maxWidth: '240px', padding: '2px' }}>
                  <strong style={{ color: '#38BDF8', fontSize: '0.92rem' }}>🛣️ {c.name}</strong>
                  <p style={{ fontSize: '0.78rem', color: '#E2E8F0', marginTop: '4px' }}>Route: {c.route}</p>
                  <p style={{ fontSize: '0.74rem', color: '#FBBF24', marginTop: '2px' }}>
                    Status: <strong>{c.status.toUpperCase()}</strong>
                  </p>
                  {c.activeAlert && (
                    <p style={{ fontSize: '0.72rem', color: '#EF4444', marginTop: '4px', lineHeight: 1.35 }}>
                      ⚠️ {c.activeAlert}
                    </p>
                  )}
                </div>
              </Popup>
            </Polyline>
          ))}

          {/* Active Incidents / Natural Hazards */}
          {showIncidents && filteredIncidents
            .filter((inc) => {
              const lat = Number(inc?.lat ?? inc?.latitude);
              const lng = Number(inc?.lng ?? inc?.longitude);
              return Number.isFinite(lat) && Number.isFinite(lng);
            })
            .map((inc, idx) => {
              const lat = Number(inc.lat ?? inc.latitude);
              const lng = Number(inc.lng ?? inc.longitude);
              const isFlood = String(inc.type || '').toLowerCase().includes('flood');

              return (
                <Marker
                  key={inc.id || `inc-marker-${idx}`}
                  position={[lat, lng]}
                  icon={isFlood ? floodIcon : landslideIcon}
                  eventHandlers={{
                    click: () => {
                      setSelectedItem({ type: 'incident', data: inc });
                      setActiveBottomTab('hazards');
                    }
                  }}
                >
                  <Popup>
                    <div style={{ color: '#F8FAFC', maxWidth: '260px', padding: '2px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '4px' }}>
                        <strong style={{ color: '#F87171', fontSize: '0.92rem' }}>
                          {isFlood ? '🌊 Flash Flood' : '⛰️ Landslide Hazard'}
                        </strong>
                        <span
                          className="pill blocked"
                          style={{
                            fontSize: '0.62rem',
                            padding: '1px 6px',
                            background: '#EF444425',
                            color: '#EF4444',
                            border: '1px solid #EF4444'
                          }}
                        >
                          {inc.severity || 'CRITICAL'}
                        </span>
                      </div>
                      <h4 style={{ fontSize: '0.84rem', fontWeight: 800, margin: '2px 0 4px', color: '#FFFFFF' }}>
                        {inc.title}
                      </h4>
                      <p style={{ fontSize: '0.74rem', color: '#94A3B8', margin: '0 0 6px' }}>
                        📍 {inc.locationName || inc.location_name}
                      </p>
                      <p style={{ fontSize: '0.74rem', color: '#E2E8F0', lineHeight: 1.4, margin: '0 0 8px' }}>
                        {inc.description}
                      </p>
                      <button
                        onClick={() => setSelectedItem({ type: 'incident', data: inc })}
                        style={{
                          background: '#EF4444',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '5px 10px',
                          color: '#FFFFFF',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          width: '100%'
                        }}
                      >
                        Inspect Hazard Details Below ↓
                      </button>
                    </div>
                  </Popup>
                </Marker>
              );
            })}

          {/* Designated Evacuation Shelters */}
          {showShelters && designatedShelters
            .filter(s => stateFilter === 'all' || s.state === stateFilter)
            .map((s) => (
              <Marker
                key={s.id}
                position={[s.lat, s.lng]}
                icon={shelterIcon}
                eventHandlers={{
                  click: () => setSelectedItem({ type: 'shelter', data: s })
                }}
              >
                <Popup>
                  <div style={{ color: '#F8FAFC', maxWidth: '280px', padding: '2px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '4px' }}>
                      <strong style={{ color: '#75E5D2', fontSize: '0.92rem' }}>🏠 {s.name}</strong>
                      <span className="pill clear" style={{ fontSize: '0.6rem', padding: '1px 6px', background: '#20C9BD25', color: '#20C9BD', border: '1px solid #20C9BD' }}>
                        {s.status}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#94A3B8', marginTop: '2px' }}>
                      📍 {s.address}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#E2E8F0', marginTop: '6px', lineHeight: 1.4 }}>
                      <div>Bed Capacity: <strong style={{ color: '#75E5D2' }}>{s.capacity}</strong></div>
                      <div>Safe Ingress: <strong>{s.safeRoute}</strong></div>
                      <div>Key Amenities: <strong>{s.facilities}</strong></div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '8px', paddingTop: '6px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                      <a href={`tel:${s.phone}`} style={{ background: '#20C9BD', color: '#FFF', borderRadius: '6px', padding: '4px 10px', fontSize: '0.72rem', fontWeight: 700, textDecoration: 'none' }}>
                        📞 Call Camp Officer
                      </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

          {/* Officer Convoys (ONLY RENDERED FOR OFFICERS) */}
          {!isCitizen && showFleets && filteredFleets
            .filter((f) => {
              const lat = Number(f?.lat ?? f?.latitude);
              const lng = Number(f?.lng ?? f?.longitude);
              return Number.isFinite(lat) && Number.isFinite(lng);
            })
            .map((f, idx) => {
              const lat = Number(f.lat ?? f.latitude);
              const lng = Number(f.lng ?? f.longitude);

              return (
                <Marker
                  key={f.id || `fleet-marker-${idx}`}
                  position={[lat, lng]}
                  icon={truckIcon}
                  eventHandlers={{
                    click: () => {
                      setSelectedItem({ type: 'fleet', data: f });
                      setActiveBottomTab('convoys');
                    }
                  }}
                >
                  <Popup>
                    <div style={{ color: '#F8FAFC', maxWidth: '240px', padding: '2px' }}>
                      <strong style={{ color: '#38BDF8', fontSize: '0.92rem' }}>🚚 {f.id}</strong>
                      <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#FFF' }}>{f.category}</p>
                      <p style={{ fontSize: '0.76rem', color: '#94A3B8' }}>Payload: {f.payload}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginTop: '6px', background: 'rgba(255,255,255,0.06)', padding: '6px', borderRadius: '6px' }}>
                        <div>Speed: <strong style={{ color: '#00F2FE' }}>{f.speedKm} km/h</strong></div>
                        <div>Temp: <strong style={{ color: f.cargoTempC < 10 ? '#75E5D2' : '#FBBF24' }}>{f.cargoTempC}°C</strong></div>
                      </div>
                      <p style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '4px' }}>ETA: {f.eta}</p>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
        </MapContainer>

        {/* Floating Map Legend Overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '14px',
            left: '14px',
            zIndex: 1000,
            background: 'rgba(10, 28, 22, 0.90)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            borderRadius: '10px',
            padding: '7px 12px',
            fontSize: '0.71rem',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
            pointerEvents: 'auto',
            flexWrap: 'wrap'
          }}
        >
          <span style={{ fontWeight: 800, color: '#75E5D2', letterSpacing: '0.04em' }}>MAP LEGEND:</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '2px', border: '2px solid #20C9BD', background: 'rgba(16, 185, 129, 0.25)' }}></span>
            State Borders
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#EF4444' }}></span>
            Landslides
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#20C9BD' }}></span>
            Flash Floods
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#20C9BD' }}></span>
            Safe Shelters
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '14px', height: '3px', background: '#38BDF8', borderRadius: '2px' }}></span>
            Corridors
          </span>
          {!isCitizen && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#06B6D4' }}></span>
              Convoys
            </span>
          )}
        </div>
      </div>

      {/* 2. REST OF TABS & PANELS AVAILABLE BELOW THE MAP */}
      <div
        className="gis-bottom-section"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        {/* Tab Headers */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {/* Hazards Tab (Always available for both) */}
            <button
              onClick={() => setActiveBottomTab('hazards')}
              style={{
                background: activeBottomTab === 'hazards' ? 'rgba(239, 68, 68, 0.25)' : 'rgba(14, 38, 32, 0.65)',
                border: `1px solid ${activeBottomTab === 'hazards' ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                borderRadius: '12px',
                padding: '9px 18px',
                color: activeBottomTab === 'hazards' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                fontWeight: 800,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <AlertTriangle size={16} color="#EF4444" />
              <span>Active Regional Hazards ({filteredIncidents.length})</span>
            </button>

            {/* Corridors Tab */}
            <button
              onClick={() => setActiveBottomTab('corridors')}
              style={{
                background: activeBottomTab === 'corridors' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(14, 38, 32, 0.65)',
                border: `1px solid ${activeBottomTab === 'corridors' ? '#38BDF8' : 'rgba(255, 255, 255, 0.12)'}`,
                borderRadius: '12px',
                padding: '9px 18px',
                color: activeBottomTab === 'corridors' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                fontWeight: 800,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <Navigation size={16} color="#38BDF8" />
              <span>Highway Corridors Passability ({filteredCorridors.length})</span>
            </button>

            {/* Convoys Tab (ONLY FOR OFFICERS - user instruction: "for officers show both but for citizen show only hazards") */}
            {!isCitizen && (
              <button
                onClick={() => setActiveBottomTab('convoys')}
                style={{
                  background: activeBottomTab === 'convoys' ? 'rgba(6, 182, 212, 0.25)' : 'rgba(14, 38, 32, 0.65)',
                  border: `1px solid ${activeBottomTab === 'convoys' ? '#06B6D4' : 'rgba(255, 255, 255, 0.12)'}`,
                  borderRadius: '12px',
                  padding: '9px 18px',
                  color: activeBottomTab === 'convoys' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease'
                }}
              >
                <Truck size={16} color="#06B6D4" />
                <span>Active Convoys & Telemetry ({filteredFleets.length})</span>
              </button>
            )}
          </div>

          <span style={{ fontSize: '0.74rem', color: 'rgba(255, 255, 255, 0.65)' }}>
            {isCitizen ? 'Showing civilian hazard reports & designated shelters' : 'Showing combined tactical telemetry & hazard matrix'}
          </span>
        </div>

        {/* Selected Item Inspector Banner (when clicked) */}
        {selectedItem && (
          <div
            style={{
              background: 'rgba(14, 38, 32, 0.85)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              borderRadius: '16px',
              padding: '18px 24px',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {selectedItem.type === 'incident' && <AlertTriangle size={24} color="#EF4444" />}
                {selectedItem.type === 'corridor' && <Navigation size={24} color="#38BDF8" />}
                {selectedItem.type === 'shelter' && <Building2 size={24} color="#75E5D2" />}
                {selectedItem.type === 'fleet' && <Truck size={24} color="#06B6D4" />}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF', margin: 0 }}>
                      {selectedItem.data.name || selectedItem.data.title || selectedItem.data.id}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 900,
                        padding: '2px 8px',
                        borderRadius: '8px',
                        background: selectedItem.type === 'incident' ? '#EF444425' : '#20C9BD25',
                        color: selectedItem.type === 'incident' ? '#EF4444' : '#75E5D2',
                        border: `1px solid ${selectedItem.type === 'incident' ? '#EF4444' : '#20C9BD'}55`
                      }}
                    >
                      {selectedItem.data.status || selectedItem.data.severity || 'ACTIVE'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.8)', margin: '4px 0 0' }}>
                    {selectedItem.data.description || selectedItem.data.address || selectedItem.data.route || selectedItem.data.activeAlert}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {selectedItem.type === 'incident' && (
                  <button
                    onClick={handleGenerateAI}
                    disabled={loadingAi}
                    style={{
                      background: 'linear-gradient(135deg, #7C3AED, #6366F1)',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '7px 14px',
                      color: '#FFF',
                      fontWeight: 800,
                      fontSize: '0.74rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Sparkles size={14} className={loadingAi ? 'spin-animation' : ''} />
                    <span>{loadingAi ? 'Synthesizing Bedrock AI...' : 'AI Hazard Analysis'}</span>
                  </button>
                )}
                <button
                  onClick={() => setSelectedItem(null)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '8px',
                    padding: '7px 12px',
                    color: 'rgba(255, 255, 255, 0.75)',
                    fontSize: '0.74rem',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
              </div>
            </div>

            {/* AI Bedrock Output if generated */}
            {selectedItem.type === 'incident' && aiIntelligence && (
              <div
                style={{
                  background: 'rgba(0, 0, 0, 0.3)',
                  border: '1px solid rgba(167, 139, 250, 0.4)',
                  borderRadius: '12px',
                  padding: '14px',
                  marginTop: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#A78BFA', fontSize: '0.78rem', fontWeight: 800 }}>
                  <Sparkles size={14} />
                  <span>Amazon Bedrock Hazard Assessment ({aiIntelligence.model_used || 'Claude 3.5 Sonnet'})</span>
                </div>
                <p style={{ fontSize: '0.76rem', color: '#FFFFFF', margin: 0, lineHeight: 1.45 }}>
                  {aiIntelligence.summary || aiIntelligence.reasoning || 'Terrain analysis complete. Immediate clearance equipment deployed.'}
                </p>
                {aiIntelligence.suggested_response_actions && (
                  <div style={{ fontSize: '0.72rem', color: '#75E5D2', fontWeight: 700 }}>
                    Recommended Action: {aiIntelligence.suggested_response_actions[0] || 'Divert civilian traffic via secondary high-ridge corridor.'}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 1: ACTIVE HAZARDS (Visible to Citizen and Officer) */}
        {activeBottomTab === 'hazards' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px'
            }}
          >
            {filteredIncidents.length === 0 ? (
              <div
                style={{
                  gridColumn: '1 / -1',
                  background: 'rgba(14, 38, 32, 0.72)',
                  borderRadius: '16px',
                  padding: '30px',
                  textAlign: 'center',
                  color: 'rgba(255, 255, 255, 0.7)'
                }}
              >
                <CheckCircle2 size={32} color="#20C9BD" style={{ margin: '0 auto 8px' }} />
                <h4 style={{ color: '#FFF', margin: '0 0 4px' }}>No Active Hazards in Selected Region</h4>
                <p style={{ fontSize: '0.78rem', margin: 0 }}>All major highway sectors nominal and free of reported blockages.</p>
              </div>
            ) : (
              filteredIncidents.map((inc) => {
                const isFlood = String(inc.type || '').toLowerCase().includes('flood');
                const isSelected = selectedItem?.data?.id === inc.id;

                return (
                  <div
                    key={inc.id}
                    onClick={() => setSelectedItem({ type: 'incident', data: inc })}
                    style={{
                      background: isSelected ? 'rgba(239, 68, 68, 0.22)' : 'rgba(14, 38, 32, 0.72)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: `1px solid ${isSelected ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`,
                      borderLeft: `4px solid ${inc.severity === 'CRITICAL' ? '#EF4444' : '#F59E0B'}`,
                      borderRadius: '16px',
                      padding: '18px 20px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                      transition: 'all 0.2s ease',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span
                          style={{
                            fontSize: '0.65rem',
                            fontWeight: 900,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: inc.severity === 'CRITICAL' ? '#EF444425' : '#F59E0B25',
                            color: inc.severity === 'CRITICAL' ? '#EF4444' : '#F59E0B',
                            border: `1px solid ${inc.severity === 'CRITICAL' ? '#EF4444' : '#F59E0B'}55`
                          }}
                        >
                          {inc.severity || 'HAZARD ALERT'}
                        </span>

                        <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                          {inc.timestamp || 'Active'}
                        </span>
                      </div>

                      <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#FFFFFF', margin: '0 0 4px' }}>
                        {inc.title}
                      </h4>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: '#38BDF8', marginBottom: '8px' }}>
                        <MapPin size={13} />
                        <span>{inc.locationName || inc.location_name}</span>
                      </div>

                      <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.8)', margin: 0, lineHeight: 1.4 }}>
                        {inc.description}
                      </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.72rem' }}>
                      <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                        Reporter: <strong>{inc.reporter || 'Field Unit'}</strong>
                      </span>
                      <span style={{ color: '#EF4444', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>Locate on Map</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: CORRIDORS (Civilian & Officer Highway Passability) */}
        {activeBottomTab === 'corridors' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px'
            }}
          >
            {filteredCorridors.map((c) => {
              const statusColor = getCorridorColor(c.status);
              const isSelected = selectedItem?.data?.id === c.id;

              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedItem({ type: 'corridor', data: c })}
                  style={{
                    background: isSelected ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 38, 32, 0.72)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: `1px solid ${isSelected ? '#38BDF8' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderLeft: `4px solid ${statusColor}`,
                    borderRadius: '16px',
                    padding: '18px 20px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '12px',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.84rem', fontWeight: 900, color: '#38BDF8' }}>
                        {c.name}
                      </span>
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 900,
                          padding: '2px 8px',
                          borderRadius: '6px',
                          background: `${statusColor}25`,
                          color: statusColor,
                          border: `1px solid ${statusColor}55`
                        }}
                      >
                        {c.status.toUpperCase()}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.85)', margin: '0 0 6px', fontWeight: 600 }}>
                      Route: {c.route}
                    </p>

                    {c.activeAlert && (
                      <p style={{ fontSize: '0.74rem', color: '#FBBF24', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <AlertTriangle size={13} color="#FBBF24" />
                        <span>{c.activeAlert}</span>
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.72rem' }}>
                    <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                      Length: {c.lengthKm} km • State: {c.state.toUpperCase()}
                    </span>
                    <span style={{ color: '#38BDF8', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span>View Sector</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: CONVOYS (ONLY VISIBLE FOR OFFICERS) */}
        {!isCitizen && activeBottomTab === 'convoys' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px'
            }}
          >
            {filteredFleets.length === 0 ? (
              <div
                style={{
                  gridColumn: '1 / -1',
                  background: 'rgba(14, 38, 32, 0.72)',
                  borderRadius: '16px',
                  padding: '30px',
                  textAlign: 'center',
                  color: 'rgba(255, 255, 255, 0.7)'
                }}
              >
                <Truck size={32} color="#06B6D4" style={{ margin: '0 auto 8px' }} />
                <h4 style={{ color: '#FFF', margin: '0 0 4px' }}>No Active Convoys in Selected State</h4>
                <p style={{ fontSize: '0.78rem', margin: 0 }}>All relief trucks currently stationed at regional staging hubs.</p>
              </div>
            ) : (
              filteredFleets.map((f) => {
                const isSelected = selectedItem?.data?.id === f.id;

                return (
                  <div
                    key={f.id}
                    onClick={() => setSelectedItem({ type: 'fleet', data: f })}
                    style={{
                      background: isSelected ? 'rgba(6, 182, 212, 0.22)' : 'rgba(14, 38, 32, 0.72)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: `1px solid ${isSelected ? '#06B6D4' : 'rgba(255, 255, 255, 0.12)'}`,
                      borderRadius: '16px',
                      padding: '18px 20px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 900, color: '#22D3EE' }}>
                          🚚 {f.id}
                        </span>
                        <span
                          style={{
                            fontSize: '0.65rem',
                            fontWeight: 900,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: f.status === 'emergency' ? '#EF444425' : '#20C9BD25',
                            color: f.status === 'emergency' ? '#EF4444' : '#20C9BD',
                            border: `1px solid ${f.status === 'emergency' ? '#EF4444' : '#20C9BD'}55`
                          }}
                        >
                          {f.status.toUpperCase()}
                        </span>
                      </div>

                      <h4 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#FFFFFF', margin: '0 0 2px' }}>
                        {f.category}
                      </h4>
                      <p style={{ fontSize: '0.74rem', color: 'rgba(255, 255, 255, 0.7)', margin: '0 0 8px' }}>
                        Payload: {f.payload}
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', background: 'rgba(0, 0, 0, 0.25)', padding: '8px 10px', borderRadius: '8px', fontSize: '0.72rem' }}>
                        <div>Speed: <strong style={{ color: '#22D3EE' }}>{f.speedKm} km/h</strong></div>
                        <div>Cold Chain: <strong style={{ color: f.cargoTempC < 10 ? '#75E5D2' : '#FBBF24' }}>{f.cargoTempC}°C</strong></div>
                        <div>Fuel: <strong>{f.fuelPercent}%</strong></div>
                        <div>ETA: <strong style={{ color: '#FBBF24' }}>{f.eta}</strong></div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.72rem' }}>
                      <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                        Driver: <strong>{f.driver}</strong>
                      </span>
                      <span style={{ color: '#06B6D4', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>Inspect Telemetry</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};
