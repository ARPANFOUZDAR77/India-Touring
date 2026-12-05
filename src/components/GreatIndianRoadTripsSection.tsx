import React, { useState } from 'react';
import {
  CuratedAdventureTrip,
  GREAT_INDIAN_ROAD_TRIPS,
  convertAdventureTripToRouteOption
} from '../data/roadTripsData';
import {
  downloadExpeditionPdf,
  downloadStandaloneOfflineMapHtml
} from '../utils/offlineMapExporter';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Search
} from 'lucide-react';

interface GreatIndianRoadTripsSectionProps {
  selectedTripId?: string | null;
  downloadedTripIds: string[];
  onSelectTripInline?: (trip: CuratedAdventureTrip) => void;
  onLoadTripIntoRouteExplorer: (trip: CuratedAdventureTrip) => void;
  onSendTripToPlanner: (trip: CuratedAdventureTrip) => void;
  onDownloadTripOffline: (trip: CuratedAdventureTrip) => void;
}

const CATEGORIES = [
  'All 28 Expeditions',
  'Nepal Cross-Border',
  'Mountain Expeditions',
  'Coastal Road Trips',
  'Desert & Salt Flats',
  'Northeast Frontier',
  'Eastern & Heritage',
  'Forest & Wildlife',
  'Trans-India Epics'
] as const;

const REGIONS = [
  'All Regions',
  'East',
  'Northeast',
  'North',
  'West',
  'South',
  'Central',
  'Pan-India'
] as const;

export const GreatIndianRoadTripsSection: React.FC<GreatIndianRoadTripsSectionProps> = ({
  selectedTripId,
  downloadedTripIds,
  onSelectTripInline,
  onLoadTripIntoRouteExplorer,
  onSendTripToPlanner,
  onDownloadTripOffline
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All 28 Expeditions');
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTripId, setExpandedTripId] = useState<string | null>('trip-01-bankura-kolkata-sikkim-silk-route');

  const filteredTrips = GREAT_INDIAN_ROAD_TRIPS.filter((trip) => {
    const matchesCategory =
      selectedCategory === 'All 28 Expeditions' || trip.category === selectedCategory;
    const matchesRegion =
      selectedRegion === 'All Regions' || trip.region === selectedRegion;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      trip.title.toLowerCase().includes(q) ||
      trip.origin.toLowerCase().includes(q) ||
      trip.destination.toLowerCase().includes(q) ||
      trip.viaWaypoints.some((w) => w.toLowerCase().includes(q)) ||
      trip.mainHighways.some((h) => h.toLowerCase().includes(q));

    return matchesCategory && matchesRegion && matchesQuery;
  });

  return (
    <section className="py-12 border-b border-[#171B1E]/10" id="great-indian-trips">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="text-xs font-medium text-[#D77B36] mb-1.5">
              All-India & Cross-Border Expedition Directory · 28 Verified Road & Adventure Circuits
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#171B1E]">
              28 Great Indian & Indo-Nepal Road Trips & Adventure Expeditions
            </h2>
            <p className="text-sm sm:text-base text-[#171B1E]/75 mt-1.5 max-w-3xl">
              Beyond Ladakh: explore 28 complete, research-verified touring circuits spanning India and cross-border Nepal—including Kathmandu, Pokhara & Lower Mustang/Muktinath (12,467 ft), the Sikkim Old Silk Route, Arunachal’s Tawang & Sela Pass, Meghalaya’s Living Root Bridges, Konkan–Goa–Gokarna Coast, Thar Desert, Rann of Kutch Road to Heaven, Western Ghats Nilgiris & Munnar, Dhanushkodi–Kanyakumari, Pangi–Sach Pass, and the 3,745 km NH 44 Spine.
            </p>
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <div className="flex items-center gap-2 bg-white border border-[#171B1E]/20 rounded-xl px-3.5 py-2.5">
              <Search className="w-4 h-4 text-[#D77B36] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 28 trips (e.g., Nepal, Muktinath, Sikkim, Kutch)..."
                className="w-full text-xs sm:text-sm text-[#171B1E] placeholder-[#171B1E]/45 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Category & Region Filter Bars */}
        <div className="space-y-3 mb-8">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#171B1E] p-1.5 rounded-xl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#D77B36] text-white'
                    : 'text-[#F5F3EE]/80 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[#171B1E]/70 mr-1">Region:</span>
              {REGIONS.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedRegion === reg
                      ? 'bg-[#233D32] text-white'
                      : 'bg-white border border-[#171B1E]/15 text-[#171B1E] hover:border-[#D77B36]'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#171B1E]/70 font-mono-tabular">
              Showing {filteredTrips.length} of {GREAT_INDIAN_ROAD_TRIPS.length} Verified Expeditions
            </div>
          </div>
        </div>

        {/* 24 Trips Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTrips.map((trip) => {
            const isExpanded = expandedTripId === trip.id;
            const isDownloaded = downloadedTripIds.includes(trip.id);

            return (
              <article
                key={trip.id}
                className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#171B1E]/35"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative h-52 bg-[#171B1E]">
                    <img
                      src={trip.photo}
                      alt={trip.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#C8A77A] font-mono-tabular">
                        <span>
                          EXPEDITION #{String(trip.tripNumber).padStart(2, '0')} · {trip.region.toUpperCase()} INDIA
                        </span>
                        <span>{trip.category}</span>
                      </div>

                      <div>
                        <h3 className="text-lg sm:text-xl font-bold leading-snug text-white">
                          {trip.title}
                        </h3>
                        <div className="text-xs text-[#F5F3EE]/90 mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono-tabular">
                          <span>{trip.origin.split(',')[0]} → {trip.destination.split(',')[0]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#D77B36] font-bold">{trip.distanceKm.toLocaleString()} km</span>
                          <span aria-hidden="true">·</span>
                          <span>{trip.durationDays}</span>
                          <span aria-hidden="true">·</span>
                          <span>{trip.difficulty}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Core Details */}
                  <div className="p-5 space-y-3.5 text-xs">
                    <p className="text-sm text-[#171B1E]/85 leading-relaxed">
                      {trip.summary}
                    </p>

                    <div className="p-3 rounded-lg bg-[#F5F3EE] space-y-1.5">
                      <div>
                        <strong className="text-[#171B1E]">Route Alignment:</strong>{' '}
                        <span className="text-[#233D32] font-semibold">
                          {trip.origin.split(',')[0]} → {trip.viaWaypoints.join(' → ')} → {trip.destination.split(',')[0]}
                        </span>
                      </div>
                      <div>
                        <strong className="text-[#171B1E]">Highways:</strong>{' '}
                        <span className="text-[#171B1E]/80 font-mono-tabular">
                          {trip.mainHighways.join(' · ')}
                        </span>
                      </div>
                      <div>
                        <strong className="text-[#171B1E]">Best Season:</strong>{' '}
                        <span className="text-[#171B1E]/80">{trip.bestSeason}</span>
                        <span aria-hidden="true"> · </span>
                        <strong className="text-[#171B1E]">Max Elevation:</strong>{' '}
                        <span className="text-[#D77B36] font-semibold">{trip.highestElevation}</span>
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <div>
                      <strong className="text-[#171B1E]">Must-Experience Highlights Along This Trip:</strong>
                      <ul className="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-1 text-[#171B1E]/80">
                        {trip.keyHighlights.map((hl, index) => (
                          <li key={index}>• {hl}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Expandable Deep Technical Brief */}
                    {isExpanded && (
                      <div className="pt-3 border-t border-[#171B1E]/10 space-y-2 text-[#171B1E]/85">
                        <div>
                          <strong className="text-[#233D32]">Road & Terrain Profile:</strong> {trip.roadAndTerrain}
                        </div>
                        <div>
                          <strong className="text-[#D77B36]">Fuel Stations & Halts:</strong> {trip.fuelAndFacilities}
                        </div>
                        <div>
                          <strong className="text-[#171B1E]">Permits & Checkposts:</strong> {trip.permitsRequired}
                        </div>
                        <div>
                          <strong className="text-[#171B1E]">Recommended Touring Vehicles:</strong> {trip.recommendedVehicles}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#171B1E]/10 font-mono-tabular text-[11px] text-[#171B1E]/70">
                          <span>
                            Est. One-Way Fuel: ₹{trip.estimatedFuelCostInr.toLocaleString()} · Est. Toll: ₹{trip.estimatedTollInr.toLocaleString()}
                          </span>
                          <a
                            href={trip.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#233D32] hover:underline flex items-center gap-1 font-sans"
                          >
                            <span>Verified {trip.lastVerified}: {trip.sourceName}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 py-3.5 bg-[#F5F3EE] border-t border-[#171B1E]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      const nextExpanded = isExpanded ? null : trip.id;
                      setExpandedTripId(nextExpanded);
                      if (onSelectTripInline) {
                        onSelectTripInline(trip);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                      selectedTripId === trip.id || isExpanded
                        ? 'bg-[#233D32] text-white'
                        : 'bg-white border border-[#171B1E]/20 text-[#171B1E] hover:border-[#D77B36]'
                    }`}
                  >
                    {isExpanded ? 'Selected · Hide Full Brief' : 'Choose & View Full Guide'}
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const routeObj = convertAdventureTripToRouteOption(trip);
                        downloadExpeditionPdf(routeObj);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                      title="Instantly download this trip's complete PDF guide (.PDF)"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const routeObj = convertAdventureTripToRouteOption(trip);
                        downloadStandaloneOfflineMapHtml(routeObj);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-[#171B1E]/20 hover:border-[#D77B36] text-[#171B1E] font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                      title="Download standalone offline map (.HTML) to your device"
                    >
                      <Download className="w-3.5 h-3.5 text-[#233D32]" />
                      <span>Offline Map</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDownloadTripOffline(trip)}
                      className={`px-2.5 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 ${
                        isDownloaded
                          ? 'bg-[#233D32] text-white'
                          : 'bg-white border border-[#171B1E]/20 text-[#171B1E] hover:border-[#D77B36]'
                      }`}
                    >
                      {isDownloaded ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A77A]" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <span>Save App</span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onLoadTripIntoRouteExplorer(trip)}
                      className="px-3 py-1.5 rounded-lg bg-[#171B1E] hover:bg-[#233D32] text-white font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      View on Map
                    </button>

                    <button
                      type="button"
                      onClick={() => onSendTripToPlanner(trip)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#233D32] hover:bg-[#171B1E] text-white font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Day-by-Day Plan
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
