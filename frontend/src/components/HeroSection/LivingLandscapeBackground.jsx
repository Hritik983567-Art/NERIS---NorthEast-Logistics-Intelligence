import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * LivingLandscapeBackground — Master Living Mountain Environment of Northeast India
 * 
 * Living Environmental Features:
 * 1. Realistic Bird Ecosystem:
 *    - Distant flocks (high-altitude V-formation & valley crossing with atmospheric haze fade).
 *    - Medium-distance ridge crossers & gliders with alternating flapping and banking.
 *    - Foreground swifts occasionally soaring across the upper sky.
 *    - Perched birds resting on foreground pine branches and rocky spurs with natural head turns
 *      and wing posture adjustments.
 * 2. Multi-Layer Atmospheric Dynamics:
 *    - Dual-frequency mountain wind with branch sway and foliage highlight shimmer.
 *    - Stratified cloud drift across distances.
 *    - Volumetric valley mist rising and dissolving through riverbed channels.
 *    - Alpine snow ridge detailing and high-altitude spindrift powder particles.
 *    - Subtle riverbed water glints and natural sunlight illumination variations.
 * 3. Controlled Natural Event System (Micro-Interactions):
 *    - Randomly timed events (flock arrivals, perched bird twitches, gentle wind gusts, mist shifts).
 * 4. Scroll Parallax:
 *    - Coordinated camera descent into the landscape on scroll.
 */
export const LivingLandscapeBackground = ({ scrollProgressRef, canvasOnly = false }) => {
  const containerRef = useRef(null);
  const backdropRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);

  useEffect(() => {
    // -------------------------------------------------------------------------
    // 0. Scroll Parallax Coordination with GSAP ScrollTrigger
    // -------------------------------------------------------------------------
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scrollCtx = null;
    if (!prefersReducedMotion && backdropRef.current) {
      scrollCtx = gsap.context(() => {
        gsap.to(backdropRef.current, {
          yPercent: 7,
          scale: 1.03,
          ease: 'none',
          scrollTrigger: {
            trigger: '#section-cinematic-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5
          }
        });
      }, containerRef);
    }

    // -------------------------------------------------------------------------
    // Canvas Setup & Sizing
    // -------------------------------------------------------------------------
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // =========================================================================
    // 1. Bird Ecosystem Data Models
    // =========================================================================

    // A. High-altitude distant V-formation flock
    const distantFlock = [
      { x: -40, y: height * 0.090, vx: 0.55, vy: -0.012, size: 1.4, phase: 0.0, flapSpeed: 6.2 },
      { x: -65, y: height * 0.100, vx: 0.55, vy: -0.012, size: 1.35, phase: 0.4, flapSpeed: 6.2 },
      { x: -90, y: height * 0.112, vx: 0.55, vy: -0.012, size: 1.3, phase: 0.8, flapSpeed: 6.2 },
      { x: -115, y: height * 0.125, vx: 0.55, vy: -0.012, size: 1.25, phase: 1.2, flapSpeed: 6.2 },
      { x: -70, y: height * 0.082, vx: 0.55, vy: -0.012, size: 1.35, phase: 0.3, flapSpeed: 6.2 },
      { x: -98, y: height * 0.076, vx: 0.55, vy: -0.012, size: 1.3, phase: 0.7, flapSpeed: 6.2 }
    ];

    // B. Valley-crossing flock (travels through lower mountain gap, fades in haze)
    const valleyFlock = [
      { x: width * 0.15, y: height * 0.39, vx: 0.62, vy: 0.01, size: 1.6, phase: 1.0, flapSpeed: 6.8 },
      { x: width * 0.11, y: height * 0.40, vx: 0.62, vy: 0.01, size: 1.5, phase: 1.4, flapSpeed: 6.8 },
      { x: width * 0.07, y: height * 0.41, vx: 0.62, vy: 0.01, size: 1.45, phase: 1.8, flapSpeed: 6.8 },
      { x: width * 0.19, y: height * 0.395, vx: 0.62, vy: 0.01, size: 1.55, phase: 0.6, flapSpeed: 6.8 }
    ];

    // C. Mid-altitude solitary & paired ridge crossers
    const midBirds = [
      { x: width * 0.28, y: height * 0.16, vx: 0.92, vy: -0.02, size: 2.9, phase: 1.8, flapSpeed: 7.8, glideTime: 0 },
      { x: width * 0.48, y: height * 0.19, vx: 1.05, vy: 0.015, size: 3.2, phase: 2.9, flapSpeed: 7.4, glideTime: 0 },
      { x: width * 0.12, y: height * 0.23, vx: 0.86, vy: -0.025, size: 2.7, phase: 4.2, flapSpeed: 8.2, glideTime: 0 },
      { x: width * 0.72, y: height * 0.15, vx: 1.10, vy: 0.02, size: 3.1, phase: 0.6, flapSpeed: 7.6, glideTime: 0 },
      { x: width * 0.84, y: height * 0.21, vx: 0.88, vy: -0.01, size: 2.8, phase: 3.1, flapSpeed: 8.0, glideTime: 0 },
      { x: width * 0.62, y: height * 0.27, vx: 0.98, vy: 0.01, size: 3.0, phase: 5.1, flapSpeed: 7.5, glideTime: 0 }
    ];

    // D. Foreground birds (occasional larger swifts soaring nearer to camera)
    const foregroundBirds = [
      { x: -80, y: height * 0.24, vx: 1.35, vy: 0.02, size: 4.6, phase: 1.4, flapSpeed: 6.8, active: true },
      { x: -320, y: height * 0.29, vx: 1.42, vy: -0.015, size: 5.0, phase: 3.8, flapSpeed: 6.6, active: true }
    ];

    // E. Perched birds resting on pine branches and rocky ridges
    // Each has individual resting posture, head direction (-1: left, 1: right), and wing-adjust timer
    const perchedBirds = [
      {
        relX: 0.050, // On left foreground pine branch tip
        relY: 0.435,
        scale: 3.2,
        facing: 1, // Facing right (towards valley)
        headTurnTime: 4.0,
        wingFlutterTime: 12.0,
        isFluttering: false,
        flutterProgress: 0
      },
      {
        relX: 0.086, // On lower left pine branch
        relY: 0.538,
        scale: 3.0,
        facing: -1, // Facing left
        headTurnTime: 6.5,
        wingFlutterTime: 16.0,
        isFluttering: false,
        flutterProgress: 0
      },
      {
        relX: 0.902, // On right-side pine canopy top
        relY: 0.722,
        scale: 3.4,
        facing: -1, // Facing left (towards valley)
        headTurnTime: 5.0,
        wingFlutterTime: 14.0,
        isFluttering: false,
        flutterProgress: 0
      },
      {
        relX: 0.738, // On distant rocky spur
        relY: 0.488,
        scale: 2.4,
        facing: 1,
        headTurnTime: 8.0,
        wingFlutterTime: 20.0,
        isFluttering: false,
        flutterProgress: 0
      }
    ];

    // =========================================================================
    // 2. Layered Mist, Clouds & Atmospheric Particles
    // =========================================================================

    // Stratified valley mist and ridge cloud belts
    const mistWisps = [
      // Low valley floor (riverbed basin)
      { x: width * 0.16, y: height * 0.63, vx: 0.08, radiusX: 300, radiusY: 90, baseOpacity: 0.16, phase: 0 },
      { x: width * 0.48, y: height * 0.66, vx: 0.06, radiusX: 360, radiusY: 105, baseOpacity: 0.19, phase: 1.4 },
      { x: width * 0.80, y: height * 0.69, vx: 0.09, radiusX: 310, radiusY: 95, baseOpacity: 0.15, phase: 2.8 },
      { x: width * 0.30, y: height * 0.59, vx: 0.07, radiusX: 320, radiusY: 85, baseOpacity: 0.14, phase: 4.0 },

      // Mid-mountain slope passes
      { x: width * 0.20, y: height * 0.44, vx: 0.05, radiusX: 270, radiusY: 65, baseOpacity: 0.12, phase: 2.0 },
      { x: width * 0.66, y: height * 0.45, vx: 0.045, radiusX: 330, radiusY: 72, baseOpacity: 0.13, phase: 4.5 },
      { x: width * 0.44, y: height * 0.38, vx: 0.035, radiusX: 250, radiusY: 58, baseOpacity: 0.10, phase: 5.8 }
    ];

    // High ridge spindrift snow powder particles
    const spindriftParticles = [];
    for (let i = 0; i < 16; i++) {
      spindriftParticles.push({
        x: width * 0.36 + Math.random() * (width * 0.32),
        y: height * 0.42 + Math.random() * (height * 0.07),
        vx: 0.25 + Math.random() * 0.35,
        vy: 0.05 + Math.random() * 0.12,
        size: 0.6 + Math.random() * 0.9,
        alpha: 0.2 + Math.random() * 0.35,
        life: Math.random() * 6.0,
        maxLife: 4.0 + Math.random() * 4.0
      });
    }

    // Drifting mountain breeze particles (pine pollen/vapor)
    const breezeParticles = [];
    for (let i = 0; i < 20; i++) {
      breezeParticles.push({
        x: Math.random() * width,
        y: height * 0.40 + Math.random() * (height * 0.55),
        vx: 0.38 + Math.random() * 0.45,
        vy: -0.04 + Math.random() * 0.10,
        size: 0.7 + Math.random() * 1.3,
        alpha: 0.12 + Math.random() * 0.26,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Riverbed water glint points (intermittent reflections along the valley river)
    const riverGlints = [
      { x: 0.47, y: 0.69, size: 1.8, phase: 0.0 },
      { x: 0.49, y: 0.705, size: 2.2, phase: 1.8 },
      { x: 0.51, y: 0.72, size: 2.0, phase: 3.4 },
      { x: 0.53, y: 0.735, size: 2.4, phase: 4.8 },
      { x: 0.55, y: 0.75, size: 1.9, phase: 2.1 }
    ];

    // =========================================================================
    // 3. Controlled Natural Event State Machine
    // =========================================================================
    let nextEventTimer = 7.0; // Seconds until first random event
    let activeGust = { active: false, elapsed: 0, maxDuration: 4.5, strength: 0 };
    let mistDensityBoost = 0;

    let startTime = performance.now();
    let lastTime = startTime;

    // -------------------------------------------------------------------------
    // Main Animation Render Loop
    // -------------------------------------------------------------------------
    const render = (now) => {
      animFrameRef.current = requestAnimationFrame(render);
      const delta = Math.min((now - lastTime) * 0.001, 0.1);
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;
      const scrollP = scrollProgressRef?.current ?? 0;

      ctx.clearRect(0, 0, width, height);

      // --- 3.1 Process Natural Random Events ---
      nextEventTimer -= delta;
      if (nextEventTimer <= 0) {
        // Schedule next event with varied non-fixed interval (8 - 15 seconds)
        nextEventTimer = 8.0 + Math.random() * 7.0;

        const eventType = Math.floor(Math.random() * 5);
        if (eventType === 0) {
          // Event: Mild wind gust
          activeGust = { active: true, elapsed: 0, maxDuration: 4.2, strength: 1.4 };
        } else if (eventType === 1) {
          // Event: Perched bird wing adjust
          const p = perchedBirds[Math.floor(Math.random() * perchedBirds.length)];
          p.isFluttering = true;
          p.flutterProgress = 0;
        } else if (eventType === 2) {
          // Event: Perched bird head turn
          const p = perchedBirds[Math.floor(Math.random() * perchedBirds.length)];
          p.facing *= -1;
        } else if (eventType === 3) {
          // Event: Valley mist density gentle wave
          mistDensityBoost = 0.06;
        }
      }

      // Smooth decay of gust & mist boost
      let gustSway = 0;
      if (activeGust.active) {
        activeGust.elapsed += delta;
        const p = activeGust.elapsed / activeGust.maxDuration;
        if (p >= 1.0) {
          activeGust.active = false;
        } else {
          // Damped harmonic oscillation curve
          gustSway = Math.sin(p * Math.PI * 2.5) * (1 - p) * activeGust.strength;
        }
      }
      if (mistDensityBoost > 0) {
        mistDensityBoost = Math.max(0, mistDensityBoost - delta * 0.015);
      }

      // --- 3.2 Wind Dynamics Calculation ---
      const windCycle = Math.sin(elapsed * 0.48) * 0.7 + Math.sin(elapsed * 1.05) * 0.3 + gustSway * 0.5;

      // =======================================================================
      // A. Distant Mountain Peaks: Natural Snow Crests & Spindrift
      // =======================================================================
      ctx.save();
      const peakStartX = width * 0.28;
      const peakEndX = width * 0.74;
      const peakBaseY = height * 0.48;

      // Natural mountain snow contours
      const snowGrad = ctx.createLinearGradient(peakStartX, peakBaseY - 65, peakStartX, peakBaseY + 25);
      snowGrad.addColorStop(0, 'rgba(242, 248, 255, 0.17)');
      snowGrad.addColorStop(0.35, 'rgba(215, 235, 248, 0.11)');
      snowGrad.addColorStop(1, 'rgba(180, 215, 230, 0)');

      ctx.fillStyle = snowGrad;
      ctx.beginPath();
      ctx.moveTo(peakStartX, peakBaseY);
      ctx.quadraticCurveTo(width * 0.35, peakBaseY - 42, width * 0.40, peakBaseY - 30);
      ctx.quadraticCurveTo(width * 0.46, peakBaseY - 55, width * 0.52, peakBaseY - 38);
      ctx.quadraticCurveTo(width * 0.58, peakBaseY - 62, width * 0.63, peakBaseY - 35);
      ctx.quadraticCurveTo(width * 0.68, peakBaseY - 48, peakEndX, peakBaseY);
      ctx.lineTo(peakEndX, peakBaseY + 14);
      ctx.quadraticCurveTo(width * 0.50, peakBaseY + 22, peakStartX, peakBaseY + 14);
      ctx.closePath();
      ctx.fill();

      // Specular alpine crest shimmer
      const crestShimmer = Math.sin(elapsed * 0.65) * 0.04 + 0.11;
      ctx.strokeStyle = `rgba(255, 255, 255, ${crestShimmer})`;
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(width * 0.38, peakBaseY - 36);
      ctx.lineTo(width * 0.42, peakBaseY - 46);
      ctx.lineTo(width * 0.48, peakBaseY - 32);
      ctx.lineTo(width * 0.54, peakBaseY - 58);
      ctx.lineTo(width * 0.60, peakBaseY - 40);
      ctx.lineTo(width * 0.66, peakBaseY - 50);
      ctx.stroke();

      // Spindrift (delicate snow powder drifting off high ridges)
      spindriftParticles.forEach((sp) => {
        sp.x += sp.vx + windCycle * 0.15;
        sp.y += sp.vy;
        sp.life += delta;
        if (sp.life > sp.maxLife) {
          sp.life = 0;
          sp.x = width * 0.36 + Math.random() * (width * 0.32);
          sp.y = height * 0.42 + Math.random() * (height * 0.07);
        }
        const fade = Math.sin((sp.life / sp.maxLife) * Math.PI);
        ctx.fillStyle = `rgba(245, 252, 255, ${sp.alpha * fade})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // =======================================================================
      // B. Volumetric Valley Mist & Ridge Cloud Belts
      // =======================================================================
      ctx.save();
      mistWisps.forEach((m) => {
        m.x += m.vx;
        if (m.x - m.radiusX > width) m.x = -m.radiusX;

        const pulse = Math.sin(elapsed * 0.32 + m.phase) * 0.035;
        // Valley haze dissipates gracefully as the camera descends into the valley
        const currentOpacity = Math.max(0.02, (m.baseOpacity + pulse + mistDensityBoost) * (1 - scrollP * 0.72));

        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.scale(1.0, m.radiusY / m.radiusX);

        const mist = ctx.createRadialGradient(0, 0, 15, 0, 0, m.radiusX);
        mist.addColorStop(0, `rgba(215, 235, 240, ${currentOpacity})`);
        mist.addColorStop(0.45, `rgba(190, 220, 228, ${currentOpacity * 0.65})`);
        mist.addColorStop(0.85, `rgba(170, 205, 215, ${currentOpacity * 0.18})`);
        mist.addColorStop(1, 'rgba(170, 205, 215, 0)');

        ctx.fillStyle = mist;
        ctx.beginPath();
        ctx.arc(0, 0, m.radiusX, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      ctx.restore();

      // =======================================================================
      // C. Riverbed Water Shimmer & Specular Sun Glints (Gradual River Reveal)
      // =======================================================================
      ctx.save();
      // River clarity and sunlight glint intensity increases as valley opens up
      const riverClarity = 1.0 + scrollP * 1.6;
      riverGlints.forEach((rg) => {
        const glintX = width * rg.x;
        const glintY = height * rg.y;
        const glintAlpha = Math.max(0, Math.sin(elapsed * 1.8 + rg.phase) * (0.35 * riverClarity));

        if (glintAlpha > 0.04) {
          const grad = ctx.createRadialGradient(glintX, glintY, 0, glintX, glintY, rg.size * 3.8);
          grad.addColorStop(0, `rgba(240, 253, 255, ${Math.min(0.9, glintAlpha * 1.2)})`);
          grad.addColorStop(0.4, `rgba(200, 240, 250, ${glintAlpha * 0.6})`);
          grad.addColorStop(0.8, `rgba(160, 220, 235, ${glintAlpha * 0.2})`);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(glintX, glintY, rg.size * 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Natural sunlight specular illumination along the braided valley river course
      if (scrollP > 0.08 && scrollP < 0.65) {
        const riverCourseAlpha = Math.min(0.24, (scrollP - 0.08) * 0.35);
        const riverGlow = ctx.createRadialGradient(
          width * 0.52, height * 0.70, width * 0.02,
          width * 0.52, height * 0.70, width * 0.22
        );
        riverGlow.addColorStop(0, `rgba(195, 242, 252, ${riverCourseAlpha})`);
        riverGlow.addColorStop(0.5, `rgba(145, 215, 235, ${riverCourseAlpha * 0.5})`);
        riverGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = riverGlow;
        ctx.fillRect(width * 0.32, height * 0.58, width * 0.40, height * 0.25);
      }

      // Deep valley gorge atmospheric mist and subtle emergency 4x4 headlight illumination
      if (scrollP > 0.48) {
        const deepProgress = (scrollP - 0.48) / 0.52;
        // Atmospheric gorge mist drifting through the valley gap
        const gorgeMistX = width * (0.46 + Math.sin(elapsed * 0.14) * 0.04);
        const gorgeMistY = height * (0.60 + Math.cos(elapsed * 0.11) * 0.02);
        const gorgeMistGrad = ctx.createRadialGradient(
          gorgeMistX, gorgeMistY, 20,
          gorgeMistX, gorgeMistY, width * 0.30
        );
        const gorgeMistAlpha = Math.min(0.16, deepProgress * 0.20);
        gorgeMistGrad.addColorStop(0, `rgba(215, 238, 245, ${gorgeMistAlpha})`);
        gorgeMistGrad.addColorStop(0.5, `rgba(180, 215, 228, ${gorgeMistAlpha * 0.5})`);
        gorgeMistGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = gorgeMistGrad;
        ctx.fillRect(width * 0.22, height * 0.44, width * 0.52, height * 0.32);

        // Soft headlight illumination on the road ahead of the emergency vehicle (at ~x: 0.24w, y: 0.78h)
        if (scrollP > 0.65) {
          const beamAlpha = Math.min(0.24, (scrollP - 0.65) * 0.75);
          const carX = width * 0.242;
          const carY = height * 0.785;
          const beamGrad = ctx.createRadialGradient(carX, carY, 3, carX + width * 0.05, carY + height * 0.012, width * 0.07);
          beamGrad.addColorStop(0, `rgba(255, 250, 220, ${beamAlpha * 1.2})`);
          beamGrad.addColorStop(0.4, `rgba(240, 248, 210, ${beamAlpha * 0.5})`);
          beamGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = beamGrad;
          ctx.beginPath();
          ctx.moveTo(carX, carY - 2);
          ctx.lineTo(carX + width * 0.08, carY + height * 0.008);
          ctx.lineTo(carX + width * 0.065, carY + height * 0.035);
          ctx.lineTo(carX - 2, carY + 3);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();

      // =======================================================================
      // D. Wind Sway & Foliage Movement on Foreground Pines
      // =======================================================================
      ctx.save();
      const swayPx = windCycle * 2.4; // Very gentle displacement (1-2px)

      // Left pine canopy foliage overlay
      const leftPineX = width * 0.06;
      const leftPineY = height * 0.68;
      const leftWindGlow = ctx.createRadialGradient(
        leftPineX + swayPx, leftPineY, 20,
        leftPineX, leftPineY, width * 0.16
      );
      leftWindGlow.addColorStop(0, `rgba(45, 95, 65, ${0.05 + windCycle * 0.02})`);
      leftWindGlow.addColorStop(0.6, `rgba(25, 60, 42, ${0.03 + windCycle * 0.01})`);
      leftWindGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = leftWindGlow;
      ctx.fillRect(0, height * 0.36, width * 0.20, height * 0.64);

      // Right pine canopy foliage overlay
      const rightPineX = width * 0.88;
      const rightPineY = height * 0.78;
      const rightWindGlow = ctx.createRadialGradient(
        rightPineX - swayPx, rightPineY, 20,
        rightPineX, rightPineY, width * 0.15
      );
      rightWindGlow.addColorStop(0, `rgba(40, 88, 60, ${0.05 - windCycle * 0.02})`);
      rightWindGlow.addColorStop(0.6, `rgba(22, 54, 38, ${0.03 - windCycle * 0.01})`);
      rightWindGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = rightWindGlow;
      ctx.fillRect(width * 0.74, height * 0.58, width * 0.26, height * 0.42);

      // Drifting mountain breeze particles
      breezeParticles.forEach((p) => {
        p.x += p.vx + windCycle * 0.28;
        p.y += p.vy + Math.sin(elapsed * 0.8 + p.phase) * 0.16;

        if (p.x > width + 20) {
          p.x = -20;
          p.y = height * 0.40 + Math.random() * (height * 0.50);
        }

        ctx.fillStyle = `rgba(225, 245, 235, ${p.alpha * (0.8 + Math.sin(elapsed + p.phase) * 0.2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // =======================================================================
      // E. Perched Wildlife (Birds Resting on Pine Branches & Ridges)
      // =======================================================================
      ctx.save();
      perchedBirds.forEach((pb) => {
        const px = width * pb.relX + (pb.relX < 0.2 ? swayPx * 0.6 : -swayPx * 0.5);
        const py = height * pb.relY;

        // Periodic head turns
        pb.headTurnTime -= delta;
        if (pb.headTurnTime <= 0) {
          pb.facing *= -1;
          pb.headTurnTime = 4.0 + Math.random() * 5.5;
        }

        // Periodic wing flutter
        if (pb.isFluttering) {
          pb.flutterProgress += delta * 3.5;
          if (pb.flutterProgress >= 1.0) {
            pb.isFluttering = false;
            pb.flutterProgress = 0;
            pb.wingFlutterTime = 10.0 + Math.random() * 12.0;
          }
        } else {
          pb.wingFlutterTime -= delta;
          if (pb.wingFlutterTime <= 0) {
            pb.isFluttering = true;
            pb.flutterProgress = 0;
          }
        }

        const s = pb.scale;
        const flutterOffset = pb.isFluttering ? Math.sin(pb.flutterProgress * Math.PI * 4) * (s * 0.45) : 0;

        ctx.save();
        ctx.translate(px, py);
        ctx.scale(pb.facing, 1); // Flip horizontally according to facing direction

        // Dark silhouette matching the pine branches
        ctx.fillStyle = 'rgba(10, 32, 28, 0.94)';
        ctx.strokeStyle = 'rgba(10, 32, 28, 0.94)';
        ctx.lineWidth = 0.8;

        // 1. Bird Body (Egg/oval profile)
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 1.2, s * 0.8, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // 2. Tail feathers extending backwards
        ctx.beginPath();
        ctx.moveTo(-s * 0.9, s * 0.2);
        ctx.lineTo(-s * 2.2, s * 0.8);
        ctx.lineTo(-s * 0.8, s * 0.6);
        ctx.closePath();
        ctx.fill();

        // 3. Head & Beak
        const headX = s * 0.9;
        const headY = -s * 0.5;
        ctx.beginPath();
        ctx.arc(headX, headY, s * 0.55, 0, Math.PI * 2);
        ctx.fill();

        // Tiny sharp beak
        ctx.beginPath();
        ctx.moveTo(headX + s * 0.4, headY - s * 0.1);
        ctx.lineTo(headX + s * 1.1, headY + s * 0.05);
        ctx.lineTo(headX + s * 0.35, headY + s * 0.25);
        ctx.closePath();
        ctx.fill();

        // 4. Wings (Subtly flutter when active)
        if (pb.isFluttering && flutterOffset > 0) {
          ctx.beginPath();
          ctx.moveTo(-s * 0.4, -s * 0.3);
          ctx.lineTo(0, -s * 1.4 - flutterOffset);
          ctx.lineTo(s * 0.5, -s * 0.2);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      });
      ctx.restore();

      // =======================================================================
      // F. Realistic Flying Birds Simulation across Depths
      // =======================================================================
      ctx.save();

      // 1. High-altitude distant V-flock
      distantFlock.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy + Math.sin(elapsed * 1.2 + b.phase) * 0.12;

        if (b.x > width + 60) {
          b.x = -60;
          b.y = height * (0.07 + Math.random() * 0.08);
        }

        const flapCycle = Math.sin(elapsed * b.flapSpeed + b.phase);
        const wingSpan = b.size * 2.1;
        const wingH = b.size * (0.35 + flapCycle * 0.42);

        ctx.strokeStyle = 'rgba(16, 42, 48, 0.45)';
        ctx.lineWidth = 0.9;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(b.x - wingSpan, b.y - wingH);
        ctx.quadraticCurveTo(b.x - wingSpan * 0.4, b.y - wingH * 0.15, b.x, b.y);
        ctx.quadraticCurveTo(b.x + wingSpan * 0.4, b.y - wingH * 0.15, b.x + wingSpan, b.y - wingH);
        ctx.stroke();
      });

      // 2. Valley-crossing flock (fades in atmospheric haze)
      valleyFlock.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy + Math.sin(elapsed * 1.3 + b.phase) * 0.15;

        if (b.x > width + 50) {
          b.x = -50;
          b.y = height * (0.38 + Math.random() * 0.05);
        }

        // Fades into haze as it approaches eastern ranges (x > width * 0.65)
        const hazeProgress = Math.max(0, Math.min(1, (b.x - width * 0.55) / (width * 0.35)));
        const valleyAlpha = 0.50 * (1 - hazeProgress * 0.65);

        const flapCycle = Math.sin(elapsed * b.flapSpeed + b.phase);
        const wingSpan = b.size * 2.2;
        const wingH = b.size * (0.35 + flapCycle * 0.45);

        ctx.strokeStyle = `rgba(18, 45, 52, ${valleyAlpha})`;
        ctx.lineWidth = 1.0;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(b.x - wingSpan, b.y - wingH);
        ctx.quadraticCurveTo(b.x - wingSpan * 0.4, b.y - wingH * 0.2, b.x, b.y);
        ctx.quadraticCurveTo(b.x + wingSpan * 0.4, b.y - wingH * 0.2, b.x + wingSpan, b.y - wingH);
        ctx.stroke();
      });

      // 3. Mid-altitude solitary & paired swifts
      midBirds.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy + Math.sin(elapsed * 1.4 + b.phase) * 0.20;

        if (b.x > width + 70) {
          b.x = -70;
          b.y = height * (0.12 + Math.random() * 0.18);
        }

        // Alternating flap and smooth gliding
        const isGliding = Math.sin(elapsed * 0.45 + b.phase) > 0.42;
        const flapCycle = isGliding ? 0.06 : Math.sin(elapsed * b.flapSpeed + b.phase);

        const wingSpan = b.size * 2.2;
        const wingH = b.size * (0.38 + flapCycle * 0.46);

        ctx.strokeStyle = 'rgba(12, 36, 42, 0.65)';
        ctx.lineWidth = 1.15;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(b.x - wingSpan, b.y - wingH);
        ctx.quadraticCurveTo(b.x - wingSpan * 0.4, b.y - wingH * 0.2, b.x, b.y);
        ctx.quadraticCurveTo(b.x + wingSpan * 0.4, b.y - wingH * 0.2, b.x + wingSpan, b.y - wingH);
        ctx.stroke();
      });

      // 4. Foreground swifts (occasional soaring birds)
      foregroundBirds.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy + Math.sin(elapsed * 1.1 + b.phase) * 0.25;

        if (b.x > width + 100) {
          b.x = -120 - Math.random() * 200;
          b.y = height * (0.22 + Math.random() * 0.12);
        }

        const isGliding = Math.sin(elapsed * 0.35 + b.phase) > 0.35;
        const flapCycle = isGliding ? 0.05 : Math.sin(elapsed * b.flapSpeed + b.phase);

        const wingSpan = b.size * 2.3;
        const wingH = b.size * (0.40 + flapCycle * 0.48);

        ctx.strokeStyle = 'rgba(8, 28, 32, 0.78)';
        ctx.lineWidth = 1.35;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(b.x - wingSpan, b.y - wingH);
        ctx.quadraticCurveTo(b.x - wingSpan * 0.4, b.y - wingH * 0.2, b.x, b.y);
        ctx.quadraticCurveTo(b.x + wingSpan * 0.4, b.y - wingH * 0.2, b.x + wingSpan, b.y - wingH);
        ctx.stroke();
      });

      ctx.restore();

      // =======================================================================
      // G. Subtle Natural Sunlight Variation (Atmospheric Illumination)
      // =======================================================================
      ctx.save();
      const sunX = width * 0.08;
      const sunY = height * 0.42;
      const sunBreathing = Math.sin(elapsed * 0.22) * 0.025; // Gentle 22s solar breath
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 15, sunX, sunY, width * 0.58);
      sunGlow.addColorStop(0, `rgba(255, 238, 185, ${0.13 + sunBreathing})`);
      sunGlow.addColorStop(0.35, `rgba(214, 251, 160, ${0.05 + sunBreathing * 0.5})`);
      sunGlow.addColorStop(0.70, 'rgba(2, 35, 40, 0.02)');
      sunGlow.addColorStop(1, 'transparent');

      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    };

    render(performance.now());

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
      if (scrollCtx) scrollCtx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="living-landscape-environment"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      {/* 1. Photorealistic Panoramic Mountain Backdrop of Northeast India */}
      {!canvasOnly && (
        <div
          ref={backdropRef}
          style={{
            position: 'absolute',
            inset: '-5%', // Extra margin for smooth GSAP parallax translation
            backgroundImage: `
              linear-gradient(180deg, rgba(2, 22, 25, 0.40) 0%, rgba(2, 22, 25, 0.08) 25%, transparent 55%, rgba(2, 22, 25, 0.35) 85%, rgba(2, 22, 25, 0.95) 100%),
              url('/images/neris_master_cinematic_landscape_1920.jpg')
            `,
            backgroundPosition: 'center 35%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(0.96) contrast(1.04)',
            transformOrigin: 'center center',
            willChange: 'transform'
          }}
        />
      )}

      {/* 2. Interactive Living River & Atmospheric Simulation Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};