import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Menu, X, User, LogOut } from 'lucide-react';

/**
 * Top Navigation Bar for NERIS Homepage Hero
 * Restored with subtitle removed per user directive:
 * - Upper-left branding: ONLY NERIS Mountain Triad Logo + NERIS Wordmark (subtitle removed)
 * - Upper-right navigation: Home (active underline), Operations Centre, About, GIS Map, circular user icon
 */
export const NerisHeroTopNav = ({ onExploreClick }) => {
  const {
    activeTab,
    setActiveTab,
    user,
    isAuthenticated,
    logout,
    inOperationsCentre,
    setInOperationsCentre
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'operations', label: 'Operations Centre' },
    { id: 'about', label: 'About' },
    { id: 'map', label: 'GIS Map', badge: 'Live GIS' }
  ];

  const handleNavClick = (id) => {
    if (id === 'home') {
      setInOperationsCentre(false);
      setActiveTab('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (id === 'operations' || id === 'login' || id === 'command') {
      if (isAuthenticated) {
        setInOperationsCentre(true);
        setActiveTab('home');
      } else {
        setInOperationsCentre(false);
        setActiveTab('login');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setInOperationsCentre(false);
      setActiveTab(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleLoginClick = () => {
    if (!isAuthenticated) {
      setInOperationsCentre(false);
      setActiveTab('login');
    } else {
      setProfileDropdownOpen(!profileDropdownOpen);
    }
  };

  return (
    <nav
      className="neris-cinematic-topnav"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
        padding: '24px 36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pointerEvents: 'auto',
        background: 'linear-gradient(180deg, rgba(2, 22, 25, 0.70) 0%, rgba(2, 22, 25, 0.20) 65%, transparent 100%)',
        backdropFilter: 'blur(3px)'
      }}
    >
      {/* =========================================================================
          LEFT: Authentic NERIS Mountain Triad Logo + Wordmark ONLY (Subtitle Removed)
          ========================================================================= */}
      <div
        onClick={() => handleNavClick('home')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          userSelect: 'none'
        }}
        title="NERIS Homepage Hero"
      >
        {/* Authentic NERIS Mountain Triad SVG */}
        <svg
          width="42"
          height="26"
          viewBox="0 0 68 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: 'drop-shadow(0 0 10px rgba(214, 251, 0, 0.45))' }}
        >
          {/* Left Peak (Nagaland / Eastern Hills) */}
          <polygon
            points="12,36 24,14 36,36"
            stroke="var(--color-electric-lime, #D6FB00)"
            strokeWidth="3.2"
            fill="none"
            strokeLinejoin="round"
          />
          <polygon points="24,14 20,22 28,22" fill="var(--color-soft-lime, #ECFFB6)" />

          {/* Central Highest Peak (Kangchenjunga / Arunachal Himalaya) */}
          <polygon
            points="22,36 38,4 54,36"
            stroke="var(--color-electric-lime, #D6FB00)"
            strokeWidth="3.6"
            fill="none"
            strokeLinejoin="round"
          />
          <polygon points="38,4 32,16 44,16" fill="var(--color-soft-lime, #ECFFB6)" />

          {/* Right Peak (Meghalaya Plateau) */}
          <polygon
            points="40,36 52,18 64,36"
            stroke="var(--color-electric-lime, #D6FB00)"
            strokeWidth="3.2"
            fill="none"
            strokeLinejoin="round"
          />
          <polygon points="52,18 48,24 56,24" fill="var(--color-soft-lime, #ECFFB6)" />
        </svg>

        {/* Wordmark: NERIS */}
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.45rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: '#FFFFFF',
            textShadow: '0 0 20px rgba(214, 251, 0, 0.4)'
          }}
        >
          NERIS
        </span>
      </div>

      {/* =========================================================================
          RIGHT: Clean Navigation Links + Circular User Icon
          ========================================================================= */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        {/* Desktop Navigation Links */}
        <div
          className="neris-desktop-nav-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '28px'
          }}
        >
          {navLinks.map((item) => {
            const isActive = activeTab === item.id || (item.id === 'operations' && activeTab === 'login');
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
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#ECFFB6' : '#FFFFFF',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  userSelect: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-electric-lime, #D6FB00)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isActive ? '#ECFFB6' : '#FFFFFF';
                }}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 700,
                      padding: '1px 5px',
                      borderRadius: '4px',
                      background: 'rgba(214, 251, 0, 0.16)',
                      color: 'var(--color-electric-lime, #D6FB00)',
                      border: '1px solid rgba(214, 251, 0, 0.35)',
                      letterSpacing: '0.04em'
                    }}
                  >
                    {item.badge}
                  </span>
                )}
                {/* Active indicator underline */}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-2px',
                      left: 0,
                      width: '100%',
                      height: '2px',
                      background: 'var(--color-electric-lime, #D6FB00)',
                      borderRadius: '2px',
                      boxShadow: '0 0 8px rgba(214, 251, 0, 0.8)'
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Circular User Profile Icon Button */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={handleLoginClick}
            className="neris-user-icon-btn hover:scale-105"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'rgba(2, 22, 25, 0.80)',
              backdropFilter: 'blur(12px)',
              border: '1.5px solid rgba(214, 251, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-electric-lime, #D6FB00)',
              cursor: 'pointer',
              boxShadow: '0 0 16px rgba(0, 0, 0, 0.5), 0 0 10px rgba(214, 251, 0, 0.20)',
              transition: 'all 0.2s ease'
            }}
            title={isAuthenticated ? `${user?.name || 'Authorized Responder'} (Click for options)` : 'Login / User Profile'}
          >
            <User size={18} strokeWidth={2.4} />
          </button>

          {/* User Profile Popover when authenticated */}
          {isAuthenticated && profileDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 12px)',
                right: 0,
                width: '220px',
                background: 'rgba(2, 22, 25, 0.95)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(214, 251, 0, 0.35)',
                borderRadius: '12px',
                padding: '12px',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.85), 0 0 20px rgba(214, 251, 0, 0.15)',
                zIndex: 60
              }}
            >
              <div style={{ padding: '6px 8px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', marginBottom: '8px' }}>
                <p style={{ margin: 0, fontSize: '0.82rem', fontWeight: 700, color: '#ECFFB6' }}>{user?.name}</p>
                <p style={{ margin: 0, fontSize: '0.70rem', color: 'rgba(229, 245, 242, 0.6)' }}>{user?.role || 'Responder'}</p>
              </div>
              <button
                onClick={() => {
                  setInOperationsCentre(true);
                  setActiveTab('home');
                  setProfileDropdownOpen(false);
                }}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '6px',
                  background: 'rgba(214, 251, 0, 0.14)',
                  border: '1px solid rgba(214, 251, 0, 0.35)',
                  color: '#D6FB00',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  marginBottom: '6px',
                  textAlign: 'center'
                }}
              >
                Enter Operations Centre
              </button>
              <button
                onClick={() => {
                  logout();
                  setProfileDropdownOpen(false);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '8px',
                  background: 'rgba(255, 68, 68, 0.15)',
                  border: 'none',
                  borderRadius: '6px',
                  color: '#FF6B6B',
                  fontSize: '0.80rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="neris-mobile-menu-btn"
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            color: '#D6FB00',
            cursor: 'pointer',
            padding: '4px'
          }}
          title="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            background: 'rgba(2, 22, 25, 0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(214, 251, 0, 0.25)',
            padding: '20px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            zIndex: 60
          }}
        >
          {navLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                textAlign: 'left',
                padding: '10px 0',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.05rem',
                fontWeight: 600,
                color: activeTab === item.id ? '#D6FB00' : '#FFFFFF',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    padding: '1px 5px',
                    borderRadius: '4px',
                    background: 'rgba(214, 251, 0, 0.16)',
                    color: 'var(--color-electric-lime, #D6FB00)',
                    border: '1px solid rgba(214, 251, 0, 0.35)',
                    letterSpacing: '0.04em'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
          <button
            onClick={handleLoginClick}
            style={{
              marginTop: '8px',
              padding: '12px',
              borderRadius: '9999px',
              background: '#D6FB00',
              color: '#021619',
              fontWeight: 800,
              fontSize: '0.95rem',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>{isAuthenticated ? (user?.name || 'Commander') : 'Login'}</span>
          </button>
        </div>
      )}
    </nav>
  );
};
