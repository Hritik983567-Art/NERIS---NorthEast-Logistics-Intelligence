import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, Tooltip, GeoJSON, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import nerGeoJSON from '../data/nerGeoJSON.json';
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
  terrain: {
    id: 'terrain',
    name: '⛰️ Terrain',
    tag: 'Topographic',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    subdomains: '',
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri, USGS, NOAA'
  },
  satellite: {
    id: 'satellite',
    name: '🛰️ Satellite',
    tag: 'Imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    subdomains: '',
    maxZoom: 18,
    attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics'
  }
};

// Clean State Label (No background box / no black dot)
const createStateBadgeIcon = (state, isSelected, isTerrain) => {
  if (typeof window === 'undefined' || !L || typeof L.divIcon !== 'function') return null;
  try {
    const textColor = isSelected ? '#D6FB00' : (isTerrain ? '#0F172A' : '#FFFFFF');
    const halo = isTerrain && !isSelected
      ? '0 1px 3px rgba(255,255,255,0.98), 0 0 6px rgba(255,255,255,0.95), 1px 0 2px rgba(255,255,255,0.9), -1px 0 2px rgba(255,255,255,0.9)'
      : '0 1px 4px rgba(0,0,0,0.98), 0 0 8px rgba(0,0,0,0.95), 1px 0 3px rgba(0,0,0,0.9), -1px 0 3px rgba(0,0,0,0.9)';

    return L.divIcon({
      html: `<span style="
        display: inline-block;
        width: max-content;
        color: ${textColor};
        font-size: ${isSelected ? '13px' : '12px'};
        font-weight: 800;
        white-space: nowrap;
        text-shadow: ${halo};
        cursor: pointer;
        transform: translate(-50%, -50%);
        letter-spacing: 0.02em;
        pointer-events: auto;
      ">${state.name}</span>`,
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

function MapViewCenter({ center, zoom, stateFilter, resetSignal }) {
  const map = useMap();
  const lastStateRef = React.useRef(null);

  useEffect(() => {
    // Force Leaflet to compute actual pixel geometry on mount & resizing
    map.invalidateSize();
    const t1 = setTimeout(() => map.invalidateSize(), 150);
    return () => clearTimeout(t1);
  }, [map]);

  useEffect(() => {
    const key = `${stateFilter}:${resetSignal}`;
    if (lastStateRef.current === key) return;
    lastStateRef.current = key;

    if (resetSignal > 0) {
      map.closePopup();
    }

    if (stateFilter === 'all') {
      map.setView([25.85, 92.85], 6.5, { animate: true, duration: 0.6 });
      return;
    }

    const targetFeatures = nerGeoJSON.features.find((f) => f.properties?.id === stateFilter);

    if (targetFeatures) {
      const bounds = L.geoJSON(targetFeatures).getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, {
          paddingTopLeft: [4, 4],
          paddingBottomRight: [4, 4],
          maxZoom: 11,
          animate: true,
          duration: 0.6
        });
        return;
      }
    }

    if (Array.isArray(center) && center.length >= 2) {
      map.setView([Number(center[0]), Number(center[1])], Number(zoom), { animate: true });
    }
  }, [stateFilter, resetSignal, center, zoom, map]);

  return null;
}

export const GISMap = () => {
  const { t, lang, stateFilter, setStateFilter, incidents, fleets, nerStates, triggerSOSAlert, theme, user, backendConnected } = useApp();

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
    '#0EA5E9'
  ), []);

  const shelterIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    '#20C9BD'
  ), []);

  const hubIcon = useMemo(() => createSvgIcon(
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M3 21h18"></path><path d="M3 10h18"></path><path d="M5 6l7-3 7 3"></path><path d="M4 10v11"></path><path d="M20 10v11"></path></svg>',
    '#8B5CF6'
  ), []);

  const defaultNortheastCenter = [25.85, 92.85];
  const defaultNortheastZoom = 6.5;

  // Basemap & Layer Visibility: Citizens see ONLY hazards & shelters (never convoys). Officers see both.
  const [mapTileStyle, setMapTileStyle] = useState('terrain'); // Default: Terrain
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [showStateBadges, setShowStateBadges] = useState(true);
  const [hoveredStateId, setHoveredStateId] = useState(null);
  const [showIncidents, setShowIncidents] = useState(true);
  const [showFleets, setShowFleets] = useState(!isCitizen); // OFF for citizen, ON for officer
  const [showCorridors, setShowCorridors] = useState(true);
  const [showShelters, setShowShelters] = useState(true);
  const [activeBottomTab, setActiveBottomTab] = useState('hazards'); // hazards, convoys, corridors
  const [resetSignal, setResetSignal] = useState(0);

  const [liveCorridors, setLiveCorridors] = useState([]);
  const [liveShelters, setLiveShelters] = useState([]);
  const [liveWeatherHubs, setLiveWeatherHubs] = useState([]);

  useEffect(() => {
    let cancelled = false;
    const fetchLiveMapLayers = () => {
      Promise.all([
        api.getNetworkNodes(),
        api.getNetworkEdges(),
        api.getNetworkCorridors(),
        api.getEmergencyResources(),
        fetch('/api/v1/live/weather').then((r) => (r.ok ? r.json() : null)).catch(() => null)
      ]).then(([nodesData, edgesData, corridorsData, resourcesData, weatherData]) => {
        if (cancelled) return;

        if (weatherData && Array.isArray(weatherData.hubs_weather)) {
          setLiveWeatherHubs(weatherData.hubs_weather);
        }

        if (Array.isArray(corridorsData) && Array.isArray(nodesData) && Array.isArray(edgesData)) {
          const nodeMap = {};
          for (const n of nodesData) {
            if (n?.id && Number.isFinite(Number(n.lat)) && Number.isFinite(Number(n.lng))) {
              nodeMap[n.id] = [Number(n.lat), Number(n.lng)];
            }
          }
          const mappedCorridors = corridorsData.map((c) => {
            const matchingEdges = edgesData.filter((e) => e.highway_name === c.id);
            const coords = [];
            for (const edge of matchingEdges) {
              const p1 = nodeMap[edge.from_node];
              const p2 = nodeMap[edge.to_node];
              if (p1 && p2) {
                if (coords.length === 0) coords.push(p1);
                coords.push(p2);
              }
            }
            if (coords.length === 0 && typeof c.route === 'string') {
              const parts = c.route.split('->').map((s) => s.trim());
              for (const part of parts) {
                if (nodeMap[part]) coords.push(nodeMap[part]);
              }
            }
            return {
              ...c,
              coordinates: coords,
              activeAlert: c.active_incidents_count > 0 ? `${c.active_incidents_count} active incident(s) on corridor` : null
            };
          }).filter((c) => c.coordinates.length >= 2);
          setLiveCorridors(mappedCorridors);
        }

        if (Array.isArray(resourcesData)) {
          const mappedShelters = resourcesData
            .filter((r) => Number.isFinite(Number(r.latitude)) && Number.isFinite(Number(r.longitude)))
            .map((r) => ({
              id: r.id || r.resource_id,
              name: r.name,
              city: r.district || r.state,
              state: r.state,
              address: `${r.district || ''}${r.district && r.state ? ', ' : ''}${r.state || ''}`,
              capacity: `${r.available_capacity ?? r.historical_available_capacity ?? 0} Free / ${r.capacity ?? r.capacity_bed_or_sqm ?? 0} Beds`,
              status: r.operational_status || 'OPERATIONAL',
              safeRoute: `${r.resource_type || r.type || 'RELIEF'} • ${r.source_organization || 'NERIS'}`,
              facilities: r.disclaimer || r.source_organization || 'Emergency Medical & Relief Hub',
              phone: r.contact_phone || '+91-112',
              lat: Number(r.latitude),
              lng: Number(r.longitude)
            }));
          setLiveShelters(mappedShelters);
        }
      });
    };

    fetchLiveMapLayers();
    const intervalId = setInterval(fetchLiveMapLayers, 30000);
    return () => {
      cancelled = true;
      clearInterval(intervalId);
    };
  }, [backendConnected]);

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

  const normalizeState = (s) => String(s || '').toLowerCase().replace(' pradesh', '').trim();

  const filteredIncidents = incidents.filter(
    (inc) => stateFilter === 'all' || normalizeState(inc.state) === stateFilter
  );

  const filteredFleets = fleets.filter(
    (f) => stateFilter === 'all' || normalizeState(f.state) === stateFilter
  );

  const filteredCorridors = useMemo(() => {
    return liveCorridors
      .filter((c) => stateFilter === 'all' || normalizeState(c.state) === stateFilter)
      .map((c) => {
        const corridorId = String(c.id || '').toLowerCase();
        const corridorState = normalizeState(c.state);
        const matchingLive = incidents.filter((inc) => {
          const text = `${inc.title || ''} ${inc.locationName || ''} ${inc.description || ''}`.toLowerCase();
          return (corridorId && text.includes(corridorId)) || normalizeState(inc.state) === corridorState;
        });
        const directCorridorHit = matchingLive.some((inc) => {
          const text = `${inc.title || ''} ${inc.locationName || ''} ${inc.description || ''}`.toLowerCase();
          return corridorId && text.includes(corridorId) && String(inc.severity).toUpperCase() === 'CRITICAL';
        });
        const routeLower = String(c.route || '').toLowerCase();
        const weatherMatch = liveWeatherHubs.find((w) => routeLower.includes(String(w.hub_name || '').toLowerCase()))
          || liveWeatherHubs.find((w) => normalizeState(w.state) === corridorState);
        const severeWeather = weatherMatch && (Number(weatherMatch.precipitation_mm) >= 10 || ['HEAVY_RAIN', 'STORM', 'HIGH_RISK'].includes(String(weatherMatch.condition_category || '').toUpperCase()));
        const liveStatus = (matchingLive.length === 0 && !severeWeather) ? 'clear' : (directCorridorHit ? 'blocked' : 'caution');
        return {
          ...c,
          status: liveStatus,
          active_incidents_count: matchingLive.length,
          liveWeather: weatherMatch || null,
          activeAlert: matchingLive.length > 0
            ? `${matchingLive.length} live advisory/incident(s) in ${c.state}`
            : (severeWeather ? `Live Weather Alert: ${weatherMatch.condition_description} (${weatherMatch.precipitation_mm} mm)` : null)
        };
      });
  }, [liveCorridors, liveWeatherHubs, incidents, stateFilter]);

  const filteredShelters = liveShelters.filter(
    (s) => stateFilter === 'all' || normalizeState(s.state) === stateFilter
  );

  const landslideCount = filteredIncidents.filter(
    (inc) => !String(inc.type || '').toLowerCase().includes('flood')
  ).length;
  const floodCount = filteredIncidents.length - landslideCount;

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
        className="map-container-box gis-map-card"
        style={{
          position: 'relative',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(16, 185, 129, 0.45)',
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.45)',
          background: 'rgba(4, 24, 27, 0.96)'
        }}
      >
        {/* Docked North-East 8-State & Tactical Map Controls (Above Map - Never Covers Popups or Markers) */}
        <div
          className="gis-controls-bar"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: 'rgba(4, 24, 27, 0.98)',
            borderBottom: '1px solid rgba(214, 251, 0, 0.18)',
            padding: '10px 14px'
          }}
        >
          {/* Row 1: 8 North Eastern Sister State Pills + Reset View Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            <div className="gis-state-pills" style={{ display: 'flex', alignItems: 'center', gap: '6px', overflowX: 'auto', flex: '1 1 260px', minWidth: 0, WebkitOverflowScrolling: 'touch' }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#D6FB00', letterSpacing: '0.05em', marginRight: '4px', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Compass size={12} /> NER REGION:
              </span>
              <button
                onClick={() => {
                  setStateFilter('all');
                  setSelectedItem(null);
                  setResetSignal((n) => n + 1);
                }}
                style={{
                  background: stateFilter === 'all' ? '#D6FB00' : 'rgba(255, 255, 255, 0.08)',
                  border: stateFilter === 'all' ? '1px solid #D6FB00' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '7px',
                  padding: '4px 11px',
                  color: stateFilter === 'all' ? '#082B29' : '#EAF1E8',
                  fontSize: '0.73rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: stateFilter === 'all' ? '0 0 10px rgba(214, 251, 0, 0.45)' : 'none',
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
                      background: isActive ? '#D6FB00' : 'rgba(255, 255, 255, 0.08)',
                      border: isActive ? '1px solid #D6FB00' : '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '7px',
                      padding: '4px 10px',
                      color: isActive ? '#082B29' : '#EAF1E8',
                      fontSize: '0.73rem',
                      fontWeight: isActive ? 800 : 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      boxShadow: isActive ? '0 0 10px rgba(214, 251, 0, 0.45)' : 'none',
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
                setResetSignal((n) => n + 1);
              }}
              title="Reset zoom to view all 8 North Eastern states"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '7px',
                padding: '4px 10px',
                color: '#EAF1E8',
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
                <span>Corridors ({filteredCorridors.length})</span>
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
                <span>🏠 Shelters ({filteredShelters.length})</span>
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
          className="gis-map-canvas"
          center={activeCenter}
          zoom={activeZoom}
          minZoom={5}
          maxZoom={18}
          zoomSnap={0.5}
          zoomDelta={0.5}
          maxBounds={[[19.5, 84.0], [31.5, 99.5]]}
          maxBoundsViscosity={0.35}
          zoomControl={false}
          scrollWheelZoom={true}
          style={{ width: '100%' }}
        >
          <ZoomControl position="bottomright" />
          <MapViewCenter
            center={activeCenter}
            zoom={activeZoom}
            stateFilter={stateFilter}
            resetSignal={resetSignal}
          />

          <TileLayer
            key={`basemap-${mapTileStyle}`}
            attribution={BASEMAP_TILES[mapTileStyle]?.attribution}
            url={BASEMAP_TILES[mapTileStyle]?.url}
            maxZoom={BASEMAP_TILES[mapTileStyle]?.maxZoom || 18}
            detectRetina={true}
          />

          {mapTileStyle === 'terrain' && (
            <TileLayer
              key="terrain-hillshade"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}"
              maxNativeZoom={13}
              maxZoom={18}
              opacity={0.42}
            />
          )}

          {/* 8 Official North Eastern State Boundaries Marked via Leaflet GeoJSON */}
          {showBoundaries && (
            <GeoJSON
              key={`geojson-boundaries-${stateFilter}-${mapTileStyle}`}
              data={nerGeoJSON}
              smoothFactor={0.25}
              style={(feature) => {
                const isSelected = stateFilter === feature?.properties?.id;
                const isAll = stateFilter === 'all';
                const stColor = feature?.properties?.color || '#20C9BD';

                return {
                  color: isSelected ? '#D6FB00' : stColor,
                  weight: isSelected ? 3.5 : (isAll ? 2.6 : 1.5),
                  opacity: isSelected ? 1 : (isAll ? 0.95 : 0.45),
                  lineJoin: 'round',
                  lineCap: 'round',
                  fillColor: isSelected ? '#20C9BD' : stColor,
                  fillOpacity: isSelected ? 0.14 : 0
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
                      weight: 3.4,
                      fillOpacity: 0.18,
                      opacity: 1
                    });
                  },
                  mouseout: (e) => {
                    const l = e.target;
                    const isSelected = stateFilter === id;
                    const isAll = stateFilter === 'all';
                    l.setStyle({
                      color: isSelected ? '#D6FB00' : color,
                      weight: isSelected ? 3.2 : (isAll ? 2.2 : 1.4),
                      opacity: isSelected ? 1 : (isAll ? 0.9 : 0.4),
                      fillColor: isSelected ? '#20C9BD' : color,
                      fillOpacity: isSelected ? 0.14 : 0
                    });
                  }
                });
              }}
            />
          )}

          {/* Clean State Name Labels */}
          {showStateBadges && nerGeoJSON.features.map((f) => {
            const props = f.properties;
            const isSelected = stateFilter === props.id;
            return (
              <Marker
                key={`badge-${props.id}`}
                position={props.centroid}
                icon={createStateBadgeIcon(props, isSelected, mapTileStyle === 'terrain')}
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
              <Popup autoPanPadding={[32, 32]}>
                <div style={{ color: '#F8FAFC', width: '220px', padding: '2px' }}>
                  <strong style={{ color: '#38BDF8', fontSize: '0.86rem', display: 'block', lineHeight: 1.3 }}>🛣️ {c.name}</strong>
                  <div style={{ fontSize: '0.73rem', color: '#E2E8F0', marginTop: '4px' }}>{c.route}</div>
                  <div style={{ fontSize: '0.72rem', color: '#FBBF24', marginTop: '3px' }}>
                    Status: <strong>{c.status.toUpperCase()}</strong>
                  </div>
                  {c.activeAlert && (
                    <div style={{ fontSize: '0.70rem', color: '#FCA5A5', marginTop: '4px', lineHeight: 1.3 }}>
                      ⚠️ {c.activeAlert}
                    </div>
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
                  <Popup autoPanPadding={[32, 32]}>
                    <div style={{ color: '#F8FAFC', width: '235px', padding: '2px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ color: isFlood ? '#38BDF8' : '#F87171', fontSize: '0.76rem', fontWeight: 800 }}>
                          {isFlood ? '🌊 Flash Flood' : '⛰️ Landslide'}
                        </span>
                        <span
                          className="pill blocked"
                          style={{
                            fontSize: '0.6rem',
                            padding: '1px 6px',
                            background: '#EF444425',
                            color: '#EF4444',
                            border: '1px solid #EF4444',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {inc.severity || 'CRITICAL'}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.3, marginBottom: '3px' }}>
                        {inc.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginBottom: '6px' }}>
                        📍 {inc.locationName || inc.location_name}
                      </div>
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
                        Inspect Details Below ↓
                      </button>
                    </div>
                  </Popup>
                </Marker>
              );
            })}

          {/* Live Emergency Shelters & Relief Centers */}
          {showShelters && filteredShelters
            .map((s) => (
              <Marker
                key={s.id}
                position={[s.lat, s.lng]}
                icon={shelterIcon}
                eventHandlers={{
                  click: () => setSelectedItem({ type: 'shelter', data: s })
                }}
              >
                <Popup autoPanPadding={[32, 32]}>
                  <div style={{ color: '#F8FAFC', width: '240px', padding: '2px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94A3B8' }}>🏠 SAFE SHELTER</span>
                      <span className="pill clear" style={{ fontSize: '0.58rem', padding: '1px 6px', background: '#20C9BD25', color: '#20C9BD', border: '1px solid #20C9BD', whiteSpace: 'nowrap' }}>
                        {s.status}
                      </span>
                    </div>
                    <strong style={{ color: '#75E5D2', fontSize: '0.85rem', display: 'block', lineHeight: 1.3 }}>
                      {s.name}
                    </strong>
                    <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '3px' }}>
                      📍 {s.address}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: '#E2E8F0', marginTop: '5px', lineHeight: 1.35 }}>
                      <div>Capacity: <strong style={{ color: '#75E5D2' }}>{s.capacity}</strong></div>
                      <div>Route: <strong>{s.safeRoute}</strong></div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '7px', paddingTop: '6px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                      <a href={`tel:${s.phone}`} style={{ background: '#20C9BD', color: '#04181B', borderRadius: '6px', padding: '4px 10px', fontSize: '0.72rem', fontWeight: 800, textDecoration: 'none', width: '100%', textAlign: 'center' }}>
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
                  <Popup autoPanPadding={[32, 32]}>
                    <div style={{ color: '#F8FAFC', width: '215px', padding: '2px' }}>
                      <strong style={{ color: '#38BDF8', fontSize: '0.86rem' }}>🚚 {f.id}</strong>
                      <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#FFF', marginTop: '2px' }}>{f.category}</div>
                      <div style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '2px' }}>Payload: {f.payload}</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginTop: '6px', background: 'rgba(255,255,255,0.06)', padding: '5px 6px', borderRadius: '6px', fontSize: '0.72rem' }}>
                        <div>Speed: <strong style={{ color: '#00F2FE' }}>{f.speedKm} km/h</strong></div>
                        <div>Temp: <strong style={{ color: f.cargoTempC < 10 ? '#75E5D2' : '#FBBF24' }}>{f.cargoTempC}°C</strong></div>
                      </div>
                      <div style={{ fontSize: '0.70rem', color: '#94A3B8', marginTop: '4px' }}>ETA: {f.eta}</div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
        </MapContainer>

        {/* Docked Map Legend Bar (Below Map - Never Covers Markers or Popups) */}
        <div
          className="gis-legend-bar"
          style={{
            background: 'rgba(4, 24, 27, 0.98)',
            borderTop: '1px solid rgba(214, 251, 0, 0.18)',
            padding: '8px 14px',
            fontSize: '0.71rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px 12px',
            flexWrap: 'wrap'
          }}
        >
          <span style={{ fontWeight: 800, color: '#D6FB00', letterSpacing: '0.04em' }}>MAP LEGEND:</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '2px', border: '2px solid #20C9BD', background: 'rgba(16, 185, 129, 0.25)' }}></span>
            State Borders ({stateFilter === 'all' ? 8 : 1})
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#EF4444' }}></span>
            Landslides ({landslideCount})
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#0EA5E9' }}></span>
            Flash Floods ({floodCount})
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#20C9BD' }}></span>
            Safe Shelters ({filteredShelters.length})
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
            <span style={{ width: '14px', height: '3px', background: '#38BDF8', borderRadius: '2px' }}></span>
            Corridors ({filteredCorridors.length})
          </span>
          {!isCitizen && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#E2E8F0' }}>
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#06B6D4' }}></span>
              Convoys ({filteredFleets.length})
            </span>
          )}
          <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 800, fontSize: '0.68rem', color: backendConnected ? '#20C9BD' : '#F59E0B' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: backendConnected ? '#20C9BD' : '#F59E0B' }}></span>
            {backendConnected ? 'LIVE DATA' : 'CONNECTING...'}
          </span>
        </div>
      </div>

      {/* 2. REST OF TABS & PANELS AVAILABLE BELOW THE MAP */}
      <div
        className="gis-bottom-section"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          background: isCitizen ? 'transparent' : '#EAF1E8',
          borderRadius: isCitizen ? '0' : '20px',
          padding: isCitizen ? '0' : '20px',
          border: isCitizen ? 'none' : '1px solid rgba(8, 43, 41, 0.12)',
          boxShadow: isCitizen ? 'none' : '0 4px 20px rgba(8, 43, 41, 0.06)'
        }}
      >
        {/* Tab Headers */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div className="gis-bottom-tabs" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {/* Hazards Tab (Always available for both) */}
            <button
              onClick={() => setActiveBottomTab('hazards')}
              style={{
                background: activeBottomTab === 'hazards'
                  ? (isCitizen ? 'rgba(239, 68, 68, 0.25)' : '#EF4444')
                  : (isCitizen ? 'rgba(14, 38, 32, 0.65)' : '#FFFFFF'),
                border: activeBottomTab === 'hazards'
                  ? '1px solid #EF4444'
                  : (isCitizen ? 'rgba(255, 255, 255, 0.12)' : '1px solid rgba(8, 43, 41, 0.15)'),
                borderRadius: '12px',
                padding: '9px 18px',
                color: activeBottomTab === 'hazards'
                  ? '#FFFFFF'
                  : (isCitizen ? 'rgba(255, 255, 255, 0.75)' : '#082B29'),
                fontWeight: 800,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: activeBottomTab === 'hazards' && !isCitizen ? '0 2px 8px rgba(239, 68, 68, 0.3)' : 'none'
              }}
            >
              <AlertTriangle size={16} color={activeBottomTab === 'hazards' && !isCitizen ? '#FFFFFF' : '#EF4444'} />
              <span>Active Regional Hazards ({filteredIncidents.length})</span>
            </button>

            {/* Corridors Tab */}
            <button
              onClick={() => setActiveBottomTab('corridors')}
              style={{
                background: activeBottomTab === 'corridors'
                  ? (isCitizen ? 'rgba(56, 189, 248, 0.25)' : '#287A45')
                  : (isCitizen ? 'rgba(14, 38, 32, 0.65)' : '#FFFFFF'),
                border: activeBottomTab === 'corridors'
                  ? (isCitizen ? '1px solid #38BDF8' : '1px solid #287A45')
                  : (isCitizen ? 'rgba(255, 255, 255, 0.12)' : '1px solid rgba(8, 43, 41, 0.15)'),
                borderRadius: '12px',
                padding: '9px 18px',
                color: activeBottomTab === 'corridors'
                  ? '#FFFFFF'
                  : (isCitizen ? 'rgba(255, 255, 255, 0.75)' : '#082B29'),
                fontWeight: 800,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                boxShadow: activeBottomTab === 'corridors' && !isCitizen ? '0 2px 8px rgba(40, 122, 69, 0.3)' : 'none'
              }}
            >
              <Navigation size={16} color={activeBottomTab === 'corridors' && !isCitizen ? '#FFFFFF' : '#38BDF8'} />
              <span>Highway Corridors Passability ({filteredCorridors.length})</span>
            </button>

            {/* Convoys Tab (ONLY FOR OFFICERS) */}
            {!isCitizen && (
              <button
                onClick={() => setActiveBottomTab('convoys')}
                style={{
                  background: activeBottomTab === 'convoys' ? '#287A45' : '#FFFFFF',
                  border: activeBottomTab === 'convoys' ? '1px solid #287A45' : '1px solid rgba(8, 43, 41, 0.15)',
                  borderRadius: '12px',
                  padding: '9px 18px',
                  color: activeBottomTab === 'convoys' ? '#FFFFFF' : '#082B29',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                  boxShadow: activeBottomTab === 'convoys' ? '0 2px 8px rgba(40, 122, 69, 0.3)' : 'none'
                }}
              >
                <Truck size={16} color={activeBottomTab === 'convoys' ? '#FFFFFF' : '#287A45'} />
                <span>Active Convoys & Telemetry ({filteredFleets.length})</span>
              </button>
            )}
          </div>

          <span style={{ fontSize: '0.74rem', color: isCitizen ? 'rgba(255, 255, 255, 0.65)' : '#718477' }}>
            {isCitizen ? 'Showing civilian hazard reports & designated shelters' : 'Showing combined tactical telemetry & hazard matrix'}
          </span>
        </div>

        {/* Selected Item Inspector Banner (when clicked) */}
        {selectedItem && (
          <div
            style={{
              background: isCitizen ? 'rgba(14, 38, 32, 0.85)' : '#F7F8F2',
              backdropFilter: isCitizen ? 'blur(20px)' : 'none',
              WebkitBackdropFilter: isCitizen ? 'blur(20px)' : 'none',
              border: isCitizen ? '1px solid rgba(16, 185, 129, 0.45)' : '1px solid rgba(8, 43, 41, 0.12)',
              borderRadius: '16px',
              padding: '18px 24px',
              boxShadow: isCitizen ? '0 8px 30px rgba(0, 0, 0, 0.4)' : '0 5px 18px rgba(8, 43, 41, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {selectedItem.type === 'incident' && <AlertTriangle size={24} color="#EF4444" />}
                {selectedItem.type === 'corridor' && <Navigation size={24} color={isCitizen ? "#38BDF8" : "#287A45"} />}
                {selectedItem.type === 'shelter' && <Building2 size={24} color={isCitizen ? "#75E5D2" : "#287A45"} />}
                {selectedItem.type === 'fleet' && <Truck size={24} color={isCitizen ? "#06B6D4" : "#287A45"} />}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: isCitizen ? '#FFFFFF' : '#082B29', margin: 0 }}>
                      {selectedItem.data.name || selectedItem.data.title || selectedItem.data.id}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 900,
                        padding: '2px 8px',
                        borderRadius: '8px',
                        background: selectedItem.type === 'incident' ? '#EF444425' : (isCitizen ? '#20C9BD25' : '#287A4520'),
                        color: selectedItem.type === 'incident' ? '#EF4444' : (isCitizen ? '#75E5D2' : '#287A45'),
                        border: `1px solid ${selectedItem.type === 'incident' ? '#EF4444' : (isCitizen ? '#20C9BD' : '#287A45')}55`
                      }}
                    >
                      {selectedItem.data.status || selectedItem.data.severity || 'ACTIVE'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: isCitizen ? 'rgba(255, 255, 255, 0.8)' : '#718477', margin: '4px 0 0' }}>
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
                      background: isCitizen ? 'linear-gradient(135deg, #7C3AED, #6366F1)' : '#287A45',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '7px 14px',
                      color: '#FFF',
                      fontWeight: 800,
                      fontSize: '0.74rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      boxShadow: '0 2px 8px rgba(40, 122, 69, 0.25)'
                    }}
                  >
                    <Sparkles size={14} className={loadingAi ? 'spin-animation' : ''} />
                    <span>{loadingAi ? 'Synthesizing Bedrock AI...' : 'AI Hazard Analysis'}</span>
                  </button>
                )}
                <button
                  onClick={() => setSelectedItem(null)}
                  style={{
                    background: isCitizen ? 'rgba(255, 255, 255, 0.08)' : '#FFFFFF',
                    border: isCitizen ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid rgba(8, 43, 41, 0.15)',
                    borderRadius: '8px',
                    padding: '7px 12px',
                    color: isCitizen ? 'rgba(255, 255, 255, 0.75)' : '#082B29',
                    fontSize: '0.74rem',
                    cursor: 'pointer',
                    fontWeight: 600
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
                  background: isCitizen ? 'rgba(0, 0, 0, 0.3)' : '#EAF1E8',
                  border: isCitizen ? '1px solid rgba(167, 139, 250, 0.4)' : '1px solid rgba(8, 43, 41, 0.15)',
                  borderRadius: '12px',
                  padding: '14px',
                  marginTop: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: isCitizen ? '#A78BFA' : '#287A45', fontSize: '0.78rem', fontWeight: 800 }}>
                  <Sparkles size={14} />
                  <span>Amazon Bedrock Hazard Assessment ({aiIntelligence.model_used || 'Claude 3.5 Sonnet'})</span>
                </div>
                <p style={{ fontSize: '0.76rem', color: isCitizen ? '#FFFFFF' : '#082B29', margin: 0, lineHeight: 1.45 }}>
                  {aiIntelligence.summary || aiIntelligence.reasoning || 'Terrain analysis complete. Immediate clearance equipment deployed.'}
                </p>
                {aiIntelligence.suggested_response_actions && (
                  <div style={{ fontSize: '0.72rem', color: isCitizen ? '#75E5D2' : '#287A45', fontWeight: 700 }}>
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
                  background: isCitizen ? 'rgba(14, 38, 32, 0.72)' : '#F7F8F2',
                  borderRadius: '16px',
                  border: isCitizen ? 'none' : '1px solid rgba(8, 43, 41, 0.10)',
                  padding: '30px',
                  textAlign: 'center',
                  color: isCitizen ? 'rgba(255, 255, 255, 0.7)' : '#718477'
                }}
              >
                <CheckCircle2 size={32} color="#287A45" style={{ margin: '0 auto 8px' }} />
                <h4 style={{ color: isCitizen ? '#FFF' : '#082B29', margin: '0 0 4px' }}>No Active Hazards in Selected Region</h4>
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
                      background: isCitizen
                        ? (isSelected ? 'rgba(239, 68, 68, 0.22)' : 'rgba(14, 38, 32, 0.72)')
                        : (isSelected ? '#FFFFFF' : '#F7F8F2'),
                      backdropFilter: isCitizen ? 'blur(16px)' : 'none',
                      WebkitBackdropFilter: isCitizen ? 'blur(16px)' : 'none',
                      border: isCitizen
                        ? `1px solid ${isSelected ? '#EF4444' : 'rgba(255, 255, 255, 0.12)'}`
                        : `1px solid ${isSelected ? '#D6FB00' : 'rgba(8, 43, 41, 0.10)'}`,
                      borderLeft: `4px solid ${inc.severity === 'CRITICAL' ? '#EF4444' : '#F59E0B'}`,
                      borderRadius: '16px',
                      padding: '18px 20px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                      transition: 'all 0.2s ease',
                      boxShadow: isCitizen ? '0 8px 24px rgba(0, 0, 0, 0.35)' : '0 5px 18px rgba(8, 43, 41, 0.08)'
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
                            color: inc.severity === 'CRITICAL' ? '#EF4444' : '#B45309',
                            border: `1px solid ${inc.severity === 'CRITICAL' ? '#EF4444' : '#F59E0B'}55`
                          }}
                        >
                          {inc.severity || 'HAZARD ALERT'}
                        </span>

                        <span style={{ fontSize: '0.68rem', color: isCitizen ? 'rgba(255, 255, 255, 0.6)' : '#718477' }}>
                          {inc.timestamp || 'Active'}
                        </span>
                      </div>

                      <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: isCitizen ? '#FFFFFF' : '#082B29', margin: '0 0 4px' }}>
                        {inc.title}
                      </h4>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: isCitizen ? '#38BDF8' : '#287A45', marginBottom: '8px', fontWeight: 600 }}>
                        <MapPin size={13} />
                        <span>{inc.locationName || inc.location_name}</span>
                      </div>

                      <p style={{ fontSize: '0.78rem', color: isCitizen ? 'rgba(255, 255, 255, 0.8)' : '#082B29', margin: 0, lineHeight: 1.4 }}>
                        {inc.description}
                      </p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: isCitizen ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(8, 43, 41, 0.08)', fontSize: '0.72rem' }}>
                      <span style={{ color: isCitizen ? 'rgba(255, 255, 255, 0.6)' : '#718477' }}>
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
                    background: isCitizen
                      ? (isSelected ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 38, 32, 0.72)')
                      : (isSelected ? '#FFFFFF' : '#F7F8F2'),
                    backdropFilter: isCitizen ? 'blur(16px)' : 'none',
                    WebkitBackdropFilter: isCitizen ? 'blur(16px)' : 'none',
                    border: isCitizen
                      ? `1px solid ${isSelected ? '#38BDF8' : 'rgba(255, 255, 255, 0.12)'}`
                      : `1px solid ${isSelected ? '#D6FB00' : 'rgba(8, 43, 41, 0.10)'}`,
                    borderLeft: `4px solid ${statusColor}`,
                    borderRadius: '16px',
                    padding: '18px 20px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '12px',
                    boxShadow: isCitizen ? '0 8px 24px rgba(0, 0, 0, 0.35)' : '0 5px 18px rgba(8, 43, 41, 0.08)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.84rem', fontWeight: 900, color: isCitizen ? '#38BDF8' : '#082B29' }}>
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

                    <p style={{ fontSize: '0.78rem', color: isCitizen ? 'rgba(255, 255, 255, 0.85)' : '#082B29', margin: '0 0 6px', fontWeight: 600 }}>
                      Route: {c.route}
                    </p>

                    {c.liveWeather && (
                      <p style={{ fontSize: '0.72rem', color: isCitizen ? '#75E5D2' : '#0F766E', margin: '0 0 4px', fontWeight: 600 }}>
                        🌤️ {c.liveWeather.condition_description} • {c.liveWeather.temp_celsius}°C • {c.liveWeather.precipitation_mm} mm • Synced {c.liveWeather.updated_at}
                      </p>
                    )}

                    {c.activeAlert && (
                      <p style={{ fontSize: '0.74rem', color: '#B45309', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <AlertTriangle size={13} color="#B45309" />
                        <span>{c.activeAlert}</span>
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', paddingTop: '8px', borderTop: isCitizen ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(8, 43, 41, 0.08)', fontSize: '0.72rem' }}>
                    <span style={{ color: isCitizen ? 'rgba(255, 255, 255, 0.6)' : '#718477' }}>
                      Length: {c.length_km || c.lengthKm || '—'} km • State: {c.state.toUpperCase()}
                    </span>
                    <span style={{ color: isCitizen ? '#38BDF8' : '#287A45', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap', flexShrink: 0 }}>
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
                  background: '#F7F8F2',
                  borderRadius: '16px',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  padding: '30px',
                  textAlign: 'center',
                  color: '#718477'
                }}
              >
                <Truck size={32} color="#287A45" style={{ margin: '0 auto 8px' }} />
                <h4 style={{ color: '#082B29', margin: '0 0 4px' }}>No Active Convoys in Selected State</h4>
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
                      background: isSelected ? '#FFFFFF' : '#F7F8F2',
                      border: `1px solid ${isSelected ? '#D6FB00' : 'rgba(8, 43, 41, 0.10)'}`,
                      borderRadius: '16px',
                      padding: '18px 20px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '12px',
                      boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 900, color: '#082B29' }}>
                          🚚 {f.id}
                        </span>
                        <span
                          style={{
                            fontSize: '0.65rem',
                            fontWeight: 900,
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: f.status === 'emergency' ? '#EF444425' : '#287A4520',
                            color: f.status === 'emergency' ? '#EF4444' : '#287A45',
                            border: `1px solid ${f.status === 'emergency' ? '#EF4444' : '#287A45'}55`
                          }}
                        >
                          {f.status.toUpperCase()}
                        </span>
                      </div>

                      <h4 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#082B29', margin: '0 0 2px' }}>
                        {f.category}
                      </h4>
                      <p style={{ fontSize: '0.74rem', color: '#718477', margin: '0 0 8px' }}>
                        Payload: {f.payload}
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', background: '#EAF1E8', padding: '8px 10px', borderRadius: '8px', fontSize: '0.72rem', color: '#082B29' }}>
                        <div>Speed: <strong style={{ color: '#287A45' }}>{f.speedKm} km/h</strong></div>
                        <div>Cold Chain: <strong style={{ color: f.cargoTempC < 10 ? '#287A45' : '#B45309' }}>{f.cargoTempC}°C</strong></div>
                        <div>Fuel: <strong style={{ color: '#082B29' }}>{f.fuelPercent}%</strong></div>
                        <div>ETA: <strong style={{ color: '#B45309' }}>{f.eta}</strong></div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px solid rgba(8, 43, 41, 0.08)', fontSize: '0.72rem' }}>
                      <span style={{ color: '#718477' }}>
                        Driver: <strong>{f.driver}</strong>
                      </span>
                      <span style={{ color: '#287A45', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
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
