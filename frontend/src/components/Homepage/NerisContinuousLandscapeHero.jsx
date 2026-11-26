import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { LivingLandscapeBackground } from '../HeroSection/LivingLandscapeBackground';

gsap.registerPlugin(ScrollTrigger);

/**
 * NerisContinuousLandscapeHero — Consolidated Continuous Geographical Storytelling Experience
 * 
 * Narrative Progression (Single Continuous Pinned Timeline):
 * 1. Scene 1 — Opening Mountain Vista (p: 0.0 -> 0.18):
 *    - Approved Title: "THE NORTHEAST – EMERGENCY RESPONSE – INTELLIGENCE SYSTEM –" + circular scroll indicator.
 *    - Living mountain environment: distant V-flocks, solitary swifts, perched birds, wind sway, snow crest shimmer.
 * 2. Scene 1 — Camera Descent & Valley River Reveal (p: 0.18 -> 0.44):
 *    - Initial title moves upward and fades out.
 *    - Camera slowly travels forward and descends into the mountain valley.
 *    - Valley mist clears, braided riverbed catches specular sunlight glints.
 *    - Headline: "A REGION SHAPED BY TERRAIN"
 *    - Copy: "From high Himalayan ridges to broad river valleys and forested hills, the geography of Northeast India shapes how people connect, travel and respond. NERIS brings geographical context together to support a clearer understanding of regional emergency transit."
 * 3. Scene 2 — Deep Valley Gorge & Mountain Route Exploration (p: 0.28 -> 0.58):
 *    - Previous text fades out and glides upward.
 *    - Camera continues travelling deeper into the mountain valley gorge without sudden cuts or jumps.
 *    - Narrow, winding mountain road emerges along the left mountain contours.
 *    - Rushing river gorge flows with white water rapids beside the road.
 *    - Regional road bridge / river crossing spans the gorge in the middle distance.
 *    - Small emergency-response 4x4 vehicle travels along the asphalt corridor.
 *    - Headline: "WHEN TERRAIN SHAPES THE ROUTE"
 *    - Copy: "Across remote mountain corridors, river crossings and winding roads, geography can make emergency transit especially challenging. Understanding the terrain is essential to planning a connected response."
 * 4. Scene 3 — Unified Geographical Intelligence Reveal (p: 0.58 -> 0.96):
 *    - Camera travels forward into the wider geographical perspective.
 *    - The landscape reveals its intelligence:
 *      * Elevation contours on mountain ridges and slopes.
 *      * Hydrological vector trace in cyan/teal following the river rapids under the bridge.
 *      * Restrained lime-green centerline transport corridor along the winding mountain road and bridge.
 *      * Emergency response 4x4 vehicle with active roof lightbar on the asphalt road.
 *      * Majestic sunlight breaking through the clouds.
 *    - Left-aligned editorial typography emerges against the upper mountain slope:
 *      Headline: "GEOGRAPHY, CONNECTED."
 *      Copy: "NERIS brings terrain, route and emergency-response information into a shared geographical view, helping teams understand the region and coordinate with greater context."
 * 5. Lead directly into Footer (p: 0.96 -> 1.0):
 *    - Holds stable visual balance, smoothly unpins into the unified persistent footer.
 *    - Fully reversible on upward scroll.
 */
// =====================================================================
// Precise Geographical Vector Paths (Calibrated to 1920x1080 ViewBox)
// =====================================================================
const ROAD_PATH = 'M 414.8 1083.2 Q 429.7 1049.3 447.2 1017.9 Q 466.7 988.8 487.9 961.7 Q 510.5 936.3 533.9 912.4 Q 557.9 889.9 582.2 868.4 Q 606.4 847.9 630.3 828.2 Q 653.6 809.0 676.0 790.4 Q 697.4 772.1 717.6 754.0 Q 736.4 736.1 753.6 718.2 Q 769.2 700.4 783.0 682.5 Q 794.9 664.5 804.9 646.4 Q 812.9 628.2 818.9 610.0 Q 823.0 591.6 825.1 573.3 Q 825.3 555.0 823.7 536.7 Q 820.4 518.7 815.5 500.9 Q 809.0 483.6 801.3 466.7 Q 792.5 450.6 782.7 435.3 Q 772.2 420.9 761.2 407.8';

const RIVER_PATH = 'M 1580.0 317.3 Q 1532.8 321.7 1484.0 327.3 Q 1434.6 334.1 1385.2 342.1 Q 1336.5 351.5 1289.2 362.3 Q 1243.8 374.5 1200.7 388.1 Q 1160.6 403.2 1123.6 419.7 Q 1090.3 437.8 1060.8 457.2 Q 1035.4 478.1 1014.2 500.3 Q 997.4 523.9 984.9 548.8 Q 976.9 574.8 973.1 602.0 Q 973.6 630.2 978.0 659.3 Q 986.2 689.2 997.9 719.7 Q 1012.8 750.9 1030.3 782.4 Q 1050.1 814.1 1071.6 845.9 Q 1094.3 877.6 1117.4 909.0 Q 1140.4 939.9 1162.4 970.1 Q 1182.6 999.3 1200.3 1027.4 Q 1214.3 1054.0 1223.9 1078.9';

const RIVER2_PATH = 'M 1309.1 364.5 Q 1327.9 375.6 1349.1 389.3 Q 1372.3 405.4 1397.3 423.6 Q 1423.9 443.8 1451.9 465.7 Q 1481.1 489.1 1511.1 513.8 Q 1541.9 539.6 1573.1 566.3 Q 1604.5 593.5 1635.9 621.2 Q 1667.1 649.2 1697.9 677.0 Q 1727.9 704.7 1757.0 731.9 Q 1785.0 758.4 1811.5 784.1 Q 1836.5 808.6 1859.7 831.8 Q 1880.7 853.5 1899.5 873.4 Q 1915.8 891.4 1929.2 907.1';

const SLOPE_CONTOURS = [
  'M 0.0 65.0 Q 40.0 71.9 80.0 78.6 Q 120.0 84.8 160.0 90.3 Q 200.0 95.0 240.0 98.7 Q 280.0 101.4 320.0 103.1 Q 360.0 103.8 400.0 103.6 Q 440.0 102.8 480.0 101.4 Q 520.0 99.8 560.0 98.2 Q 600.0 96.7 640.0 95.8 L 680.0 95.5',
  'M 0.0 110.9 Q 40.0 119.5 80.0 127.4 Q 120.0 134.4 160.0 140.0 Q 200.0 144.1 240.0 146.6 Q 280.0 147.5 320.0 147.0 Q 360.0 145.1 400.0 142.4 Q 440.0 139.0 480.0 135.4 Q 520.0 132.0 560.0 129.3 Q 600.0 127.6 640.0 127.2 L 680.0 128.2',
  'M 0.0 159.3 Q 40.0 169.3 80.0 178.0 Q 120.0 184.8 160.0 189.4 Q 200.0 191.8 240.0 191.8 Q 280.0 189.7 320.0 185.9 Q 360.0 180.9 400.0 175.2 Q 440.0 169.6 480.0 164.6 Q 520.0 160.9 560.0 158.9 Q 600.0 159.1 640.0 161.6 L 680.0 166.3',
  'M 0.0 200.6 Q 40.0 207.3 80.0 212.8 Q 120.0 216.8 160.0 219.3 Q 200.0 220.1 240.0 219.5 Q 280.0 217.8 320.0 215.4 Q 360.0 212.7 400.0 210.1 Q 440.0 208.2 480.0 207.4 Q 520.0 208.0 560.0 210.1 Q 600.0 213.8 640.0 219.0 L 680.0 225.5',
  'M 0.0 250.2 Q 40.0 257.2 80.0 262.1 Q 120.0 264.5 160.0 264.5 Q 200.0 262.4 240.0 258.7 Q 280.0 254.0 320.0 249.0 Q 360.0 244.5 400.0 241.3 Q 440.0 239.9 480.0 240.8 Q 520.0 244.1 560.0 249.8 Q 600.0 257.6 640.0 266.8 L 680.0 277.0',
  'M 0.0 301.2 Q 40.0 307.2 80.0 309.9 Q 120.0 309.1 160.0 305.3 Q 200.0 299.3 240.0 292.1 Q 280.0 284.6 320.0 278.2 Q 360.0 273.9 400.0 272.4 Q 440.0 274.2 480.0 279.5 Q 520.0 287.9 560.0 298.7 Q 600.0 311.1 640.0 323.9 L 680.0 335.9',
  'M 0.0 334.6 Q 40.0 337.5 80.0 338.1 Q 120.0 336.7 160.0 333.8 Q 200.0 330.1 240.0 326.4 Q 280.0 323.5 320.0 322.2 Q 360.0 323.0 400.0 326.0 Q 440.0 331.2 480.0 338.4 Q 520.0 346.9 560.0 356.0 Q 600.0 364.8 640.0 372.6 L 680.0 378.7',
  'M 0.0 382.9 Q 40.0 383.0 80.0 380.1 Q 120.0 374.9 160.0 368.6 Q 200.0 362.4 240.0 357.7 Q 280.0 355.3 320.0 356.2 Q 360.0 360.4 400.0 367.9 Q 440.0 377.9 480.0 389.3 Q 520.0 400.9 560.0 411.5 Q 600.0 419.9 640.0 425.2 L 680.0 427.1'
];

const DISTANT_CONTOURS = [
  'M 680.0 153.7 Q 740.0 148.0 800.0 142.9 Q 860.0 138.6 920.0 135.3 Q 980.0 133.0 1040.0 131.8 Q 1100.0 131.5 1160.0 136.8 Q 1220.0 142.6 1280.0 148.6 Q 1340.0 154.5 1400.0 159.9 Q 1460.0 164.6 1520.0 168.4',
  'M 680.0 177.4 Q 740.0 174.4 800.0 172.5 Q 860.0 171.6 920.0 171.6 Q 980.0 172.3 1040.0 173.4 Q 1100.0 174.6 1160.0 180.3 Q 1220.0 185.5 1280.0 190.0 Q 1340.0 193.5 1400.0 195.9 Q 1460.0 197.2 1520.0 197.6',
  'M 680.0 211.5 Q 740.0 211.8 800.0 212.6 Q 860.0 213.8 920.0 214.9 Q 980.0 215.7 1040.0 215.9 Q 1100.0 215.3 1160.0 218.4 Q 1220.0 220.4 1280.0 221.5 Q 1340.0 221.6 1400.0 220.9 Q 1460.0 219.9 1520.0 218.7',
  'M 680.0 254.2 Q 740.0 255.3 800.0 255.9 Q 860.0 255.8 920.0 254.8 Q 980.0 252.8 1040.0 249.7 Q 1100.0 245.6 1160.0 245.4 Q 1220.0 244.6 1280.0 243.5 Q 1340.0 242.3 1400.0 241.5 Q 1460.0 241.2 1520.0 241.7',
  'M 680.0 295.6 Q 740.0 294.3 800.0 291.9 Q 860.0 288.4 920.0 284.0 Q 980.0 278.8 1040.0 273.1 Q 1100.0 267.1 1160.0 266.0 Q 1220.0 265.3 1280.0 265.3 Q 1340.0 266.1 1400.0 268.0 Q 1460.0 271.0 1520.0 274.9'
];

export const NerisContinuousLandscapeHero = () => {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);

  // Scene 1: Initial Hero Title Refs
  const initialTitleRef = useRef(null);
  const theLineRef = useRef(null);
  const northeastRef = useRef(null);
  const sublinesRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  // Scene 1: Geographical Introduction Refs ("A REGION SHAPED BY TERRAIN")
  const backdropRef = useRef(null);
  const geoIntro1Ref = useRef(null);
  const geoHeadline1Ref = useRef(null);
  const geoBody1Ref = useRef(null);

  // Scene 2: Deep Valley Route Refs ("WHEN TERRAIN SHAPES THE ROUTE")
  const deepValleyBackdropRef = useRef(null);
  const geoIntro2Ref = useRef(null);
  const geoHeadline2Ref = useRef(null);
  const geoBody2Ref = useRef(null);

  // Scene 3: Geographical Intelligence Refs ("GEOGRAPHY, CONNECTED.")
  const geoIntelBackdropRef = useRef(null);
  const geoIntro3Ref = useRef(null);
  const geoHeadline3Ref = useRef(null);
  const geoBody3Ref = useRef(null);

  // Scene 4 (Page 05): What NERIS Brings Together Refs ("WHAT NERIS BRINGS TOGETHER.")
  const bringsTogetherBackdropRef = useRef(null);
  const geoIntro4Ref = useRef(null);
  const geoHeadline4Ref = useRef(null);
  const geoBody4Ref = useRef(null);

  // Page 05 Precision SVG Overlay Refs
  const page05SvgRef = useRef(null);
  const terrainScanRef = useRef(null);
  const riverPathRef = useRef(null);
  const riverBranchRef = useRef(null);
  const riverPulseRef = useRef(null);
  const roadGlowRef = useRef(null);
  const roadPathRef = useRef(null);
  const roadPulseRef = useRef(null);
  const roadStartPointRef = useRef(null);
  const fleetVehicleRef = useRef(null);
  const incidentMarkerSvgRef = useRef(null);

  const contourPathRefs = useRef([]);
  contourPathRefs.current = [];
  const addToContourRefs = (el) => {
    if (el && !contourPathRefs.current.includes(el)) {
      contourPathRefs.current.push(el);
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Master Scroll-Driven Timeline synchronized with the pinned section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=9400', // Generous travel for a continuous four-movement cinematic journey across 5 scenes
          pin: true,
          anticipatePin: 1,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          }
        }
      });

      if (!prefersReducedMotion) {
        // =====================================================================
        // Movement 1 — Initial Hero Title Exit & Valley Descent (0.00 -> 0.12)
        // =====================================================================
        tl.to(
          theLineRef.current,
          {
            y: -45,
            opacity: 0,
            duration: 0.08,
            ease: 'power2.out'
          },
          0
        );

        tl.to(
          northeastRef.current,
          {
            y: -65,
            scale: 0.94,
            opacity: 0,
            duration: 0.10,
            ease: 'power2.out'
          },
          0
        );

        tl.to(
          sublinesRef.current,
          {
            y: -50,
            opacity: 0,
            duration: 0.10,
            ease: 'power2.out'
          },
          0.02
        );

        tl.to(
          scrollIndicatorRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.06,
            ease: 'power1.out'
          },
          0
        );

        // Backdrop 1 gently descends and scales into the valley (0.00 -> 0.22)
        tl.to(
          backdropRef.current,
          {
            scale: 1.15,
            yPercent: -6,
            duration: 0.22,
            ease: 'none'
          },
          0
        );

        // =====================================================================
        // Movement 1 — Reveal "A REGION SHAPED BY TERRAIN" (0.09 -> 0.24)
        // =====================================================================
        tl.fromTo(
          geoIntro1Ref.current,
          {
            y: 50,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.07,
            ease: 'power2.out'
          },
          0.09
        );

        tl.fromTo(
          geoHeadline1Ref.current,
          {
            letterSpacing: '0.14em'
          },
          {
            letterSpacing: '0.08em',
            duration: 0.07,
            ease: 'power1.out'
          },
          0.09
        );

        tl.fromTo(
          geoBody1Ref.current,
          {
            opacity: 0
          },
          {
            opacity: 0.94,
            duration: 0.07,
            ease: 'power1.out'
          },
          0.13
        );

        // Movement 1 Exit: cleanly dissolves completely by 0.24
        tl.to(
          geoIntro1Ref.current,
          {
            y: -35,
            opacity: 0,
            duration: 0.05,
            ease: 'power2.in'
          },
          0.20
        );

        // =====================================================================
        // Scene Handoff 1 -> 2 — Camera flies into Deep Valley Gorge (0.22 -> 0.34)
        // =====================================================================
        // Backdrop 1 pushes deeper and dissolves cleanly
        tl.to(
          backdropRef.current,
          {
            scale: 1.30,
            yPercent: -12,
            opacity: 0,
            duration: 0.10,
            ease: 'power1.inOut'
          },
          0.22
        );

        // Deep Valley Backdrop emerges seamlessly with forward camera travel
        tl.fromTo(
          deepValleyBackdropRef.current,
          {
            opacity: 0,
            scale: 1.04,
            yPercent: 3
          },
          {
            opacity: 1,
            scale: 1.12,
            yPercent: -4,
            duration: 0.10,
            ease: 'power1.inOut'
          },
          0.22
        );

        // Deep Valley Backdrop continues slow cinematic travel forward
        tl.to(
          deepValleyBackdropRef.current,
          {
            scale: 1.18,
            yPercent: -7,
            duration: 0.16,
            ease: 'none'
          },
          0.32
        );

        // =====================================================================
        // Movement 2 — Reveal "WHEN TERRAIN SHAPES THE ROUTE" (0.28 -> 0.46)
        // Left-aligned editorial composition framed against upper mountain slope
        // =====================================================================
        tl.fromTo(
          geoIntro2Ref.current,
          {
            y: 35,
            autoAlpha: 0
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.07,
            ease: 'power2.out'
          },
          0.28
        );

        tl.fromTo(
          geoHeadline2Ref.current,
          {
            letterSpacing: '0.14em'
          },
          {
            letterSpacing: '0.08em',
            duration: 0.07,
            ease: 'power1.out'
          },
          0.28
        );

        tl.fromTo(
          geoBody2Ref.current,
          {
            opacity: 0
          },
          {
            opacity: 0.94,
            duration: 0.07,
            ease: 'power1.out'
          },
          0.31
        );

        // Movement 2 Exit: cleanly dissolves upward before intelligence reveal (autoAlpha ensures hidden)
        tl.to(
          geoIntro2Ref.current,
          {
            y: -25,
            autoAlpha: 0,
            duration: 0.05,
            ease: 'power2.in'
          },
          0.42
        );

        // =====================================================================
        // Scene Handoff 2 -> 3 — The Landscape Reveals Its Intelligence (0.44 -> 0.56)
        // Camera smoothly advances into the wider geographical perspective,
        // revealing topographic contour lines, hydrological river flow, and transit corridor
        // =====================================================================
        tl.to(
          deepValleyBackdropRef.current,
          {
            scale: 1.22,
            yPercent: -10,
            opacity: 0,
            duration: 0.10,
            ease: 'power1.inOut'
          },
          0.44
        );

        tl.fromTo(
          geoIntelBackdropRef.current,
          {
            opacity: 0,
            scale: 1.04,
            yPercent: 3
          },
          {
            opacity: 1,
            scale: 1.10,
            yPercent: -3,
            duration: 0.10,
            ease: 'power1.inOut'
          },
          0.44
        );

        // Geo Intelligence Backdrop continues slow, majestic travel forward
        tl.to(
          geoIntelBackdropRef.current,
          {
            scale: 1.16,
            yPercent: -6,
            duration: 0.16,
            ease: 'none'
          },
          0.54
        );

        // =====================================================================
        // Movement 3 — Reveal "GEOGRAPHY, CONNECTED." (0.50 -> 0.69)
        // Left-aligned editorial composition framed against upper mountain slope
        // Preserves full visual prominence of the contoured slopes, river, bridge & vehicle
        // Clean sequential reveal: container -> headline -> paragraph
        // =====================================================================
        tl.fromTo(
          geoIntro3Ref.current,
          {
            autoAlpha: 0
          },
          {
            autoAlpha: 1,
            duration: 0.04,
            ease: 'none'
          },
          0.50
        );

        tl.fromTo(
          geoHeadline3Ref.current,
          {
            y: 25,
            opacity: 0,
            letterSpacing: '0.12em'
          },
          {
            y: 0,
            opacity: 1,
            letterSpacing: '0.08em',
            duration: 0.07,
            ease: 'power2.out'
          },
          0.50
        );

        tl.fromTo(
          geoBody3Ref.current,
          {
            y: 20,
            opacity: 0
          },
          {
            y: 0,
            opacity: 0.94,
            duration: 0.07,
            ease: 'power2.out'
          },
          0.54
        );

        // Hold Scene 3 steady and readable through 0.65
        tl.to(
          geoIntro3Ref.current,
          {
            autoAlpha: 1,
            duration: 0.08,
            ease: 'none'
          },
          0.57
        );

        // Fade Scene 3 out naturally as the camera continues forward (0.65 -> 0.69)
        tl.to(
          geoIntro3Ref.current,
          {
            y: -25,
            autoAlpha: 0,
            duration: 0.04,
            ease: 'power2.in'
          },
          0.65
        );

        // =====================================================================
        // Scene Handoff 3 -> 4 — Page 05: What NERIS Brings Together (0.68 -> 0.78)
        // Camera journeys into the expansive regional river valley
        // =====================================================================
        tl.to(
          geoIntelBackdropRef.current,
          {
            scale: 1.22,
            yPercent: -10,
            opacity: 0,
            duration: 0.10,
            ease: 'power1.inOut'
          },
          0.68
        );

        tl.fromTo(
          bringsTogetherBackdropRef.current,
          {
            opacity: 0,
            scale: 1.04,
            yPercent: 3
          },
          {
            opacity: 1,
            scale: 1.15,
            yPercent: -4,
            duration: 0.10,
            ease: 'power1.inOut'
          },
          0.68
        );

        // =====================================================================
        // Movement 4 — Page 05: Reveal "WHAT NERIS BRINGS TOGETHER." (0.72 -> 0.98)
        // Six connected capabilities revealed progressively through the landscape
        // =====================================================================
        // 1. Landscape Establishment (0-8% local): Typography reveals in warm ivory
        tl.fromTo(
          geoIntro4Ref.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.04, ease: 'none' },
          0.72
        );

        tl.fromTo(
          geoHeadline4Ref.current,
          { y: 25, opacity: 0, letterSpacing: '0.12em' },
          { y: 0, opacity: 1, letterSpacing: '0.08em', duration: 0.06, ease: 'power2.out' },
          0.72
        );

        tl.fromTo(
          geoBody4Ref.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 0.94, duration: 0.06, ease: 'power2.out' },
          0.75
        );

        // 2. Terrain Intelligence (8-32% local): Ridge & slope contours draw + terrain scan sweep
        tl.fromTo(
          contourPathRefs.current,
          { strokeDashoffset: 1, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 0.45,
            duration: 0.07,
            stagger: 0.003,
            ease: 'power1.out'
          },
          0.75
        );

        tl.fromTo(
          terrainScanRef.current,
          { opacity: 0, x: -600 },
          { opacity: 0.35, x: 600, duration: 0.08, ease: 'power1.inOut' },
          0.76
        );

        // 3. Hydrological Systems (32-44% local): River channels draw with cyan highlight & flow pulse
        tl.fromTo(
          [riverPathRef.current, riverBranchRef.current],
          { strokeDashoffset: 1, opacity: 0 },
          { strokeDashoffset: 0, opacity: 0.65, duration: 0.05, ease: 'power1.inOut' },
          0.80
        );

        tl.fromTo(
          riverPulseRef.current,
          { strokeDashoffset: 1, opacity: 0 },
          { strokeDashoffset: -0.1, opacity: 0.85, duration: 0.04, ease: 'none' },
          0.81
        );

        // 4. Emergency Route Planning (44-58% local): Road corridor draws with lime accent & travelling pulse
        tl.fromTo(
          roadStartPointRef.current,
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 0.02, ease: 'back.out(2)' },
          0.83
        );

        tl.fromTo(
          [roadGlowRef.current, roadPathRef.current],
          { strokeDashoffset: 1, opacity: 0 },
          { strokeDashoffset: 0, opacity: 0.85, duration: 0.05, ease: 'power1.inOut' },
          0.835
        );

        tl.fromTo(
          roadPulseRef.current,
          { strokeDashoffset: 1, opacity: 0 },
          { strokeDashoffset: -0.1, opacity: 1, duration: 0.04, ease: 'none' },
          0.85
        );

        // 5. Incident Monitoring (58-68% local): Amber beacon emerges at road curve with expanding ring
        tl.fromTo(
          incidentMarkerSvgRef.current,
          { opacity: 0, scale: 0.3 },
          { opacity: 1, scale: 1, duration: 0.03, ease: 'back.out(1.8)' },
          0.87
        );

        // 6. Fleet Coordination (68-78% local): Tactical vehicle indicator & glint reveals on road
        tl.fromTo(
          fleetVehicleRef.current,
          { opacity: 0, scale: 0.3 },
          { opacity: 1, scale: 1, duration: 0.03, ease: 'back.out(1.8)' },
          0.90
        );

        // 7. Regional Situational Awareness (78-91% local): Gentle camera pullback unifying all 6 layers
        tl.to(
          bringsTogetherBackdropRef.current,
          {
            scale: 1.10, // Gentle pullback
            yPercent: -2,
            duration: 0.05,
            ease: 'power1.out'
          },
          0.92
        );

        // Stable Final Composition (91-95% local): All elements in complete, readable harmony
        tl.to(
          geoIntro4Ref.current,
          { autoAlpha: 1, duration: 0.05, ease: 'none' },
          0.88
        );

        // Natural exit towards footer unpinning (95-98% local)
        tl.to(
          geoIntro4Ref.current,
          { y: -25, autoAlpha: 0, duration: 0.04, ease: 'power2.in' },
          0.95
        );

        tl.to(
          [incidentMarkerSvgRef.current, fleetVehicleRef.current, terrainScanRef.current],
          { opacity: 0, duration: 0.03, ease: 'power1.in' },
          0.95
        );
      } else {
        // Reduced motion fallback: simple sequential crossfades
        tl.to(initialTitleRef.current, { opacity: 0 }, 0);
        tl.to(geoIntro1Ref.current, { autoAlpha: 1 }, 0.10);
        tl.to(geoIntro1Ref.current, { autoAlpha: 0 }, 0.22);
        tl.to(deepValleyBackdropRef.current, { opacity: 1 }, 0.24);
        tl.to(geoIntro2Ref.current, { autoAlpha: 1 }, 0.28);
        tl.to(geoIntro2Ref.current, { autoAlpha: 0 }, 0.42);
        tl.to(geoIntelBackdropRef.current, { opacity: 1 }, 0.44);
        tl.to(geoIntro3Ref.current, { autoAlpha: 1 }, 0.50);
        tl.to(geoIntro3Ref.current, { autoAlpha: 0 }, 0.65);
        tl.to(bringsTogetherBackdropRef.current, { opacity: 1 }, 0.68);
        tl.to(geoIntro4Ref.current, { autoAlpha: 1 }, 0.72);
        tl.to(contourPathRefs.current, { strokeDashoffset: 0, opacity: 0.45 }, 0.75);
        tl.to([riverPathRef.current, riverBranchRef.current], { strokeDashoffset: 0, opacity: 0.65 }, 0.80);
        tl.to([roadGlowRef.current, roadPathRef.current], { strokeDashoffset: 0, opacity: 0.85 }, 0.835);
        tl.to(incidentMarkerSvgRef.current, { opacity: 1 }, 0.87);
        tl.to(fleetVehicleRef.current, { opacity: 1 }, 0.90);
        tl.to(geoIntro4Ref.current, { autoAlpha: 0 }, 0.95);
        tl.to([incidentMarkerSvgRef.current, fleetVehicleRef.current], { opacity: 0 }, 0.95);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    window.scrollTo({ top: 1400, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="neris-continuous-landscape-section"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '680px',
        maxHeight: '1080px',
        overflow: 'hidden',
        background: '#021619',
        color: '#E5F5F2'
      }}
      className="neris-continuous-landscape-wrapper"
    >
      {/* =======================================================================
          1. Master Continuous Living Mountain Landscape & Atmospheric Canvas
          ======================================================================= */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          overflow: 'hidden'
        }}
      >
        {/* Layer 1: Opening Wide Mountain Vista Backdrop */}
        <div
          ref={backdropRef}
          style={{
            position: 'absolute',
            inset: '-6%', // Margin for camera scale and descent travel
            backgroundImage: `
              linear-gradient(180deg, rgba(2, 22, 25, 0.40) 0%, rgba(2, 22, 25, 0.08) 25%, transparent 55%, rgba(2, 22, 25, 0.35) 85%, rgba(2, 22, 25, 0.95) 100%),
              url('/images/neris_master_cinematic_landscape_1920.jpg')
            `,
            backgroundPosition: 'center 35%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(0.96) contrast(1.04)',
            transformOrigin: 'center 40%',
            willChange: 'transform, opacity'
          }}
        />

        {/* Layer 2: Deep Valley Route, River Gorge, Bridge & Emergency Vehicle Backdrop */}
        <div
          ref={deepValleyBackdropRef}
          style={{
            position: 'absolute',
            inset: '-6%', // Margin for continuous forward camera travel
            backgroundImage: `
              linear-gradient(180deg, rgba(2, 22, 25, 0.45) 0%, rgba(2, 22, 25, 0.10) 25%, transparent 55%, rgba(2, 22, 25, 0.30) 85%, rgba(2, 22, 25, 0.95) 100%),
              url('/images/neris_deep_valley_route_1920.jpg')
            `,
            backgroundPosition: 'center 40%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(0.96) contrast(1.04)',
            transformOrigin: 'center 45%',
            opacity: 0,
            willChange: 'transform, opacity'
          }}
        />

        {/* Layer 3: Geographical Intelligence Backdrop (Contours, Hydrology, Road Corridor, Vehicle, Sunbeams) */}
        <div
          ref={geoIntelBackdropRef}
          style={{
            position: 'absolute',
            inset: '-6%', // Margin for continuous forward camera travel
            backgroundImage: `
              linear-gradient(180deg, rgba(2, 22, 25, 0.35) 0%, rgba(2, 22, 25, 0.05) 20%, transparent 50%, rgba(2, 22, 25, 0.25) 85%, rgba(2, 22, 25, 0.95) 100%),
              url('/images/neris_geo_intelligence_1920.jpg')
            `,
            backgroundPosition: 'center 42%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            filter: 'brightness(1.0) contrast(1.02)',
            transformOrigin: 'center 45%',
            opacity: 0,
            willChange: 'transform, opacity'
          }}
        />

        {/* Layer 4: Page 05 — What NERIS Brings Together (Unified Geographical Intelligence Coordinate System) */}
        <div
          ref={bringsTogetherBackdropRef}
          style={{
            position: 'absolute',
            inset: '-6%', // Margin for continuous forward camera travel
            transformOrigin: 'center 45%',
            opacity: 0,
            willChange: 'transform, opacity',
            overflow: 'hidden'
          }}
        >
          <svg
            ref={page05SvgRef}
            viewBox="0 0 1920 1080"
            preserveAspectRatio="xMidYMid slice"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: 'block'
            }}
          >
            <defs>
              {/* Atmospheric subtle vertical gradient */}
              <linearGradient id="p5AtmosphereGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#021619" stopOpacity="0.40" />
                <stop offset="25%" stopColor="#021619" stopOpacity="0.08" />
                <stop offset="55%" stopColor="#021619" stopOpacity="0.00" />
                <stop offset="85%" stopColor="#021619" stopOpacity="0.30" />
                <stop offset="100%" stopColor="#021619" stopOpacity="0.95" />
              </linearGradient>

              {/* Terrain Scan Sweep Gradient */}
              <linearGradient id="p5ScanSweep" x1="0" y1="0" x2="1" y2="0.6">
                <stop offset="0%" stopColor="#D6FB00" stopOpacity="0.0" />
                <stop offset="42%" stopColor="#D6FB00" stopOpacity="0.0" />
                <stop offset="50%" stopColor="#ECFFB6" stopOpacity="0.25" />
                <stop offset="58%" stopColor="#D6FB00" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#D6FB00" stopOpacity="0.0" />
              </linearGradient>

              {/* River Flow Gradient */}
              <linearGradient id="p5RiverGrad" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00F2FE" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#00F2FE" stopOpacity="0.45" />
              </linearGradient>

              {/* Road Corridor Gradient */}
              <linearGradient id="p5RoadGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#D6FB00" stopOpacity="0.75" />
                <stop offset="70%" stopColor="#ECFFB6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#D6FB00" stopOpacity="0.60" />
              </linearGradient>
            </defs>

            {/* 1. Pristine Clean Landscape Photograph (Shared Coordinate Registration) */}
            <image
              href="/images/neris_brings_together_clean_1920.jpg"
              x="0"
              y="0"
              width="1920"
              height="1080"
              preserveAspectRatio="xMidYMid slice"
            />

            {/* 2. Atmospheric Grading Overlay */}
            <rect x="0" y="0" width="1920" height="1080" fill="url(#p5AtmosphereGrad)" />

            {/* 3. Terrain Intelligence — Mountain Ridge Contours */}
            <g id="p5-contours">
              {/* Distant Mountain Contours */}
              {DISTANT_CONTOURS.map((dStr, idx) => (
                <path
                  key={`dist-${idx}`}
                  ref={addToContourRefs}
                  d={dStr}
                  fill="none"
                  stroke="#ECFFB6"
                  strokeWidth="0.9"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  pathLength="1"
                  style={{ opacity: 0 }}
                />
              ))}
              {/* Left Slope Contours */}
              {SLOPE_CONTOURS.map((dStr, idx) => (
                <path
                  key={`slope-${idx}`}
                  ref={addToContourRefs}
                  d={dStr}
                  fill="none"
                  stroke={idx % 3 === 0 ? '#D6FB00' : idx % 2 === 0 ? '#ECFFB6' : '#84CC16'}
                  strokeWidth="1.1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  pathLength="1"
                  style={{ opacity: 0 }}
                />
              ))}
            </g>

            {/* 4. Terrain Intelligence — Subtle Terrain Scan Sweep */}
            <rect
              ref={terrainScanRef}
              x="-600"
              y="0"
              width="2400"
              height="1080"
              fill="url(#p5ScanSweep)"
              style={{ mixBlendMode: 'screen', opacity: 0, pointerEvents: 'none' }}
            />

            {/* 5. Hydrological Systems — River Channels & Flow Pulse */}
            <g id="p5-river-system">
              <path
                ref={riverPathRef}
                d={RIVER_PATH}
                fill="none"
                stroke="url(#p5RiverGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength="1"
                style={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
              />
              <path
                ref={riverBranchRef}
                d={RIVER2_PATH}
                fill="none"
                stroke="url(#p5RiverGrad)"
                strokeWidth="1.8"
                strokeLinecap="round"
                pathLength="1"
                style={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
              />
              {/* River Travelling Pulse */}
              <path
                ref={riverPulseRef}
                d={RIVER_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                pathLength="1"
                filter="drop-shadow(0 0 6px #00F2FE)"
                style={{ strokeDasharray: '0.08 0.92', strokeDashoffset: 1, opacity: 0 }}
              />
            </g>

            {/* 6. Emergency Route Planning — Road Corridor & Travelling Pulse */}
            <g id="p5-road-route">
              {/* Route Base Glow */}
              <path
                ref={roadGlowRef}
                d={ROAD_PATH}
                fill="none"
                stroke="#D6FB00"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="1"
                filter="drop-shadow(0 0 5px rgba(214, 251, 0, 0.45))"
                style={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
              />
              {/* Route Centerline Precision Stroke */}
              <path
                ref={roadPathRef}
                d={ROAD_PATH}
                fill="none"
                stroke="url(#p5RoadGrad)"
                strokeWidth="2.0"
                strokeLinecap="round"
                pathLength="1"
                style={{ strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }}
              />
              {/* Route Travelling Pulse */}
              <path
                ref={roadPulseRef}
                d={ROAD_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.0"
                strokeLinecap="round"
                pathLength="1"
                filter="drop-shadow(0 0 6px #D6FB00)"
                style={{ strokeDasharray: '0.06 0.94', strokeDashoffset: 1, opacity: 0 }}
              />
              {/* Start Point Indicator */}
              <circle
                ref={roadStartPointRef}
                cx="415"
                cy="1080"
                r="4"
                fill="#D6FB00"
                style={{ opacity: 0 }}
              />
            </g>

            {/* 7. Fleet Coordination — Vehicle Marker & Active Glint */}
            <g
              id="p5-fleet-vehicle"
              ref={fleetVehicleRef}
              style={{ opacity: 0, pointerEvents: 'none' }}
            >
              {/* Tactical Specular Ring */}
              <circle
                cx="748"
                cy="730"
                r="14"
                fill="none"
                stroke="rgba(214, 251, 0, 0.4)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              {/* Vehicle Glint Center */}
              <circle
                cx="748"
                cy="730"
                r="4"
                fill="#D6FB00"
                filter="drop-shadow(0 0 6px #D6FB00)"
              />
              <circle
                cx="748"
                cy="730"
                r="1.5"
                fill="#FFFFFF"
              />
            </g>

            {/* 8. Incident Monitoring — Amber Beacon on Road Curve */}
            <g
              id="p5-incident-marker"
              ref={incidentMarkerSvgRef}
              style={{
                opacity: 0,
                cursor: 'pointer',
                pointerEvents: 'auto',
                transformOrigin: '825px 560px',
                transition: 'transform 0.25s ease'
              }}
              className="p5-incident-marker-interactive"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1.0)';
              }}
            >
              {/* Secondary Outer Expanding Ring */}
              <circle
                cx="825"
                cy="560"
                r="16"
                fill="none"
                stroke="rgba(245, 158, 11, 0.4)"
                strokeWidth="1.2"
                className="animate-ping"
              />
              {/* Static Precision Ring */}
              <circle
                cx="825"
                cy="560"
                r="8"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1.5"
              />
              {/* Center Amber Point */}
              <circle
                cx="825"
                cy="560"
                r="3.5"
                fill="#F59E0B"
                filter="drop-shadow(0 0 6px #F59E0B)"
              />
              <circle
                cx="825"
                cy="560"
                r="1.2"
                fill="#FFFFFF"
              />
            </g>
          </svg>
        </div>

        {/* Layer 3: Living Atmospheric Canvas (Birds, Mist, Wind, River Specular Glints, Vehicle Lights) */}
        <LivingLandscapeBackground scrollProgressRef={scrollProgressRef} canvasOnly={true} />
      </div>

      {/* =======================================================================
          2. Initial Master Opening Hero Title Composition
          "THE NORTHEAST – EMERGENCY RESPONSE – INTELLIGENCE SYSTEM –"
          ======================================================================= */}
      <div
        ref={initialTitleRef}
        className="neris-initial-hero-title-container"
        style={{
          position: 'absolute',
          top: '94px',
          left: 0,
          width: '100%',
          zIndex: 25,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 24px',
          pointerEvents: 'none',
          willChange: 'transform, opacity'
        }}
      >
        {/* "THE" Overline */}
        <span
          ref={theLineRef}
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 'clamp(0.68rem, 0.82vw, 0.76rem)',
            fontWeight: 600,
            letterSpacing: '0.62em',
            color: 'var(--color-soft-lime, #ECFFB6)',
            textTransform: 'uppercase',
            marginBottom: '6px',
            opacity: 0.88,
            textShadow: '0 1px 3px rgba(0, 0, 0, 0.90), 0 4px 12px rgba(2, 22, 25, 0.70)',
            userSelect: 'none',
            willChange: 'transform, opacity'
          }}
        >
          T H E
        </span>

        {/* "NORTHEAST" Display Headline with Framing Brackets ┌ ┐ */}
        <div
          ref={northeastRef}
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2px clamp(16px, 3.2vw, 36px)',
            marginBottom: '10px',
            transformOrigin: 'center center',
            willChange: 'transform, opacity'
          }}
        >
          {/* Top-Left Bracket ┌ */}
          <span
            style={{
              position: 'absolute',
              top: '-2px',
              left: 0,
              fontFamily: 'monospace, serif',
              fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
              lineHeight: 1,
              color: 'rgba(236, 255, 182, 0.45)',
              userSelect: 'none'
            }}
            aria-hidden="true"
          >
            ┌
          </span>

          {/* Title: NORTHEAST */}
          <h1
            style={{
              margin: 0,
              fontFamily: "'Newsreader', 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif",
              fontSize: 'clamp(2.1rem, 3.9vw, 3.4rem)',
              fontWeight: 400,
              fontStyle: 'normal',
              letterSpacing: '0.24em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.14,
              textShadow: `
                0 2px 4px rgba(0, 0, 0, 0.95),
                0 6px 18px rgba(2, 22, 25, 0.85),
                0 14px 38px rgba(0, 15, 20, 0.65)
              `,
              userSelect: 'none'
            }}
          >
            NORTHEAST
          </h1>

          {/* Top-Right Bracket ┐ */}
          <span
            style={{
              position: 'absolute',
              top: '-2px',
              right: 0,
              fontFamily: 'monospace, serif',
              fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
              lineHeight: 1,
              color: 'rgba(236, 255, 182, 0.45)',
              userSelect: 'none'
            }}
            aria-hidden="true"
          >
            ┐
          </span>
        </div>

        {/* Subordinate Lines */}
        <div
          ref={sublinesRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '3px',
            willChange: 'transform, opacity'
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 'clamp(0.70rem, 0.96vw, 0.83rem)',
              fontWeight: 600,
              letterSpacing: '0.38em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.55,
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.95), 0 4px 14px rgba(2, 22, 25, 0.85)',
              opacity: 0.94,
              userSelect: 'none'
            }}
          >
            – EMERGENCY RESPONSE –
          </div>

          <div
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 'clamp(0.65rem, 0.88vw, 0.77rem)',
              fontWeight: 600,
              letterSpacing: '0.40em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.55,
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.95), 0 4px 14px rgba(2, 22, 25, 0.85)',
              opacity: 0.88,
              userSelect: 'none'
            }}
          >
            – INTELLIGENCE SYSTEM –
          </div>
        </div>
      </div>

      {/* Circular Downward Scroll Indicator (Initial Viewport Only) */}
      <div
        ref={scrollIndicatorRef}
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 35,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'auto',
          willChange: 'transform, opacity'
        }}
      >
        <button
          onClick={handleScrollDown}
          title="Scroll to Explore the Geographical Journey"
          style={{
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            background: 'rgba(4, 22, 25, 0.75)',
            backdropFilter: 'blur(12px)',
            border: '1.5px solid rgba(214, 251, 0, 0.45)',
            color: 'var(--color-electric-lime, #D6FB00)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 20px rgba(0, 0, 0, 0.6), 0 0 14px rgba(214, 251, 0, 0.25)',
            transition: 'all 0.25s ease'
          }}
          className="neris-scroll-indicator-pulse hover:scale-110"
        >
          <ArrowDown size={20} strokeWidth={2.4} />
        </button>
      </div>

      {/* =======================================================================
          3. Movement 1 Geographical Introduction
          "A REGION SHAPED BY TERRAIN"
          Emerges naturally in the valley contrast zone as the camera descends.
          ======================================================================= */}
      <div
        ref={geoIntro1Ref}
        className="neris-consolidated-geographical-intro"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 26,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 clamp(20px, 5vw, 48px)',
          pointerEvents: 'none',
          opacity: 0, // Controlled by GSAP scroll timeline
          willChange: 'transform, opacity'
        }}
      >
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'radial-gradient(ellipse at center, rgba(2, 22, 25, 0.65) 0%, rgba(2, 22, 25, 0.28) 60%, transparent 100%)',
            padding: '32px 38px',
            borderRadius: '24px'
          }}
        >
          {/* Display Headline */}
          <h2
            ref={geoHeadline1Ref}
            style={{
              margin: '0 0 16px 0',
              fontFamily: "'Newsreader', 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif",
              fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)',
              fontWeight: 400,
              fontStyle: 'normal',
              letterSpacing: '0.08em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.18,
              textShadow: `
                0 2px 4px rgba(0, 0, 0, 0.95),
                0 6px 20px rgba(2, 22, 25, 0.90),
                0 16px 42px rgba(0, 15, 20, 0.85)
              `,
              userSelect: 'none'
            }}
          >
            A REGION SHAPED BY TERRAIN
          </h2>

          {/* Supporting Copy (Exact Requested Text) */}
          <p
            ref={geoBody1Ref}
            style={{
              margin: 0,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 'clamp(0.92rem, 1.35vw, 1.12rem)',
              fontWeight: 400,
              lineHeight: 1.75,
              color: 'rgba(236, 255, 182, 0.92)',
              maxWidth: '720px',
              textShadow: `
                0 1px 3px rgba(0, 0, 0, 0.95),
                0 4px 16px rgba(2, 22, 25, 0.90)
              `,
              userSelect: 'none'
            }}
          >
            From high Himalayan ridges to broad river valleys and forested hills, the geography of Northeast India shapes how people connect, travel and respond. NERIS brings geographical context together to support a clearer understanding of regional emergency transit.
          </p>
        </div>
      </div>

      {/* =======================================================================
          4. Movement 2 Geographical Transit Challenge
          "WHEN TERRAIN SHAPES THE ROUTE"
          Left-aligned editorial layout positioned against the upper mountain slope.
          Preserves full visual prominence of the winding road, river gorge, and bridge!
          ======================================================================= */}
      <div
        ref={geoIntro2Ref}
        className="neris-scene2-terrain-route-intro"
        style={{
          position: 'absolute',
          top: 'clamp(92px, 15vh, 152px)',
          left: 'clamp(24px, 5.5vw, 84px)',
          maxWidth: '640px',
          zIndex: 27,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          pointerEvents: 'none',
          opacity: 0, // Controlled by GSAP scroll timeline
          willChange: 'transform, opacity'
        }}
      >
        <div
          style={{
            width: '100%',
            background: 'radial-gradient(ellipse at center, rgba(2, 22, 25, 0.70) 0%, rgba(2, 22, 25, 0.30) 65%, transparent 100%)',
            padding: '28px 34px',
            borderRadius: '20px'
          }}
        >
          {/* Display Headline */}
          <h2
            ref={geoHeadline2Ref}
            style={{
              margin: '0 0 16px 0',
              fontFamily: "'Newsreader', 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif",
              fontSize: 'clamp(1.9rem, 3.5vw, 3.0rem)',
              fontWeight: 400,
              fontStyle: 'normal',
              letterSpacing: '0.08em',
              color: 'var(--color-soft-lime, #ECFFB6)',
              textTransform: 'uppercase',
              lineHeight: 1.18,
              textShadow: `
                0 2px 4px rgba(0, 0, 0, 0.95),
                0 6px 20px rgba(2, 22, 25, 0.90),
                0 16px 42px rgba(0, 15, 20, 0.85)
              `,
              userSelect: 'none'
            }}
          >
            WHEN TERRAIN SHAPES THE ROUTE
          </h2>

          {/* Supporting Copy (Exact Requested Text) */}
          <p
            ref={geoBody2Ref}
            style={{
              margin: 0,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 'clamp(0.90rem, 1.25vw, 1.08rem)',
              fontWeight: 400,
              lineHeight: 1.75,
              color: 'rgba(236, 255, 182, 0.92)',
              maxWidth: '560px',
              textShadow: `
                0 1px 3px rgba(0, 0, 0, 0.95),
                0 4px 16px rgba(2, 22, 25, 0.90)
              `,
              userSelect: 'none'
            }}
          >
            Across remote mountain corridors, river crossings and winding roads, geography can make emergency transit especially challenging. Understanding the terrain is essential to planning a connected response.
          </p>
        </div>
      </div>

      {/* =======================================================================
          5. Movement 3 — Unified Geographical Intelligence Reveal
          "GEOGRAPHY, CONNECTED."
          Left-aligned editorial layout positioned against the upper-left mountain slope.
          Preserves full visual prominence of the contoured mountain ridges, winding road,
          river rapids, bridge crossing, emergency 4x4 vehicle, and dramatic sunbeams!
          Zero rectangular background panels or blurred overlays — pure landscape clarity.
          ======================================================================= */}
      <div
        ref={geoIntro3Ref}
        className="neris-scene3-geography-connected-intro"
        style={{
          position: 'absolute',
          top: 'clamp(96px, 14vh, 142px)',
          left: 'clamp(28px, 6vw, 84px)',
          maxWidth: 'min(90vw, 540px)',
          zIndex: 30, // Elevated clearly above landscape (z: 1) and canvas (z: 2)
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          pointerEvents: 'none',
          opacity: 0,
          visibility: 'hidden', // Controlled cleanly by GSAP autoAlpha
          willChange: 'transform, opacity'
        }}
      >
        {/* Display Headline — Rendered Once as Crisp HTML Typography in Warm Ivory */}
        <h2
          ref={geoHeadline3Ref}
          style={{
            margin: '0 0 16px 0',
            fontFamily: "'Newsreader', 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif",
            fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
            fontWeight: 400,
            fontStyle: 'normal',
            letterSpacing: '0.08em',
            color: '#F7F4EB', // Pure warm ivory
            textTransform: 'uppercase',
            lineHeight: 1.18,
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.92), 0 4px 14px rgba(2, 22, 25, 0.85)',
            userSelect: 'none'
          }}
        >
          GEOGRAPHY, CONNECTED.
        </h2>

        {/* Supporting Copy (Exact Approved Text) */}
        <p
          ref={geoBody3Ref}
          style={{
            margin: 0,
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 'clamp(0.90rem, 1.18vw, 1.08rem)',
            fontWeight: 400,
            lineHeight: 1.72,
            color: 'rgba(247, 244, 235, 0.92)', // Warm ivory neutral
            maxWidth: '520px',
            textShadow: '0 1px 3px rgba(0, 0, 0, 0.90), 0 2px 8px rgba(2, 22, 25, 0.80)',
            userSelect: 'none'
          }}
        >
          NERIS brings terrain, route and emergency-response information into a shared geographical view, helping teams understand the region and coordinate with greater context.
        </p>
      </div>

      {/* =======================================================================
          6. Movement 4 — Page 05: What NERIS Brings Together Reveal
          "WHAT NERIS BRINGS TOGETHER."
          Left-aligned editorial layout positioned against the upper mountain slope.
          Preserves full visual prominence of the contoured mountain valley, flowing river,
          winding highway corridor, emergency response vehicle, and incident monitoring point.
          Zero rectangular background panels or blurred overlays — pure landscape clarity.
          ======================================================================= */}
      <div
        ref={geoIntro4Ref}
        className="neris-scene4-brings-together-intro"
        style={{
          position: 'absolute',
          top: 'clamp(96px, 14vh, 142px)',
          left: 'clamp(28px, 6vw, 84px)',
          maxWidth: 'min(90vw, 540px)',
          zIndex: 32, // Elevated clearly above landscape (z: 1) and canvas (z: 2)
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          pointerEvents: 'none',
          opacity: 0,
          visibility: 'hidden', // Controlled cleanly by GSAP autoAlpha
          willChange: 'transform, opacity'
        }}
      >
        {/* Display Headline — Rendered Once as Crisp HTML Typography in Warm Ivory */}
        <h2
          ref={geoHeadline4Ref}
          style={{
            margin: '0 0 16px 0',
            fontFamily: "'Newsreader', 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif",
            fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
            fontWeight: 400,
            fontStyle: 'normal',
            letterSpacing: '0.08em',
            color: '#F7F4EB', // Pure warm ivory
            textTransform: 'uppercase',
            lineHeight: 1.18,
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.92), 0 4px 14px rgba(2, 22, 25, 0.85)',
            userSelect: 'none'
          }}
        >
          WHAT NERIS BRINGS TOGETHER.
        </h2>

        {/* Supporting Copy (Exact Approved Text) */}
        <p
          ref={geoBody4Ref}
          style={{
            margin: 0,
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 'clamp(0.90rem, 1.18vw, 1.08rem)',
            fontWeight: 400,
            lineHeight: 1.72,
            color: 'rgba(247, 244, 235, 0.92)', // Warm ivory neutral
            maxWidth: '520px',
            textShadow: '0 1px 3px rgba(0, 0, 0, 0.90), 0 2px 8px rgba(2, 22, 25, 0.80)',
            userSelect: 'none'
          }}
        >
          Uniting terrain, transport, incidents and emergency response into a single geographical intelligence environment for a safer and more connected Northeast.
        </p>
      </div>
    </section>
  );
};
