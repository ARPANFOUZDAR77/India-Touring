import React, { useState } from 'react';
import { DESTINATION_ENCYCLOPEDIA } from '../data/destinationsData';
import { TRANSPORTATION_MODES_DATA } from '../data/guidesAndSafetyData';
import { EncyclopediaDestination } from '../types/touring';
import {
  Download,
  CheckCircle2,
  MapPin,
  Plane,
  Train,
  Bus,
  Car,
  Bike,
  ExternalLink,
  AlertCircle
} from 'lucide-react';

interface EncyclopediaAndTransportProps {
  currentOrigin: string;
  currentDestination: string;
  downloadedGuideIds: string[];
  onDownloadDestinationGuide: (dest: EncyclopediaDestination) => void;
  onSelectDestinationForRoute: (destName: string) => void;
  onSelectOriginForRoute: (origName: string) => void;
  onOpenDestinationChooser: () => void;
}

export const EncyclopediaAndTransportSection: React.FC<EncyclopediaAndTransportProps> = ({
  currentOrigin,
  currentDestination,
  downloadedGuideIds,
  onDownloadDestinationGuide,
  onSelectDestinationForRoute,
  onSelectOriginForRoute,
  onOpenDestinationChooser
}) => {
  const [regionFilter, setRegionFilter] = useState<'All' | 'North' | 'West' | 'South' | 'East' | 'Northeast' | 'Central' | 'Hidden Gems'>('All');
  const [transportTab, setTransportTab] = useState<'motorcycle' | 'car' | 'bus' | 'train' | 'flight' | 'mixed'>('motorcycle');

  const filteredDestinations = DESTINATION_ENCYCLOPEDIA.filter((d) => {
    if (regionFilter === 'All') return true;
    if (regionFilter === 'Hidden Gems') return Boolean(d.isHiddenGem);
    return d.region === regionFilter;
  });

  return (
    <>
      {/* SECTION 9: ALL-INDIA DESTINATION ENCYCLOPEDIA */}
      <section className="py-12 border-b border-[#171B1E]/10" id="explore-india">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div className="text-xs font-medium text-[#233D32] mb-1.5">
                All-India Touring Encyclopedia · North · West · South · East · Northeast · Central
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#171B1E]">
                Choose Your Destination & Offline Handbooks
              </h2>
              <p className="text-sm sm:text-base text-[#171B1E]/75 mt-1.5 max-w-3xl">
                Choose any destination across Ladakh, Kashmir, Zanskar, Gurez, Spiti, Kinnaur, Tawang, Sikkim, Bankura, Purulia, Odisha, Rajasthan, Rann of Kutch, Konkan, Goa, Kerala, Nilgiris, Meghalaya, and Madhya Pradesh, or open the 41-Hub All-India Destination Chooser.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenDestinationChooser}
                className="px-4 py-2 rounded-xl bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Choose From All 41 India Destinations
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-1 bg-white p-1.5 rounded-xl border border-[#171B1E]/15">
              {(['All', 'North', 'East', 'Northeast', 'West', 'South', 'Central', 'Hidden Gems'] as const).map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    regionFilter === reg
                      ? 'bg-[#171B1E] text-white'
                      : 'text-[#171B1E]/75 hover:text-[#171B1E]'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#171B1E]/75">
              Chosen Starting State: <strong className="text-[#233D32]">{currentOrigin.trim() || 'Not Selected Yet'}</strong> · Chosen Destination: <strong className="text-[#D77B36]">{currentDestination.trim() || 'Not Selected Yet'}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredDestinations.map((dest) => {
              const isDownloaded = downloadedGuideIds.includes(dest.id);
              const cleanDestName = dest.name.split(' (')[0];
              const cleanStateName = dest.state.split(' (')[0].split(',')[0].split(' & ')[0].trim();
              const isChosenDest =
                Boolean(currentDestination.trim()) &&
                currentDestination.toLowerCase().includes(cleanDestName.split(' ')[0].toLowerCase());
              const isChosenOrigin =
                Boolean(currentOrigin.trim()) &&
                currentOrigin.toLowerCase().includes(cleanStateName.toLowerCase());

              return (
                <article
                  key={dest.id}
                  className={`bg-white border rounded-xl overflow-hidden flex flex-col justify-between transition-colors ${
                    isChosenDest
                      ? 'border-[#D77B36] ring-2 ring-[#D77B36]/25'
                      : 'border-[#171B1E]/15'
                  }`}
                >
                  <div>
                    <div className="relative h-56 bg-[#171B1E]">
                      <img
                        src={dest.photo}
                        alt={dest.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#C8A77A] font-medium">
                          <span>
                            {dest.region} India · {dest.state} · {dest.altitudeMeters}m Altitude
                            {dest.isHiddenGem ? ' · Hidden Expedition Gem' : ''}
                          </span>
                          {isChosenDest && (
                            <span className="text-[#D77B36] font-bold">Active Destination</span>
                          )}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">{dest.name}</h3>
                          <div className="text-xs text-[#F5F3EE]/85 mt-1">
                            Best Season: {dest.bestSeason}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-3.5 text-xs">
                      <p className="text-[#171B1E]/85 leading-relaxed text-sm">
                        {dest.introduction}
                      </p>

                      <div>
                        <strong className="text-[#171B1E]">How to Reach & Road Corridors:</strong>
                        <p className="text-[#171B1E]/80 mt-0.5">{dest.howToReach}</p>
                        <ul className="mt-1 space-y-0.5 text-[#233D32] font-medium">
                          {dest.roadRoutes.map((rr, idx) => (
                            <li key={idx}>• {rr}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <strong className="text-[#171B1E]">Places to Cover:</strong>{' '}
                        <span className="text-[#171B1E]/80">{dest.placesToCover.join(' · ')}</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#171B1E]/10">
                        <div>
                          <strong className="text-[#171B1E]">Air & Rail:</strong>{' '}
                          <span className="text-[#171B1E]/80">
                            {dest.transportation.nearestAirport} · {dest.transportation.nearestRailway}
                          </span>
                        </div>
                        <div>
                          <strong className="text-[#171B1E]">Stay & Local Food:</strong>{' '}
                          <span className="text-[#171B1E]/80">
                            {dest.accommodation} · {dest.foodSpecialties}
                          </span>
                        </div>
                        <div>
                          <strong className="text-[#233D32]">Est. Daily Expense:</strong>{' '}
                          <span className="font-mono-tabular font-semibold">{dest.estimatedDailyExpenseInr}</span>
                        </div>
                        <div>
                          <strong className="text-[#D77B36]">Permits:</strong>{' '}
                          <span className="text-[#171B1E]/80">{dest.permitsRequired}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-[#171B1E]/10">
                        <strong className="text-[#171B1E]">Safety & Field Tips:</strong>
                        <ul className="mt-1 space-y-1 text-[#171B1E]/80">
                          {dest.safetyAndTips.map((tip, i) => (
                            <li key={i}>• {tip}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-[#F5F3EE] border-t border-[#171B1E]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <a
                      href={dest.source.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#171B1E]/65 hover:underline flex items-center gap-1"
                    >
                      <span>Verified {dest.source.lastVerified}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onDownloadDestinationGuide(dest)}
                        className={`px-2.5 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 ${
                          isDownloaded
                            ? 'bg-[#233D32] text-white'
                            : 'bg-white border border-[#171B1E]/20 text-[#171B1E] hover:border-[#D77B36]'
                        }`}
                      >
                        {isDownloaded ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A77A]" />
                            <span>Saved Offline</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5 text-[#D77B36]" />
                            <span>Offline Guide</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectOriginForRoute(cleanStateName)}
                        className={`px-2.5 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isChosenOrigin
                            ? 'bg-[#233D32] text-white'
                            : 'bg-white border border-[#171B1E]/20 text-[#171B1E] hover:border-[#233D32]'
                        }`}
                      >
                        {isChosenOrigin ? `Start: ${cleanStateName}` : `Start from ${cleanStateName}`}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectDestinationForRoute(`${cleanDestName}, ${dest.state}`)}
                        className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          isChosenDest
                            ? 'bg-[#171B1E] text-[#C8A77A]'
                            : 'bg-[#D77B36] hover:bg-[#c06827] text-white'
                        }`}
                      >
                        {isChosenDest ? '✓ Chosen Destination' : 'Choose Destination'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: SIX-MODE TRANSPORTATION SYSTEM */}
      <section className="py-12 border-b border-[#171B1E]/10" id="transportation-system">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div className="text-xs font-medium text-[#D77B36] mb-1.5">
                Multi-Modal Indian Travel System · Date-Stamped Schedules & Offline Notice
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#171B1E]">
                6-Mode Transportation Guide & Mixed Overland Combinations
              </h2>
              <p className="text-sm sm:text-base text-[#171B1E]/75 mt-1.5 max-w-3xl">
                Compare Motorcycle, Car/SUV, State & Intercity Bus, Indian Railways (including motorcycle train parcel shipping), Flights, and Mixed Transportation combinations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-[#171B1E] p-1.5 rounded-xl shrink-0">
              {[
                { id: 'motorcycle', label: 'A. Motorcycle', icon: Bike },
                { id: 'car', label: 'B. Car / SUV', icon: Car },
                { id: 'bus', label: 'C. Bus', icon: Bus },
                { id: 'train', label: 'D. Train', icon: Train },
                { id: 'flight', label: 'E. Flight', icon: Plane },
                { id: 'mixed', label: 'F. Mixed Modes', icon: MapPin }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTransportTab(tab.id as typeof transportTab)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      transportTab === tab.id
                        ? 'bg-[#D77B36] text-white'
                        : 'text-[#F5F3EE]/80 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5 sm:p-6">
            <div className="mb-4 p-3 rounded-lg bg-[#F5F3EE] border border-[#C8A77A] text-xs text-[#171B1E] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#D77B36] shrink-0" />
              <span>
                <strong>Offline Date-Stamp Notice:</strong> All public transport schedules, train numbers, and fare ranges below were verified on <strong>2026-03-16</strong> via IRCTC, HRTC, JKSRTC, and SBSTC. Fares and seasonal schedules may change when viewing offline—always re-verify live availability before ticket booking.
              </span>
            </div>

            {transportTab === 'motorcycle' && (
              <div className="space-y-4 text-xs sm:text-sm">
                <h3 className="text-xl font-bold text-[#171B1E]">
                  {TRANSPORTATION_MODES_DATA.motorcycle.title}
                </h3>
                <p className="text-[#171B1E]/75">{TRANSPORTATION_MODES_DATA.motorcycle.subtitle}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="bg-[#F5F3EE] p-4 rounded-lg">
                    <h4 className="font-bold text-[#233D32] mb-2">Riding Preparation & Spares Protocol</h4>
                    <ul className="space-y-2 text-xs text-[#171B1E]/85">
                      {TRANSPORTATION_MODES_DATA.motorcycle.preparation.map((p, i) => (
                        <li key={i}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#F5F3EE] p-4 rounded-lg">
                    <h4 className="font-bold text-[#D77B36] mb-2">Motorcycle-Specific Highway & Altitude Warnings</h4>
                    <ul className="space-y-2 text-xs text-[#171B1E]/85">
                      {TRANSPORTATION_MODES_DATA.motorcycle.warnings.map((w, i) => (
                        <li key={i}>• {w}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {transportTab === 'car' && (
              <div className="space-y-4 text-xs sm:text-sm">
                <h3 className="text-xl font-bold text-[#171B1E]">
                  {TRANSPORTATION_MODES_DATA.car.title}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#171B1E] text-white">
                        <th className="py-3 px-4">Indian Terrain Category</th>
                        <th className="py-3 px-4">Min. Ground Clearance</th>
                        <th className="py-3 px-4">2WD vs AWD / 4WD Suitability</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171B1E]/10">
                      {TRANSPORTATION_MODES_DATA.car.drivetrainComparison.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-3 px-4 font-semibold">{row.terrain}</td>
                          <td className="py-3 px-4 font-mono-tabular font-bold text-[#233D32]">{row.minClearance}</td>
                          <td className="py-3 px-4">{row.drivetrain}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="bg-[#F5F3EE] p-4 rounded-lg text-xs space-y-1.5">
                  <div className="font-bold text-[#D77B36]">Mountain Driving & BS6 Diesel DPF Preparation:</div>
                  {TRANSPORTATION_MODES_DATA.car.preparation.map((p, i) => (
                    <p key={i}>• {p}</p>
                  ))}
                </div>
              </div>
            )}

            {transportTab === 'bus' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#171B1E]">
                  {TRANSPORTATION_MODES_DATA.bus.title}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#171B1E] text-white">
                        <th className="py-3 px-4">Verified State Operator</th>
                        <th className="py-3 px-4">Corridor & Major Stops</th>
                        <th className="py-3 px-4">Duration</th>
                        <th className="py-3 px-4">Sourced Fare</th>
                        <th className="py-3 px-4">Booking Portal & Season</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171B1E]/10">
                      {TRANSPORTATION_MODES_DATA.bus.routes.map((b, i) => (
                        <tr key={i}>
                          <td className="py-3 px-4 font-bold text-[#233D32]">{b.operator}</td>
                          <td className="py-3 px-4 font-semibold">{b.corridor}</td>
                          <td className="py-3 px-4 font-mono-tabular">{b.duration}</td>
                          <td className="py-3 px-4 font-mono-tabular">{b.fare}</td>
                          <td className="py-3 px-4">{b.booking} ({b.seasonal})</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {transportTab === 'train' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#171B1E]">
                  {TRANSPORTATION_MODES_DATA.train.title}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#171B1E] text-white">
                        <th className="py-3 px-4">Starting Station</th>
                        <th className="py-3 px-4">Destination Gateway</th>
                        <th className="py-3 px-4">Verified Trains</th>
                        <th className="py-3 px-4">Duration</th>
                        <th className="py-3 px-4">Classes & Booking</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171B1E]/10">
                      {TRANSPORTATION_MODES_DATA.train.connections.map((t, i) => (
                        <tr key={i}>
                          <td className="py-3 px-4 font-bold">{t.origin}</td>
                          <td className="py-3 px-4 font-semibold text-[#233D32]">{t.destination}</td>
                          <td className="py-3 px-4">{t.trains}</td>
                          <td className="py-3 px-4 font-mono-tabular">{t.duration}</td>
                          <td className="py-3 px-4">{t.classes} · {t.booking}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-[#F5F3EE] rounded-lg text-xs text-[#171B1E]/85">
                  <strong>{TRANSPORTATION_MODES_DATA.train.parcelGuide}</strong>
                </div>
              </div>
            )}

            {transportTab === 'flight' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#171B1E]">
                  {TRANSPORTATION_MODES_DATA.flight.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {TRANSPORTATION_MODES_DATA.flight.gateways.map((g, i) => (
                    <div key={i} className="bg-[#F5F3EE] p-4 rounded-xl border border-[#171B1E]/10 text-xs space-y-2">
                      <div className="font-bold text-sm text-[#171B1E]">{g.hub}</div>
                      <div><strong>Flight Connections:</strong> {g.connections}</div>
                      <div><strong>Airport Transfer:</strong> {g.transfer}</div>
                      <div className="text-[#D77B36] font-medium pt-1 border-t border-[#171B1E]/10">
                        {g.criticalWarning}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {transportTab === 'mixed' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#171B1E]">
                  Step-by-Step Mixed Multi-Modal Expedition Plans
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TRANSPORTATION_MODES_DATA.mixed.map((m) => (
                    <div key={m.id} className="bg-[#F5F3EE] p-5 rounded-xl border border-[#171B1E]/10 text-xs space-y-2">
                      <div className="text-[#D77B36] font-semibold">{m.totalDaysSaved}</div>
                      <h4 className="text-sm font-bold text-[#171B1E]">{m.name}</h4>
                      <ul className="space-y-1.5 text-[#171B1E]/85 pt-1">
                        {m.steps.map((st, idx) => (
                          <li key={idx}>{st}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
