import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Menu, X, User, LogOut, ArrowRight } from 'lucide-react';

/**
 * IllustratedNavbar — Minimal Fixed Navigation for NERIS Illustrated Experience
 * Inspired by reference video (Notosan header):
 * - Left: NERIS Logo + Wordmark
 * - Center: Minimal navigation links (Home, Intelligence, Map, Resources, About)
 * - Right: Outlined/Pill action button (Login / Profile)
 */
export const IllustratedNavbar = () => {
  const {
    activeTab,
    setActiveTab,
    user,
    isAuthenticated,
    logout
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'alerts', label: 'Intelligence' },
    { id: 'map', label: 'Map' },
    { id: 'fleet', label: 'Resources' },
    { id: 'about', label: 'About' }
  ];

  const handleNavClick = (id) => {
    if (id === 'home') {
      setActiveTab('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'about') {
      const el = document.getElementById('section-seven-sisters') || document.getElementById('section-regional-threat');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveTab(id);
    }
    setMobileMenuOpen(false);
  };

  const handleLoginClick = () => {
    if (!isAuthenticated) {
      setActiveTab('login');
    } else {
      setProfileDropdownOpen(!profileDropdownOpen);
    }
  };

  return (
    <nav
      className="neris-illustrated-navbar"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 60,
        padding: '24px clamp(20px, 4vw, 48px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pointerEvents: 'auto',
        boxSizing: 'border-box'
      }}
    >
      {/* LEFT: Authentic NERIS Mountain Triad Logo + Brand */}
      <div
        onClick={() => handleNavClick('home')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          userSelect: 'none'
        }}
        title="NERIS — Northeast Regional Emergency Transit System"
      >
        <svg width="32" height="20" viewBox="0 0 68 38" fill="none">
          <polygon points="12,36 24,14 36,36" stroke="#D6FB00" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
          <polygon points="24,14 20,22 28,22" fill="#ECFFB6" />
          <polygon points="22,36 38,4 54,36" stroke="#D6FB00" strokeWidth="3.2" fill="none" strokeLinejoin="round" />
          <polygon points="38,4 32,16 44,16" fill="#ECFFB6" />
          <polygon points="40,36 52,18 64,36" stroke="#D6FB00" strokeWidth="2.8" fill="none" strokeLinejoin="round" />
          <polygon points="52,18 48,24 56,24" fill="#ECFFB6" />
        </svg>

        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.35rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: '#FFFFFF',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.7)'
          }}
        >
          NERIS
        </span>
      </div>

      {/* CENTER: Clean Navigation Links (Desktop) */}
      <div
        className="neris-desktop-nav-links"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px'
        }}
      >
        {navLinks.map((item) => {
          const isHome = item.id === 'home';
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '6px 0',
                position: 'relative',
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.90rem',
                fontWeight: isHome ? 700 : 500,
                color: isHome ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                userSelect: 'none'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
              onMouseLeave={(e) => (e.currentTarget.style.color = isHome ? '#FFFFFF' : 'rgba(255, 255, 255, 0.75)')}
            >
              {item.label}
              {isHome && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-2px',
                    left: 0,
                    width: '100%',
                    height: '2px',
                    background: 'var(--color-electric-lime, #D6FB00)',
                    borderRadius: '2px'
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* RIGHT: Minimal Outlined Action Button (Matching reference "Register" button) */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={handleLoginClick}
          style={{
            padding: '7px 20px',
            borderRadius: '6px',
            border: '1.5px solid rgba(255, 255, 255, 0.45)',
            background: 'rgba(18, 14, 38, 0.40)',
            backdropFilter: 'blur(8px)',
            color: '#FFFFFF',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(214, 251, 0, 0.8)';
            e.currentTarget.style.background = 'rgba(214, 251, 0, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
            e.currentTarget.style.background = 'rgba(18, 14, 38, 0.40)';
          }}
        >
          <User size={15} />
          <span>{isAuthenticated ? (user?.name || 'Responder') : 'Command Login'}</span>
        </button>

        {/* User Profile Popover */}
        {isAuthenticated && profileDropdownOpen && (
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              right: 0,
              width: '200px',
              background: 'rgba(18, 14, 38, 0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(214, 251, 0, 0.35)',
              borderRadius: '10px',
              padding: '12px',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.85)',
              zIndex: 70
            }}
          >
            <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 700, color: '#ECFFB6' }}>{user?.name}</p>
            <p style={{ margin: '2px 0 10px 0', fontSize: '0.70rem', color: 'rgba(255, 255, 255, 0.6)' }}>{user?.role || 'Responder'}</p>
            <button
              onClick={() => {
                logout();
                setProfileDropdownOpen(false);
              }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 10px',
                background: 'rgba(239, 68, 68, 0.2)',
                border: 'none',
                borderRadius: '6px',
                color: '#EF4444',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <LogOut size={13} />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
