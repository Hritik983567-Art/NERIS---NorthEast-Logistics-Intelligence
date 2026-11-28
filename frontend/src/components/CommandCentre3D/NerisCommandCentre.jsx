import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { GeospatialEngine3D } from './GeospatialEngine3D';
import { TopHybridNav } from './TopHybridNav';
import { LeftIntelligencePanel } from './LeftIntelligencePanel';
import { RightContextualPanel } from './RightContextualPanel';
import { FloatingCameraToolbar } from './FloatingCameraToolbar';
import { HybridOperationalDock } from './HybridOperationalDock';
import { NerisLogoIntro } from '../NerisLogoIntro';
import { SEVEN_SISTERS_DATA } from './geoUtils';
import { X, ExternalLink, ChevronDown } from 'lucide-react';

export const NerisCommandCentre = () => {
  const { setActiveTab } = useApp();

  const [showIntro, setShowIntro] = useState(false);

  const [selectedStateId, setSelectedStateId] = useState(null);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [activeLayers, setActiveLayers] = useState({
    terrain: true,
    boundaries: true,
    incidents: true,
    hazards: true,
    rainfall: false,
    riverLevels: false,
    landslideRisk: true
  });
  const [cameraAction, setCameraAction] = useState(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 1024;
    }
    return false;
  });

  const heroRef = useRef(null);

  const handleIntroComplete = () => {
    sessionStorage.setItem('neris_intro_seen', 'true');
    setShowIntro(false);
  };

  // Toggle layer visibility
  const handleToggleLayer = (layerKey) => {
    setActiveLayers((prev) => ({
      ...prev,
      [layerKey]: !prev[layerKey]
    }));
  };

  // State selection handler
  const handleSelectState = (stateId) => {
    setSelectedStateId(stateId);
  };

  // Incident marker selection handler
  const handleSelectIncident = (inc) => {
    setSelectedIncident(inc);
    if (inc.state) {
      setSelectedStateId(inc.state);
    }
    // Auto-open right panel if collapsed
    setRightPanelCollapsed(false);
  };

  // Camera toolbar triggers
  const handleCameraAction = (action) => {
    setCameraAction(action);
  };

  // View full report click handler
  const handleViewReport = (inc) => {
    setSelectedIncident(inc);
    setReportModalOpen(true);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        background: '#04181B',
        color: '#E5F5F2',
        overflow: 'hidden'
      }}
      className="neris-command-centre-wrapper"
    >
      {/* 1. Authentic Logo Introduction Animation (Plays on entry with Skip option) */}
      {showIntro && <NerisLogoIntro onComplete={handleIntroComplete} />}

      {/* 2. Top Hybrid Navigation */}
      <TopHybridNav
        onToggleMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        onOpenAlerts={() => setActiveTab('alerts')}
      />

      {/* 3. Three.js Geospatial 3D Engine Centerpiece */}
      <GeospatialEngine3D
        selectedStateId={selectedStateId}
        onSelectState={handleSelectState}
        onSelectIncident={handleSelectIncident}
        activeLayers={activeLayers}
        cameraAction={cameraAction}
      />

      {/* 4. Left Intelligence Panel */}
      <LeftIntelligencePanel
        selectedStateId={selectedStateId}
        onSelectState={handleSelectState}
        activeLayers={activeLayers}
        onToggleLayer={handleToggleLayer}
      />

      {/* 5. Floating Camera Toolbar */}
      <FloatingCameraToolbar
        onCameraAction={handleCameraAction}
        isRightPanelOpen={!rightPanelCollapsed}
      />

      {/* 6. Right Contextual Panel */}
      <RightContextualPanel
        incident={selectedIncident}
        selectedStateId={selectedStateId}
        onViewReport={handleViewReport}
        isCollapsed={rightPanelCollapsed}
        onToggleCollapse={() => setRightPanelCollapsed((prev) => !prev)}
      />

      {/* 7. Bottom Hybrid Operational Dock */}
      <HybridOperationalDock
        onSelectState={handleSelectState}
      />

      {/* Full Incident Intelligence Modal (when "View Full Report" is clicked) */}
      {reportModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(4, 24, 27, 0.88)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setReportModalOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '560px',
              background: 'rgba(4, 24, 27, 0.96)',
              border: '1.5px solid rgba(214, 251, 0, 0.35)',
              borderRadius: '20px',
              padding: '24px',
              color: '#F7F8F2',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.85)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setReportModalOpen(false)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                color: '#FFF',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: 'rgba(239, 68, 68, 0.25)',
                  border: '1px solid rgba(239, 68, 68, 0.5)',
                  color: '#EF4444',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'uppercase'
                }}
              >
                {selectedIncident?.severity || 'HIGH'} PRIORITY
              </span>
              <span style={{ fontSize: '0.78rem', color: '#91AAA9' }}>
                NERIS Incident ID: {selectedIncident?.id || 'INC-DHEMAJI-01'}
              </span>
            </div>

            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, marginBottom: '6px', color: '#F7F8F2' }}>
              {selectedIncident?.title || 'Flood Alert'} — {selectedIncident?.location || 'Dhemaji District'}
            </h2>
            <p style={{ fontSize: '0.86rem', color: '#EAF1E8', marginBottom: '18px', lineHeight: '1.5' }}>
              {selectedIncident?.details ||
                'Brahmaputra tributary Jiadhal river breach causing inundation in Dhemaji revenue circle. Relief shelters activated.'}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
                marginBottom: '20px',
                background: 'rgba(8, 43, 41, 0.70)',
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid rgba(214, 251, 0, 0.18)'
              }}
            >
              <div>
                <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
                  Estimated Affected Citizens
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#D6FB00' }}>
                  {selectedIncident?.affectedPopulation || '≈ 18,400'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
                  Active Response Units
                </div>
                <div style={{ fontSize: '0.90rem', fontWeight: 800, color: '#D6FB00' }}>
                  {selectedIncident?.resourcesDeployed || 'NDRF (1), SDRF (2), Boats (6)'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
                  Infrastructure Impact
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#F59E0B' }}>
                  {selectedIncident?.impact || 'Inundation, road disruption'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
                  First Logged Telemetry
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#F7F8F2' }}>
                  {selectedIncident?.timestamp || '14 mins ago'}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => {
                  setReportModalOpen(false);
                  setActiveTab('incidents');
                }}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px',
                  borderRadius: '10px',
                  background: '#287A45',
                  border: 'none',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  cursor: 'pointer'
                }}
              >
                <span>Open Field Reporter Module</span>
                <ExternalLink size={16} />
              </button>

              <button
                onClick={() => {
                  setReportModalOpen(false);
                  setActiveTab('planner');
                }}
                style={{
                  padding: '12px 18px',
                  borderRadius: '10px',
                  background: 'rgba(214, 251, 0, 0.12)',
                  border: '1px solid rgba(214, 251, 0, 0.40)',
                  color: '#D6FB00',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                Plan Evacuation Route
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
