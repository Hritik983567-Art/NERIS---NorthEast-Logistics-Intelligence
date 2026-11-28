import React, { useState } from 'react';
import {
  AlertTriangle,
  MapPin,
  Users,
  Zap,
  Truck,
  ArrowRight,
  X,
  ShieldAlert,
  Droplets,
  Radio,
  ExternalLink,
  LifeBuoy
} from 'lucide-react';
import { SEVEN_SISTERS_DATA } from './geoUtils';

export const RightContextualPanel = ({
  incident,
  selectedStateId,
  onViewReport,
  onClose,
  isCollapsed,
  onToggleCollapse
}) => {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const collapsed = isCollapsed !== undefined ? isCollapsed : internalCollapsed;
  const toggleCollapse = () => {
    if (onToggleCollapse) onToggleCollapse();
    else setInternalCollapsed(!internalCollapsed);
  };

  const stateData = selectedStateId ? SEVEN_SISTERS_DATA[selectedStateId] : null;

  // Default active incident matching reference image if none selected
  const activeIncident = incident || {
    id: 'INC-DHEMAJI-01',
    type: 'flood',
    title: 'Flood Alert',
    location: 'Dhemaji District',
    stateName: 'Assam',
    severity: 'High',
    severityColor: '#EF4444',
    affectedPopulation: '≈ 18,400',
    impact: 'Inundation, road disruption',
    resourcesDeployed: 'NDRF (1), SDRF (2), Boats (6)',
    timestamp: '14 mins ago',
    details: 'Brahmaputra tributary Jiadhal river breach causing inundation in Dhemaji revenue circle. Relief shelters activated.'
  };

  if (collapsed) {
    return (
      <button
        onClick={toggleCollapse}
        style={{
          position: 'absolute',
          top: '90px',
          right: '20px',
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 16px',
          borderRadius: '12px',
          background: 'rgba(4, 24, 27, 0.90)',
          border: '1px solid rgba(239, 68, 68, 0.45)',
          color: '#F7F8F2',
          fontSize: '0.85rem',
          fontWeight: 700,
          backdropFilter: 'blur(16px)',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)'
        }}
        title="Open Regional Impact"
      >
        <ShieldAlert size={16} color="#EF4444" />
        <span>Regional Impact</span>
      </button>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: '90px',
        right: '20px',
        width: '320px',
        maxHeight: 'calc(100vh - 210px)',
        zIndex: 40,
        background: 'rgba(4, 24, 27, 0.90)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(214, 251, 0, 0.22)',
        borderRadius: '16px',
        padding: '16px',
        color: '#F7F8F2',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65), 0 0 1px rgba(239, 68, 68, 0.3)',
        overflowY: 'auto'
      }}
      className="neris-impact-panel"
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '14px',
          borderBottom: '1px solid rgba(214, 251, 0, 0.15)',
          paddingBottom: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#EF4444',
              boxShadow: '0 0 8px #EF4444'
            }}
          />
          <h3
            style={{
              fontSize: '0.98rem',
              fontWeight: 800,
              letterSpacing: '0.02em',
              margin: 0,
              color: '#F7F8F2'
            }}
          >
            Regional Impact
          </h3>
        </div>

        <button
          onClick={toggleCollapse}
          title="Minimize Panel"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#BAC8BE',
            cursor: 'pointer',
            padding: '4px',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center'
          }}
          className="hover:text-white"
        >
          <X size={16} />
        </button>
      </div>

      {/* Incident Header Card */}
      <div
        style={{
          background: 'rgba(8, 43, 41, 0.65)',
          border: '1px solid rgba(239, 68, 68, 0.30)',
          borderRadius: '12px',
          padding: '12px',
          marginBottom: '14px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#EF4444'
              }}
            >
              <Droplets size={20} />
            </div>

            <div>
              <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#F7F8F2' }}>
                {activeIncident.title}
              </div>
              <div style={{ fontSize: '0.74rem', color: '#BAC8BE' }}>
                {activeIncident.location}, {activeIncident.stateName}
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: '0.70rem',
              fontWeight: 800,
              padding: '3px 8px',
              borderRadius: '999px',
              background: 'rgba(239, 68, 68, 0.25)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
              color: '#EF4444',
              textTransform: 'uppercase'
            }}
          >
            {activeIncident.severity}
          </div>
        </div>
      </div>

      {/* Operational Telemetry Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
        {/* Location */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ color: '#D6FB00', marginTop: '2px' }}>
            <MapPin size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
              Location
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#F7F8F2' }}>
              {activeIncident.location}
            </div>
          </div>
        </div>

        {/* Affected Population */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ color: '#D6FB00', marginTop: '2px' }}>
            <Users size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
              Affected Population
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#D6FB00' }}>
              {activeIncident.affectedPopulation}
            </div>
          </div>
        </div>

        {/* Impact */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ color: '#D6FB00', marginTop: '2px' }}>
            <Zap size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
              Impact
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#F59E0B' }}>
              {activeIncident.impact}
            </div>
          </div>
        </div>

        {/* Resources Deployed */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ color: '#D6FB00', marginTop: '2px' }}>
            <LifeBuoy size={16} />
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', color: '#BAC8BE', fontWeight: 600 }}>
              Resources Deployed
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#F7F8F2' }}>
              {activeIncident.resourcesDeployed}
            </div>
          </div>
        </div>
      </div>

      {/* State Focused Advisory if state is selected */}
      {stateData && (
        <div
          style={{
            background: 'rgba(8, 43, 41, 0.70)',
            border: '1px solid rgba(214, 251, 0, 0.25)',
            borderRadius: '10px',
            padding: '10px',
            marginBottom: '14px',
            fontSize: '0.74rem'
          }}
        >
          <div style={{ fontWeight: 800, color: '#D6FB00', marginBottom: '3px' }}>
            {stateData.name} Regional Advisory
          </div>
          <div style={{ color: '#EAF1E8' }}>{stateData.description}</div>
          <div style={{ color: '#D6FB00', fontWeight: 700, marginTop: '4px' }}>
            Passability: {stateData.roadPassability} • Gauge: {stateData.riverSurge}
          </div>
        </div>
      )}

      {/* Action Button: View Full Report */}
      <button
        onClick={() => onViewReport && onViewReport(activeIncident)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '10px 16px',
          borderRadius: '10px',
          background: '#287A45',
          border: 'none',
          color: '#FFFFFF',
          fontSize: '0.86rem',
          fontWeight: 800,
          cursor: 'pointer',
          boxShadow: '0 4px 18px rgba(40, 122, 69, 0.45)',
          transition: 'all 0.2s ease'
        }}
        className="hover:brightness-110 active:scale-95"
      >
        <span>View Full Report</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );
};
