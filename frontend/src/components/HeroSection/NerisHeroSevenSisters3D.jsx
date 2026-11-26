import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import nerGeoJSON from '../../data/nerGeoJSON.json';
import {
  projectGeo,
  unprojectGeo,
  getTerrainElevation,
  SEVEN_SISTERS,
  SEVEN_SISTERS_DATA
} from '../CommandCentre3D/geoUtils';
// Lucide icons (used if needed for overlays)

/**
 * Creates high-fidelity procedural satellite surface texture for Northeast India:
 * - Snow-capped Himalayan mountain crests along northern Arunachal Pradesh
 * - Deep emerald and forest mountain ridges across Arunachal, Meghalaya, Naga and Mizo hills
 * - Natural alluvial Brahmaputra river valley plain
 * - Subtle, realistic river meandering channels
 */
function createNaturalTerrainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Base natural deep emerald & forest terrain gradient
  const baseGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  baseGrad.addColorStop(0, '#0f241a');   // Northern Himalaya boundary
  baseGrad.addColorStop(0.25, '#143828'); // Arunachal lush slopes
  baseGrad.addColorStop(0.5, '#183c2a');  // Assam Brahmaputra plain
  baseGrad.addColorStop(0.75, '#123020'); // Meghalaya & Eastern Hills
  baseGrad.addColorStop(1, '#0e261a');   // Southern Mizoram & Tripura
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // 1. Northern Himalayan Snow & Glacial Tops (Arunachal northern edge)
  for (let i = 0; i < 450; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 210;
    const rad = 8 + Math.random() * 32;
    const snowGrad = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const alpha = 0.50 + Math.random() * 0.45;
    snowGrad.addColorStop(0, `rgba(245, 252, 255, ${alpha})`);
    snowGrad.addColorStop(0.40, `rgba(195, 222, 235, ${alpha * 0.55})`);
    snowGrad.addColorStop(1, 'rgba(20, 50, 36, 0)');
    ctx.fillStyle = snowGrad;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Dense Mountain Forest Ridges (Natural multi-tonal canopy)
  for (let i = 0; i < 850; i++) {
    const x = Math.random() * 1024;
    const y = 140 + Math.random() * 860;
    const rad = 14 + Math.random() * 45;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const isLush = Math.random() > 0.45;
    const color = isLush ? 'rgba(24, 84, 54, 0.42)' : 'rgba(14, 50, 34, 0.50)';
    grad.addColorStop(0, color);
    grad.addColorStop(0.65, 'rgba(10, 36, 25, 0.2)');
    grad.addColorStop(1, 'rgba(8, 26, 18, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Helper to project geospatial coordinates to texture canvas
  const toCanvas = (lng, lat) => {
    const { x, z } = projectGeo(lng, lat);
    const cx = ((x + 48) / 96) * 1024;
    const cy = ((z + 48) / 96) * 1024;
    return { cx, cy };
  };

  // 3. Geographically Accurate Brahmaputra River Basin & Channel
  const riverPoints = [
    [95.45, 28.18], // Upper Siang entry
    [95.33, 28.07], // Pasighat
    [94.91, 27.47], // Dibrugarh
    [94.21, 26.95], // Majuli
    [92.80, 26.63], // Tezpur
    [91.73, 26.19], // Guwahati
    [90.62, 26.18], // Goalpara
    [89.97, 26.02]  // Dhubri border
  ];

  // Soft fertile valley flood plain
  ctx.save();
  ctx.beginPath();
  riverPoints.forEach(([lng, lat], idx) => {
    const { cx, cy } = toCanvas(lng, lat);
    if (idx === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.lineWidth = 28;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(20, 72, 48, 0.35)';
  ctx.stroke();
  ctx.restore();

  // 3. Natural Braided River Channel on terrain plain (Subtle, realistic, NOT glowing neon!)
  ctx.save();
  ctx.beginPath();
  riverPoints.forEach(([lng, lat], idx) => {
    const { cx, cy } = toCanvas(lng, lat);
    if (idx === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(28, 85, 78, 0.50)';
  ctx.stroke();

  // Subtle natural glacial water glint
  ctx.beginPath();
  riverPoints.forEach(([lng, lat], idx) => {
    const { cx, cy } = toCanvas(lng, lat);
    if (idx === 0) ctx.moveTo(cx, cy);
    else ctx.lineTo(cx, cy);
  });
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(72, 175, 170, 0.55)';
  ctx.stroke();
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Creates alpha mask texture matching Seven Sisters boundary to clip terrain exactly
 */
function createSevenSistersAlphaMask(nerGeoJSON) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 1024, 1024);

  const toCanvas = (x, z) => {
    const cx = ((x + 48) / 96) * 1024;
    const cy = ((z + 48) / 96) * 1024;
    return { cx, cy };
  };

  ctx.fillStyle = '#FFFFFF';

  if (nerGeoJSON && nerGeoJSON.features) {
    nerGeoJSON.features.forEach((feature) => {
      const stateName = feature.properties?.ST_NM || feature.properties?.name;
      if (!SEVEN_SISTERS.includes(stateName)) return;

      const polygons =
        feature.geometry.type === 'MultiPolygon'
          ? feature.geometry.coordinates
          : [feature.geometry.coordinates];

      polygons.forEach((poly) => {
        const ring = poly[0];
        if (!ring || ring.length < 3) return;

        ctx.beginPath();
        ring.forEach(([lng, lat], idx) => {
          const { x, z } = projectGeo(lng, lat);
          const { cx, cy } = toCanvas(x, z);
          if (idx === 0) ctx.moveTo(cx, cy);
          else ctx.lineTo(cx, cy);
        });
        ctx.closePath();
        ctx.fill();
      });
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export const NerisHeroSevenSisters3D = ({ onSelectState }) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const animFrameRef = useRef(null);
  const islandGroupRef = useRef(null);
  const labelsGroupRef = useRef([]);

  const [projectedLabels, setProjectedLabels] = useState([]);
  const [hoveredStateId, setHoveredStateId] = useState(null);
  const [stateTooltip, setStateTooltip] = useState(null);


  // Subtle mouse parallax state
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const handleMouseMove = useCallback((e) => {
    const { clientX, clientY } = e;
    const nx = (clientX / window.innerWidth) * 2 - 1;
    const ny = (clientY / window.innerHeight) * 2 - 1;
    mouseRef.current.targetX = nx * 2.2;
    mouseRef.current.targetY = ny * 1.5;
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);



  // Initialize Three.js Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene setup with 100% transparent background so photographic mountain backdrop shows
    const scene = new THREE.Scene();
    scene.background = null;
    sceneRef.current = scene;

    // 2. Camera setup: framed comfortably in lower-central region
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.5, 600);
    camera.position.set(0, 32, 54);
    camera.lookAt(new THREE.Vector3(0.5, 3.5, 0.0));
    cameraRef.current = camera;

    // 3. WebGL Renderer with alpha transparency and no wheel event hijacking
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.touchAction = 'pan-y'; // Crucial: allow vertical touch-scroll
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 4. Cinematic Lighting
    const ambientLight = new THREE.AmbientLight(0xe8faf5, 1.1);
    scene.add(ambientLight);

    // Sunrise direction light from left horizon (warm golden-lime glow)
    const sunLight = new THREE.DirectionalLight(0xfffae0, 1.8);
    sunLight.position.set(-65, 30, 20);
    scene.add(sunLight);

    // Subtle Electric Lime back-light for rim highlights
    const limeRimLight = new THREE.DirectionalLight(0xd6fb00, 0.9);
    limeRimLight.position.set(45, 30, -50);
    scene.add(limeRimLight);

    // Sky soft fill
    const hemiLight = new THREE.HemisphereLight(0x0c3b42, 0x021619, 0.85);
    scene.add(hemiLight);

    // Master group for floating island - positioned in the LOWER-CENTRAL region
    const islandGroup = new THREE.Group();
    // Centered and scaled so all 7 states are fully framed and never collide with headline
    islandGroup.position.set(0.5, -4.5, 0.0);
    islandGroup.scale.set(0.40, 0.40, 0.40);
    scene.add(islandGroup);
    islandGroupRef.current = islandGroup;

    // 5. 3D Terrain Relief Mesh with procedural satellite texture & alpha mask
    const terrainSize = 96;
    const segments = 160;
    const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const geo = unprojectGeo(x, z);
      const elev = getTerrainElevation(geo.lng, geo.lat);
      posAttr.setY(i, elev);

      // Procedural elevation & geographical coloration
      if (geo.lat > 27.6 && elev > 1.8) {
        // High Himalayan peaks of northern Arunachal: crisp snowy summits
        const snowT = Math.min((elev - 1.8) / 2.0, 1.0);
        colors[i * 3] = 0.88 + snowT * 0.11;
        colors[i * 3 + 1] = 0.93 + snowT * 0.06;
        colors[i * 3 + 2] = 0.98 + snowT * 0.02;
      } else if (geo.lat > 27.0 && elev > 1.1) {
        // Sub-alpine rocky slopes & high evergreen ridge
        colors[i * 3] = 0.16;
        colors[i * 3 + 1] = 0.38;
        colors[i * 3 + 2] = 0.26;
      } else if (elev < 0.65) {
        // Fertile alluvial Brahmaputra river valley plain (Assam)
        colors[i * 3] = 0.12;
        colors[i * 3 + 1] = 0.46;
        colors[i * 3 + 2] = 0.28;
      } else {
        // Rolling forest hills (Meghalaya, Nagaland, Manipur, Mizoram, Tripura)
        colors[i * 3] = 0.09;
        colors[i * 3 + 1] = 0.34;
        colors[i * 3 + 2] = 0.20;
      }
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const satelliteTexture = createNaturalTerrainTexture();
    const alphaMaskTexture = createSevenSistersAlphaMask(nerGeoJSON);

    const terrainMat = new THREE.MeshStandardMaterial({
      map: satelliteTexture,
      alphaMap: alphaMaskTexture,
      vertexColors: true,
      transparent: true,
      alphaTest: 0.15,
      roughness: 0.78,
      metalness: 0.12,
      side: THREE.DoubleSide
    });

    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.y = 0;
    islandGroup.add(terrainMesh);

    // 6. Radiant Electric Lime Underglow Veil & Glowing Boundaries (NO thick black walls!)
    // Subtle Glowing State Boundary Material
    const boundaryLineMat = new THREE.LineBasicMaterial({
      color: 0xd6fb00,
      linewidth: 1.6,
      transparent: true,
      opacity: 0.90
    });

    // Radiant downward underglow light curtain material
    const curtainMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    const boundaryLinesGroup = new THREE.Group();
    islandGroup.add(boundaryLinesGroup);

    if (nerGeoJSON && nerGeoJSON.features) {
      nerGeoJSON.features.forEach((feature) => {
        const stateName = feature.properties?.ST_NM || feature.properties?.name;
        if (!SEVEN_SISTERS.includes(stateName)) return;

        const polygons =
          feature.geometry.type === 'MultiPolygon'
            ? feature.geometry.coordinates
            : [feature.geometry.coordinates];

        polygons.forEach((poly) => {
          const ring = poly[0];
          if (!ring || ring.length < 3) return;

          const topPoints = [];
          const curtainPositions = [];
          const curtainColors = [];

          for (let p = 0; p < ring.length; p++) {
            const [lng, lat] = ring[p];
            const { x, z } = projectGeo(lng, lat);
            const topY = getTerrainElevation(lng, lat) + 0.08;
            const pt = new THREE.Vector3(x, topY, z);
            topPoints.push(pt);

            if (p < ring.length - 1) {
              const [nextLng, nextLat] = ring[p + 1];
              const { x: nx, z: nz } = projectGeo(nextLng, nextLat);
              const nextTopY = getTerrainElevation(nextLng, nextLat) + 0.08;

              // Quad 1: (p_top, p_bot, next_top)
              // Quad 2: (next_top, p_bot, next_bot)
              const dropH = 1.35;
              // Triangle 1
              curtainPositions.push(x, topY, z);
              curtainColors.push(0.84, 0.98, 0.0, 0.75); // Electric Lime glow

              curtainPositions.push(x, topY - dropH, z);
              curtainColors.push(0.01, 0.15, 0.12, 0.0); // Fades into mist

              curtainPositions.push(nx, nextTopY, nz);
              curtainColors.push(0.84, 0.98, 0.0, 0.75);

              // Triangle 2
              curtainPositions.push(nx, nextTopY, nz);
              curtainColors.push(0.84, 0.98, 0.0, 0.75);

              curtainPositions.push(x, topY - dropH, z);
              curtainColors.push(0.01, 0.15, 0.12, 0.0);

              curtainPositions.push(nx, nextTopY - dropH, nz);
              curtainColors.push(0.01, 0.15, 0.12, 0.0);
            }
          }

          // Top boundary line on terrain surface
          const topGeo = new THREE.BufferGeometry().setFromPoints(topPoints);
          const topLine = new THREE.Line(topGeo, boundaryLineMat);
          boundaryLinesGroup.add(topLine);

          // Radiant luminous curtain draping into valley mist
          if (curtainPositions.length > 0) {
            const curtainGeo = new THREE.BufferGeometry();
            curtainGeo.setAttribute('position', new THREE.Float32BufferAttribute(curtainPositions, 3));
            curtainGeo.setAttribute('color', new THREE.Float32BufferAttribute(curtainColors, 4));
            const curtainMesh = new THREE.Mesh(curtainGeo, curtainMat);
            boundaryLinesGroup.add(curtainMesh);
          }
        });
      });
    }

    // 7. Seven Sisters State Callout Anchor Points (Carefully positioned outside crowded text areas)
    const state3DAnchors = [
      { id: 'arunachal', name: 'ARUNACHAL PRADESH', c: [94.50, 28.10], offset: { x: 7.0, y: 3.5, z: -4.0 } },
      { id: 'assam', name: 'ASSAM', c: [92.46, 26.15], offset: { x: 0.0, y: 4.0, z: -2.0 } },
      { id: 'meghalaya', name: 'MEGHALAYA', c: [91.35, 25.50], offset: { x: -7.5, y: 2.0, z: 0.0 } },
      { id: 'nagaland', name: 'NAGALAND', c: [94.38, 26.05], offset: { x: 8.0, y: 2.0, z: 0.0 } },
      { id: 'manipur', name: 'MANIPUR', c: [93.90, 24.80], offset: { x: 8.0, y: 1.8, z: 2.0 } },
      { id: 'tripura', name: 'TRIPURA', c: [91.80, 23.80], offset: { x: -7.0, y: 1.5, z: 3.0 } },
      { id: 'mizoram', name: 'MIZORAM', c: [92.70, 23.30], offset: { x: 5.0, y: 1.5, z: 5.0 } }
    ];

    labelsGroupRef.current = state3DAnchors.map((st) => {
      const { x, z } = projectGeo(st.c[0], st.c[1]);
      const surfaceY = getTerrainElevation(st.c[0], st.c[1]);
      return {
        ...st,
        pos3D: new THREE.Vector3(x, surfaceY, z),
        label3D: new THREE.Vector3(x + st.offset.x, surfaceY + st.offset.y, z + st.offset.z)
      };
    });

    // 8. Animation Loop
    let startTime = performance.now();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);

      const elapsed = (performance.now() - startTime) * 0.001;

      // Gentle floating bobbing motion for the island
      if (islandGroupRef.current && container) {
        const isMobile = container.clientWidth < 640;
        const baseY = isMobile ? -1.8 : container.clientWidth < 1440 ? -4.0 : -4.5;
        islandGroupRef.current.position.y = baseY + Math.sin(elapsed * 0.7) * 0.22;
      }

      // Smooth mouse parallax interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;

      if (cameraRef.current) {
        cameraRef.current.position.x = mouseRef.current.x;
        cameraRef.current.position.y = 32 - mouseRef.current.y;
        cameraRef.current.lookAt(new THREE.Vector3(0.5, 3.5, 0.0));
      }

      renderer.render(scene, camera);

      // Project 3D callout points to 2D screen coordinates
      if (container && cameraRef.current && islandGroupRef.current) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const islandTransform = islandGroupRef.current.matrixWorld;

        const projected = labelsGroupRef.current.map((st) => {
          // Transform local anchor point to world space
          const anchorWorld = st.pos3D.clone().applyMatrix4(islandTransform);
          const anchorScreen = anchorWorld.clone().project(cameraRef.current);

          // Transform local label position to world space
          const labelWorld = st.label3D.clone().applyMatrix4(islandTransform);
          const labelScreen = labelWorld.clone().project(cameraRef.current);

          const anchorX = ((anchorScreen.x + 1) / 2) * w;
          const anchorY = ((-anchorScreen.y + 1) / 2) * h;
          const labelX = ((labelScreen.x + 1) / 2) * w;
          const labelY = ((-labelScreen.y + 1) / 2) * h;

          return {
            id: st.id,
            name: st.name,
            anchorX,
            anchorY,
            labelX,
            labelY,
            visible: anchorScreen.z < 1.0
          };
        });

        setProjectedLabels(projected);
      }
    };

    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      cameraRef.current.aspect = nw / nh;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(nw, nh);

      if (islandGroupRef.current) {
        if (nw < 640) {
          // Mobile portrait (375x812, 430x932)
          islandGroupRef.current.scale.set(0.25, 0.25, 0.25);
          islandGroupRef.current.position.set(0.1, -1.8, 0);
        } else if (nw < 1024) {
          // Tablet (768x1024)
          islandGroupRef.current.scale.set(0.32, 0.32, 0.32);
          islandGroupRef.current.position.set(0.3, -3.2, 0);
        } else if (nw < 1440) {
          // Laptop (1366x768)
          islandGroupRef.current.scale.set(0.36, 0.36, 0.36);
          islandGroupRef.current.position.set(0.4, -4.0, 0);
        } else {
          // Desktop (1920x1080)
          islandGroupRef.current.scale.set(0.40, 0.40, 0.40);
          islandGroupRef.current.position.set(0.5, -4.5, 0);
        }
      }
    };

    handleResize(); // Initial responsive setup
    animate();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      container.innerHTML = '';
    };
  }, []);

  const handleStateMouseEnter = (stateId) => {
    setHoveredStateId(stateId);
    const data = SEVEN_SISTERS_DATA[stateId];
    if (data) {
      setStateTooltip(data);
    }
  };

  const handleStateMouseLeave = () => {
    setHoveredStateId(null);
    setStateTooltip(null);
  };

  const handleStateClick = (stateId) => {
    if (onSelectState) {
      onSelectState(stateId);
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none' // CRITICAL: Allow mouse-wheel to scroll the document naturally!
      }}
    >
      {/* 3D WebGL Canvas Mount Container */}
      <div
        ref={mountRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none' // Zero mouse-wheel trapping!
        }}
      />

      {/* SVG Callout Leader Lines Overlay */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 20,
          pointerEvents: 'none'
        }}
      >
        {projectedLabels.map((lbl) => {
          if (!lbl.visible) return null;
          const isHovered = hoveredStateId === lbl.id;

          return (
            <g key={lbl.id}>
              {/* Leader Line */}
              <line
                x1={lbl.anchorX}
                y1={lbl.anchorY}
                x2={lbl.labelX}
                y2={lbl.labelY}
                stroke={isHovered ? '#D6FB00' : 'rgba(236, 255, 182, 0.55)'}
                strokeWidth={isHovered ? 1.8 : 1.0}
                style={{ transition: 'stroke 0.2s ease' }}
              />

              {/* Anchor Dot on 3D terrain surface */}
              <circle
                cx={lbl.anchorX}
                cy={lbl.anchorY}
                r={isHovered ? 4.5 : 3.0}
                fill="#D6FB00"
                stroke="#041619"
                strokeWidth={1.2}
                style={{
                  filter: isHovered
                    ? 'drop-shadow(0 0 6px rgba(214, 251, 0, 0.95))'
                    : 'drop-shadow(0 0 3px rgba(214, 251, 0, 0.6))',
                  transition: 'r 0.2s ease'
                }}
              />
            </g>
          );
        })}
      </svg>

      {/* HTML Callout State Labels (Interactive Click & Hover) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 22,
          pointerEvents: 'none'
        }}
      >
        {projectedLabels.map((lbl) => {
          if (!lbl.visible) return null;
          const isHovered = hoveredStateId === lbl.id;

          return (
            <div
              key={lbl.id}
              onMouseEnter={() => handleStateMouseEnter(lbl.id)}
              onMouseLeave={handleStateMouseLeave}
              onClick={() => handleStateClick(lbl.id)}
              style={{
                position: 'absolute',
                left: `${lbl.labelX}px`,
                top: `${lbl.labelY}px`,
                transform: 'translate(-50%, -100%)',
                pointerEvents: 'auto',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                userSelect: 'none'
              }}
            >
              {/* Delicate Editorial Label (Matching Approved Reference Image) */}
              <div
                style={{
                  padding: '2px 6px',
                  color: isHovered ? '#D6FB00' : '#ECFFB6',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  textShadow: isHovered
                    ? '0 0 10px rgba(214, 251, 0, 0.8), 0 2px 6px rgba(0,0,0,0.85)'
                    : '0 2px 8px rgba(0, 0, 0, 0.9)',
                  transition: 'all 0.2s ease'
                }}
                className="neris-callout-label"
              >
                {lbl.name}
              </div>
            </div>
          );
        })}

        {/* State Hover Intelligence Card */}
        {stateTooltip && hoveredStateId && (
          <div
            style={{
              position: 'absolute',
              bottom: '80px',
              right: '36px',
              width: '280px',
              background: 'rgba(4, 22, 25, 0.90)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(214, 251, 0, 0.45)',
              borderRadius: '14px',
              padding: '16px',
              color: '#ECFFB6',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.75), 0 0 20px rgba(214, 251, 0, 0.2)',
              pointerEvents: 'auto',
              animation: 'fadeIn 0.2s ease',
              zIndex: 30
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.90rem', fontWeight: 800, color: '#D6FB00', letterSpacing: '0.04em' }}>
                {stateTooltip.fullName}
              </span>
              <span
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: stateTooltip.riskLevel === 'HIGH' ? 'rgba(239, 68, 68, 0.25)' : 'rgba(214, 251, 0, 0.2)',
                  color: stateTooltip.riskLevel === 'HIGH' ? '#EF4444' : '#D6FB00',
                  border: `1px solid ${stateTooltip.riskLevel === 'HIGH' ? '#EF4444' : '#D6FB00'}`
                }}
              >
                {stateTooltip.riskLevel} RISK
              </span>
            </div>

            <p style={{ margin: '0 0 10px 0', fontSize: '0.72rem', color: 'rgba(229, 245, 242, 0.80)', lineHeight: 1.4 }}>
              {stateTooltip.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.70rem', paddingTop: '8px', borderTop: '1px solid rgba(236, 255, 182, 0.15)' }}>
              <div>
                <span style={{ color: '#91AAA9' }}>Active Alerts: </span>
                <span style={{ fontWeight: 700, color: '#FFFFFF' }}>{stateTooltip.activeIncidents}</span>
              </div>
              <div>
                <span style={{ color: '#91AAA9' }}>Road Passability: </span>
                <span style={{ fontWeight: 700, color: '#D6FB00' }}>{stateTooltip.roadPassability}</span>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <span style={{ color: '#91AAA9' }}>River Status: </span>
                <span style={{ fontWeight: 700, color: '#38BDF8' }}>{stateTooltip.riverSurge}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
