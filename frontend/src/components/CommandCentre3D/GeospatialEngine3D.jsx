import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import nerGeoJSON from '../../data/nerGeoJSON.json';
import {
  projectGeo,
  unprojectGeo,
  getTerrainElevation,
  SEVEN_SISTERS,
  SEVEN_SISTERS_DATA,
  COMMAND_INCIDENTS,
  CENTER_LNG,
  CENTER_LAT
} from './geoUtils';

/**
 * Procedurally generates a high-fidelity satellite surface texture for Northeast India:
 * - Snow-capped Himalayan mountain tops in the north
 * - Deep emerald and moss-green mountain forests across Arunachal, Meghalaya, and the Eastern Hills
 * - Golden-green alluvial Brahmaputra river valley plain
 * - Realistic winding Brahmaputra River system and its braided tributaries
 */
function createSatelliteSurfaceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Base deep charcoal-emerald terrain background
  const baseGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  baseGrad.addColorStop(0, '#102219'); // Northern Tibet/Himalaya border
  baseGrad.addColorStop(0.3, '#143024'); // Arunachal lush slopes
  baseGrad.addColorStop(0.5, '#1b3d2b'); // Assam plain
  baseGrad.addColorStop(0.8, '#132c20'); // Meghalaya & Eastern Hills
  baseGrad.addColorStop(1, '#0e241b'); // Southern Mizoram / Tripura
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // 1. High Himalayan Snow & Alpine Rock (Northern Arunachal: top 25% of texture)
  for (let i = 0; i < 350; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 240;
    const rad = 15 + Math.random() * 45;
    const snowGrad = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const alpha = 0.35 + Math.random() * 0.45;
    snowGrad.addColorStop(0, `rgba(240, 248, 255, ${alpha})`);
    snowGrad.addColorStop(0.5, `rgba(180, 210, 225, ${alpha * 0.6})`);
    snowGrad.addColorStop(1, 'rgba(30, 60, 45, 0)');
    ctx.fillStyle = snowGrad;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Dense Mountain Forest Ridges (Emerald, Pine, and Moss shading)
  for (let i = 0; i < 750; i++) {
    const x = Math.random() * 1024;
    const y = 150 + Math.random() * 850;
    const rad = 25 + Math.random() * 65;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const isLush = Math.random() > 0.4;
    const color = isLush ? 'rgba(24, 76, 52, 0.45)' : 'rgba(16, 52, 36, 0.55)';
    grad.addColorStop(0, color);
    grad.addColorStop(0.7, 'rgba(10, 34, 24, 0.2)');
    grad.addColorStop(1, 'rgba(8, 26, 18, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Brahmaputra River Valley Fertile Alluvial Plains (Central horizontal ribbon)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 460);
  ctx.bezierCurveTo(300, 440, 700, 360, 1024, 320);
  ctx.lineWidth = 140;
  ctx.strokeStyle = 'rgba(28, 82, 54, 0.4)';
  ctx.stroke();
  ctx.restore();

  // 4. Brahmaputra Main Stem River Channel (Braided Cyan & Aqua Waters)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(980, 310); // Sadiya / Eastern river entrance
  ctx.bezierCurveTo(800, 340, 650, 410, 480, 440);
  ctx.bezierCurveTo(320, 470, 180, 490, 40, 520); // Dhubri western exit
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#0284c7';
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 14;
  ctx.stroke();

  // Braided River channels and sandbars
  ctx.beginPath();
  ctx.moveTo(960, 320);
  ctx.bezierCurveTo(790, 355, 630, 420, 460, 450);
  ctx.bezierCurveTo(300, 480, 160, 500, 50, 525);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#38bdf8';
  ctx.stroke();

  // Barak River Channel (Southern Assam)
  ctx.beginPath();
  ctx.moveTo(560, 680);
  ctx.bezierCurveTo(460, 690, 360, 710, 260, 730);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#0ea5e9';
  ctx.stroke();

  // Siang, Subansiri, and Lohit mountain river tributaries
  ctx.beginPath();
  ctx.moveTo(850, 120);
  ctx.bezierCurveTo(860, 200, 840, 280, 830, 340);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38bdf8';
  ctx.stroke();
  ctx.restore();

  // Subtle tactical geospatial grid overlay
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.04)';
  ctx.lineWidth = 1;
  const gridSize = 64;
  for (let x = 0; x <= 1024; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1024);
    ctx.stroke();
  }
  for (let y = 0; y <= 1024; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export const GeospatialEngine3D = ({
  selectedStateId = null,
  onSelectState,
  selectedIncident = null,
  onSelectIncident,
  activeLayers = {
    terrain: true,
    boundaries: true,
    incidents: true,
    hazards: true,
    rainfall: false,
    riverLevels: false,
    landslideRisk: true
  },
  cameraAction = null,
  onResetCameraAction
}) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const animFrameRef = useRef(null);
  const controlsStateRef = useRef({
    isDragging: false,
    prevMouseX: 0,
    prevMouseY: 0,
    rotAngle: 0.35, // Orbit angle in radians
    pitchAngle: 0.78, // ~45 deg pitch
    distance: 72, // Camera zoom distance
    autoRotate: true,
    targetLookAt: new THREE.Vector3(0, 0, 0),
    currentLookAt: new THREE.Vector3(0, 0, 0),
    targetPosition: new THREE.Vector3(0, 48, 56),
    isTransitioning: false,
    transitionStartTime: 0,
    transitionDuration: 1.2,
    fromLookAt: new THREE.Vector3(),
    fromPosition: new THREE.Vector3()
  });

  const [stateLabels, setStateLabels] = useState([]);
  const [hoveredState, setHoveredState] = useState(null);
  const [hoveredIncident, setHoveredIncident] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0, visible: false, data: null });

  // Boundary lines and marker meshes refs
  const boundaryLinesGroupRef = useRef(new THREE.Group());
  const markersGroupRef = useRef(new THREE.Group());
  const terrainMeshRef = useRef(null);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseVecRef = useRef(new THREE.Vector2());

  // Initialize Scene, Camera, Terrain, Boundaries, Lighting
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene setup with atmospheric fog in Deep Forest Green
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04181B);
    scene.fog = new THREE.FogExp2(0x04181B, 0.0075);
    sceneRef.current = scene;

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 500);
    camera.position.set(0, 48, 56);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 4. Atmospheric & Directional Lighting
    const ambientLight = new THREE.AmbientLight(0xeaf1e8, 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.4);
    sunLight.position.set(40, 75, 45);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 160;
    sunLight.shadow.camera.left = -50;
    sunLight.shadow.camera.right = 50;
    sunLight.shadow.camera.top = 50;
    sunLight.shadow.camera.bottom = -50;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Natural Forest Green rim back-light for atmospheric spatial depth
    const rimLight = new THREE.DirectionalLight(0x287a45, 0.85);
    rimLight.position.set(-50, 30, -50);
    scene.add(rimLight);

    // 5. Realistic 3D Seven Sisters Terrain Mesh
    const terrainWidth = 108;
    const terrainHeight = 108;
    const segments = 160;
    const terrainGeo = new THREE.PlaneGeometry(terrainWidth, terrainHeight, segments, segments);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const geo = unprojectGeo(x, z);
      const elev = getTerrainElevation(geo.lng, geo.lat);
      posAttr.setY(i, elev);
    }
    terrainGeo.computeVertexNormals();

    const satelliteTexture = createSatelliteSurfaceTexture();
    const terrainMat = new THREE.MeshStandardMaterial({
      map: satelliteTexture,
      roughness: 0.85,
      metalness: 0.12,
      flatShading: false
    });

    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.receiveShadow = true;
    terrainMesh.castShadow = true;
    scene.add(terrainMesh);
    terrainMeshRef.current = terrainMesh;

    // 6. Project Seven Sisters GeoJSON Boundaries
    const boundaryGroup = new THREE.Group();
    scene.add(boundaryGroup);
    boundaryLinesGroupRef.current = boundaryGroup;

    if (nerGeoJSON && nerGeoJSON.features) {
      nerGeoJSON.features.forEach((feature) => {
        const stateName = feature.properties?.ST_NM || feature.properties?.name;
        if (!SEVEN_SISTERS.includes(stateName)) return; // Strictly Seven Sisters

        const stateKey = Object.keys(SEVEN_SISTERS_DATA).find(
          (k) => SEVEN_SISTERS_DATA[k].name.toLowerCase() === stateName.toLowerCase()
        );

        const polygons =
          feature.geometry.type === 'MultiPolygon'
            ? feature.geometry.coordinates
            : [feature.geometry.coordinates];

        polygons.forEach((poly) => {
          const ring = poly[0];
          if (!ring || ring.length < 3) return;

          const points = [];
          for (let p = 0; p < ring.length; p++) {
            const [lng, lat] = ring[p];
            const { x, z } = projectGeo(lng, lat);
            const y = getTerrainElevation(lng, lat) + 0.12; // Slight vertical offset to eliminate z-fighting
            points.push(new THREE.Vector3(x, y, z));
          }

          const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
          const lineMat = new THREE.LineBasicMaterial({
            color: new THREE.Color(0x287a45), // Natural Forest Green tactical outline
            linewidth: 2,
            transparent: true,
            opacity: 0.85
          });

          const line = new THREE.Line(lineGeo, lineMat);
          line.userData = { stateId: stateKey, stateName };
          boundaryGroup.add(line);
        });
      });
    }

    // 7. 3D Floating State Labels Setup
    const labelsData = Object.keys(SEVEN_SISTERS_DATA).map((key) => {
      const state = SEVEN_SISTERS_DATA[key];
      const { x, z } = projectGeo(state.centroid[0], state.centroid[1]);
      const y = getTerrainElevation(state.centroid[0], state.centroid[1]) + 1.4;
      return {
        id: state.id,
        name: state.name.toUpperCase(),
        worldPos: new THREE.Vector3(x, y, z),
        screenX: 0,
        screenY: 0,
        visible: true,
        riskLevel: state.riskLevel,
        activeIncidents: state.activeIncidents
      };
    });
    setStateLabels(labelsData);

    // 8. 3D Incident & Hazard Markers
    const markersGroup = new THREE.Group();
    scene.add(markersGroup);
    markersGroupRef.current = markersGroup;

    COMMAND_INCIDENTS.forEach((inc) => {
      const { x, z } = projectGeo(inc.lng, inc.lat);
      const y = getTerrainElevation(inc.lng, inc.lat) + 0.35;

      const markerObj = new THREE.Group();
      markerObj.position.set(x, y, z);
      markerObj.userData = { incident: inc };

      // Pulsing outer beacon cylinder/halo
      const haloGeo = new THREE.RingGeometry(0.35, 0.75, 24);
      haloGeo.rotateX(-Math.PI / 2);
      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(inc.severityColor || 0xef4444),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.name = 'halo';
      markerObj.add(haloMesh);

      // Core floating beacon marker
      const pinGeo = new THREE.SphereGeometry(0.42, 16, 16);
      const pinMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(inc.severityColor || 0xef4444),
        emissive: new THREE.Color(inc.severityColor || 0xef4444),
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8
      });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.y = 0.55;
      pinMesh.name = 'pin';
      markerObj.add(pinMesh);

      // Vertical beacon light beam
      const beamGeo = new THREE.CylinderGeometry(0.04, 0.08, 1.8, 8);
      const beamMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(inc.severityColor || 0xef4444),
        transparent: true,
        opacity: 0.55
      });
      const beamMesh = new THREE.Mesh(beamGeo, beamMat);
      beamMesh.position.y = 0.9;
      markerObj.add(beamMesh);

      markersGroup.add(markerObj);
    });

    // 9. Resize Listener
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 10. Animation & Cinematic Camera Orbit Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();
      const ctrl = controlsStateRef.current;

      // Smooth camera orbit
      if (ctrl.autoRotate && !ctrl.isDragging && !ctrl.isTransitioning) {
        ctrl.rotAngle += delta * 0.065; // Slow, majestic 360-degree orbit
      }

      // Smooth transition interpolations (when focusing on a state)
      if (ctrl.isTransitioning) {
        const progress = Math.min(1, (time - ctrl.transitionStartTime) / ctrl.transitionDuration);
        const ease = 1 - Math.pow(1 - progress, 3); // Cubic ease out

        ctrl.currentLookAt.lerpVectors(ctrl.fromLookAt, ctrl.targetLookAt, ease);
        camera.position.lerpVectors(ctrl.fromPosition, ctrl.targetPosition, ease);
        camera.lookAt(ctrl.currentLookAt);

        if (progress >= 1) {
          ctrl.isTransitioning = false;
        }
      } else {
        // Standard orbital position calculation
        const x = ctrl.currentLookAt.x + Math.sin(ctrl.rotAngle) * Math.cos(ctrl.pitchAngle) * ctrl.distance;
        const z = ctrl.currentLookAt.z + Math.cos(ctrl.rotAngle) * Math.cos(ctrl.pitchAngle) * ctrl.distance;
        const y = ctrl.currentLookAt.y + Math.sin(ctrl.pitchAngle) * ctrl.distance;

        camera.position.set(x, Math.max(14, y), z);
        camera.lookAt(ctrl.currentLookAt);
      }

      // Pulse incident markers
      markersGroup.children.forEach((marker) => {
        const halo = marker.getObjectByName('halo');
        if (halo) {
          const s = 1 + Math.sin(time * 3.5 + marker.position.x) * 0.35;
          halo.scale.set(s, s, s);
        }
        const pin = marker.getObjectByName('pin');
        if (pin) {
          pin.position.y = 0.55 + Math.sin(time * 2.5 + marker.position.z) * 0.12;
        }
      });

      // Project 3D state labels to 2D screen coordinates
      const w = container.clientWidth;
      const h = container.clientHeight;
      const halfW = w / 2;
      const halfH = h / 2;

      setStateLabels((prevLabels) =>
        prevLabels.map((lbl) => {
          const clonePos = lbl.worldPos.clone();
          clonePos.project(camera);

          // Visible if in front of camera
          const isVisible = clonePos.z < 1;
          const screenX = clonePos.x * halfW + halfW;
          const screenY = -clonePos.y * halfH + halfH;

          return {
            ...lbl,
            screenX,
            screenY,
            visible: isVisible
          };
        })
      );

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.domElement.remove();
      }
    };
  }, []);

  // Handle Layer Visibility Toggles
  useEffect(() => {
    if (terrainMeshRef.current) {
      terrainMeshRef.current.visible = Boolean(activeLayers.terrain);
    }
    if (boundaryLinesGroupRef.current) {
      boundaryLinesGroupRef.current.visible = Boolean(activeLayers.boundaries);
    }
    if (markersGroupRef.current) {
      markersGroupRef.current.visible = Boolean(activeLayers.incidents || activeLayers.hazards);
    }
  }, [activeLayers]);

  // Handle State Selection Camera Fly-To & Highlight
  useEffect(() => {
    if (!selectedStateId || !cameraRef.current) return;
    const stateData = SEVEN_SISTERS_DATA[selectedStateId];
    if (!stateData) return;

    const { x, z } = projectGeo(stateData.centroid[0], stateData.centroid[1]);
    const y = getTerrainElevation(stateData.centroid[0], stateData.centroid[1]);

    const ctrl = controlsStateRef.current;
    ctrl.autoRotate = false; // Pause rotation on state focus
    ctrl.isTransitioning = true;
    ctrl.transitionStartTime = performance.now() / 1000;
    ctrl.fromLookAt.copy(ctrl.currentLookAt);
    ctrl.fromPosition.copy(cameraRef.current.position);

    ctrl.targetLookAt.set(x, y, z);
    // Smooth zoomed-in perspective over the focused state
    ctrl.targetPosition.set(x + 12, y + 20, z + 24);

    // Highlight selected state boundary in Electric Lime
    if (boundaryLinesGroupRef.current) {
      boundaryLinesGroupRef.current.children.forEach((line) => {
        const isTarget = line.userData?.stateId === selectedStateId;
        line.material.color.setHex(isTarget ? 0xd6fb00 : 0x287a45);
        line.material.opacity = isTarget ? 1.0 : 0.65;
        line.material.linewidth = isTarget ? 4 : 2;
      });
    }
  }, [selectedStateId]);

  // Handle External Camera Actions (from floating toolbar)
  useEffect(() => {
    if (!cameraAction) return;
    const ctrl = controlsStateRef.current;

    switch (cameraAction.type) {
      case 'ZOOM_IN':
        ctrl.distance = Math.max(28, ctrl.distance - 10);
        break;
      case 'ZOOM_OUT':
        ctrl.distance = Math.min(115, ctrl.distance + 10);
        break;
      case 'TOGGLE_ROTATE':
        ctrl.autoRotate = !ctrl.autoRotate;
        break;
      case 'RESET_NORTH':
        ctrl.rotAngle = 0;
        break;
      case 'TILT':
        // Toggle between 45 deg isometric, 25 deg low-altitude horizon, and 75 deg top-down
        ctrl.pitchAngle = ctrl.pitchAngle < 0.6 ? 0.78 : ctrl.pitchAngle < 1.0 ? 1.25 : 0.45;
        break;
      case 'RESET_REGIONAL':
        ctrl.targetLookAt.set(0, 0, 0);
        ctrl.distance = 72;
        ctrl.pitchAngle = 0.78;
        ctrl.rotAngle = 0.35;
        ctrl.autoRotate = true;
        ctrl.isTransitioning = true;
        ctrl.transitionStartTime = performance.now() / 1000;
        ctrl.fromLookAt.copy(ctrl.currentLookAt);
        ctrl.fromPosition.copy(cameraRef.current.position);
        ctrl.targetPosition.set(0, 48, 56);
        if (boundaryLinesGroupRef.current) {
          boundaryLinesGroupRef.current.children.forEach((line) => {
            line.material.color.setHex(0x20c9bd);
            line.material.opacity = 0.95;
          });
        }
        if (onSelectState) onSelectState(null);
        break;
      default:
        break;
    }

    if (onResetCameraAction) onResetCameraAction();
  }, [cameraAction, onResetCameraAction, onSelectState]);

  // Interactive Mouse Drag (Manual Camera Orbit / Tilt)
  const handleMouseDown = useCallback((e) => {
    if (e.button !== 0) return;
    controlsStateRef.current.isDragging = true;
    controlsStateRef.current.prevMouseX = e.clientX;
    controlsStateRef.current.prevMouseY = e.clientY;
  }, []);

  const handleMouseMove = useCallback((e) => {
    const ctrl = controlsStateRef.current;
    if (ctrl.isDragging) {
      const deltaX = e.clientX - ctrl.prevMouseX;
      const deltaY = e.clientY - ctrl.prevMouseY;

      ctrl.rotAngle -= deltaX * 0.006;
      ctrl.pitchAngle = Math.max(0.25, Math.min(1.45, ctrl.pitchAngle + deltaY * 0.004));

      ctrl.prevMouseX = e.clientX;
      ctrl.prevMouseY = e.clientY;
    }

    // Raycasting for incident markers
    if (containerRefHasHover(e)) {
      checkMarkerHover(e);
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    controlsStateRef.current.isDragging = false;
  }, []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const ctrl = controlsStateRef.current;
    ctrl.distance = Math.max(24, Math.min(125, ctrl.distance + e.deltaY * 0.05));
  }, []);

  const containerRefHasHover = (e) => {
    const rect = mountRef.current?.getBoundingClientRect();
    return (
      rect &&
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom
    );
  };

  const checkMarkerHover = (e) => {
    if (!mountRef.current || !cameraRef.current || !markersGroupRef.current) return;
    const rect = mountRef.current.getBoundingClientRect();
    mouseVecRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseVecRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseVecRef.current, cameraRef.current);
    const intersects = raycasterRef.current.intersectObjects(markersGroupRef.current.children, true);

    if (intersects.length > 0) {
      let root = intersects[0].object;
      while (root.parent && root.parent !== markersGroupRef.current) {
        root = root.parent;
      }
      const inc = root.userData?.incident;
      if (inc) {
        setHoveredIncident(inc);
        setTooltipPos({
          x: e.clientX,
          y: e.clientY - 25,
          visible: true,
          data: inc
        });
        return;
      }
    }

    setHoveredIncident(null);
    setTooltipPos((prev) => ({ ...prev, visible: false }));
  };

  const handleCanvasClick = (e) => {
    if (!mountRef.current || !cameraRef.current || !markersGroupRef.current) return;
    const rect = mountRef.current.getBoundingClientRect();
    mouseVecRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseVecRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseVecRef.current, cameraRef.current);
    const intersects = raycasterRef.current.intersectObjects(markersGroupRef.current.children, true);

    if (intersects.length > 0) {
      let root = intersects[0].object;
      while (root.parent && root.parent !== markersGroupRef.current) {
        root = root.parent;
      }
      const inc = root.userData?.incident;
      if (inc && onSelectIncident) {
        onSelectIncident(inc);
      }
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        userSelect: 'none'
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      onClick={handleCanvasClick}
    >
      {/* 3D WebGL Canvas Mount */}
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

      {/* Floating 3D State Labels */}
      {stateLabels.map(
        (lbl) =>
          lbl.visible && (
            <div
              key={lbl.id}
              onClick={(e) => {
                e.stopPropagation();
                if (onSelectState) onSelectState(lbl.id);
              }}
              style={{
                position: 'absolute',
                left: `${lbl.screenX}px`,
                top: `${lbl.screenY}px`,
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'auto',
                cursor: 'pointer',
                transition: 'transform 0.15s ease, opacity 0.2s ease',
                zIndex: 20
              }}
              className="state-3d-billboard"
              title={`Click to focus on ${lbl.name}`}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2px'
                }}
              >
                <div
                  style={{
                    color: selectedStateId === lbl.id ? '#082B29' : '#F7F8F2',
                    fontSize: selectedStateId === lbl.id ? '13px' : '11px',
                    fontWeight: 900,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    textShadow:
                      selectedStateId === lbl.id
                        ? 'none'
                        : '0 0 8px rgba(4, 24, 27, 0.95), 0 2px 4px #000',
                    background:
                      selectedStateId === lbl.id
                        ? '#D6FB00'
                        : 'rgba(4, 24, 27, 0.85)',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    border:
                      selectedStateId === lbl.id
                        ? '1px solid #D6FB00'
                        : '1px solid rgba(214, 251, 0, 0.25)',
                    boxShadow:
                      selectedStateId === lbl.id
                        ? '0 0 16px rgba(214, 251, 0, 0.65)'
                        : '0 4px 12px rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(6px)'
                  }}
                >
                  {lbl.name}
                </div>
                {lbl.activeIncidents > 0 && (
                  <span
                    style={{
                      background: '#EF4444',
                      color: '#FFF',
                      fontSize: '9px',
                      fontWeight: 800,
                      padding: '1px 5px',
                      borderRadius: '999px',
                      boxShadow: '0 0 8px rgba(239, 68, 68, 0.8)'
                    }}
                  >
                    {lbl.activeIncidents} {lbl.activeIncidents === 1 ? 'Alert' : 'Alerts'}
                  </span>
                )}
              </div>
            </div>
          )
      )}

      {/* Hover Incident Tooltip */}
      {tooltipPos.visible && tooltipPos.data && (
        <div
          style={{
            position: 'fixed',
            left: `${tooltipPos.x + 12}px`,
            top: `${tooltipPos.y - 20}px`,
            background: 'rgba(4, 24, 27, 0.95)',
            border: `1.5px solid ${tooltipPos.data.severityColor || '#D6FB00'}`,
            borderRadius: '8px',
            padding: '8px 12px',
            color: '#F7F8F2',
            zIndex: 100,
            pointerEvents: 'none',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.75)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: tooltipPos.data.severityColor || '#EF4444',
                boxShadow: `0 0 8px ${tooltipPos.data.severityColor || '#EF4444'}`
              }}
            />
            <span style={{ fontSize: '12px', fontWeight: 800, color: '#F7F8F2' }}>{tooltipPos.data.title}</span>
            <span
              style={{
                fontSize: '10px',
                padding: '1px 5px',
                borderRadius: '4px',
                background: 'rgba(239, 68, 68, 0.2)',
                color: tooltipPos.data.severityColor || '#EF4444',
                fontWeight: 700
              }}
            >
              {tooltipPos.data.severity}
            </span>
          </div>
          <div style={{ fontSize: '11px', color: '#BAC8BE' }}>
            📍 {tooltipPos.data.location}
          </div>
          <div style={{ fontSize: '10px', color: '#D6FB00', marginTop: '2px', fontWeight: 600 }}>
            Click marker to inspect operational telemetry
          </div>
        </div>
      )}
    </div>
  );
};
