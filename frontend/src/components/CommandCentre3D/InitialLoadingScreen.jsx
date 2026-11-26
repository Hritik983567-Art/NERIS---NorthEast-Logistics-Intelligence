import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Database, Radio, Globe } from 'lucide-react';

export const InitialLoadingScreen = ({ onLoaded }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  const steps = [
    { title: 'NERIS Geospatial Core', desc: 'Initializing Northeast India GIS Projection Matrix...' },
    { title: 'Seven Sisters Boundaries', desc: 'Compiling GeoJSON Polygons (Assam, Arunachal, Meghalaya, Manipur, Mizoram, Nagaland, Tripura)...' },
    { title: 'Digital Elevation Engine', desc: 'Synthesizing Himalayan Relief & Brahmaputra Basin Terrain...' },
    { title: 'Emergency Feeds', desc: 'Verifying AWS Serverless Telemetry & Operational Corridors...' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setTimeout(() => {
            setFadingOut(true);
            setTimeout(() => {
              if (onLoaded) onLoaded();
            }, 600);
          }, 400);
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(timer);
  }, [onLoaded, steps.length]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#06110c',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadingOut ? 0 : 1,
        transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: fadingOut ? 'none' : 'auto'
      }}
    >
      {/* Ambient background glow */}
      <div
        style={{
          position: 'absolute',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: '460px',
          padding: '24px',
          textAlign: 'center'
        }}
      >
        {/* NERIS Emblem */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.15))',
            border: '1.5px solid rgba(52, 211, 153, 0.6)',
            boxShadow: '0 0 24px rgba(16, 185, 129, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#75E5D2',
            marginBottom: '18px'
          }}
        >
          <Radio size={30} className="animate-pulse" />
        </div>

        <h1
          style={{
            fontSize: '1.9rem',
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: '#20C9BD',
            textShadow: '0 0 20px rgba(16, 185, 129, 0.7)',
            marginBottom: '4px'
          }}
        >
          NERIS
        </h1>

        <div
          style={{
            fontSize: '0.80rem',
            fontWeight: 600,
            color: 'rgba(255, 255, 255, 0.8)',
            letterSpacing: '0.04em',
            marginBottom: '28px'
          }}
        >
          3D Geospatial Emergency Command Centre
        </div>

        {/* Technical Loading Step Telemetry */}
        <div
          style={{
            width: '100%',
            background: 'rgba(10, 26, 20, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '12px',
            padding: '12px 16px',
            backdropFilter: 'blur(10px)',
            marginBottom: '16px'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '6px'
            }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#38BDF8' }}>
              {steps[stepIndex].title}
            </span>
            <span style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.5)' }}>
              Stage {stepIndex + 1} of {steps.length}
            </span>
          </div>

          <div
            style={{
              fontSize: '0.70rem',
              color: 'rgba(255, 255, 255, 0.7)',
              textAlign: 'left',
              fontFamily: 'monospace'
            }}
          >
            › {steps[stepIndex].desc}
          </div>
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: '4px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '999px',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${((stepIndex + 1) / steps.length) * 100}%`,
              background: 'linear-gradient(90deg, #20C9BD, #06B6D4)',
              transition: 'width 0.4s ease',
              boxShadow: '0 0 10px #20C9BD'
            }}
          />
        </div>
      </div>
    </div>
  );
};
