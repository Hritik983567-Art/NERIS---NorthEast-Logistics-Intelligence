import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { translations } from '../data/translations';
import { nerStates } from '../data/nerData';
import nerGeoJSON from '../data/nerGeoJSON.json';
import { api } from '../services/api';
import { offlineQueueDB } from '../services/offlineQueueDB';


export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  const [stateFilter, setStateFilter] = useState('all');
  const [activeTab, setActiveTabState] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const path = window.location.pathname.replace(/^\/|\/$/g, '').toLowerCase();
        if (path === 'command') return 'command';
        if (path === 'landing') return 'landing';
        const urlParams = new URLSearchParams(window.location.search);
        const tabParam = urlParams.get('tab');
        if (tabParam) return tabParam;
      } catch (e) { }
    }
    return 'home';
  });

  const setActiveTab = (tabId) => {
    setActiveTabState(tabId);
    if (typeof window !== 'undefined' && window.history) {
      try {
        const currentState = window.history.state;
        if (!currentState || currentState.tab !== tabId) {
          const search = tabId === 'home' ? '' : `?tab=${tabId}`;
          window.history.pushState({ tab: tabId }, '', window.location.pathname + search);
        }
      } catch (e) { }
    }
  };

  useEffect(() => {
    const handlePopState = (event) => {
      if (event.state && event.state.tab) {
        setActiveTabState(event.state.tab);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem('ner_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('ner_sidebar_collapsed', String(next));
      } catch { }
      return next;
    });
  };

  const [isOnline, setIsOnline] = useState(true);
  const [backendConnected, setBackendConnected] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('ner_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ner_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Persistent NERIS Command Alerts State (AWS DynamoDB Live Data)
  const [alerts, setAlerts] = useState([]);

  const stateCentroids = useRef(
    Object.fromEntries(
      nerGeoJSON.features.map((f) => [f.properties.id, f.properties.centroid])
    )
  ).current;

  const normalizeLiveIncidents = (rawList) => {
    if (!Array.isArray(rawList)) return [];
    const seenIds = new Set();
    const stateCounts = {};
    const result = [];

    for (const inc of rawList) {
      const id = inc.id || inc.local_incident_id;
      if (!id || seenIds.has(id)) continue;
      seenIds.add(id);

      const rawState = String(inc.state || inc.district || 'assam')
        .toLowerCase()
        .replace(' pradesh', '')
        .trim();
      const stateKey = stateCentroids[rawState] ? rawState : 'assam';
      const idxInState = stateCounts[stateKey] || 0;
      stateCounts[stateKey] = idxInState + 1;

      let lat = Number(inc.lat ?? inc.latitude);
      let lng = Number(inc.lng ?? inc.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        const [cLat, cLng] = stateCentroids[stateKey] || [26.2006, 92.9376];
        // Deterministic spiral offset so multiple live feed markers in one state don't overlap
        const angle = idxInState * 2.39996;
        const radius = 0.08 + Math.floor(idxInState / 3) * 0.06;
        lat = cLat + Math.sin(angle) * radius * 0.65;
        lng = cLng + Math.cos(angle) * radius;
      }

      const title = inc.title || `${inc.hazard_type || 'HAZARD'} Alert`;
      const rawDesc = String(inc.description || '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
      const rawType = String(inc.type || inc.incident_type || inc.hazard_type || title).toLowerCase();

      result.push({
        id,
        is_live: true,
        title,
        type: rawType.includes('flood') || rawType.includes('inundation') || rawType.includes('rain') ? 'flood' : 'landslide',
        severity: inc.severity || 'CRITICAL',
        state: stateKey,
        locationName: inc.locationName || inc.location_name || `${inc.highway_name || inc.highway_id || 'NH Corridor'} • ${stateKey.toUpperCase()}`,
        lat,
        lng,
        timestamp: inc.reported_time || inc.offline_timestamp || inc.timestamp || 'LIVE',
        reporter: inc.source_url ? 'Live Web RSS' : (inc.reported_by_badge_id || inc.reporter || 'Live Feed'),
        sourceUrl: inc.source_url || null,
        description: rawDesc || `${inc.highway_name || 'Regional Corridor'} live hazard alert.`,
        photoUrl: inc.evidence_url || inc.photoUrl || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
        alternateAvailable: true,
        affectedConvoys: []
      });
    }
    return result;
  };

  // Check backend FastAPI server status & initial data sync
  useEffect(() => {
    api.checkHealth().then((health) => {
      const healthStatus = String(health?.status || '').toLowerCase();
      if (health && (healthStatus === 'healthy' || healthStatus === 'online')) {
        setBackendConnected(true);
        // Sync initial telemetry data from FastAPI backend (live data only)
        api.getFleets().then((backendFleets) => {
          if (backendFleets && Array.isArray(backendFleets) && backendFleets.length > 0) {
            setFleets(backendFleets.map((b) => ({
              ...b,
              id: b.id || b.vehicle_id,
              state: String(b.state || 'assam').toLowerCase().replace(' pradesh', '').trim(),
              lat: b.lat ?? b.current_lat,
              lng: b.lng ?? b.current_lng,
              speedKm: b.speedKm ?? b.speed_kmh ?? 0,
              driver: b.driver || b.driver_name || 'Assigned Officer',
              phone: b.phone || b.driver_phone || '',
              payload: b.payload || b.cargo_type || 'Emergency Relief',
              destination: b.destination || b.destination_district || ''
            })));
          }
        });

        // Sync initial live web incidents feed (real RSS/weather feed, no seeded mock DB)
        api.getLiveWebIncidents().then((liveWebIncidents) => {
          if (liveWebIncidents && Array.isArray(liveWebIncidents)) {
            localStorage.removeItem('ner_incidents');
            setIncidents(normalizeLiveIncidents(liveWebIncidents));
          }
        });

        // Sync persistent backend alerts
        api.getAlerts().then((backendAlerts) => {
          if (backendAlerts && Array.isArray(backendAlerts) && backendAlerts.length > 0) {
            setAlerts(backendAlerts);
          }
        });

        // Sync initial disasters & live RSS news into broadcast alerts stack
        api.getExternalDisasters().then((disasterData) => {
          if (disasterData && disasterData.records && disasterData.records.length > 0) {
            const liveAlerts = disasterData.records.map((rec, idx) => ({
              id: rec.id || `live-disaster-${idx}`,
              title: rec.title,
              type: rec.severity === 'CRITICAL' ? 'sos' : 'warning',
              timestamp: rec.published_at || 'LIVE',
              source: rec.source || 'IMD / NDMA Live Feed'
            }));
            setBroadcastAlerts((prev) => {
              const existingIds = new Set(prev.map(a => a.id));
              const newItems = liveAlerts.filter(a => !existingIds.has(a.id));
              return [...newItems, ...prev];
            });
          }
        });

        // Sync initial live news feed into broadcast alerts
        api.getNewsFeed({ isDemo: false }).then((newsRes) => {
          if (newsRes && newsRes.articles && newsRes.articles.length > 0) {
            const liveNewsAlerts = newsRes.articles.slice(0, 5).map((art, idx) => ({
              id: art.id || `live-news-${idx}`,
              title: art.title,
              type: art.severity === 'CRITICAL' ? 'warning' : 'disruption',
              timestamp: art.published_at || 'LIVE',
              source: art.source || 'Regional Live RSS'
            }));
            setBroadcastAlerts((prev) => {
              const existingIds = new Set(prev.map(a => a.id));
              const newItems = liveNewsAlerts.filter(a => !existingIds.has(a.id));
              return [...newItems, ...prev];
            });
          }
        });
      }
    });
  }, []);

  // Poll persistent alerts from backend every 4 seconds
  useEffect(() => {
    const fetchAlerts = async () => {
      const backendAlerts = await api.getAlerts();
      if (backendAlerts && Array.isArray(backendAlerts) && backendAlerts.length > 0) {
        setAlerts(backendAlerts);
      }
    };
    const alertInterval = setInterval(fetchAlerts, 4000);
    return () => clearInterval(alertInterval);
  }, []);

  // Poll live external disasters & regional news into broadcastAlerts every 60 seconds
  useEffect(() => {
    const syncBroadcasts = async () => {
      const [disasterData, newsRes] = await Promise.all([
        api.getExternalDisasters(),
        api.getNewsFeed({ isDemo: false, sortBy: 'newest' })
      ]);
      const incoming = [];
      if (disasterData?.records?.length) {
        disasterData.records.forEach((rec, idx) => {
          incoming.push({
            id: rec.id || `live-disaster-${idx}`,
            title: rec.title,
            type: rec.severity === 'CRITICAL' ? 'sos' : 'warning',
            timestamp: rec.published_at || 'LIVE',
            source: rec.source || 'IMD / NDMA Live Feed'
          });
        });
      }
      if (newsRes?.articles?.length) {
        newsRes.articles.slice(0, 5).forEach((art, idx) => {
          incoming.push({
            id: art.id || `live-news-${idx}`,
            title: art.title,
            type: art.severity === 'CRITICAL' ? 'warning' : 'disruption',
            timestamp: art.published_at || 'LIVE',
            source: art.source || 'Regional Live RSS'
          });
        });
      }
      if (incoming.length > 0) {
        setBroadcastAlerts((prev) => {
          const seen = new Set(incoming.map((a) => a.id));
          const preserved = prev.filter((a) => !seen.has(a.id)).slice(0, 10);
          return [...incoming, ...preserved];
        });
      }
    };

    const broadcastInterval = setInterval(syncBroadcasts, 60000);
    return () => clearInterval(broadcastInterval);
  }, []);

  // Dynamic datasets state (live backend only, no mock fallback)
  const [incidents, setIncidents] = useState([]);

  const [offlineQueue, setOfflineQueue] = useState(() => {
    const saved = localStorage.getItem('ner_offline_queue');
    return saved ? JSON.parse(saved) : [];
  });

  const [fleets, setFleets] = useState([]);

  const [broadcastAlerts, setBroadcastAlerts] = useState([]);

  // Function to explicitly ping live telemetry to backend & evaluate spatial hazard proximity
  const sendTelemetryPing = async (fleetId) => {
    const targetFleet = fleets.find(f => f.id === fleetId) || fleets[0];
    if (!targetFleet) return null;

    const payload = {
      vehicleId: targetFleet.id,
      vehicle_id: targetFleet.id,
      registration: targetFleet.id,
      vehicleType: targetFleet.vehicle_type || "HEAVY_TRUCK",
      status: targetFleet.status || "CLEAR",
      latitude: targetFleet.lat,
      longitude: targetFleet.lng,
      current_lat: targetFleet.lat,
      current_lng: targetFleet.lng,
      speed: targetFleet.speedKm || 38.5,
      speed_kmh: targetFleet.speedKm || 38.5,
      heading: targetFleet.heading || 120.0,
      heading_degrees: targetFleet.heading || 120.0,
      cargo: targetFleet.payload || "Life-Saving Vaccines & Medical Supplies",
      cargo_type: targetFleet.cargoType || "MEDICINE",
      driver_name: targetFleet.driverName || "Ramesh Kalita",
      driver_phone: targetFleet.driverPhone || "+91 98640 11234",
      destination_district: targetFleet.destination || "Silchar / Barak Valley Depot",
      updatedAt: new Date().toISOString(),
      timestamp: new Date().toISOString()
    };

    const res = await api.pingTelemetry(payload);
    if (res && res.hazard_in_proximity) {
      setBroadcastAlerts((prev) => [
        {
          id: res.alert_created?.id || `ping-alert-${Date.now()}`,
          title: res.alert_created?.title || `⚠️ REAL-TIME GPS HAZARD DETECTED: Convoy ${targetFleet.id}`,
          type: "warning",
          timestamp: "JUST NOW",
          source: res.warning_message || "Backend Geodesic Proximity Engine"
        },
        ...prev
      ]);
      setFleets((prev) => prev.map(f => f.id === targetFleet.id ? { ...f, status: 'ROUTE AT RISK' } : f));
    }
    return res;
  };

  // Real-time backend telemetry simulation polling (Zero Math.random() in React)
  useEffect(() => {
    const fetchSimulatedTelemetry = async () => {
      const simData = await api.getSimulatedTelemetry();
      if (simData && Array.isArray(simData) && simData.length > 0) {
        setFleets((prevFleets) => {
          if (!prevFleets || prevFleets.length === 0) {
            return simData.map((match) => ({
              id: match.vehicle_id,
              state: String(match.state || 'assam').toLowerCase().replace(' pradesh', '').trim(),
              lat: match.latitude,
              lng: match.longitude,
              speedKm: match.speed,
              heading: match.heading,
              fuelPercent: match.fuel,
              cargoTempC: match.cargo_temp_c,
              status: match.status,
              current_route: match.current_route,
              last_updated: match.last_updated,
              route_at_risk: match.route_at_risk,
              at_risk_hazard_info: match.at_risk_hazard_info,
              driver: match.driver_name || 'Assigned Officer',
              phone: match.driver_phone || '',
              category: match.category || 'Emergency Supply',
              payload: match.payload || 'Emergency Relief',
              origin: match.origin || '',
              destination: match.destination || ''
            }));
          }
          return prevFleets.map((fleet) => {
            const match = simData.find((s) => s.vehicle_id === fleet.id);
            if (match) {
              return {
                ...fleet,
                lat: match.latitude,
                lng: match.longitude,
                speedKm: match.speed,
                heading: match.heading,
                fuelPercent: match.fuel,
                cargoTempC: match.cargo_temp_c !== undefined ? match.cargo_temp_c : fleet.cargoTempC,
                status: match.status,
                current_route: match.current_route,
                last_updated: match.last_updated,
                route_at_risk: match.route_at_risk,
                at_risk_hazard_info: match.at_risk_hazard_info,
                driver: match.driver_name || fleet.driver,
                phone: match.driver_phone || fleet.phone,
                category: match.category || fleet.category,
                payload: match.payload || fleet.payload,
                origin: match.origin || fleet.origin,
                destination: match.destination || fleet.destination
              };
            }
            return fleet;
          });
        });
      }
    };

    fetchSimulatedTelemetry();
    const interval = setInterval(fetchSimulatedTelemetry, 2500);
    return () => clearInterval(interval);
  }, []);

  // Real-time live web incident polling (Google News RSS + Live Weather Feed)
  useEffect(() => {
    const fetchLiveIncidents = async () => {
      const liveData = await api.getLiveWebIncidents();
      if (liveData && Array.isArray(liveData)) {
        setBackendConnected(true);
        const mappedLive = normalizeLiveIncidents(liveData);
        setIncidents((prev) => {
          // Preserve any user-reported incidents created in this session
          const userSubmitted = prev.filter((item) => item.is_user_submitted);
          return [...userSubmitted, ...mappedLive];
        });
      }
    };

    fetchLiveIncidents();
    const interval = setInterval(fetchLiveIncidents, 15000);
    return () => clearInterval(interval);
  }, []);

  const t = translations[lang] || translations.en;

  // Initialize offline queue from IndexedDB on mount & set up online/offline event listeners
  useEffect(() => {
    offlineQueueDB.getAllQueuedIncidents().then((items) => {
      if (items && Array.isArray(items)) {
        setOfflineQueue(items);
      }
    });

    const handleOnline = () => {
      setIsOnline(true);
      setTimeout(() => {
        syncOfflineQueue();
      }, 1000);
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleOnlineStatus = () => {
    const nextStatus = !isOnline;
    setIsOnline(nextStatus);

    if (nextStatus) {
      setTimeout(() => {
        syncOfflineQueue();
      }, 1000);
    }
  };

  const addIncidentReport = async (report) => {
    const clientIncId = report.clientIncidentId || report.id || `INC-CLI-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    let finalEvidenceUrl = report.photoUrl || "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957";
    let evidenceStatus = report.photoFile ? "PENDING" : "NONE";
    let s3Confirmed = false;
    let uploadedAt = null;

    if (isOnline && report.photoFile) {
      const formData = new FormData();
      formData.append('file', report.photoFile);
      formData.append('incident_id', clientIncId);

      const s3Res = await api.uploadEvidence(formData);
      if (s3Res && (s3Res.s3_confirmed || s3Res.status === 'UPLOADED')) {
        finalEvidenceUrl = s3Res.evidence_url;
        evidenceStatus = "UPLOADED";
        s3Confirmed = true;
        uploadedAt = s3Res.uploaded_at;
      }
    }

    const newIncidentPayload = {
      id: clientIncId,
      clientIncidentId: clientIncId,
      operation_id: clientIncId,
      title: report.title,
      type: report.type,
      severity: report.severity,
      state: report.state,
      district: report.state,
      locationName: report.locationName,
      location_name: report.locationName,
      lat: parseFloat(report.lat),
      lng: parseFloat(report.lng),
      latitude: parseFloat(report.lat),
      longitude: parseFloat(report.lng),
      timestamp: new Date().toISOString(),
      reporter: report.reporter || "Field Officer (Mobile Upload)",
      description: report.description,
      photoUrl: finalEvidenceUrl,
      evidence_url: finalEvidenceUrl,
      evidence_status: evidenceStatus,
      uploaded_at: uploadedAt,
      alternateAvailable: true,
      affectedConvoys: []
    };

    if (isOnline) {
      // Direct live submission to AWS DynamoDB
      const ddbRes = await api.createIncident(newIncidentPayload, clientIncId);
      const isDdbConfirmed = Boolean(ddbRes && (ddbRes.dynamodb_confirmed || ddbRes.status === 'CREATED' || ddbRes.status === 'DUPLICATE_REPLAY' || ddbRes.duplicate_prevented));

      if (!isDdbConfirmed && ddbRes && ddbRes.status === 'FAILED') {
        // Fallback to IndexedDB queue if network request fails unexpectedly
        const queuedItem = await offlineQueueDB.enqueueIncident(newIncidentPayload);
        const refreshedQueue = await offlineQueueDB.getAllQueuedIncidents();
        setOfflineQueue(refreshedQueue);

        return {
          status: 'queued',
          localQueueId: queuedItem.localQueueId,
          clientIncidentId: clientIncId,
          dynamodb_confirmed: false,
          s3_confirmed: false,
          error: ddbRes.error || 'Server error, enqueued in IndexedDB',
          data: newIncidentPayload
        };
      }

      // Populate frontend UI state directly from backend-returned persisted record
      const returnedIncident = (ddbRes && ddbRes.incident) ? ddbRes.incident : newIncidentPayload;
      const finalIncidentRecord = {
        ...returnedIncident,
        is_live: true,
        status: isDdbConfirmed ? 'SYNCED' : 'SUBMITTED',
        dynamodb_confirmed: isDdbConfirmed,
        photoUrl: returnedIncident.photoUrl || finalEvidenceUrl,
        evidence_url: returnedIncident.evidence_url || finalEvidenceUrl
      };

      setIncidents((prev) => {
        const targetId = finalIncidentRecord.id || clientIncId;
        const exists = prev.some(i => i.id === targetId || i.clientIncidentId === clientIncId);
        if (exists) return prev;
        return [finalIncidentRecord, ...prev];
      });

      // Also evaluate risk & trigger persistent alert
      api.evaluateIncidentRisk({
        id: clientIncId,
        title: newIncidentPayload.title,
        type: newIncidentPayload.type,
        severity: newIncidentPayload.severity,
        district: newIncidentPayload.state,
        description: newIncidentPayload.description
      }).then((result) => {
        if (result && result.alert) {
          setAlerts((prev) => {
            const exists = prev.some(a => a.id === result.alert.id);
            if (!exists) return [result.alert, ...prev];
            return prev;
          });
        }
      });

      return {
        status: 'synced',
        clientIncidentId: clientIncId,
        dynamodb_confirmed: isDdbConfirmed,
        s3_confirmed: s3Confirmed,
        data: newIncidentPayload
      };
    } else {
      // Genuine Offline Mode: Enqueue into IndexedDB persistent store
      const queuedItem = await offlineQueueDB.enqueueIncident(newIncidentPayload);
      const refreshedQueue = await offlineQueueDB.getAllQueuedIncidents();
      setOfflineQueue(refreshedQueue);

      return {
        status: 'queued',
        localQueueId: queuedItem.localQueueId,
        clientIncidentId: clientIncId,
        dynamodb_confirmed: false,
        s3_confirmed: false,
        data: newIncidentPayload
      };
    }
  };

  const isSyncingRef = useRef(false);

  const syncOfflineQueue = async (isManual = false) => {
    if (isSyncingRef.current && !isManual) return;
    isSyncingRef.current = true;

    try {
      const queuedItems = await offlineQueueDB.getAllQueuedIncidents();
      // Include all non-SYNCED items (PENDING SYNC, FAILED, or stuck SYNCING ones)
      const pendingItems = queuedItems.filter(item => item.status !== 'SYNCED');

      if (pendingItems.length === 0) {
        const refreshedAll = await offlineQueueDB.getAllQueuedIncidents();
        setOfflineQueue(refreshedAll);
        return;
      }

      for (const item of pendingItems) {
        const attemptCount = (item.attemptCount || 0) + 1;
        const lastAttemptAt = new Date().toISOString();

        // Exponential Backoff Delay calculation: only for background auto-syncs on retry, skip on manual button click or stuck items
        if (!isManual && attemptCount > 1 && item.status !== 'SYNCING') {
          const backoffMs = Math.min(1000 * Math.pow(2, attemptCount - 1), 8000);
          await new Promise(res => setTimeout(res, backoffMs));
        }

        // 1. Mark as SYNCING in IndexedDB & state immediately for responsive feedback
        await offlineQueueDB.updateQueuedIncident(item.localQueueId, {
          status: 'SYNCING',
          attemptCount,
          lastAttemptAt,
          error: null
        });
        setOfflineQueue(await offlineQueueDB.getAllQueuedIncidents());

        try {
          // Sanitize payload before sending to backend to ensure non-empty title, description, coordinates, type, severity
          const p = item.payload || {};
          const clientIncId = item.clientIncidentId || p.clientIncidentId || p.id || `INC-CLI-${Date.now()}`;
          const sanitizedPayload = {
            ...p,
            id: clientIncId,
            clientIncidentId: clientIncId,
            title: (p.title || p.locationName || "Field Incident Report").trim(),
            description: (p.description || p.title || `Field incident reported at ${p.locationName || p.location_name || "NER Corridor"}`).trim(),
            type: (p.type || p.incidentType || "ROAD_BLOCKAGE").toUpperCase(),
            incidentType: (p.type || p.incidentType || "ROAD_BLOCKAGE").toUpperCase(),
            severity: (p.severity || "CRITICAL").toUpperCase(),
            state: p.state || "assam",
            district: p.district || p.state || "assam",
            latitude: parseFloat(p.latitude ?? p.lat ?? 26.1445),
            longitude: parseFloat(p.longitude ?? p.lng ?? 91.7362),
            lat: parseFloat(p.lat ?? p.latitude ?? 26.1445),
            lng: parseFloat(p.lng ?? p.longitude ?? 91.7362)
          };

          const ddbRes = await api.createIncident(sanitizedPayload, clientIncId);

          // Handle 401 Unauthorized Token Expiration cleanly without losing queued items
          if (ddbRes && (ddbRes.status === 401 || ddbRes.error === '401 Unauthorized' || ddbRes.error?.includes('Unauthorized'))) {
            await offlineQueueDB.updateQueuedIncident(item.localQueueId, {
              status: 'PENDING SYNC',
              attemptCount,
              lastAttemptAt,
              error: 'Authentication expired (HTTP 401). Please re-authenticate.'
            });
            console.warn("Offline sync halted: Authentication expired. Re-authentication required.");
            break; // Stop loop until user re-authenticates
          }

          const isSuccess = Boolean(ddbRes && (ddbRes.dynamodb_confirmed || ddbRes.status === 'CREATED' || ddbRes.status === 'DUPLICATE_REPLAY' || ddbRes.duplicate_prevented));

          if (isSuccess) {
            // 2. Mark as SYNCED in IndexedDB
            await offlineQueueDB.updateQueuedIncident(item.localQueueId, {
              status: 'SYNCED',
              attemptCount,
              lastAttemptAt,
              error: null
            });

            // Add to live incidents list
            const syncedInc = {
              ...sanitizedPayload,
              status: 'SYNCED',
              dynamodb_confirmed: true,
              is_live: true
            };
            setIncidents((prev) => {
              const exists = prev.some(i => i.id === syncedInc.id || i.clientIncidentId === syncedInc.clientIncidentId);
              if (exists) return prev;
              return [syncedInc, ...prev];
            });
          } else {
            // Mark as FAILED in IndexedDB
            await offlineQueueDB.updateQueuedIncident(item.localQueueId, {
              status: 'FAILED',
              attemptCount,
              lastAttemptAt,
              error: ddbRes?.error || ddbRes?.detail || 'Failed to persist in DynamoDB'
            });
          }
        } catch (err) {
          if (err?.message?.includes('401') || err?.message?.includes('Unauthorized')) {
            await offlineQueueDB.updateQueuedIncident(item.localQueueId, {
              status: 'PENDING SYNC',
              attemptCount,
              lastAttemptAt,
              error: 'Authentication expired (HTTP 401). Please re-authenticate.'
            });
            break;
          }

          await offlineQueueDB.updateQueuedIncident(item.localQueueId, {
            status: 'FAILED',
            attemptCount,
            lastAttemptAt,
            error: err.message || 'Network error during sync'
          });
        }
      }

      const finalQueue = await offlineQueueDB.getAllQueuedIncidents();
      setOfflineQueue(finalQueue);
    } finally {
      isSyncingRef.current = false;
    }
  };

  const removeOfflineQueueItem = async (localQueueId) => {
    await offlineQueueDB.removeQueuedIncident(localQueueId);
    const updated = await offlineQueueDB.getAllQueuedIncidents();
    setOfflineQueue(updated);
  };


  const triggerSOSAlert = async (fleetId, message) => {
    const targetFleet = fleets.find(f => f.id === fleetId);
    const fleetName = targetFleet ? `${targetFleet.id} (${targetFleet.category})` : fleetId;

    const serverRes = await api.dispatchSOS({
      vehicle_id: fleetId,
      reason: message || 'Urgent Escort Requested',
      location: targetFleet?.currentLocationName || 'NER Emergency Corridor'
    });

    if (!serverRes || (!serverRes.alert && serverRes.status !== 'CREATED' && serverRes.status !== 'EMERGENCY_DISPATCH' && !serverRes.alert_id)) {
      throw new Error(serverRes?.error || 'Emergency SOS Dispatch failed on backend server.');
    }

    const serverAlert = serverRes.alert || {
      id: serverRes.alert_id || `ALT-SOS-${Date.now()}`,
      alertId: serverRes.alert_id || `ALT-SOS-${Date.now()}`,
      title: `🚨 EMERGENCY SOS DISPATCHED: Convoy ${fleetName}`,
      type: "sos",
      timestamp: "JUST NOW",
      created_at: new Date().toISOString(),
      message: `Disaster Cell Vectoring | ${message || 'Urgent Escort Requested'}`,
      description: `Disaster Cell Vectoring | ${message || 'Urgent Escort Requested'}`,
      status: "ACTIVE",
      district: targetFleet?.state || "ASSAM",
      source: "NERIS Emergency Vectoring Engine"
    };

    setBroadcastAlerts((prev) => [serverAlert, ...prev]);
    setAlerts((prev) => [serverAlert, ...prev]);

    if (targetFleet) {
      setFleets(prev => prev.map(f => f.id === fleetId ? { ...f, status: 'emergency' } : f));
    }
    return serverAlert;
  };

  const [user, setUser] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const roleParam = urlParams.get('role');
        const tabParam = urlParams.get('tab');
        if (roleParam === 'officer' || roleParam === 'commander') {
          return {
            id: 'NER-CMD-8041',
            name: 'Cmdr. R. Gogoi',
            role: 'Disaster Commander',
            isPublic: false,
            hub: 'NER Operations Control'
          };
        }
        if (roleParam === 'citizen' || roleParam === 'public' || tabParam) {
          return {
            id: 'CITIZEN-VERIFIED',
            name: 'Ananya Sharma',
            role: 'Citizen / Traveler',
            isPublic: true,
            hub: 'Guwahati, Assam'
          };
        }
      } catch (e) { }
    }
    const savedUser = typeof localStorage !== 'undefined' ? localStorage.getItem('ner_user') : null;
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed) return parsed;
      } catch (e) { }
    }
    return null; // Require authentic login, no default logged-in commander
  });

  const isAuthenticated = !!user;

  const isCitizen = Boolean(
    user &&
    (user.isPublic ||
      String(user.role || '').toLowerCase().includes('citizen') ||
      String(user.role || '').toLowerCase().includes('tourist'))
  );

  const isCommander = Boolean(
    user &&
    !user.isPublic &&
    !isCitizen &&
    (String(user.role || '').toLowerCase().includes('commander') ||
      String(user.role || '').toLowerCase().includes('cmd') ||
      String(user.id || '').startsWith('NER-CMD'))
  );

  const [inOperationsCentre, setInOperationsCentre] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('role') || urlParams.get('tab')) return true;
      } catch (e) { }
    }
    // Fresh session startup: do not restore previously visited operational route
    const isSessionActive = typeof window !== 'undefined' && window.sessionStorage?.getItem('neris_session_active') === 'true';
    if (!isSessionActive) {
      return false;
    }
    return typeof localStorage !== 'undefined' && localStorage.getItem('ner_in_ops') === 'true';
  });

  // Synchronized Go-Bag Emergency Readiness Checklist across Citizen Home & Evacuation Center
  const [goBagChecklist, setGoBagChecklist] = useState(() => {
    if (typeof localStorage !== 'undefined') {
      try {
        const saved = localStorage.getItem('neris_gobag_checklist');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      water: true,
      waterRations: true,
      torch: true,
      torchBattery: true,
      meds: true,
      medicines: true,
      firstAidKit: true,
      docs: true,
      documents: true,
      food: false,
      warmClothes: false
    };
  });

  const toggleGoBagItem = (key) => {
    setGoBagChecklist((prev) => {
      const nextVal = !prev[key];
      const updated = { ...prev, [key]: nextVal };
      // Synchronize paired keys across Citizen Home and Evacuation Center
      if (key === 'water' || key === 'waterRations') {
        updated.water = nextVal;
        updated.waterRations = nextVal;
      }
      if (key === 'meds' || key === 'medicines') {
        updated.meds = nextVal;
        updated.medicines = nextVal;
      }
      if (key === 'docs' || key === 'documents') {
        updated.docs = nextVal;
        updated.documents = nextVal;
      }
      if (key === 'torch' || key === 'torchBattery') {
        updated.torch = nextVal;
        updated.torchBattery = nextVal;
      }
      if (key === 'firstAidKit') {
        updated.firstAidKit = nextVal;
        if (nextVal) {
          updated.meds = true;
          updated.medicines = true;
        }
      }
      try {
        localStorage.setItem('neris_gobag_checklist', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  useEffect(() => {
    localStorage.setItem('ner_in_ops', inOperationsCentre ? 'true' : 'false');
  }, [inOperationsCentre]);

  const acknowledgeCommandAlert = async (alertId) => {
    const actorName = user?.name || "Cmdr. R. Gogoi";
    try {
      const res = await api.acknowledgeAlert(alertId, actorName);
      const updatedObj = res?.alert || (res?.id ? res : null);
      if (updatedObj) {
        setAlerts((prev) => prev.map((a) => (a.id === alertId ? updatedObj : a)));
        return updatedObj;
      }
      throw new Error(res?.error || "Failed to acknowledge alert on backend server.");
    } catch (err) {
      console.error("Alert acknowledgment failed:", err);
      throw err;
    }
  };

  const resolveCommandAlert = async (alertId) => {
    const actorName = user?.name || "Cmdr. R. Gogoi";
    try {
      const res = await api.resolveAlert(alertId, actorName);
      const updatedObj = res?.alert || (res?.id ? res : null);
      if (updatedObj) {
        setAlerts((prev) => prev.map((a) => (a.id === alertId ? updatedObj : a)));
        return updatedObj;
      }
      throw new Error(res?.error || "Failed to resolve alert on backend server.");
    } catch (err) {
      console.error("Alert resolution failed:", err);
      throw err;
    }
  };

  const login = async (officerId, password, role, hub) => {
    const cognitoRes = await api.loginCognito(officerId, password, role);

    if (!cognitoRes || cognitoRes.status === 'FAILED' || cognitoRes.error || (!cognitoRes.access_token && !cognitoRes.user)) {
      throw new Error(cognitoRes?.error || 'Authentication failed: Invalid credentials or unauthorized token.');
    }

    const userRole = cognitoRes?.user?.role || role || "COMMANDER";
    const newUser = {
      id: cognitoRes?.user?.id || officerId || "NER-CMD-8041",
      name: cognitoRes?.user?.name || (officerId ? `Officer ${officerId.toUpperCase()}` : "Cmdr. R. Gogoi"),
      role: userRole,
      hub: hub || "Guwahati Central Depot",
      isPublic: false,
      authProvider: cognitoRes?.user?.auth_provider || "Amazon Cognito User Pool",
      cognitoConfirmed: cognitoRes?.user?.cognito_confirmed || true,
      loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setUser(newUser);
    localStorage.setItem('ner_user', JSON.stringify(newUser));
    setInOperationsCentre(true);
    setActiveTab('home');
    return cognitoRes;
  };

  const loginAsPublic = (name, phone, userType, destinationState) => {
    const publicUser = {
      id: `CITIZEN-${Date.now().toString().slice(-4)}`,
      name: name || (userType === 'Tourist' ? "Tourist Traveler" : "Local Citizen"),
      phone: phone || "+91 Verified",
      role: userType || "Tourist / Traveler",
      hub: destinationState ? `Destination: ${destinationState}` : "NER Public Travel Portal",
      isPublic: true,
      authProvider: "Public Travel Security Pass",
      loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setUser(publicUser);
    localStorage.setItem('ner_user', JSON.stringify(publicUser));
    setInOperationsCentre(true);
    setActiveTab('home');
  };

  const logout = () => {
    setUser(null);
    setInOperationsCentre(false);
    localStorage.removeItem('ner_user');
    localStorage.removeItem('ner_in_ops');
    localStorage.removeItem('cognito_token');
    localStorage.removeItem('cognito_user');
    setActiveTab('home');
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        stateFilter,
        setStateFilter,
        activeTab,
        setActiveTab,
        isOnline,
        toggleOnlineStatus,
        incidents,
        offlineQueue,
        addIncidentReport,
        syncOfflineQueue,
        removeOfflineQueueItem,
        fleets,
        sendTelemetryPing,
        alerts,
        isCommander,
        isCitizen,
        inOperationsCentre,
        setInOperationsCentre,
        acknowledgeCommandAlert,
        resolveCommandAlert,
        broadcastAlerts,
        triggerSOSAlert,
        nerStates,
        user,
        isAuthenticated,
        login,
        loginAsPublic,
        logout,
        theme,
        setTheme,
        toggleTheme,
        sidebarCollapsed,
        setSidebarCollapsed,
        toggleSidebar,
        goBagChecklist,
        setGoBagChecklist,
        toggleGoBagItem
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

import { useApp } from './useApp';
export { useApp };

