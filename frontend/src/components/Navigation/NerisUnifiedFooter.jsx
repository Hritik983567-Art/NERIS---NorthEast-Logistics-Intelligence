import React from 'react';
import { useApp } from '../../context/AppContext';

/**
 * NerisUnifiedFooter — Minimal, Clean & Professional Footer for NERIS
 * 
 * Composition:
 * - Left: Original NERIS Mountain Triad Logo + NERIS Wordmark
 * - Right: Essential Navigation (Home, Operations Centre, About, GIS Map)
 * - Divider line
 * - Bottom: © 2026 NERIS. All rights reserved.
 */
export const NerisUnifiedFooter = () => {
  const { setActiveTab, isAuthenticated, setInOperationsCentre } = useApp();

  const handleNavClick = (tabId) => {
    if (tabId === 'operations' || tabId === 'command' || tabId === 'login') {
      if (isAuthenticated) {
        setInOperationsCentre(true);
        setActiveTab('home');
      } else {
        setInOperationsCentre(false);
        setActiveTab('login');
      }
    } else {
      setInOperationsCentre(false);
      setActiveTab(tabId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'operations', label: 'Operations Centre' },
    { id: 'about', label: 'About' },
    { id: 'map', label: 'GIS Map' }
  ];

  return (
    <footer
      style={{
        position: 'relative',
        width: '100%',
        background: '#021619',
        borderTop: '1px solid rgba(236, 255, 182, 0.12)',
        padding: '32px 24px 28px',
        boxSizing: 'border-box',
        zIndex: 20
      }}
      className="neris-unified-footer"
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '22px'
        }}
      >
        {/* Main Row: Logo on Left, Navigation on Right */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px'
          }}
        >
          {/* Left: Original NERIS Mountain Triad Logo & Wordmark */}
          <div
            onClick={() => handleNavClick('home')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              userSelect: 'none'
            }}
            title="NERIS Home"
          >
            <svg width="34" height="20" viewBox="0 0 68 38" fill="none">
              <polygon
                points="12,36 24,14 36,36"
                stroke="var(--color-electric-lime, #D6FB00)"
                strokeWidth="3.2"
                fill="none"
                strokeLinejoin="round"
              />
              <polygon points="24,14 20,22 28,22" fill="var(--color-soft-lime, #ECFFB6)" />
              <polygon
                points="22,36 38,4 54,36"
                stroke="var(--color-electric-lime, #D6FB00)"
                strokeWidth="3.6"
                fill="none"
                strokeLinejoin="round"
              />
              <polygon points="38,4 32,16 44,16" fill="var(--color-soft-lime, #ECFFB6)" />
              <polygon
                points="40,36 52,18 64,36"
                stroke="var(--color-electric-lime, #D6FB00)"
                strokeWidth="3.2"
                fill="none"
                strokeLinejoin="round"
              />
              <polygon points="52,18 48,24 56,24" fill="var(--color-soft-lime, #ECFFB6)" />
            </svg>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.2rem',
                fontWeight: 800,
                letterSpacing: '0.12em',
                color: '#FFFFFF'
              }}
            >
              NERIS
            </span>
          </div>

          {/* Right: Essential Clean Navigation */}
          <nav
            aria-label="Footer Navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '28px'
            }}
          >
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.86rem',
                  fontWeight: 500,
                  color: 'rgba(236, 255, 182, 0.72)',
                  cursor: 'pointer',
                  transition: 'color 0.15s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#D6FB00')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(236, 255, 182, 0.72)')}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div
          style={{
            width: '100%',
            height: '1px',
            background: 'rgba(236, 255, 182, 0.08)'
          }}
        />

        {/* Bottom Line: Copyright Only */}
        <div>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.78rem',
              color: 'rgba(236, 255, 182, 0.45)',
              letterSpacing: '0.01em'
            }}
          >
            © 2026 NERIS. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
