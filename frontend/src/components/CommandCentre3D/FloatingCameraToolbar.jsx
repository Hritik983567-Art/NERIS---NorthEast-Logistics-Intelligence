import React, { useState, useEffect } from 'react';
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

export const FloatingCameraToolbar = ({ onCameraAction, isRightPanelOpen = true }) => {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const trigger = (type) => {
    if (onCameraAction) onCameraAction({ type });
  };

  const buttons = [
    { type: 'RESET_NORTH', title: 'Align to True North', icon: null, label: 'N' },
    { type: 'ZOOM_IN', title: 'Zoom In (+)', icon: Plus },
    { type: 'ZOOM_OUT', title: 'Zoom Out (-)', icon: Minus },
    { type: 'TOGGLE_ROTATE', title: 'Toggle Continuous 360° Orbit', icon: RotateCw },
    { type: 'TILT', title: 'Adjust 3D Tilt Angle', icon: Box },
    { type: 'RESET_REGIONAL', title: 'Reset to Seven Sisters Overview', icon: Crosshair }
  ];

  const isBelow1200 = windowWidth < 1200;

  // Position calculation to eliminate collision below 1200px
  let containerStyle = {
    position: 'absolute',
    zIndex: 45,
    display: 'flex',
    gap: '8px',
    padding: '6px',
    background: 'rgba(4, 24, 27, 0.90)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(214, 251, 0, 0.22)',
    borderRadius: '999px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.65), 0 0 1px rgba(214, 251, 0, 0.35)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  };

  if (isBelow1200 && isRightPanelOpen) {
    // When viewport is below 1200px and right panel is open, dock horizontally above bottom dock on the left
    containerStyle = {
      ...containerStyle,
      flexDirection: 'row',
      bottom: '96px',
      left: '20px',
      transform: 'none'
    };
  } else {
    // Default vertical toolbar docked on the right
    containerStyle = {
      ...containerStyle,
      flexDirection: 'column',
      top: '50%',
      right: isRightPanelOpen ? '356px' : '20px',
      transform: 'translateY(-50%)'
    };
  }

  return (
    <aside
      style={containerStyle}
      className="neris-camera-toolbar hidden sm:flex"
      aria-label="3D Map Camera Controls"
    >
      {buttons.map((btn) => {
        const Icon = btn.icon;
        return (
          <button
            key={btn.type}
            onClick={() => trigger(btn.type)}
            title={btn.title}
            aria-label={btn.title}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(214, 251, 0, 0.18)',
              color: '#F7F8F2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '0.86rem',
              fontWeight: 800,
              transition: 'all 0.18s ease'
            }}
            className="hover:bg-lime-400/20 hover:text-lime-300 hover:border-lime-400/40 active:scale-95"
          >
            {Icon ? <Icon size={16} /> : <span>{btn.label}</span>}
          </button>
        );
      })}
    </aside>
  );
};
