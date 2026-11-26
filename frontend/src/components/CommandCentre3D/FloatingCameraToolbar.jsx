import React from 'react';
import {
  Compass,
  Plus,
  Minus,
  RotateCw,
  Maximize2,
  Crosshair,
  Box,
  Layers
} from 'lucide-react';

export const FloatingCameraToolbar = ({ onCameraAction }) => {
  const trigger = (type) => {
    if (onCameraAction) onCameraAction({ type });
  };

  const buttons = [
    { type: 'RESET_NORTH', title: 'Align to True North', icon: null, label: 'N' },
    { type: 'ZOOM_IN', title: 'Zoom In', icon: Plus },
    { type: 'ZOOM_OUT', title: 'Zoom Out', icon: Minus },
    { type: 'TOGGLE_ROTATE', title: 'Toggle Continuous 360° Orbit', icon: RotateCw },
    { type: 'TILT', title: 'Adjust 3D Tilt Angle', icon: Box },
    { type: 'RESET_REGIONAL', title: 'Reset to Seven Sisters Overview', icon: Crosshair }
  ];

  return (
    <aside
      style={{
        position: 'absolute',
        top: '50%',
        right: '360px', // Floating just to the left of the right panel, or configurable
        transform: 'translateY(-50%)',
        zIndex: 45,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '6px',
        background: 'rgba(10, 26, 20, 0.75)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: '999px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.6), 0 0 1px rgba(16, 185, 129, 0.3)'
      }}
      className="neris-camera-toolbar hidden md:flex"
      aria-label="3D Map Camera Controls"
    >
      {buttons.map((btn) => {
        const Icon = btn.icon;
        return (
          <button
            key={btn.type}
            onClick={() => trigger(btn.type)}
            title={btn.title}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '0.86rem',
              fontWeight: 800,
              transition: 'all 0.18s ease'
            }}
            className="hover:bg-white/20 hover:text-emerald-400"
          >
            {Icon ? <Icon size={16} /> : <span>{btn.label}</span>}
          </button>
        );
      })}
    </aside>
  );
};
