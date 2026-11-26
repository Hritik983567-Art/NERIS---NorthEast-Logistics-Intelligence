import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { nerStateBoundaries } from '../../data/nerBoundaries';
import {
  ShieldCheck,
  Radio,
  Activity,
  Droplets,
  Wind,
  Compass,
  Phone,
  ArrowRight,
  RefreshCw,
  Volume2,
  Play,
  Square,
  Check,
  Clock,
  AlertTriangle,
  Map,
  Newspaper,
  Bell,
  CheckSquare,
  MapPin,
  HeartPulse
} from 'lucide-react';

export const CitizenHomeOverview = ({
  simulationScenario = 'monsoon',
  setSimulationScenario,
  scenarioData,
  currentScenario = {
    score: 68,
    label: 'High Regional Risk',
    surcharge: '+3.2m',
    landslideProb: '74%',
    passability: '72%',
    desc: 'Brahmaputra & Barak near danger levels · Dima Hasao affected'
  },
  sisterStatesData = [],
  selectedStateId = 'assam',
  setSelectedStateId,
  setStateFilter,
  riverSensors = [],
  voiceBroadcasts = {},
  selectedVoiceLang = 'en',
  setSelectedVoiceLang,
  isPlayingAudio = false,
  handleToggleVoiceBroadcast,
  handleRefreshPulse,
  isRefreshing = false,
  safeCheckInStatus,
  handleSafeCheckIn,
  lastCheckInTime,
  goBagList = {},
  setGoBagList,
  broadcastAlerts = [],
  setActiveTab
}) => {
  const { user, stateFilter, setInOperationsCentre } = useApp();

  // Local interactive states
  const [localSyncMessage, setLocalSyncMessage] = useState(null);
  const [lastSyncTimestamp, setLastSyncTimestamp] = useState('Just now');

  // Navigate helper that guarantees inOperationsCentre = true
  const navigateTo = (tabId) => {
    if (setInOperationsCentre) setInOperationsCentre(true);
    if (setActiveTab) setActiveTab(tabId);
  };

  // Sync handler with visible operational feedback
  const onSyncClick = () => {
    if (handleRefreshPulse) handleRefreshPulse();
    setLocalSyncMessage('54 Basin Telemetry Feeds Synchronized');
    setTimeout(() => {
      setLocalSyncMessage(null);
      setLastSyncTimestamp(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1100);
  };

  // State selection handler syncing both component state & global state filter
  const onSelectState = (stateId) => {
    if (setSelectedStateId) setSelectedStateId(stateId);
    if (setStateFilter) setStateFilter(stateId);
  };

  // Enriched 8-state data list matching operational telemetry
  const statesList = useMemo(() => {
    const defaultData = {
      assam: { riskPct: 94, status: 'Warning', hazard: 'Flood Watch', temp: '27°C', rain: '48 mm/24h', corridor: 'NH-27 Dima Hasao' },
      arunachal: { riskPct: 88, status: 'Caution', hazard: 'Slope Failure', temp: '19°C', rain: '62 mm/24h', corridor: 'NH-13 Trans-Arunachal' },
      meghalaya: { riskPct: 82, status: 'Caution', hazard: 'Flash Runoff', temp: '21°C', rain: '74 mm/24h', corridor: 'NH-06 Shillong-Silchar' },
      nagaland: { riskPct: 91, status: 'Blocked', hazard: 'Mao Gate Slip', temp: '20°C', rain: '38 mm/24h', corridor: 'NH-02 Kohima Bypass' },
      manipur: { riskPct: 89, status: 'Disrupted', hazard: 'Imphal Valley Surge', temp: '23°C', rain: '42 mm/24h', corridor: 'NH-37 Imphal-Jiribam' },
      mizoram: { riskPct: 55, status: 'Normal', hazard: 'Passable', temp: '25°C', rain: '14 mm/24h', corridor: 'NH-54 Sairang Link' },
      tripura: { riskPct: 48, status: 'Normal', hazard: 'Controlled', temp: '28°C', rain: '18 mm/24h', corridor: 'NH-08 Agartala Lifeline' },
      sikkim: { riskPct: 79, status: 'Caution', hazard: 'Teesta Surcharge', temp: '16°C', rain: '52 mm/24h', corridor: 'NH-10 Rangpo Stretch' }
    };

    return nerStateBoundaries.map((state) => {
      const sisterMatch = sisterStatesData.find((s) => s.id === state.id);
      const def = defaultData[state.id] || {};
      return {
        ...state,
        riskPct: sisterMatch?.riskPct || def.riskPct || 50,
        hazard: sisterMatch?.hazard || def.hazard || 'Monitored',
        status: sisterMatch?.status || def.status || 'Normal',
        temp: sisterMatch?.temp || def.temp || '24°C',
        rain: sisterMatch?.rain || def.rain || '30 mm',
        corridor: sisterMatch?.corridor || def.corridor || `${state.name} Corridor`
      };
    });
  }, [sisterStatesData]);

  // Selected state object calculation
  const activeStateData = useMemo(() => {
    const found = statesList.find((s) => s.id === selectedStateId);
    if (found) return found;
    return statesList[0] || {
      id: 'assam',
      name: 'Assam',
      riskPct: 94,
      hazard: 'Flood Watch',
      status: 'Warning',
      temp: '27°C',
      rain: '48 mm/24h',
      corridor: 'NH-27 Dima Hasao',
      advisory: 'Flood Watch (Brahmaputra & Barak Basins)'
    };
  }, [selectedStateId, statesList]);

  // Go-Bag checklist items matching Image 8
  const goBagItems = [
    { key: 'water', label: 'Drinking Water (3L / person)' },
    { key: 'torch', label: 'High-Beam Torch & Batteries' },
    { key: 'meds', label: 'Medications & First-Aid' },
    { key: 'docs', label: 'ID Documents in Waterproof Pouch' },
    { key: 'food', label: 'Ready-to-Eat Food (72-hr ration)' }
  ];

  const goBagCount = useMemo(() => {
    return goBagItems.filter((item) => goBagList[item.key]).length;
  }, [goBagList, goBagItems]);

  const goBagProgress = Math.round((goBagCount / goBagItems.length) * 100);

  // Toggle checklist item
  const toggleGoBag = (key) => {
    if (setGoBagList) {
      setGoBagList((prev) => ({
        ...prev,
        [key]: !prev[key]
      }));
    }
  };

  // Safe check-in button text
  const checkInText = useMemo(() => {
    if (safeCheckInStatus === 'checking') return 'Broadcasting...';
    if (safeCheckInStatus === 'confirmed') return `Broadcast Confirmed (${lastCheckInTime || 'Just Now'})`;
    return 'Broadcast';
  }, [safeCheckInStatus, lastCheckInTime]);

  // Helper for status badge styling with Soft UI tokens
  const getStatusBadgeStyle = (status) => {
    const s = String(status).toLowerCase();
    if (s.includes('warn') || s.includes('block') || s.includes('critical')) {
      return { background: 'var(--soft-red-bg, #FEF2F2)', color: 'var(--soft-red-text, #B91C1C)', border: '1px solid #FECACA' };
    }
    if (s.includes('caut') || s.includes('disrupt') || s.includes('monsoon')) {
      return { background: 'var(--soft-yellow-bg, #FFF7D6)', color: 'var(--soft-yellow-text, #854D0E)', border: '1px solid #FDE68A' };
    }
    return { background: 'var(--soft-green-bg, #EAF7EF)', color: 'var(--soft-green-text, #166534)', border: '1px solid #BBF7D0' };
  };

  return (
    <div
      className="citizen-portal-canvas"
      style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '16px 20px 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        backgroundColor: '#EAF1E8',
        color: '#082B29',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
      }}
    >
      {/* ================================================================== */}
      {/* 1. REGIONAL OVERVIEW — AUDITED CLEAN HEADER & TELEMETRY            */}
      {/* ================================================================== */}
      <header
        className="soft-surface"
        style={{
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          background: '#F7F8F2',
          borderRadius: '16px',
          boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
          border: '1px solid rgba(8, 43, 41, 0.10)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          {/* Main Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className="soft-well"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#FFFFFF',
                color: '#287A45',
                border: '1px solid rgba(8, 43, 41, 0.08)',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
              }}
            >
              <ShieldCheck size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#287A45', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                PUBLIC SAFETY INTELLIGENCE • Assam &amp; 7 Sister States
              </span>
              <h1
                style={{
                  fontSize: 'clamp(1.35rem, 2.4vw, 1.65rem)',
                  fontWeight: 800,
                  margin: 0,
                  color: '#082B29',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2
                }}
              >
                Regional Overview
              </h1>
            </div>
          </div>

          {/* Satellite Telemetry & Sync Action */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap'
            }}
          >
            {/* SAT-7 Orbital Relay Inset Well */}
            <div
              className="soft-well"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '12px',
                background: '#FFFFFF',
                border: '1px solid rgba(8, 43, 41, 0.08)',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#287A45',
                  boxShadow: '0 0 6px #287A45',
                  display: 'inline-block'
                }}
              />
              <span style={{ color: '#082B29', fontWeight: 800, fontSize: '0.76rem', letterSpacing: '0.04em' }}>
                SAT-7 RELAY ONLINE
              </span>
              <span style={{ color: 'rgba(8, 43, 41, 0.20)' }}>•</span>
              <span style={{ color: '#718477', fontWeight: 600, fontSize: '0.76rem' }}>
                54 Basin Feeds
              </span>
            </div>

            {/* Sync Action */}
            <button
              onClick={onSyncClick}
              disabled={isRefreshing}
              className="soft-button"
              style={{
                padding: '8px 18px',
                borderRadius: '12px',
                background: '#FFFFFF',
                border: '1px solid rgba(8, 43, 41, 0.10)',
                color: '#082B29',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: isRefreshing ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: isRefreshing ? 'inset 0 1px 3px rgba(8, 43, 41, 0.12)' : '0 2px 8px rgba(8, 43, 41, 0.04)',
                transition: 'all 0.18s ease'
              }}
              title="Synchronize live telemetry"
            >
              <RefreshCw size={13} className={isRefreshing ? 'spin-animation' : ''} />
              <span>{isRefreshing ? 'Syncing...' : 'Sync'}</span>
            </button>
          </div>
        </div>

        {/* Live Metrics Strip — NUMBER-FIRST & NO REDUNDANT LABELS */}
        <div
          className="soft-well"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '14px',
            padding: '14px 18px',
            borderRadius: '14px',
            boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
            border: '1px solid rgba(8, 43, 41, 0.08)',
            background: '#FFFFFF'
          }}
        >
          {/* Metric 1: Brahmaputra River Level */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              BRAHMAPUTRA
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#082B29', lineHeight: 1.1 }}>
                49.80 m
              </span>
              <span style={{ fontSize: '0.72rem', color: '#C2410C', fontWeight: 700 }}>
                +0.12 m/hr Rising
              </span>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#718477' }}>
              Danger: 50.40 m
            </span>
          </div>

          {/* Metric 2: Wind */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              WIND
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#082B29', lineHeight: 1.1 }}>
                14 km/h NE
              </span>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#718477' }}>
              Atmospheric Flow
            </span>
          </div>

          {/* Metric 3: State Hubs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              STATE HUBS
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#287A45', lineHeight: 1.1 }}>
                8 / 8 Connected
              </span>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#718477' }}>
              All NER Operations Online
            </span>
          </div>

          {/* Metric 4: Freshness Indicator */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              TELEMETRY PULSE
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 800, color: '#082B29', lineHeight: 1.1 }}>
                LIVE
              </span>
              <span style={{ fontSize: '0.74rem', color: '#718477', fontWeight: 600 }}>
                Updated {lastSyncTimestamp}
              </span>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#718477' }}>
              Real-time Doppler stream
            </span>
          </div>
        </div>

        {/* Temporary sync feedback notification */}
        {localSyncMessage && (
          <div
            style={{
              background: '#EFF6FF',
              border: '1px solid #BFDBFE',
              borderRadius: '10px',
              padding: '8px 14px',
              fontSize: '0.76rem',
              color: '#1D4ED8',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <RefreshCw size={13} className="spin-animation" />
            <span>{localSyncMessage}</span>
          </div>
        )}
      </header>

      {/* ================================================================== */}
      {/* 2. STATE STATUS & REGIONAL RISK INTELLIGENCE                       */}
      {/* ================================================================== */}
      <section
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
        className="citizen-intelligence-section"
      >
        {/* COMPACT STATE STATUS CARD */}
        <div
          className="soft-surface"
          style={{
            background: '#F7F8F2',
            borderRadius: '16px',
            boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
            border: '1px solid rgba(8, 43, 41, 0.10)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {/* Header: "Eight-State Regional Status Summary" with "All 8 States" badge */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Compass size={18} color="#287A45" />
              <h2 style={{ fontSize: '1.08rem', fontWeight: 800, margin: 0, color: '#082B29' }}>
                Eight-State Regional Status Summary
              </h2>
            </div>
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: '6px',
                background: '#FFFFFF',
                color: '#718477',
                border: '1px solid rgba(8, 43, 41, 0.10)'
              }}
            >
              All 8 States
            </span>
          </div>

          {/* 8 State Selection Cards — NUMBER-FIRST COMPACT GRID */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '10px'
            }}
          >
            {statesList.map((st) => {
              const isSelected = selectedStateId === st.id;
              const badgeStyle = getStatusBadgeStyle(st.status);
              const numColor = st.riskPct > 80 ? 'var(--soft-red-text, #B91C1C)' : st.riskPct > 60 ? 'var(--soft-orange-text, #C2410C)' : 'var(--soft-green-text, #166534)';

              return (
                <button
                  key={st.id}
                  onClick={() => onSelectState(st.id)}
                  className={`neris-card-interactive ${isSelected ? 'neris-card-selected' : ''}`}
                  style={{
                    background: isSelected ? '#F7F8F2' : '#FFFFFF',
                    color: '#082B29',
                    border: isSelected ? '2px solid #D6FB00' : '1px solid rgba(8, 43, 41, 0.10)',
                    borderRadius: '12px',
                    padding: '10px 12px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '6px',
                    boxShadow: isSelected
                      ? '0 0 0 2px rgba(214, 251, 0, 0.45), 0 5px 18px rgba(8, 43, 41, 0.08)'
                      : '0 2px 8px rgba(8, 43, 41, 0.04)',
                    transition: 'all 0.18s ease',
                    textAlign: 'left'
                  }}
                >
                  {/* Single clear severity label — no duplicate dot */}
                  <span
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      ...badgeStyle
                    }}
                  >
                    {st.status}
                  </span>

                  <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#082B29', lineHeight: 1.2 }}>
                    {st.name}
                  </span>

                  {/* Percentage only — "Risk" text removed */}
                  <div style={{ marginTop: 'auto' }}>
                    <span className="tabular-nums" style={{ fontSize: '1.25rem', fontWeight: 900, color: numColor, lineHeight: 1 }}>
                      {st.riskPct}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Contextual State Detail Panel */}
          <div
            className="soft-well"
            style={{
              padding: '16px 20px',
              borderRadius: '14px',
              background: '#FFFFFF',
              boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
              border: '1px solid rgba(8, 43, 41, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            {/* Top Row: Concise State Heading + Single Severity Indicator */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    ...getStatusBadgeStyle(activeStateData.status)
                  }}
                >
                  {activeStateData.status.toUpperCase()}
                </span>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#082B29' }}>
                  {activeStateData.name} · {activeStateData.hazard}
                </span>
              </div>
            </div>

            {/* 3 Measurements: RAINFALL, TEMP, KEY ROUTE */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '10px',
                background: '#F7F8F2',
                padding: '10px 14px',
                borderRadius: '10px',
                border: '1px solid rgba(8, 43, 41, 0.08)'
              }}
            >
              <div>
                <span style={{ fontSize: '0.64rem', fontWeight: 700, color: '#718477', textTransform: 'uppercase' }}>
                  RAINFALL
                </span>
                <div className="tabular-nums" style={{ fontSize: '1.05rem', fontWeight: 800, color: '#082B29' }}>
                  {activeStateData.rain}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.64rem', fontWeight: 700, color: '#718477', textTransform: 'uppercase' }}>
                  TEMP
                </span>
                <div className="tabular-nums" style={{ fontSize: '1.05rem', fontWeight: 800, color: '#082B29' }}>
                  {activeStateData.temp}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '0.64rem', fontWeight: 700, color: '#718477', textTransform: 'uppercase' }}>
                  KEY ROUTE
                </span>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#287A45', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {activeStateData.corridor}
                </div>
              </div>
            </div>

            {/* Advisory (Prefix removed) + "Open GIS" Button */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <p style={{ fontSize: '0.74rem', color: '#718477', margin: 0, lineHeight: 1.4, flex: 1 }}>
                {activeStateData.advisory}
              </p>
              <button
                onClick={() => {
                  if (setStateFilter) setStateFilter(activeStateData.id);
                  navigateTo('map');
                }}
                className="soft-button"
                style={{
                  padding: '7px 16px',
                  borderRadius: '10px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  flexShrink: 0,
                  background: '#082B29',
                  color: '#D6FB00',
                  border: 'none',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.12)'
                }}
              >
                <span>Open GIS</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* REGIONAL RISK & VOICE ADVISORY — BALANCED ASYMMETRICAL GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
            gap: '20px',
            alignItems: 'start'
          }}
          className="citizen-risk-grid"
        >
          {/* LEFT: Regional Risk & Scenario Controls */}
          <div
            className="soft-surface"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            {/* Header: Eyebrow + Title + Yellow Badge (Image 7) */}
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#718477', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                    REGIONAL RISK INTELLIGENCE
                  </span>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: '#082B29', fontFamily: "'Georgia', serif" }}>
                    Composite AI Hazard Index
                  </h3>
                </div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '8px',
                    background: 'var(--soft-yellow-bg, #FFF7D6)',
                    color: 'var(--soft-yellow-text, #854D0E)',
                    border: '1px solid #FDE68A',
                    letterSpacing: '0.02em',
                    whiteSpace: 'nowrap'
                  }}
                >
                  MONSOON SURGE WATCH
                </span>
              </div>

              {/* Major Intelligence Value Display */}
              <div
                className="soft-well"
                style={{
                  padding: '16px 20px',
                  borderRadius: '14px',
                  background: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  border: '1px solid rgba(8, 43, 41, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  <span
                    className="tabular-nums"
                    style={{
                      fontSize: '3.2rem',
                      fontWeight: 900,
                      color: currentScenario.score > 70 ? 'var(--soft-red-text, #B91C1C)' : currentScenario.score > 40 ? 'var(--soft-orange-text, #C2410C)' : 'var(--soft-green-text, #166534)',
                      lineHeight: 1
                    }}
                  >
                    {currentScenario.score}
                  </span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#718477' }}>
                    / 100 Hazard Index
                  </span>
                </div>

                {/* Horizontal Multi-Segment Risk Spectrum */}
                <div>
                  <div
                    style={{
                      width: '100%',
                      height: '8px',
                      borderRadius: '4px',
                      background: 'rgba(8, 43, 41, 0.12)',
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                  >
                    <div
                      style={{
                        width: `${currentScenario.score}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #287A45 0%, #EA580C 65%, #EF4444 100%)',
                        borderRadius: '4px',
                        transition: 'width 0.35s ease'
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.64rem', color: '#718477', marginTop: '4px', fontWeight: 600 }}>
                    <span>0 Nominal</span>
                    <span>40 Caution</span>
                    <span>70 Critical</span>
                    <span>100 Extreme</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.76rem', color: '#718477', margin: '2px 0 0', lineHeight: 1.45 }}>
                  Brahmaputra and Barak basins approaching danger thresholds. Surcharge concentrated in Dima Hasao.
                </p>
              </div>
            </div>

            {/* Scenario Simulation Controls */}
            <div
              className="soft-well"
              style={{
                padding: '12px 16px',
                borderRadius: '12px',
                background: '#FFFFFF',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                border: '1px solid rgba(8, 43, 41, 0.08)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.74rem', color: '#718477', fontWeight: 600 }}>
                  Simulate Disaster Conditions:
                </span>
                {simulationScenario !== 'nominal' && (
                  <span style={{ fontSize: '0.66rem', fontWeight: 800, color: '#C2410C', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <AlertTriangle size={12} />
                    SIMULATION ACTIVE
                  </span>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {[
                  { id: 'nominal', label: 'Nominal (28)', valColor: '#166534' },
                  { id: 'monsoon', label: 'Monsoon (68)', valColor: '#C2410C' },
                  { id: 'critical', label: 'Critical (91)', valColor: '#B91C1C' }
                ].map((sc) => {
                  const isActive = simulationScenario === sc.id;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => setSimulationScenario && setSimulationScenario(sc.id)}
                      style={{
                        background: isActive ? '#F7F8F2' : '#FFFFFF',
                        border: isActive ? '2px solid #D6FB00' : '1px solid rgba(8, 43, 41, 0.10)',
                        borderRadius: '8px',
                        padding: '7px 4px',
                        color: isActive ? '#082B29' : '#718477',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        boxShadow: isActive
                          ? '0 0 0 2px rgba(214, 251, 0, 0.35)'
                          : '0 1px 4px rgba(8, 43, 41, 0.04)',
                        transition: 'all 0.18s ease'
                      }}
                    >
                      {sc.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Supporting Measurements — NUMBER-FIRST GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div
                className="soft-well"
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  border: '1px solid rgba(8, 43, 41, 0.08)'
                }}
              >
                <span style={{ fontSize: '0.64rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  RIVER SURCHARGE
                </span>
                <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 900, color: '#082B29', margin: '2px 0' }}>
                  {currentScenario.surcharge || '+3.2m'}
                </div>
                <span style={{ fontSize: '0.68rem', color: '#718477' }}>Above Danger Mark</span>
              </div>

              <div
                className="soft-well"
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  border: '1px solid rgba(8, 43, 41, 0.08)'
                }}
              >
                <span style={{ fontSize: '0.64rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  LANDSLIDE RISK
                </span>
                <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 900, color: '#C2410C', margin: '2px 0' }}>
                  {currentScenario.landslideProb || '74%'}
                </div>
                <span style={{ fontSize: '0.68rem', color: '#718477' }}>Dima Hasao &amp; Sela Pass</span>
              </div>

              <div
                className="soft-well"
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  border: '1px solid rgba(8, 43, 41, 0.08)'
                }}
              >
                <span style={{ fontSize: '0.64rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  PASSABILITY
                </span>
                <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 900, color: '#287A45', margin: '2px 0' }}>
                  {currentScenario.passability || '72%'}
                </div>
                <span style={{ fontSize: '0.68rem', color: '#718477' }}>NH-27 &amp; NH-10 Operable</span>
              </div>

              <div
                className="soft-well"
                style={{
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  border: '1px solid rgba(8, 43, 41, 0.08)'
                }}
              >
                <span style={{ fontSize: '0.64rem', fontWeight: 800, color: '#718477', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  SDRF READINESS
                </span>
                <div className="tabular-nums" style={{ fontSize: '1.5rem', fontWeight: 900, color: '#082B29', margin: '2px 0' }}>
                  8 Bases
                </div>
                <span style={{ fontSize: '0.68rem', color: '#718477' }}>Pre-Positioned Boats</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Voice Advisory — MATCHING IMAGE 7 */}
          <div
            className="soft-surface"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Volume2 size={20} color="#287A45" />
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, margin: 0, color: '#082B29' }}>
                    Voice Advisory
                  </h3>
                </div>

                {/* Language Selector Chips */}
                <div style={{ display: 'flex', gap: '4px' }}>
                  {['en', 'as', 'bn', 'hi'].map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        if (isPlayingAudio && handleToggleVoiceBroadcast) handleToggleVoiceBroadcast();
                        if (setSelectedVoiceLang) setSelectedVoiceLang(l);
                      }}
                      style={{
                        background: selectedVoiceLang === l ? '#082B29' : '#FFFFFF',
                        border: selectedVoiceLang === l ? '1px solid #082B29' : '1px solid rgba(8, 43, 41, 0.10)',
                        borderRadius: '6px',
                        padding: '4px 8px',
                        color: selectedVoiceLang === l ? '#D6FB00' : '#718477',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        boxShadow: selectedVoiceLang === l ? '0 2px 6px rgba(8, 43, 41, 0.15)' : 'none',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="soft-well"
                style={{
                  padding: '16px 18px',
                  borderRadius: '12px',
                  background: '#FFFFFF',
                  boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)',
                  border: '1px solid rgba(8, 43, 41, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#287A45' }} />
                  <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#287A45' }}>
                    Regional Audio Directive
                  </span>
                </div>
                <p style={{ fontSize: '0.76rem', color: '#718477', margin: 0, lineHeight: 1.5 }}>
                  Real-time synthesized voice advisory covering flood gauge thresholds, NH-27 passability directives, and evacuation orders.
                </p>
              </div>
            </div>

            <button
              onClick={handleToggleVoiceBroadcast}
              className="soft-button"
              style={{
                width: '100%',
                background: isPlayingAudio ? '#DC2626' : '#082B29',
                color: isPlayingAudio ? '#FFFFFF' : '#D6FB00',
                borderRadius: '12px',
                padding: '12px',
                fontSize: '0.84rem',
                fontWeight: 800,
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
                boxShadow: isPlayingAudio
                  ? '0 4px 14px rgba(220, 38, 38, 0.3)'
                  : '0 4px 14px rgba(8, 43, 41, 0.18)',
                transition: 'all 0.2s ease'
              }}
            >
              {isPlayingAudio ? (
                <>
                  <Square size={15} />
                  <span>Stop Advisory</span>
                </>
              ) : (
                <>
                  <Play size={15} />
                  <span>Play Advisory</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. SAFETY & ASSISTANCE — 4 BALANCED COLUMNS                        */}
      {/* ================================================================== */}
      <section
        className="soft-surface"
        style={{
          background: '#F7F8F2',
          borderRadius: '16px',
          boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
          border: '1px solid rgba(8, 43, 41, 0.10)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              className="soft-well"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#FFFFFF',
                color: '#287A45',
                border: '1px solid rgba(8, 43, 41, 0.08)',
                boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
              }}
            >
              <HeartPulse size={18} />
            </div>
            <h2 style={{ fontSize: '1.18rem', fontWeight: 800, margin: 0, color: '#082B29' }}>
              Safety &amp; Assistance
            </h2>
          </div>
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: '6px',
              background: '#FFFFFF',
              color: '#718477',
              border: '1px solid rgba(8, 43, 41, 0.10)',
              letterSpacing: '0.04em'
            }}
          >
            CITIZEN PROTOCOL
          </span>
        </div>

        {/* 4 Distinct Functional Columns in ONE Row (Image 8) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '16px'
          }}
          className="safety-assistance-grid"
        >
          {/* MODULE 1: I'M SAFE BEACON */}
          <div
            className="soft-well"
            style={{
              background: '#FFFFFF',
              borderRadius: '14px',
              border: safeCheckInStatus === 'confirmed' ? '1.5px solid #287A45' : '1px solid rgba(8, 43, 41, 0.08)',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
              boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#287A45', fontWeight: 800, fontSize: '0.9rem', marginBottom: '8px' }}>
                <Radio size={18} />
                <span style={{ color: '#082B29' }}>I'm Safe Beacon</span>
              </div>
              <p style={{ fontSize: '0.78rem', color: '#718477', margin: 0, lineHeight: 1.45 }}>
                Share your safety status with SEOC and saved contacts.
              </p>
            </div>

            <button
              onClick={handleSafeCheckIn}
              disabled={safeCheckInStatus === 'checking'}
              className="soft-button"
              style={{
                width: '100%',
                height: '40px',
                background: safeCheckInStatus === 'confirmed' ? '#287A45' : '#082B29',
                border: 'none',
                borderRadius: '10px',
                color: safeCheckInStatus === 'confirmed' ? '#FFFFFF' : '#D6FB00',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: safeCheckInStatus === 'checking' ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: safeCheckInStatus === 'confirmed'
                  ? '0 2px 8px rgba(40, 122, 69, 0.3)'
                  : '0 2px 8px rgba(8, 43, 41, 0.15)',
                transition: 'all 0.2s ease'
              }}
            >
              {safeCheckInStatus === 'checking' ? (
                <RefreshCw size={14} className="spin-animation" />
              ) : safeCheckInStatus === 'confirmed' ? (
                <Check size={15} />
              ) : (
                <Radio size={14} />
              )}
              <span>{checkInText}</span>
            </button>
          </div>

          {/* MODULE 2: NEAREST SAFE SHELTER */}
          <div
            className="soft-well"
            style={{
              background: '#FFFFFF',
              borderRadius: '14px',
              border: '1px solid rgba(8, 43, 41, 0.08)',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
              boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#287A45', fontWeight: 800, fontSize: '0.9rem', marginBottom: '8px' }}>
                <MapPin size={18} />
                <span style={{ color: '#082B29' }}>Nearest Safe Shelter</span>
              </div>

              {/* Single Distance Display — Prominent Metric */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', margin: '4px 0 2px' }}>
                <span className="tabular-nums" style={{ fontSize: '1.6rem', fontWeight: 900, color: '#082B29' }}>
                  1.2 km
                </span>
                <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#287A45', lineHeight: 1.2 }}>
                  Sarusajai Relief Camp #01
                </span>
              </div>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: '2px 0 8px', fontWeight: 600 }}>
                Medical · Water · Power
              </p>

              {/* Real-Time Capacity Gauge with "Available Capacity" and "620 Free / 800 Beds" */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginBottom: '4px' }}>
                  <span style={{ color: '#718477', fontWeight: 600 }}>Available Capacity</span>
                  <span className="tabular-nums" style={{ color: 'var(--soft-green-text, #166534)', fontWeight: 800 }}>620 Free / 800 Beds</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(8, 43, 41, 0.12)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '77%', height: '100%', background: '#287A45', borderRadius: '3px' }} />
                </div>
              </div>
            </div>

            <button
              onClick={() => navigateTo('evacuation')}
              className="soft-button"
              style={{
                width: '100%',
                height: '40px',
                background: '#F7F8F2',
                borderRadius: '10px',
                fontSize: '0.78rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: '#082B29',
                border: '1px solid rgba(8, 43, 41, 0.10)'
              }}
            >
              <span>Get Directions</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* MODULE 3: GO-BAG CHECKLIST */}
          <div
            className="soft-well"
            style={{
              background: '#FFFFFF',
              borderRadius: '14px',
              border: '1px solid rgba(8, 43, 41, 0.08)',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '10px',
              boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#EA580C', fontWeight: 800, fontSize: '0.9rem' }}>
                  <CheckSquare size={18} />
                  <span style={{ color: '#082B29' }}>Emergency Go-Bag</span>
                </div>
                <span className="tabular-nums" style={{ fontSize: '0.84rem', fontWeight: 900, color: '#C2410C' }}>
                  {goBagCount} / 5 Ready
                </span>
              </div>

              {/* Progress Bar */}
              <div style={{ width: '100%', height: '5px', background: 'rgba(8, 43, 41, 0.12)', borderRadius: '3px', overflow: 'hidden', margin: '4px 0 10px' }}>
                <div style={{ width: `${goBagProgress}%`, height: '100%', background: '#EA580C', borderRadius: '3px', transition: 'width 0.3s ease' }} />
              </div>

              {/* Checklist Items matching Image 8 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.72rem' }}>
                {goBagItems.map((item) => (
                  <label
                    key={item.key}
                    onClick={(e) => {
                      e.preventDefault();
                      toggleGoBag(item.key);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      cursor: 'pointer',
                      color: goBagList[item.key] ? '#082B29' : '#718477',
                      fontWeight: goBagList[item.key] ? 700 : 500,
                      userSelect: 'none'
                    }}
                  >
                    <div
                      style={{
                        width: '15px',
                        height: '15px',
                        borderRadius: '4px',
                        border: `1.5px solid ${goBagList[item.key] ? '#287A45' : 'rgba(8, 43, 41, 0.20)'}`,
                        background: goBagList[item.key] ? '#287A45' : '#F7F8F2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#FFFFFF',
                        flexShrink: 0
                      }}
                    >
                      {goBagList[item.key] && <Check size={10} strokeWidth={3} />}
                    </div>
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* MODULE 4: EMERGENCY RESPONSE HOTLINES */}
          <div
            className="soft-well"
            style={{
              background: '#FFFFFF',
              borderRadius: '14px',
              border: '1.5px solid rgba(220, 38, 38, 0.25)',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 2px 8px rgba(8, 43, 41, 0.04)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#B91C1C', fontWeight: 800, fontSize: '0.9rem' }}>
                <Phone size={18} />
                <span style={{ color: '#082B29' }}>Emergency Hotlines</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, color: '#B91C1C', background: '#FEE2E2', padding: '2px 6px', borderRadius: '4px' }}>
                24/7 TOLL-FREE
              </span>
            </div>

            {/* 4 Large Number Call Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <a
                href="tel:112"
                style={{
                  background: '#DC2626',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '9px 6px',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  fontWeight: 900,
                  boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)'
                }}
              >
                <span className="tabular-nums" style={{ fontSize: '1.35rem', lineHeight: 1 }}>112</span>
                <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', opacity: 0.95 }}>NDRF / Disaster</span>
              </a>

              <a
                href="tel:1070"
                className="soft-button"
                style={{
                  padding: '9px 6px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  background: '#F7F8F2',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  color: '#082B29',
                  boxShadow: '0 1px 4px rgba(8, 43, 41, 0.04)'
                }}
              >
                <span className="tabular-nums" style={{ fontSize: '1.25rem', fontWeight: 900, lineHeight: 1 }}>1070</span>
                <span style={{ fontSize: '0.6rem', color: '#718477', textTransform: 'uppercase' }}>SEOC State HQ</span>
              </a>

              <a
                href="tel:108"
                className="soft-button"
                style={{
                  padding: '9px 6px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  background: '#F7F8F2',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  color: '#082B29',
                  boxShadow: '0 1px 4px rgba(8, 43, 41, 0.04)'
                }}
              >
                <span className="tabular-nums" style={{ fontSize: '1.15rem', fontWeight: 800, lineHeight: 1 }}>108</span>
                <span style={{ fontSize: '0.6rem', color: '#718477', textTransform: 'uppercase' }}>Ambulance</span>
              </a>

              <a
                href="tel:181"
                className="soft-button"
                style={{
                  padding: '9px 6px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  background: '#F7F8F2',
                  border: '1px solid rgba(8, 43, 41, 0.10)',
                  color: '#082B29',
                  boxShadow: '0 1px 4px rgba(8, 43, 41, 0.04)'
                }}
              >
                <span className="tabular-nums" style={{ fontSize: '1.15rem', fontWeight: 800, lineHeight: 1 }}>181</span>
                <span style={{ fontSize: '0.6rem', color: '#718477', textTransform: 'uppercase' }}>Women Helpline</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. EMERGENCY SERVICES — 5 BALANCED REFINED CARDS (BRAND PALETTE)   */}
      {/* ================================================================== */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 style={{ fontSize: '1.18rem', fontWeight: 800, margin: 0, color: '#082B29' }}>
          Emergency Services
        </h2>

        {/* 5 Distinct Purposeful Service Cards in ONE Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
            gap: '14px'
          }}
          className="emergency-services-grid"
        >
          {/* Service 1: GIS Hazard Radar */}
          <button
            onClick={() => navigateTo('map')}
            className="soft-surface neris-card-interactive"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div
                  className="soft-well"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    color: '#287A45',
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                >
                  <Map size={18} />
                </div>
              </div>
              <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#082B29', margin: '0 0 4px' }}>
                GIS Hazard Radar
              </h3>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: 0, lineHeight: 1.4 }}>
                River, landslide and road conditions
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#082B29', fontSize: '0.76rem', fontWeight: 800 }}>
              <span>Open GIS</span>
              <ArrowRight size={13} />
            </div>
          </button>

          {/* Service 2: Disaster Bulletins */}
          <button
            onClick={() => navigateTo('news')}
            className="soft-surface neris-card-interactive"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div
                  className="soft-well"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    color: '#287A45',
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                >
                  <Newspaper size={18} />
                </div>
              </div>
              <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#082B29', margin: '0 0 4px' }}>
                Disaster Bulletins
              </h3>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: 0, lineHeight: 1.4 }}>
                Official advisories and weather
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#082B29', fontSize: '0.76rem', fontWeight: 800 }}>
              <span>View Bulletins</span>
              <ArrowRight size={13} />
            </div>
          </button>

          {/* Service 3: Alert Broadcasts */}
          <button
            onClick={() => navigateTo('alerts')}
            className="soft-surface neris-card-interactive"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div
                  className="soft-well"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    color: '#EA580C',
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                >
                  <Bell size={18} />
                </div>
                <span style={{ fontSize: '0.64rem', fontWeight: 800, padding: '2px 8px', borderRadius: '6px', background: 'var(--soft-yellow-bg, #FFF7D6)', color: 'var(--soft-yellow-text, #854D0E)' }}>
                  {broadcastAlerts?.length || 2} Active
                </span>
              </div>
              <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#082B29', margin: '0 0 4px' }}>
                Alert Broadcasts
              </h3>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: 0, lineHeight: 1.4 }}>
                Current emergency alerts
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#EA580C', fontSize: '0.76rem', fontWeight: 800 }}>
              <span>Open Alerts</span>
              <ArrowRight size={13} />
            </div>
          </button>

          {/* Service 4: Evacuation Shelters */}
          <button
            onClick={() => navigateTo('evacuation')}
            className="soft-surface neris-card-interactive"
            style={{
              background: '#F7F8F2',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 5px 18px rgba(8, 43, 41, 0.08)',
              border: '1px solid rgba(8, 43, 41, 0.10)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div
                  className="soft-well"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    color: '#287A45',
                    background: '#FFFFFF',
                    border: '1px solid rgba(8, 43, 41, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 6px rgba(8, 43, 41, 0.04)'
                  }}
                >
                  <MapPin size={18} />
                </div>
              </div>
              <h3 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#082B29', margin: '0 0 4px' }}>
                Evacuation Shelters
              </h3>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: 0, lineHeight: 1.4 }}>
                Nearby shelters and capacity
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#287A45', fontSize: '0.76rem', fontWeight: 800 }}>
              <span>Find Shelters</span>
              <ArrowRight size={13} />
            </div>
          </button>

          {/* Service 5: Instant SOS Emergency (Image 8) */}
          <button
            onClick={() => navigateTo('sos')}
            className="neris-card-interactive"
            style={{
              background: '#FEF2F2',
              border: '1.5px solid #F87171',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
              boxShadow: '0 5px 18px rgba(220, 38, 38, 0.12)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: '#DC2626',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 6px rgba(220, 38, 38, 0.4)'
                  }}
                >
                  <Radio size={18} />
                </div>
              </div>
              <h3 style={{ fontSize: '0.98rem', fontWeight: 900, color: '#B91C1C', margin: '0 0 4px' }}>
                Instant SOS Emergency
              </h3>
              <p style={{ fontSize: '0.72rem', color: '#718477', margin: 0, lineHeight: 1.4 }}>
                Request emergency help
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#B91C1C', fontSize: '0.78rem', fontWeight: 900 }}>
              <span>Activate SOS</span>
              <ArrowRight size={14} />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
