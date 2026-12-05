import React, { useState } from 'react';
import { RouteOption, IndianLocationNode } from '../types/touring';
import { ALL_INDIA_LOCATIONS, INDIAN_STATES_FOR_START } from '../data/destinationsData';
import { ExpeditionMap } from './ExpeditionMap';
import {
  downloadExpeditionPdf,
  downloadOfflineRouteGpx,
  downloadOfflineRouteMapPng,
  downloadStandaloneOfflineMapHtml
} from '../utils/offlineMapExporter';
import {
  ArrowLeftRight,
  Bookmark,
  CheckCircle2,
  Compass,
  Download,
  FileImage,
  FileText,
  Fuel,
  MapPin,
  Plus,
  Route,
  ShieldAlert,
  Trash2,
  Utensils,
  Hotel
} from 'lucide-react';

interface RouteExplorerSectionProps {
  origin: string;
  destination: string;
  travelMode: string;
  season: string;
  intermediateStops: string[];
  originNode: IndianLocationNode;
  destinationNode: IndianLocationNode;
  routes: RouteOption[];
  selectedRouteId: string;
  savedRouteIds: string[];
  isOnline: boolean;
  onUpdateSearch: (origin: string, destination: string, mode: string, season: string) => void;
  onAddIntermediateStop: (stop: string) => void;
  onRemoveIntermediateStop: (stop: string) => void;
  onReverseRoute: () => void;
  onSelectRoute: (routeId: string) => void;
  onSaveRouteOffline: (route: RouteOption) => void;
  onSendRouteToTripPlanner: (route: RouteOption) => void;
  onOpenLocationChooser: (mode: 'origin' | 'destination' | 'waypoint') => void;
}

export const RouteExplorerSection: React.FC<RouteExplorerSectionProps> = ({
  origin,
  destination,
  travelMode,
  season,
  intermediateStops,
  originNode,
  destinationNode,
  routes,
  selectedRouteId,
  savedRouteIds,
  isOnline,
  onUpdateSearch,
  onAddIntermediateStop,
  onRemoveIntermediateStop,
  onReverseRoute,
  onSelectRoute,
  onSaveRouteOffline,
  onSendRouteToTripPlanner,
  onOpenLocationChooser
}) => {
  const [localOrigin, setLocalOrigin] = useState(origin);
  const [localDest, setLocalDest] = useState(destination);
  const [localMode, setLocalMode] = useState(travelMode);
  const [localSeason, setLocalSeason] = useState(season);
  const [newWaypointInput, setNewWaypointInput] = useState('');
  const [stopCategoryFilter, setStopCategoryFilter] = useState<'All' | 'Must-Visit' | 'Optional' | 'Seasonal'>('All');
  const [customItineraryStops, setCustomItineraryStops] = useState<string[]>([]);

  React.useEffect(() => {
    setLocalOrigin(origin);
    setLocalDest(destination);
    setLocalMode(travelMode);
    setLocalSeason(season);
  }, [origin, destination, travelMode, season]);

  const activeRoute = routes.find((r) => r.id === selectedRouteId) || routes[0];
  const hasUserEnteredRoute = Boolean(origin.trim() && destination.trim());

  const handleApplyRouteSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSearch(localOrigin, localDest, localMode, localSeason);
  };

  const handleQuickPreset = (orig: string, dest: string) => {
    setLocalOrigin(orig);
    setLocalDest(dest);
    onUpdateSearch(orig, dest, localMode, localSeason);
  };

  const toggleStopInUserList = (stopName: string) => {
    setCustomItineraryStops((prev) =>
      prev.includes(stopName) ? prev.filter((s) => s !== stopName) : [...prev, stopName]
    );
  };

  const filteredStops = activeRoute.stops.filter((st) =>
    stopCategoryFilter === 'All' ? true : st.category === stopCategoryFilter
  );

  return (
    <section className="py-12 border-b border-[#171B1E]/10" id="route-explorer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="text-xs font-medium text-[#D77B36] mb-1.5">
            All-India State-to-Destination Route Engine · Direct Offline Map File Downloader
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#171B1E]">
            Route Explorer & Corridor Comparison
          </h2>
          <p className="text-sm sm:text-base text-[#171B1E]/75 mt-1.5 max-w-3xl">
            Write your own or choose any Indian Starting State (all 36 States & Union Territories) and any Destination to inspect practical route alternatives, highway numbers, fuel gaps, road pros & cons, and download standalone offline route map files directly to your device.
          </p>
        </div>

        {/* Route Search & Intermediate Stops Toolbar */}
        <form
          onSubmit={handleApplyRouteSearch}
          className="bg-[#171B1E] text-[#F5F3EE] rounded-xl p-5 sm:p-6 mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs text-[#C8A77A]">
                  Starting State (All 36 States/UTs)
                </label>
                <button
                  type="button"
                  onClick={() => onOpenLocationChooser('origin')}
                  className="text-xs font-semibold text-[#D77B36] hover:underline"
                >
                  Choose State →
                </button>
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  list="india-states-start-list"
                  value={localOrigin}
                  onChange={(e) => {
                    setLocalOrigin(e.target.value);
                    onUpdateSearch(e.target.value, localDest, localMode, localSeason);
                  }}
                  placeholder="Write or choose Starting State..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D77B36]"
                />
                <button
                  type="button"
                  onClick={() => onOpenLocationChooser('origin')}
                  className="px-3 py-2.5 rounded-lg bg-[#233D32] hover:bg-[#D77B36] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Choose State
                </button>
              </div>
            </div>

            <div className="lg:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  const temp = localOrigin;
                  setLocalOrigin(localDest);
                  setLocalDest(temp);
                  onReverseRoute();
                }}
                title="Reverse Origin and Destination"
                className="p-2.5 rounded-lg bg-white/10 hover:bg-[#D77B36] text-white transition-colors"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs text-[#C8A77A]">
                  Destination
                </label>
                <button
                  type="button"
                  onClick={() => onOpenLocationChooser('destination')}
                  className="text-xs font-semibold text-[#D77B36] hover:underline"
                >
                  Choose Destination →
                </button>
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  list="india-locations-list"
                  value={localDest}
                  onChange={(e) => {
                    setLocalDest(e.target.value);
                    onUpdateSearch(localOrigin, e.target.value, localMode, localSeason);
                  }}
                  placeholder="Write or choose Destination..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#D77B36]"
                />
                <button
                  type="button"
                  onClick={() => onOpenLocationChooser('destination')}
                  className="px-3 py-2.5 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Choose
                </button>
              </div>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs text-[#C8A77A] mb-1.5">Travel Mode</label>
              <select
                value={localMode}
                onChange={(e) => {
                  setLocalMode(e.target.value);
                  onUpdateSearch(localOrigin, localDest, e.target.value, localSeason);
                }}
                className="w-full px-3 py-2.5 rounded-lg bg-[#233D32] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D77B36]"
              >
                <option value="Motorcycle">Motorcycle</option>
                <option value="Car / SUV">Car / SUV</option>
                <option value="Bus">Bus</option>
                <option value="Train">Train</option>
                <option value="Flight">Flight</option>
                <option value="Mixed Transportation">Mixed Transport</option>
              </select>
            </div>

            <div className="lg:col-span-3 flex gap-2">
              <div className="flex-1">
                <label className="block text-xs text-[#C8A77A] mb-1.5">Season</label>
                <select
                  value={localSeason}
                  onChange={(e) => {
                    setLocalSeason(e.target.value);
                    onUpdateSearch(localOrigin, localDest, localMode, e.target.value);
                  }}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#233D32] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D77B36]"
                >
                  <option value="Summer (May–Jun)">Summer (May–Jun)</option>
                  <option value="Monsoon (Jul–Sep)">Monsoon (Jul–Sep)</option>
                  <option value="Autumn (Oct–Nov)">Autumn (Oct–Nov)</option>
                  <option value="Winter (Dec–Feb)">Winter (Dec–Feb)</option>
                  <option value="Spring (Mar–Apr)">Spring (Mar–Apr)</option>
                </select>
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold rounded-lg transition-colors self-end whitespace-nowrap shrink-0"
              >
                Explore Route
              </button>
            </div>
          </div>

          {/* State-only Datalist for Starting Location */}
          <datalist id="india-states-start-list">
            {INDIAN_STATES_FOR_START.map((st) => (
              <option key={st.id} value={st.name} />
            ))}
          </datalist>

          {/* All-India Destinations Datalist for Destination & Waypoints */}
          <datalist id="india-locations-list">
            {ALL_INDIA_LOCATIONS.map((loc) => (
              <option key={loc.id} value={`${loc.name}, ${loc.state}`} />
            ))}
          </datalist>

          {/* Intermediate Waypoints & Optional Quick State-to-Destination Examples */}
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#C8A77A]">Intermediate Via Stops:</span>
              {intermediateStops.length === 0 && (
                <span className="text-xs text-white/50">None added yet</span>
              )}
              {intermediateStops.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => onRemoveIntermediateStop(st)}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-red-900/50 text-xs text-white flex items-center gap-1"
                >
                  <span>via {st}</span>
                  <Trash2 className="w-3 h-3 text-[#C8A77A]" />
                </button>
              ))}
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  list="india-locations-list"
                  value={newWaypointInput}
                  onChange={(e) => setNewWaypointInput(e.target.value)}
                  placeholder="Write stop name..."
                  className="px-2.5 py-1 rounded bg-white/10 border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newWaypointInput.trim()) {
                      onAddIntermediateStop(newWaypointInput.trim());
                      setNewWaypointInput('');
                    }
                  }}
                  className="px-2.5 py-1 rounded bg-[#233D32] hover:bg-[#D77B36] text-xs font-medium text-white flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Stop</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLocationChooser('waypoint')}
                  className="px-2.5 py-1 rounded bg-[#D77B36] hover:bg-[#c06827] text-xs font-medium text-white"
                >
                  Choose Stop
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#C8A77A]">Quick State Corridors:</span>
              <button
                type="button"
                onClick={() => handleQuickPreset('West Bengal', 'Leh, Ladakh')}
                className="underline hover:text-[#D77B36] whitespace-nowrap"
              >
                West Bengal → Leh
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleQuickPreset('Delhi (NCT)', 'Spiti Valley (Kaza), Himachal Pradesh')}
                className="underline hover:text-[#D77B36] whitespace-nowrap"
              >
                Delhi → Spiti Loop
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleQuickPreset('Maharashtra', 'Gokarna, Karnataka')}
                className="underline hover:text-[#D77B36] whitespace-nowrap"
              >
                Maharashtra → Gokarna
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleQuickPreset('West Bengal', 'Tawang & Bum La, Arunachal Pradesh')}
                className="underline hover:text-[#D77B36] whitespace-nowrap"
              >
                West Bengal → Tawang
              </button>
            </div>
          </div>
        </form>

        {/* Prompt Banner when user hasn't typed or chosen their Starting State & Destination yet */}
        {!hasUserEnteredRoute && (
          <div className="mb-8 p-4 sm:p-5 rounded-xl bg-[#233D32] text-[#F5F3EE] border border-[#C8A77A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#C8A77A]">
                READY FOR YOUR CUSTOM EXPEDITION INPUT
              </div>
              <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                The route boxes above are blank so you can write your own or choose from all 36 Indian States & 41 Destinations.
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenLocationChooser('origin')}
                className="px-3.5 py-2 rounded-lg bg-white text-[#171B1E] text-xs font-bold hover:bg-[#C8A77A] transition-colors"
              >
                1. Choose Starting State
              </button>
              <button
                type="button"
                onClick={() => onOpenLocationChooser('destination')}
                className="px-3.5 py-2 rounded-lg bg-[#D77B36] text-white text-xs font-bold hover:bg-[#c06827] transition-colors"
              >
                2. Choose Destination
              </button>
            </div>
          </div>
        )}

        {/* Origin State & Destination Hub Verified Node Telemetry Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-4">
            <div className="text-xs text-[#233D32] font-semibold">
              STARTING STATE GATEWAY · {originNode.region.toUpperCase()} INDIA
            </div>
            <div className="text-base font-bold text-[#171B1E] mt-0.5">
              {origin.trim() ? `${originNode.name}` : 'No Starting State Selected Yet'}
            </div>
            <div className="text-xs text-[#171B1E]/75 mt-1.5 space-y-0.5">
              <div>Elevation: <span className="font-mono-tabular">{originNode.altitudeMeters}m</span> · Coordinates: <span className="font-mono-tabular">{originNode.lat.toFixed(3)}°N, {originNode.lng.toFixed(3)}°E</span></div>
              <div>Rail Gateway: {originNode.nearestRailStation}</div>
              <div>Air Gateway: {originNode.nearestAirport}</div>
              <div>Medical Hub: {originNode.medicalFacility}</div>
            </div>
          </div>

          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-4">
            <div className="text-xs text-[#D77B36] font-semibold">
              DESTINATION HUB · {destinationNode.region.toUpperCase()} INDIA
            </div>
            <div className="text-base font-bold text-[#171B1E] mt-0.5">
              {destination.trim() ? `${destinationNode.name} (${destinationNode.state})` : 'No Destination Selected Yet'}
            </div>
            <div className="text-xs text-[#171B1E]/75 mt-1.5 space-y-0.5">
              <div>Elevation: <span className="font-mono-tabular">{destinationNode.altitudeMeters}m</span> · Coordinates: <span className="font-mono-tabular">{destinationNode.lat.toFixed(3)}°N, {destinationNode.lng.toFixed(3)}°E</span></div>
              <div>Rail Gateway: {destinationNode.nearestRailStation}</div>
              <div>Air Gateway: {destinationNode.nearestAirport}</div>
              <div>Medical Hub: {destinationNode.medicalFacility}</div>
            </div>
          </div>
        </div>

        {/* Route Alternatives Comparison Matrix */}
        <div className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden mb-8">
          <div className="p-4 sm:p-5 bg-[#233D32] text-[#F5F3EE] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold">
                Available Route Alternatives Comparison ({routes.length} Practical Corridors)
              </h3>
              <p className="text-xs text-[#F5F3EE]/80">
                Click any route alternative below to switch the active map, pros/cons analysis, and stop-by-stop guide.
              </p>
            </div>
            <span className="text-xs text-[#C8A77A]">
              Mode: {travelMode} · Season: {season}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#171B1E]/10 bg-[#F5F3EE] text-[#171B1E]/80">
                  <th className="py-3 px-4 font-semibold">Route Option</th>
                  <th className="py-3 px-4 font-semibold">Distance</th>
                  <th className="py-3 px-4 font-semibold">Est. Journey Time</th>
                  <th className="py-3 px-4 font-semibold">Difficulty</th>
                  <th className="py-3 px-4 font-semibold">Road / Scenic</th>
                  <th className="py-3 px-4 font-semibold">Fuel Availability</th>
                  <th className="py-3 px-4 font-semibold">Seasonal Window</th>
                  <th className="py-3 px-4 font-semibold">Est. Fuel + Toll</th>
                  <th className="py-3 px-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171B1E]/10 font-mono-tabular">
                {routes.map((rt) => {
                  const isSelected = rt.id === activeRoute.id;
                  return (
                    <tr
                      key={rt.id}
                      onClick={() => onSelectRoute(rt.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#C8A77A]/20' : 'hover:bg-[#F5F3EE]'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-sans">
                        <div className="font-bold text-[#171B1E]">{rt.name}</div>
                        <div className="text-xs text-[#171B1E]/65 mt-0.5">{rt.tagline}</div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#171B1E]">
                        {rt.distanceKm.toLocaleString()} km
                      </td>
                      <td className="py-3.5 px-4 font-sans text-xs">{rt.estimatedDrivingHours}</td>
                      <td className="py-3.5 px-4 font-sans text-xs font-semibold text-[#D77B36]">
                        {rt.roadDifficulty}
                      </td>
                      <td className="py-3.5 px-4">
                        Road {rt.roadQualityScore}/10 · Scenic {rt.scenicScore}/10
                      </td>
                      <td className="py-3.5 px-4 font-sans text-xs">{rt.fuelAvailabilityScore}</td>
                      <td className="py-3.5 px-4 font-sans text-xs">{rt.seasonalAccessibility}</td>
                      <td className="py-3.5 px-4 font-bold text-[#233D32]">
                        ₹{(rt.estimatedFuelCostInr + rt.estimatedTollInr).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 font-sans">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectRoute(rt.id);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#171B1E] text-white'
                              : 'bg-[#F5F3EE] text-[#171B1E] hover:bg-[#D77B36] hover:text-white'
                          }`}
                        >
                          {isSelected ? 'Active Corridor' : 'Inspect Route'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Active Route Deep-Dive Card + Direct Device Offline Map Download & Send to Planner */}
        <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5 sm:p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#171B1E]/10">
            <div>
              <div className="text-xs text-[#233D32] font-medium">
                Selected Corridor Blueprint · Last Verified {activeRoute.source.lastVerified} ({activeRoute.source.sourceName})
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#171B1E] mt-1">
                {activeRoute.name}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Direct File Download to User's Device (Standalone Offline HTML Map) */}
              <button
                type="button"
                onClick={() => downloadStandaloneOfflineMapHtml(activeRoute)}
                className="px-3.5 py-2 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                title="Download a standalone offline map file (.HTML) directly to your device"
              >
                <Download className="w-4 h-4" />
                <span>Download Offline Route Map (.HTML)</span>
              </button>

              {/* Direct File Download (.PNG Map Image) */}
              <button
                type="button"
                onClick={() => downloadOfflineRouteMapPng(activeRoute)}
                className="px-3.5 py-2 rounded-lg bg-[#171B1E] hover:bg-[#233D32] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                title="Download route map as a high-res .PNG image to your device"
              >
                <FileImage className="w-4 h-4 text-[#C8A77A]" />
                <span>Download Map (.PNG)</span>
              </button>

              {/* Direct File Download (.GPX GPS Track) */}
              <button
                type="button"
                onClick={() => downloadOfflineRouteGpx(activeRoute)}
                className="px-3 py-2 rounded-lg bg-[#F5F3EE] border border-[#171B1E]/20 hover:border-[#D77B36] text-[#171B1E] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                title="Download GPS navigation track (.GPX) for OsmAnd / Organic Maps / Google Earth"
              >
                <MapPin className="w-4 h-4 text-[#233D32]" />
                <span>.GPX Map</span>
              </button>

              <button
                type="button"
                onClick={() => onSaveRouteOffline(activeRoute)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  savedRouteIds.includes(activeRoute.id)
                    ? 'bg-[#233D32] text-white'
                    : 'bg-[#F5F3EE] text-[#171B1E] hover:bg-[#C8A77A]/40'
                }`}
              >
                {savedRouteIds.includes(activeRoute.id) ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#C8A77A]" />
                    <span>Saved in App</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4 text-[#D77B36]" />
                    <span>Bookmark</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onSendRouteToTripPlanner(activeRoute)}
                className="px-3.5 py-2 rounded-lg bg-[#233D32] hover:bg-[#171B1E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Open in Trip Planner
              </button>
            </div>
          </div>

          {/* Highways, Towns, Passes, Fuel, Food, Accommodation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-6 border-b border-[#171B1E]/10 text-xs">
            <div>
              <div className="font-bold text-[#171B1E] mb-1.5 flex items-center gap-1.5">
                <Route className="w-4 h-4 text-[#D77B36]" />
                <span>Main Highways & Expressways</span>
              </div>
              <p className="text-[#171B1E]/80 leading-relaxed">
                {activeRoute.mainHighways.join(' · ')}
              </p>
            </div>

            <div>
              <div className="font-bold text-[#171B1E] mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#233D32]" />
                <span>Major Towns Along the Way</span>
              </div>
              <p className="text-[#171B1E]/80 leading-relaxed">
                {activeRoute.majorTowns.join(' → ')}
              </p>
            </div>

            <div>
              <div className="font-bold text-[#171B1E] mb-1.5 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#D77B36]" />
                <span>Mountain Passes & Tunnels</span>
              </div>
              <p className="text-[#171B1E]/80 leading-relaxed">
                {activeRoute.mountainPasses.join(' · ')}
              </p>
            </div>

            <div>
              <div className="font-bold text-[#171B1E] mb-1.5 flex items-center gap-1.5">
                <Fuel className="w-4 h-4 text-[#D77B36]" />
                <span>Verified Fuel Stations & Gaps</span>
              </div>
              <p className="text-[#171B1E]/80 leading-relaxed">
                {activeRoute.fuelStops.join(' · ')}
              </p>
            </div>

            <div>
              <div className="font-bold text-[#171B1E] mb-1.5 flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-[#233D32]" />
                <span>Recommended Food & Dhaba Stops</span>
              </div>
              <p className="text-[#171B1E]/80 leading-relaxed">
                {activeRoute.foodStops.join(' · ')}
              </p>
            </div>

            <div>
              <div className="font-bold text-[#171B1E] mb-1.5 flex items-center gap-1.5">
                <Hotel className="w-4 h-4 text-[#D77B36]" />
                <span>Overnight Accommodation Hubs</span>
              </div>
              <p className="text-[#171B1E]/80 leading-relaxed">
                {activeRoute.accommodationHubs.join(' · ')}
              </p>
            </div>
          </div>

          {/* Route PROS vs CONS Detailed Evaluation */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6">
            <div className="bg-[#F5F3EE] rounded-xl p-5 border border-[#233D32]/20">
              <div className="text-xs font-bold text-[#233D32] mb-3">
                ROUTE PROS & ADVANTAGES
              </div>
              <dl className="space-y-2.5 text-xs">
                <div>
                  <dt className="font-bold text-[#171B1E]">Road Quality:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.pros.roadQuality}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Scenic Beauty:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.pros.scenicBeauty}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Fuel Availability:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.pros.fuelAvailability}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Accommodation & Facilities:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.pros.accommodation} · {activeRoute.pros.facilities}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Key Tourist Attractions:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.pros.attractions}</dd>
                </div>
              </dl>
            </div>

            <div className="bg-[#F5F3EE] rounded-xl p-5 border border-[#D77B36]/30">
              <div className="text-xs font-bold text-[#D77B36] mb-3 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>ROUTE CONS, HAZARDS & LIMITATIONS</span>
              </div>
              <dl className="space-y-2.5 text-xs">
                <div>
                  <dt className="font-bold text-[#171B1E]">Difficult Terrain:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.cons.terrainChallenges}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Poor Road Sections:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.cons.poorSections}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Landslide & Snowfall Risks:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.cons.landslideSnowRisks}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Traffic, Expressways & Fuel Gaps:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.cons.trafficAndGaps}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#171B1E]">Seasonal Closures:</dt>
                  <dd className="text-[#171B1E]/80">{activeRoute.cons.seasonalClosures}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Interactive Leaflet Map with Direct Device Offline Map Exporter */}
        <div className="mb-10">
          <ExpeditionMap
            activeRoute={activeRoute}
            isOnline={isOnline}
            onSelectLocation={(locName) => {
              setLocalDest(locName);
              onUpdateSearch(localOrigin, locName, localMode, localSeason);
            }}
          />
        </div>

        {/* Stop-by-Stop Destination Guide Along Selected Route */}
        {activeRoute.stops.length > 0 && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#171B1E]">
                  Stop-by-Stop Waypoint & Facility Guide Along This Route
                </h3>
                <p className="text-xs sm:text-sm text-[#171B1E]/75">
                  Verified altitude, fuel availability, medical facilities, and attractions at every major milestone.
                </p>
              </div>

              <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-[#171B1E]/15">
                {(['All', 'Must-Visit', 'Optional', 'Seasonal'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setStopCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      stopCategoryFilter === cat
                        ? 'bg-[#171B1E] text-white'
                        : 'text-[#171B1E]/75 hover:text-[#171B1E]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredStops.map((stop, idx) => {
                const isAdded = customItineraryStops.includes(stop.name);
                return (
                  <div
                    key={`${stop.id}-${idx}`}
                    className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-48 bg-[#171B1E]">
                        <img
                          src={stop.photo}
                          alt={stop.name}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end text-white">
                          <div className="text-xs text-[#C8A77A] font-mono-tabular">
                            Stop {String(idx + 1).padStart(2, '0')} · {stop.category} · {stop.altitudeMeters}m Altitude · {stop.state}
                          </div>
                          <h4 className="text-lg font-bold">{stop.name}</h4>
                        </div>
                      </div>

                      <div className="p-5 space-y-3 text-xs">
                        <p className="text-[#171B1E]/85 leading-relaxed">{stop.description}</p>
                        <div>
                          <strong className="text-[#171B1E]">Why Visit:</strong>{' '}
                          <span className="text-[#171B1E]/80">{stop.whyVisit}</span>
                        </div>
                        <div>
                          <strong className="text-[#171B1E]">Attractions & Activities:</strong>{' '}
                          <span className="text-[#171B1E]/80">
                            {stop.attractions.join(', ')} · {stop.activities.join(', ')}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#171B1E]/10">
                          <div>
                            <strong className="text-[#233D32]">Fuel:</strong> {stop.fuelAvailability}
                          </div>
                          <div>
                            <strong className="text-[#233D32]">Food:</strong> {stop.foodAvailability}
                          </div>
                          <div>
                            <strong className="text-[#171B1E]">Stay:</strong> {stop.accommodation}
                          </div>
                          <div>
                            <strong className="text-[#D77B36]">Medical:</strong> {stop.medicalFacilities}
                          </div>
                        </div>
                        <div className="pt-2 border-t border-[#171B1E]/10 text-[#171B1E]/75">
                          <strong>Safety & Season:</strong> {stop.safetyInfo} ({stop.seasonalAccessibility})
                        </div>
                      </div>
                    </div>

                    <div className="px-5 py-3 bg-[#F5F3EE] border-t border-[#171B1E]/10 flex items-center justify-between text-xs">
                      <span className="text-[#171B1E]/60">
                        Verified: {stop.source.lastVerified} ({stop.source.sourceName})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          toggleStopInUserList(stop.name);
                          if (!isAdded) {
                            onAddIntermediateStop(stop.name.split(' ')[0]);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#233D32] text-white'
                            : 'bg-[#171B1E] text-white hover:bg-[#D77B36]'
                        }`}
                      >
                        {isAdded ? 'Added to Trip Stops' : '+ Add Stop to Itinerary'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
