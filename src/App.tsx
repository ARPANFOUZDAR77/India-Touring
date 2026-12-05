/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { BUNDLED_PHOTOS, TOP_10_MOTORCYCLES, TOP_10_CARS } from './data/vehiclesData';
import { DESTINATION_ENCYCLOPEDIA } from './data/destinationsData';
import { getRoutesForOriginDestination } from './data/routesData';
import { LADAKH_ALTITUDE_PROFILE } from './data/guidesAndSafetyData';
import {
  EncyclopediaDestination,
  OfflineGuideRecord,
  RouteOption,
  SavedTrip
} from './types/touring';
import {
  deleteOfflineGuideFromDB,
  deleteSavedRouteFromDB,
  deleteSavedTripFromDB,
  getAllOfflineGuidesFromDB,
  getAllSavedRoutesFromDB,
  getAllSavedTripsFromDB,
  getStorageEstimateInfo,
  saveOfflineGuideToDB,
  saveRouteOfflineToDB,
  saveTripToDB
} from './utils/offlineStorage';
import { usePWAInstall } from './utils/usePWAInstall';
import { RouteExplorerSection } from './components/RouteExplorerSection';
import { GreatIndianRoadTripsSection } from './components/GreatIndianRoadTripsSection';
import { NepalOverlandSection } from './components/NepalOverlandSection';
import { LadakhExpeditionSection } from './components/LadakhExpeditionSection';
import { VehiclesSection } from './components/VehiclesSection';
import { EncyclopediaAndTransportSection } from './components/EncyclopediaAndTransportSection';
import { PlannerBudgetEquipmentSection } from './components/PlannerBudgetEquipmentSection';
import { SafetyWeatherOfflineSection } from './components/SafetyWeatherOfflineSection';
import { LocationChooserModal } from './components/LocationChooserModal';
import {
  CuratedAdventureTrip,
  GREAT_INDIAN_ROAD_TRIPS,
  convertAdventureTripToRouteOption
} from './data/roadTripsData';
import {
  downloadExpeditionPdf,
  downloadStandaloneOfflineMapHtml
} from './utils/offlineMapExporter';
import {
  Compass,
  Download,
  FileText,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  WifiOff,
  X
} from 'lucide-react';

export default function App() {
  const { isInstallable, isInstalled, isIOS, isOnline, installApp } = usePWAInstall();
  const [showIOSModal, setShowIOSModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Main Search & Route Explorer State (Empty by default so the user writes or chooses their own)
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [travelMode, setTravelMode] = useState('Motorcycle');
  const [season, setSeason] = useState('Summer (May–Jun)');
  const [intermediateStops, setIntermediateStops] = useState<string[]>([]);
  const [selectedCuratedTripId, setSelectedCuratedTripId] = useState<string | null>(null);
  const [selectedVehicleName, setSelectedVehicleName] = useState(TOP_10_MOTORCYCLES[0].name);
  const [chooserModalMode, setChooserModalMode] = useState<'origin' | 'destination' | 'waypoint' | null>(null);

  const deferredOrigin = useDeferredValue(origin);
  const deferredDestination = useDeferredValue(destination);

  const routeComputation = useMemo(
    () =>
      getRoutesForOriginDestination(
        deferredOrigin,
        deferredDestination,
        intermediateStops,
        selectedCuratedTripId
      ),
    [deferredOrigin, deferredDestination, intermediateStops, selectedCuratedTripId]
  );
  const [selectedRouteId, setSelectedRouteId] = useState(routeComputation.routes[0].id);

  useEffect(() => {
    setSelectedRouteId(routeComputation.routes[0].id);
  }, [routeComputation]);

  const activeRoute = useMemo(
    () =>
      routeComputation.routes.find((r) => r.id === selectedRouteId) || routeComputation.routes[0],
    [routeComputation, selectedRouteId]
  );

  // Offline IndexedDB State
  const [offlineGuides, setOfflineGuides] = useState<OfflineGuideRecord[]>([]);
  const [savedRoutes, setSavedRoutes] = useState<RouteOption[]>([]);
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);
  const [storageInfo, setStorageInfo] = useState({
    usageKb: 420,
    quotaMb: 1024,
    cachedPhotosCount: 6
  });

  // Global Quick Search Bar State
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const deferredGlobalQuery = useDeferredValue(globalSearchQuery);

  const refreshOfflineData = async () => {
    const [guides, routes, trips, est] = await Promise.all([
      getAllOfflineGuidesFromDB(),
      getAllSavedRoutesFromDB(),
      getAllSavedTripsFromDB(),
      getStorageEstimateInfo()
    ]);
    setOfflineGuides(guides);
    setSavedRoutes(routes);
    setSavedTrips(trips);
    setStorageInfo(est);
  };

  useEffect(() => {
    refreshOfflineData();
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToSection('route-explorer');
  };

  const handleDownloadLadakhGuide = async () => {
    const ladakhDest = DESTINATION_ENCYCLOPEDIA[0];
    const record: OfflineGuideRecord = {
      id: 'ladakh-special-expedition-guide',
      title: 'Special Ladakh & Zanskar Complete Expedition Handbook (Bankura / Kolkata / Delhi / Manali / Srinagar to Leh)',
      region: 'North India · Ladakh UT',
      downloadedAt: new Date().toISOString().slice(0, 10),
      sizeKb: 184,
      type: 'expedition-handbook',
      payload: {
        overview: ladakhDest,
        altitudeTable: LADAKH_ALTITUDE_PROFILE,
        routes: routeComputation.routes
      }
    };
    await saveOfflineGuideToDB(record, [
      BUNDLED_PHOTOS.heroLadakh,
      BUNDLED_PHOTOS.motorcycleSpiti,
      BUNDLED_PHOTOS.suvZanskar
    ]);
    await refreshOfflineData();
  };

  const handleDownloadDestinationGuide = async (dest: EncyclopediaDestination) => {
    const record: OfflineGuideRecord = {
      id: dest.id,
      title: `${dest.name} — Complete Offline Touring Guide`,
      region: `${dest.region} India · ${dest.state}`,
      downloadedAt: new Date().toISOString().slice(0, 10),
      sizeKb: 96,
      type: 'destination-guide',
      payload: dest
    };
    await saveOfflineGuideToDB(record, [dest.photo]);
    await refreshOfflineData();
  };

  const handleDownloadAllCoreHandbooks = async () => {
    for (const dest of DESTINATION_ENCYCLOPEDIA) {
      const record: OfflineGuideRecord = {
        id: dest.id,
        title: `${dest.name} — Complete Offline Touring Guide`,
        region: `${dest.region} India · ${dest.state}`,
        downloadedAt: new Date().toISOString().slice(0, 10),
        sizeKb: 96,
        type: 'destination-guide',
        payload: dest
      };
      await saveOfflineGuideToDB(record, [dest.photo]);
    }
    await handleDownloadLadakhGuide();
  };

  const handleSaveRouteOffline = async (route: RouteOption) => {
    await saveRouteOfflineToDB(route);
    await refreshOfflineData();
  };

  const handleSaveTripOffline = async (trip: SavedTrip) => {
    await saveTripToDB(trip);
    await refreshOfflineData();
  };

  const handleDownloadRoadTripOffline = async (trip: CuratedAdventureTrip) => {
    const routeObj = convertAdventureTripToRouteOption(trip);
    const record: OfflineGuideRecord = {
      id: trip.id,
      title: `Trip #${trip.tripNumber}: ${trip.title} (${trip.distanceKm} km)`,
      region: `${trip.region} India · ${trip.category}`,
      downloadedAt: new Date().toISOString().slice(0, 10),
      sizeKb: 112,
      type: 'route-pack',
      payload: trip
    };
    await saveOfflineGuideToDB(record, [trip.photo]);
    await saveRouteOfflineToDB(routeObj);
    await refreshOfflineData();
  };

  const isLadakhGuideDownloaded = offlineGuides.some(
    (g) => g.id === 'ladakh-special-expedition-guide' || g.id === 'ladakh-enc'
  );

  const globalSearchMatches = useMemo(() => {
    const q = deferredGlobalQuery.trim().toLowerCase();
    if (!q) return [];
    return [
      ...GREAT_INDIAN_ROAD_TRIPS.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.origin.toLowerCase().includes(q) ||
          t.destination.toLowerCase().includes(q) ||
          t.viaWaypoints.some((w) => w.toLowerCase().includes(q))
      ).map((t) => ({
        type: `Road Trip #${t.tripNumber}`,
        title: t.title,
        subtitle: `${t.origin.split(',')[0]} → ${t.destination.split(',')[0]} · ${t.distanceKm} km · ${t.durationDays}`,
        action: () => {
          setOrigin(t.origin);
          setDestination(t.destination);
          setIntermediateStops(t.viaWaypoints.slice(0, 4));
          setGlobalSearchQuery('');
          scrollToSection('great-indian-trips');
        }
      })),
      ...DESTINATION_ENCYCLOPEDIA.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.placesToCover.some((p) => p.toLowerCase().includes(q))
      ).map((d) => ({
        type: 'Destination Guide',
        title: d.name,
        subtitle: `${d.state} · Best Season: ${d.bestSeason}`,
        action: () => {
          setDestination(d.name.split(' (')[0]);
          setGlobalSearchQuery('');
          scrollToSection('explore-india');
        }
      })),
      ...TOP_10_MOTORCYCLES.filter((m) => m.name.toLowerCase().includes(q)).map((m) => ({
        type: 'Touring Motorcycle',
        title: `#${m.rank} ${m.name}`,
        subtitle: `${m.displacement} · Range ~${m.highwayRangeKm} km · ${m.priceExShowroom}`,
        action: () => {
          setGlobalSearchQuery('');
          scrollToSection('touring-vehicles');
        }
      })),
      ...TOP_10_CARS.filter((c) => c.name.toLowerCase().includes(q)).map((c) => ({
        type: 'Touring Car / SUV',
        title: `#${c.rank} ${c.name}`,
        subtitle: `${c.engine} · ${c.drivetrain} · ${c.priceExShowroom}`,
        action: () => {
          setGlobalSearchQuery('');
          scrollToSection('touring-vehicles');
        }
      }))
    ].slice(0, 7);
  }, [deferredGlobalQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#171B1E] overflow-x-hidden w-full max-w-full">
      {/* Top Bar Contract: Mobile-Safe Flex Header so Menu button is never pushed off-screen */}
      <header className="sticky top-0 z-40 w-full bg-[#171B1E] text-[#F5F3EE] border-b border-white/10 no-print">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1: Brand Title */}
          <a
            href="#top"
            className="text-base sm:text-xl font-bold tracking-tight text-[#F5F3EE] font-display whitespace-nowrap shrink-0"
          >
            INDIA TOURING
          </a>

          {/* Zone 2: Concise Single-Line Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#F5F3EE]/85">
            <button
              type="button"
              onClick={() => scrollToSection('great-indian-trips')}
              className="hover:text-[#D77B36] transition-colors whitespace-nowrap shrink-0"
            >
              28 Road Trips
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('nepal-overland-guide')}
              className="text-[#C8A77A] hover:text-[#D77B36] font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              India to Nepal Guide
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('route-explorer')}
              className="hover:text-[#D77B36] transition-colors whitespace-nowrap shrink-0"
            >
              Route Explorer
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('explore-india')}
              className="hover:text-[#D77B36] transition-colors whitespace-nowrap shrink-0"
            >
              Explore India & Nepal
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('touring-vehicles')}
              className="hover:text-[#D77B36] transition-colors whitespace-nowrap shrink-0"
            >
              Touring Vehicles
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('travel-planner')}
              className="hover:text-[#D77B36] transition-colors whitespace-nowrap shrink-0"
            >
              Trip Planner
            </button>
          </nav>

          {/* Zone 3: Mobile-Accessible Menu Button & Desktop Action */}
          <div className="flex items-center gap-2 shrink-0">
            {!isInstalled && isInstallable ? (
              <button
                type="button"
                onClick={installApp}
                className="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Install Offline App
              </button>
            ) : !isInstalled && isIOS ? (
              <button
                type="button"
                onClick={() => setShowIOSModal(true)}
                className="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Install on iOS
              </button>
            ) : (
              <button
                type="button"
                onClick={() => downloadExpeditionPdf(activeRoute, undefined, selectedVehicleName, travelMode)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#233D32] hover:bg-[#D77B36] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5 text-[#C8A77A]" />
                <span>Download PDF Guide</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex lg:hidden items-center gap-1.5 px-3 py-2 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-bold shrink-0 shadow-sm"
              aria-label="Open navigation menu"
            >
              {mobileMenuOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Full Mobile Navigation & Quick Actions Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#171B1E] border-t border-white/15 px-3 py-4 space-y-3 text-xs max-h-[82vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => scrollToSection('great-indian-trips')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">28 Road Trips</button>
              <button type="button" onClick={() => scrollToSection('nepal-overland-guide')} className="text-left py-2.5 px-3 rounded-lg bg-[#D77B36]/25 border border-[#D77B36]/40 text-[#C8A77A] font-semibold">India to Nepal Guide</button>
              <button type="button" onClick={() => scrollToSection('route-explorer')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Route Explorer & Map</button>
              <button type="button" onClick={() => scrollToSection('explore-india')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Explore India & Nepal</button>
              <button type="button" onClick={() => scrollToSection('touring-vehicles')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Top 10 Bikes & SUVs</button>
              <button type="button" onClick={() => scrollToSection('transportation-system')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">6-Mode Transport</button>
              <button type="button" onClick={() => scrollToSection('travel-planner')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Trip & Budget Planner</button>
              <button type="button" onClick={() => scrollToSection('ladakh-guide')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Ladakh Monograph</button>
              <button type="button" onClick={() => scrollToSection('seasonal-guide')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Seasonal Weather</button>
              <button type="button" onClick={() => scrollToSection('offline-library')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Offline Library</button>
              <button type="button" onClick={() => scrollToSection('safety-centre')} className="text-left py-2.5 px-3 rounded-lg bg-white/10 text-white font-semibold">Safety & 112 SOS</button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  downloadExpeditionPdf(activeRoute, undefined, selectedVehicleName, travelMode);
                }}
                className="text-left py-2.5 px-3 rounded-lg bg-[#D77B36] text-white font-bold flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>Download PDF (.PDF)</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Non-intrusive Offline Toast */}
      {!isOnline && (
        <div className="bg-[#233D32] text-[#F5F3EE] px-4 py-2 text-xs text-center flex items-center justify-center gap-2 no-print">
          <WifiOff className="w-3.5 h-3.5 text-[#C8A77A]" />
          <span>
            Offline Handbook Mode Active — All bundled routes, vehicle specs, downloaded destination guides, and emergency numbers are operating from local storage.
          </span>
        </div>
      )}

      {/* SECTION 5: HERO EXPEDITION COMMAND CENTER */}
      <section id="top" className="relative bg-[#171B1E] text-[#F5F3EE] border-b border-[#171B1E]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Hero Heading, Subtitle & Expedition Search Engine */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="text-xs sm:text-sm font-medium text-[#C8A77A] mb-3">
                  Explore Every Road. Discover Every Destination. · Offline-First Indian Touring Companion
                </div>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                  YOUR NEXT GREAT INDIAN EXPEDITION STARTS HERE.
                </h1>
                <p className="text-sm sm:text-lg text-[#F5F3EE]/80 mt-4 max-w-2xl leading-relaxed">
                  Plan your routes, discover incredible destinations, choose your vehicle and prepare for the journey of a lifetime.
                </p>
              </div>

              {/* Main Search Interface */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="mt-8 bg-[#233D32]/90 border border-[#C8A77A]/30 rounded-xl p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="text-xs font-semibold text-[#C8A77A]">
                    PLAN ANY INDIAN ROUTE (START FROM ANY INDIAN STATE → ANY DESTINATION)
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setChooserModalMode('origin')}
                      className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 border border-white/15 text-[#C8A77A] text-[11px] font-semibold flex items-center gap-1 transition-colors"
                    >
                      <MapPin className="w-3 h-3" />
                      Choose State (36 States/UTs)
                    </button>
                    <button
                      type="button"
                      onClick={() => setChooserModalMode('destination')}
                      className="px-2.5 py-1 rounded bg-[#D77B36] hover:bg-[#c06827] text-white text-[11px] font-semibold flex items-center gap-1 transition-colors"
                    >
                      <MapPin className="w-3 h-3" />
                      Choose Destination (41 Hubs)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs text-[#F5F3EE]/80">
                        Starting State (All 36 States & UTs)
                      </label>
                      <button
                        type="button"
                        onClick={() => setChooserModalMode('origin')}
                        className="text-[11px] font-semibold text-[#C8A77A] hover:text-white underline cursor-pointer"
                      >
                        Choose State
                      </button>
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        list="india-states-start-list"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        placeholder="Write or choose Starting State..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#171B1E] border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D77B36]"
                      />
                      <button
                        type="button"
                        onClick={() => setChooserModalMode('origin')}
                        className="px-3 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-[#C8A77A] shrink-0 transition-colors"
                        title="Open Starting State Chooser (36 States & UTs)"
                      >
                        Choose
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs text-[#F5F3EE]/80">
                        Destination
                      </label>
                      <button
                        type="button"
                        onClick={() => setChooserModalMode('destination')}
                        className="text-[11px] font-semibold text-[#D77B36] hover:text-white underline cursor-pointer"
                      >
                        Choose Destination
                      </button>
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        list="india-locations-list"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Write or choose Destination..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#171B1E] border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D77B36]"
                      />
                      <button
                        type="button"
                        onClick={() => setChooserModalMode('destination')}
                        className="px-3 py-2.5 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-xs font-semibold text-white shrink-0 transition-colors"
                        title="Open Destination Chooser"
                      >
                        Choose
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#F5F3EE]/80 mb-1">
                      Travel Mode
                    </label>
                    <select
                      value={travelMode}
                      onChange={(e) => setTravelMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#171B1E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D77B36]"
                    >
                      <option value="Motorcycle">Motorcycle</option>
                      <option value="Car / SUV">Car / SUV</option>
                      <option value="Bus">Bus</option>
                      <option value="Train">Train</option>
                      <option value="Flight">Flight</option>
                      <option value="Mixed Transportation">Mixed Transportation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-[#F5F3EE]/80 mb-1">
                      Travel Season
                    </label>
                    <select
                      value={season}
                      onChange={(e) => setSeason(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#171B1E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D77B36]"
                    >
                      <option value="Summer (May–Jun)">Summer (May–Jun)</option>
                      <option value="Monsoon (Jul–Sep)">Monsoon (Jul–Sep)</option>
                      <option value="Autumn (Oct–Nov)">Autumn (Oct–Nov)</option>
                      <option value="Winter (Dec–Feb)">Winter (Dec–Feb)</option>
                      <option value="Spring (Mar–Apr)">Spring (Mar–Apr)</option>
                    </select>
                  </div>
                </div>

                {/* Quick Choose Destination Strip */}
                <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="text-[#C8A77A] font-semibold mr-1">Quick Choose Destination:</span>
                  {[
                    'Leh, Ladakh',
                    'Kathmandu Valley, Nepal',
                    'Muktinath & Lower Mustang (Jomsom–Kagbeni), Nepal',
                    'Pokhara & Annapurna Circuit Gateway, Nepal',
                    'Kaza (Spiti Valley), Himachal Pradesh',
                    'Tawang, Arunachal Pradesh',
                    'Gangtok, Sikkim',
                    'Jaisalmer, Rajasthan',
                    'Gokarna, Karnataka'
                  ].map((quickDest) => {
                    const isChosen =
                      Boolean(destination.trim()) &&
                      destination.toLowerCase().includes(quickDest.split(',')[0].toLowerCase());
                    return (
                      <button
                        key={quickDest}
                        type="button"
                        onClick={() => setDestination(quickDest)}
                        className={`px-2 py-0.5 rounded border transition-colors ${
                          isChosen
                            ? 'bg-[#D77B36] text-white border-[#D77B36] font-semibold'
                            : 'bg-[#171B1E]/70 text-[#F5F3EE]/85 border-white/15 hover:border-[#C8A77A]'
                        }`}
                      >
                        {quickDest.split(',')[0]}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Inline Route Result Card inside Hero when Starting State & Destination are chosen */}
                {origin.trim() && destination.trim() && (
                  <div className="mt-4 p-3.5 rounded-lg bg-[#171B1E] border border-[#C8A77A]/35 text-xs space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[#C8A77A] font-semibold">
                        GENERATED CORRIDOR: {activeRoute.name}
                      </span>
                      <span className="text-[#D77B36] font-bold font-mono-tabular">
                        {activeRoute.distanceKm.toLocaleString()} km · {activeRoute.estimatedDrivingHours}
                      </span>
                    </div>
                    <div className="text-[#F5F3EE]/85 font-mono-tabular">
                      <strong>Highways:</strong> {activeRoute.mainHighways.join(' · ')}
                    </div>
                    <div className="text-[#F5F3EE]/80">
                      <strong>Route Alignment:</strong> {activeRoute.majorTowns.join(' → ')}
                    </div>
                    <div className="text-[#C8A77A] font-mono-tabular">
                      Est. Fuel: ₹{activeRoute.estimatedFuelCostInr.toLocaleString()} · Est. Highway Toll: ₹{activeRoute.estimatedTollInr.toLocaleString()} · Difficulty: {activeRoute.roadDifficulty}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#C8A77A] font-mono-tabular">
                    {origin.trim() && destination.trim()
                      ? `Ready: ${origin} → ${destination} (${activeRoute.distanceKm} km)`
                      : 'Enter or choose your Starting State & Destination above'}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        downloadExpeditionPdf(activeRoute, undefined, selectedVehicleName, travelMode)
                      }
                      className="px-3.5 py-2.5 rounded-lg bg-[#171B1E] hover:bg-black border border-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                      title="Instantly download complete PDF expedition guide (.PDF) to your device"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#D77B36]" />
                      <span>Download PDF (.PDF)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadStandaloneOfflineMapHtml(activeRoute)}
                      className="px-3.5 py-2.5 rounded-lg bg-[#171B1E] hover:bg-black border border-white/20 text-[#C8A77A] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                      title="Download offline route map file directly to your device"
                    >
                      <Download className="w-3.5 h-3.5 text-[#D77B36]" />
                      <span>Offline Map (.HTML)</span>
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Open Interactive Map & Full Guide
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Right Column: High-Impact Expedition Visual + Global Instant Search */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="relative rounded-xl overflow-hidden border border-white/15 flex-1 min-h-[280px]">
                <img
                  src={BUNDLED_PHOTOS.heroLadakh}
                  alt="Loaded adventure touring motorcycle overlooking Himalayan switchbacks in Ladakh"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 flex flex-col justify-end">
                  <div className="text-xs text-[#C8A77A] font-mono-tabular">
                    ALL-INDIA STATE-TO-DESTINATION EXPEDITION ENGINE · 36 STATES & UTs
                  </div>
                  <div className="text-lg font-bold text-white mt-0.5">
                    Start From Any Indian State · Download Standalone Offline Route Maps
                  </div>
                  <p className="text-xs text-[#F5F3EE]/80 mt-1">
                    Verified highway numbers, fuel stations, acclimatization stops, and direct offline map downloads (.HTML, .PNG, .GPX).
                  </p>
                </div>
              </div>

              {/* Instant Global Encyclopedia Search */}
              <div className="relative bg-white/5 border border-white/15 rounded-xl p-3.5">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#C8A77A] shrink-0" />
                  <input
                    type="text"
                    value={globalSearchQuery}
                    onChange={(e) => setGlobalSearchQuery(e.target.value)}
                    placeholder="Quick search any destination, state, pass, motorcycle, or SUV..."
                    className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-white/45 focus:outline-none"
                  />
                  {globalSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setGlobalSearchQuery('')}
                      className="text-xs text-[#C8A77A]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {globalSearchMatches.length > 0 && (
                  <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-1.5">
                    {globalSearchMatches.map((m, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={m.action}
                        className="w-full text-left p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <span className="text-[#D77B36] font-semibold">{m.type}: </span>
                          <span className="font-bold text-white">{m.title}</span>
                          <div className="text-[11px] text-[#F5F3EE]/70">{m.subtitle}</div>
                        </div>
                        <span className="text-[#C8A77A] shrink-0">Inspect →</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-Width Section 21 Quick Directory Strip & Curated Expedition Categories */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            <button
              type="button"
              onClick={() => {
                setOrigin('West Bengal');
                setDestination('Leh, Ladakh');
                scrollToSection('route-explorer');
              }}
              className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-left transition-colors border border-white/10"
            >
              <div className="text-[#C8A77A] font-semibold">01. Mountain Expeditions</div>
              <div className="font-bold text-white mt-0.5">Ladakh, Zanskar & Spiti</div>
            </button>

            <button
              type="button"
              onClick={() => {
                setOrigin('Delhi (NCT)');
                setDestination('Jaisalmer & Longewala, Rajasthan');
                scrollToSection('route-explorer');
              }}
              className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-left transition-colors border border-white/10"
            >
              <div className="text-[#C8A77A] font-semibold">02. Desert Expeditions</div>
              <div className="font-bold text-white mt-0.5">Jaisalmer & Rann of Kutch</div>
            </button>

            <button
              type="button"
              onClick={() => {
                setOrigin('Maharashtra');
                setDestination('Gokarna, Karnataka');
                scrollToSection('route-explorer');
              }}
              className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-left transition-colors border border-white/10"
            >
              <div className="text-[#C8A77A] font-semibold">03. Coastal Road Trips</div>
              <div className="font-bold text-white mt-0.5">Konkan, Goa & Gokarna</div>
            </button>

            <button
              type="button"
              onClick={() => {
                setOrigin('West Bengal');
                setDestination('Tawang & Bum La, Arunachal Pradesh');
                scrollToSection('route-explorer');
              }}
              className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-left transition-colors border border-white/10"
            >
              <div className="text-[#C8A77A] font-semibold">04. Eastern & Northeast</div>
              <div className="font-bold text-white mt-0.5">West Bengal, Sikkim & Tawang</div>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('nepal-overland-guide')}
              className="p-3 rounded-lg bg-[#D77B36]/15 hover:bg-[#D77B36]/25 text-left transition-colors border border-[#D77B36]/40"
            >
              <div className="text-[#C8A77A] font-semibold">05. Cross-Border Nepal</div>
              <div className="font-bold text-white mt-0.5">India → Nepal Trips & Bhansar</div>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('touring-vehicles')}
              className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-left transition-colors border border-white/10"
            >
              <div className="text-[#C8A77A] font-semibold">06. Ranked Machines</div>
              <div className="font-bold text-white mt-0.5">Top 10 Bikes & Top 10 SUVs</div>
            </button>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT FLOW */}
      <main className="flex-1">
        {/* 28 GREAT INDIAN & INDO-NEPAL ROAD TRIPS & ADVENTURE EXPEDITIONS DIRECTORY */}
        <GreatIndianRoadTripsSection
          selectedTripId={selectedCuratedTripId}
          downloadedTripIds={offlineGuides.map((g) => g.id)}
          onSelectTripInline={(trip) => {
            setSelectedCuratedTripId(trip.id);
            setOrigin(trip.origin);
            setDestination(trip.destination);
            setIntermediateStops(trip.viaWaypoints.slice(0, 4));
          }}
          onLoadTripIntoRouteExplorer={(trip) => {
            setSelectedCuratedTripId(trip.id);
            setOrigin(trip.origin);
            setDestination(trip.destination);
            setIntermediateStops(trip.viaWaypoints.slice(0, 4));
            scrollToSection('route-explorer');
          }}
          onSendTripToPlanner={(trip) => {
            setSelectedCuratedTripId(trip.id);
            setOrigin(trip.origin);
            setDestination(trip.destination);
            setIntermediateStops(trip.viaWaypoints.slice(0, 4));
            scrollToSection('travel-planner');
          }}
          onDownloadTripOffline={handleDownloadRoadTripOffline}
        />

        {/* INDIA TO NEPAL OVERLAND ROAD TRIPS & 7-STEP BORDER CROSSING / BHANSAR PERMIT PROCESS */}
        <NepalOverlandSection
          onLoadTripIntoRouteExplorer={(trip) => {
            setSelectedCuratedTripId(trip.id);
            setOrigin(trip.origin);
            setDestination(trip.destination);
            setIntermediateStops(trip.viaWaypoints.slice(0, 4));
            scrollToSection('route-explorer');
          }}
          onSendTripToPlanner={(trip) => {
            setSelectedCuratedTripId(trip.id);
            setOrigin(trip.origin);
            setDestination(trip.destination);
            setIntermediateStops(trip.viaWaypoints.slice(0, 4));
            scrollToSection('travel-planner');
          }}
          onSelectBorderRoute={(indianState, nepalDestination, viaBorder) => {
            setSelectedCuratedTripId(null);
            setOrigin(indianState);
            setDestination(nepalDestination);
            setIntermediateStops([viaBorder]);
            scrollToSection('route-explorer');
          }}
        />

        {/* SECTION 7 & 8 & 16: ROUTE EXPLORER, LEAFLET MAP & STOP-BY-STOP GUIDE */}
        <RouteExplorerSection
          origin={origin}
          destination={destination}
          travelMode={travelMode}
          season={season}
          intermediateStops={intermediateStops}
          originNode={routeComputation.originNode}
          destinationNode={routeComputation.destinationNode}
          routes={routeComputation.routes}
          selectedRouteId={activeRoute.id}
          savedRouteIds={savedRoutes.map((r) => r.id)}
          isOnline={isOnline}
          onUpdateSearch={(orig, dest, mode, seas) => {
            setSelectedCuratedTripId(null);
            setOrigin(orig);
            setDestination(dest);
            setTravelMode(mode);
            setSeason(seas);
          }}
          onAddIntermediateStop={(st) => {
            if (!intermediateStops.includes(st)) {
              setIntermediateStops([...intermediateStops, st]);
            }
          }}
          onRemoveIntermediateStop={(st) => {
            setIntermediateStops(intermediateStops.filter((item) => item !== st));
          }}
          onReverseRoute={() => {
            const temp = origin;
            setOrigin(destination);
            setDestination(temp);
          }}
          onSelectRoute={(id) => setSelectedRouteId(id)}
          onSaveRouteOffline={handleSaveRouteOffline}
          onSendRouteToTripPlanner={(rt) => {
            setSelectedRouteId(rt.id);
            scrollToSection('travel-planner');
          }}
          onOpenLocationChooser={(mode) => setChooserModalMode(mode)}
        />

        {/* SECTION 10: SPECIAL LADAKH EXPEDITION GUIDE */}
        <LadakhExpeditionSection
          onSelectOriginToLeh={(city) => {
            setOrigin(city);
            setDestination('Leh, Ladakh');
            scrollToSection('route-explorer');
          }}
          onDownloadLadakhGuide={handleDownloadLadakhGuide}
          isLadakhGuideDownloaded={isLadakhGuideDownloaded}
        />

        {/* SECTION 6: TOURING VEHICLES (TOP 10 MOTORCYCLES + TOP 10 CARS/SUVs + COMPARISON) */}
        <VehiclesSection
          onSelectVehicleForPlanner={(vName, mode) => {
            setSelectedVehicleName(vName);
            setTravelMode(mode);
            scrollToSection('travel-planner');
          }}
        />

        {/* SECTION 9 & 11: ALL-INDIA DESTINATION ENCYCLOPEDIA & 6-MODE TRANSPORTATION SYSTEM */}
        <EncyclopediaAndTransportSection
          downloadedGuideIds={offlineGuides.map((g) => g.id)}
          currentOrigin={origin}
          currentDestination={destination}
          onDownloadDestinationGuide={handleDownloadDestinationGuide}
          onSelectDestinationForRoute={(destName) => {
            setDestination(destName);
            scrollToSection('route-explorer');
          }}
          onSelectOriginForRoute={(origName) => {
            setOrigin(origName);
            scrollToSection('route-explorer');
          }}
          onOpenDestinationChooser={() => setChooserModalMode('destination')}
        />

        {/* SECTION 12, 13 & 14: TRIP PLANNER, BUDGET CALCULATOR & EQUIPMENT CHECKLIST */}
        <PlannerBudgetEquipmentSection
          activeRoute={activeRoute}
          selectedMode={travelMode}
          selectedVehicleName={selectedVehicleName}
          savedTrips={savedTrips}
          onSaveTrip={handleSaveTripOffline}
          onDeleteTrip={async (id) => {
            await deleteSavedTripFromDB(id);
            await refreshOfflineData();
          }}
        />

        {/* SECTION 15, 17, 19 & 20: WEATHER GUIDE, OFFLINE STORAGE MANAGER, DATA UPDATES & SAFETY CENTRE */}
        <SafetyWeatherOfflineSection
          offlineGuides={offlineGuides}
          savedRoutes={savedRoutes}
          savedTrips={savedTrips}
          storageInfo={storageInfo}
          isOnline={isOnline}
          onDeleteOfflineGuide={async (id) => {
            await deleteOfflineGuideFromDB(id);
            await refreshOfflineData();
          }}
          onDeleteSavedRoute={async (id) => {
            await deleteSavedRouteFromDB(id);
            await refreshOfflineData();
          }}
          onLoadSavedRoute={(rt) => {
            setOrigin(rt.originName);
            setDestination(rt.destinationName);
            setSelectedRouteId(rt.id);
            scrollToSection('route-explorer');
          }}
          onDownloadAllCoreHandbooks={handleDownloadAllCoreHandbooks}
          onImportCustomJsonPackage={() => {
            refreshOfflineData();
          }}
        />

        {/* SECTION 22: ABOUT PAGE & PLATFORM TRANSPARENCY */}
        <section className="py-12 bg-white border-b border-[#171B1E]/10" id="about-india-touring">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="text-xs font-medium text-[#233D32] mb-1.5">
                About the Platform · Methodology, Sources & Offline Architecture
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#171B1E]">
                About INDIA TOURING — Explore Every Road. Discover Every Destination.
              </h2>
              <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#171B1E]/80 leading-relaxed">
                <p>
                  <strong>Purpose & Capabilities:</strong> INDIA TOURING is an independent, offline-first Indian overland expedition encyclopedia, route explorer, vehicle evaluator, and itinerary planner engineered for motorcyclists, car/SUV road-trippers, rail/bus travellers, and high-altitude explorers starting from any town or city in India.
                </p>
                <p>
                  <strong>Data Sources & Verification Discipline:</strong> Route corridors, highway designations, vehicle specifications, permit rules, and medical/emergency contacts are compiled from official publications by the Ministry of Road Transport and Highways (MoRTH), National Highways Authority of India (NHAI), Border Roads Organisation (BRO), Indian Railways / IRCTC, India Meteorological Department (IMD), State Tourism Departments (Ladakh UT, J&K, Himachal Pradesh, West Bengal, Arunachal Pradesh, Rajasthan, Gujarat, Maharashtra, Goa, Kerala, Tamil Nadu, Madhya Pradesh), and official vehicle manufacturers. Whenever a custom micro-route or live diversion requires on-ground confirmation, it is explicitly marked <em>"Verification required"</em>.
                </p>
                <p>
                  <strong>Offline-First Technology Stack:</strong> Built with React, Vite, Tailwind CSS, Leaflet + OpenStreetMap cartography, IndexedDB, LocalStorage, Cache Storage, and a Progressive Web App (PWA) Service Worker so your downloaded destination guides, packing checklists, and saved itineraries remain accessible even in zero-network Himalayan and Northeast valleys.
                </p>
                <p className="p-3.5 rounded-lg bg-[#F5F3EE] border border-[#171B1E]/15 text-xs text-[#171B1E]">
                  <strong>Independent Platform Disclaimer:</strong> INDIA TOURING is an independent touring information and trip-planning platform and is <strong>not</strong> an official government website. Mountain weather, BRO road blocks, public transport fares, and permit rules can change without notice—always verify live road and weather advisories with local district authorities before ascending high mountain passes.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* iOS PWA Installation Guide Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6 text-[#171B1E]">
            <h3 className="text-lg font-bold">Install INDIA TOURING on iOS</h3>
            <p className="text-xs text-[#171B1E]/80 mt-2 leading-relaxed">
              1. Tap the <strong>Share</strong> icon in the Safari bottom bar.<br />
              2. Scroll down and tap <strong>Add to Home Screen</strong> to use INDIA TOURING offline as a standalone app.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="mt-4 w-full py-2 rounded-lg bg-[#171B1E] text-white text-xs font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Interactive Destination / Origin / Waypoint Chooser Modal */}
      <LocationChooserModal
        isOpen={chooserModalMode !== null}
        mode={chooserModalMode || 'destination'}
        currentValue={
          chooserModalMode === 'origin'
            ? origin
            : chooserModalMode === 'destination'
            ? destination
            : ''
        }
        onChoose={(formattedLocation) => {
          if (chooserModalMode === 'origin') {
            setOrigin(formattedLocation);
          } else if (chooserModalMode === 'destination') {
            setDestination(formattedLocation);
          } else if (chooserModalMode === 'waypoint') {
            const stopName = formattedLocation.split(',')[0].trim();
            if (stopName && !intermediateStops.includes(stopName)) {
              setIntermediateStops([...intermediateStops, stopName]);
            }
          }
        }}
        onClose={() => setChooserModalMode(null)}
      />

      {/* QUIET FOOTER WITH MANDATORY CREDIT */}
      <footer className="bg-[#171B1E] text-[#F5F3EE] py-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-lg font-bold font-display text-white">
                INDIA TOURING
              </div>
              <p className="text-xs text-[#C8A77A] mt-0.5">
                Explore Every Road. Discover Every Destination.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#F5F3EE]/80">
              <button type="button" onClick={() => scrollToSection('route-explorer')} className="hover:text-white">Route Explorer</button>
              <button type="button" onClick={() => scrollToSection('ladakh-guide')} className="hover:text-white">Ladakh Guide</button>
              <button type="button" onClick={() => scrollToSection('touring-vehicles')} className="hover:text-white">Top 10 Vehicles</button>
              <button type="button" onClick={() => scrollToSection('explore-india')} className="hover:text-white">Destination Encyclopedia</button>
              <button type="button" onClick={() => scrollToSection('travel-planner')} className="hover:text-white">Trip Planner</button>
              <button type="button" onClick={() => scrollToSection('offline-library')} className="hover:text-white">Offline Library</button>
              <button type="button" onClick={() => scrollToSection('safety-centre')} className="hover:text-white">Safety Centre</button>
              <button type="button" onClick={() => scrollToSection('about-india-touring')} className="hover:text-white">About</button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5F3EE]/70">
            <div>
              Independent Offline-First Indian Touring Companion · Dataset 2026.03.16-R4
            </div>
            <div className="font-semibold text-[#F5F3EE]">
              Made with ❤️ by Arpan.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

