import React, { useState } from 'react';
import { TOP_10_MOTORCYCLES, TOP_10_CARS } from '../data/vehiclesData';
import { MotorcycleSpec, CarSpec } from '../types/touring';
import { Check, Scale, ExternalLink, Fuel, Gauge, ShieldCheck } from 'lucide-react';

interface VehiclesSectionProps {
  onSelectVehicleForPlanner: (vehicleName: string, mode: 'Motorcycle' | 'Car / SUV') => void;
}

export const VehiclesSection: React.FC<VehiclesSectionProps> = ({
  onSelectVehicleForPlanner
}) => {
  const [activeVehicleTab, setActiveVehicleTab] = useState<'motorcycles' | 'cars' | 'compare-mc' | 'compare-cars'>('motorcycles');
  const [compareBikeIds, setCompareBikeIds] = useState<string[]>([
    're-himalayan-450',
    'ktm-390-adventure',
    'suzuki-vstrom-sx'
  ]);
  const [compareCarIds, setCompareCarIds] = useState<string[]>([
    'mahindra-scorpio-n-4xplorer',
    'toyota-innova-crysta-hycross',
    'mahindra-xuv700-awd'
  ]);

  const toggleBikeCompare = (id: string) => {
    setCompareBikeIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : prev.length < 4
        ? [...prev, id]
        : [...prev.slice(1), id]
    );
  };

  const toggleCarCompare = (id: string) => {
    setCompareCarIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : prev.length < 4
        ? [...prev, id]
        : [...prev.slice(1), id]
    );
  };

  const selectedBikes: MotorcycleSpec[] = TOP_10_MOTORCYCLES.filter((b) =>
    compareBikeIds.includes(b.id)
  );
  const selectedCars: CarSpec[] = TOP_10_CARS.filter((c) =>
    compareCarIds.includes(c.id)
  );

  return (
    <section className="py-12 border-b border-[#171B1E]/10" id="touring-vehicles">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="text-xs font-medium text-[#233D32] mb-1.5">
              Engineering Evaluation · Not Ranked Merely by Price or Sales Popularity
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#171B1E]">
              Top 10 Touring Motorcycles & Top 10 Touring Cars / SUVs
            </h2>
            <p className="text-sm sm:text-base text-[#171B1E]/75 mt-1.5 max-w-3xl">
              Evaluated strictly on long-distance ergonomics, mountain climbing performance, highway tank range, suspension compliance over broken BRO/NH patches, luggage integration, and pan-India service network reach.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#171B1E] p-1.5 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setActiveVehicleTab('motorcycles')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeVehicleTab === 'motorcycles'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              Top 10 Motorcycles
            </button>
            <button
              type="button"
              onClick={() => setActiveVehicleTab('cars')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeVehicleTab === 'cars'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              Top 10 Cars & SUVs
            </button>
            <button
              type="button"
              onClick={() => setActiveVehicleTab('compare-mc')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeVehicleTab === 'compare-mc'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              Compare Motorcycles ({compareBikeIds.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveVehicleTab('compare-cars')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeVehicleTab === 'compare-cars'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              Compare Cars ({compareCarIds.length})
            </button>
          </div>
        </div>

        {/* A. TOP 10 MOTORCYCLES */}
        {activeVehicleTab === 'motorcycles' && (
          <div className="space-y-6">
            {TOP_10_MOTORCYCLES.map((bike) => {
              const inCompare = compareBikeIds.includes(bike.id);
              return (
                <div
                  key={bike.id}
                  className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Photo Column */}
                    <div className="lg:col-span-4 relative min-h-[240px] bg-[#171B1E]">
                      <img
                        src={bike.photo}
                        alt={bike.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 flex flex-col justify-between text-white">
                        <div className="text-xs font-mono-tabular font-bold text-[#C8A77A]">
                          RANK #{String(bike.rank).padStart(2, '0')} · {bike.manufacturer.toUpperCase()}
                        </div>
                        <div>
                          <div className="text-xl font-bold">{bike.name}</div>
                          <div className="text-xs text-[#C8A77A] mt-1 font-mono-tabular">
                            {bike.priceExShowroom}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Specs & Evaluation Column */}
                    <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#171B1E]/10">
                          <div className="text-xs text-[#171B1E]/70">
                            <span>Comfort {bike.ratings.comfort}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Reliability {bike.ratings.reliability}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Mountain {bike.ratings.mountainCapability}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Service Network {bike.ratings.serviceNetwork}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Pillion {bike.ratings.pillionComfort}/10</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleBikeCompare(bike.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                                inCompare
                                  ? 'bg-[#233D32] text-white'
                                  : 'bg-[#F5F3EE] text-[#171B1E] hover:bg-[#C8A77A]/40'
                              }`}
                            >
                              {inCompare ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
                              <span>{inCompare ? 'In Comparison' : 'Add to Compare'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectVehicleForPlanner(bike.name, 'Motorcycle')}
                              className="px-3 py-1.5 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                            >
                              Plan Trip With This Bike
                            </button>
                          </div>
                        </div>

                        {/* Technical Specifications Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-b border-[#171B1E]/10 text-xs font-mono-tabular">
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Engine</div>
                            <div className="font-semibold text-[#171B1E]">{bike.displacement}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Power & Torque</div>
                            <div className="font-semibold text-[#171B1E]">{bike.power} · {bike.torque}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Weight & Seat Height</div>
                            <div className="font-semibold text-[#171B1E]">{bike.kerbWeight} · {bike.seatHeight}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Ground Clearance</div>
                            <div className="font-semibold text-[#233D32]">{bike.groundClearance}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Tank / Mileage / Range</div>
                            <div className="font-bold text-[#D77B36]">
                              {bike.fuelCapacityLitres}L · {bike.mileageKmpl} km/l · ~{bike.highwayRangeKm} km
                            </div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Suspension</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{bike.suspension}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Brakes</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{bike.brakes}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Tyre Specs</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{bike.tyreSpecs}</div>
                          </div>
                        </div>

                        {/* Pros & Cons */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 text-xs">
                          <div>
                            <div className="font-bold text-[#233D32] mb-1">Touring Strengths (Pros)</div>
                            <ul className="space-y-1 text-[#171B1E]/85">
                              {bike.pros.map((p, i) => (
                                <li key={i}>+ {p}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <div className="font-bold text-[#D77B36] mb-1">Limitations (Cons)</div>
                            <ul className="space-y-1 text-[#171B1E]/85">
                              {bike.cons.map((c, i) => (
                                <li key={i}>- {c}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Verdict & Source */}
                      <div className="pt-3 border-t border-[#171B1E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div>
                          <strong className="text-[#171B1E]">Touring Verdict:</strong>{' '}
                          <span className="text-[#171B1E]/80">{bike.touringVerdict}</span>
                        </div>
                        <a
                          href={bike.source.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#233D32] hover:underline flex items-center gap-1 shrink-0"
                        >
                          <span>Verified {bike.source.lastVerified}: {bike.source.sourceName}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* B. TOP 10 TOURING CARS AND SUVs */}
        {activeVehicleTab === 'cars' && (
          <div className="space-y-6">
            {TOP_10_CARS.map((car) => {
              const inCompare = compareCarIds.includes(car.id);
              return (
                <div
                  key={car.id}
                  className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-4 relative min-h-[240px] bg-[#171B1E]">
                      <img
                        src={car.photo}
                        alt={car.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 flex flex-col justify-between text-white">
                        <div className="text-xs font-mono-tabular font-bold text-[#C8A77A]">
                          RANK #{String(car.rank).padStart(2, '0')} · {car.drivetrain}
                        </div>
                        <div>
                          <div className="text-xl font-bold">{car.name}</div>
                          <div className="text-xs text-[#C8A77A] mt-1 font-mono-tabular">
                            {car.priceExShowroom}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#171B1E]/10">
                          <div className="text-xs text-[#171B1E]/70">
                            <span>Comfort {car.ratings.comfort}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Reliability {car.ratings.reliability}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Mountain Driving {car.ratings.mountainDriving}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Highway Stability {car.ratings.highwayStability}/10</span>
                            <span aria-hidden="true"> · </span>
                            <span>Service {car.ratings.serviceNetwork}/10</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleCarCompare(car.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                                inCompare
                                  ? 'bg-[#233D32] text-white'
                                  : 'bg-[#F5F3EE] text-[#171B1E] hover:bg-[#C8A77A]/40'
                              }`}
                            >
                              {inCompare ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
                              <span>{inCompare ? 'In Comparison' : 'Add to Compare'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onSelectVehicleForPlanner(car.name, 'Car / SUV')}
                              className="px-3 py-1.5 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                            >
                              Plan Trip With This SUV
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-b border-[#171B1E]/10 text-xs font-mono-tabular">
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Engine</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{car.engine}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Power & Torque</div>
                            <div className="font-semibold text-[#171B1E]">{car.powerTorque}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Transmission & Drive</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{car.transmission} ({car.drivetrain})</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Ground Clearance</div>
                            <div className="font-bold text-[#233D32]">{car.groundClearanceMm} mm</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Tank / Mileage / Range</div>
                            <div className="font-bold text-[#D77B36]">
                              {car.fuelTankLitres}L · {car.mileageKmpl} km/l · ~{car.highwayRangeKm} km
                            </div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Boot Space</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{car.bootSpaceLitres}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Seating Capacity</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{car.seatingCapacity}</div>
                          </div>
                          <div>
                            <div className="text-[#171B1E]/60 font-sans">Crash Safety</div>
                            <div className="font-semibold text-[#171B1E] font-sans">{car.safetyRating}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 text-xs">
                          <div>
                            <div className="font-bold text-[#233D32] mb-1">Overland Strengths (Pros)</div>
                            <ul className="space-y-1 text-[#171B1E]/85">
                              {car.pros.map((p, i) => (
                                <li key={i}>+ {p}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <div className="font-bold text-[#D77B36] mb-1">Limitations (Cons)</div>
                            <ul className="space-y-1 text-[#171B1E]/85">
                              {car.cons.map((c, i) => (
                                <li key={i}>- {c}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#171B1E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div>
                          <strong className="text-[#171B1E]">Touring Verdict:</strong>{' '}
                          <span className="text-[#171B1E]/80">{car.touringVerdict}</span>
                        </div>
                        <a
                          href={car.source.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#233D32] hover:underline flex items-center gap-1 shrink-0"
                        >
                          <span>Verified {car.source.lastVerified}: {car.source.sourceName}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* C. MOTORCYCLE COMPARISON TABLE */}
        {activeVehicleTab === 'compare-mc' && (
          <div className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden">
            <div className="p-4 sm:p-5 bg-[#F5F3EE] border-b border-[#171B1E]/10">
              <div className="text-xs font-bold text-[#171B1E] mb-2">
                Select up to 4 Motorcycles to Compare Side-by-Side:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TOP_10_MOTORCYCLES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => toggleBikeCompare(b.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      compareBikeIds.includes(b.id)
                        ? 'bg-[#171B1E] text-white'
                        : 'bg-white border border-[#171B1E]/20 text-[#171B1E]'
                    }`}
                  >
                    #{b.rank} {b.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono-tabular">
                <thead>
                  <tr className="bg-[#171B1E] text-[#F5F3EE]">
                    <th className="py-3.5 px-4 font-sans font-semibold">Specification</th>
                    {selectedBikes.map((b) => (
                      <th key={b.id} className="py-3.5 px-4 font-sans font-bold text-[#C8A77A]">
                        #{b.rank} {b.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171B1E]/10">
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Engine</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4 font-sans">{b.displacement}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Power / Torque</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4">{b.power} / {b.torque}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Kerb Weight</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4">{b.kerbWeight}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Seat Height</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4">{b.seatHeight}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Ground Clearance</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4 font-bold text-[#233D32]">{b.groundClearance}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Fuel Tank / Highway Range</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4 font-bold text-[#D77B36]">
                        {b.fuelCapacityLitres}L (~{b.highwayRangeKm} km)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Tyres & Wheels</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4 font-sans">{b.tyreSpecs}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Mountain / Service Rating</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4">
                        Mountain {b.ratings.mountainCapability}/10 · Service {b.ratings.serviceNetwork}/10
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Ex-Showroom Price</td>
                    {selectedBikes.map((b) => (
                      <td key={b.id} className="py-3 px-4 font-bold">{b.priceExShowroom}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* D. CAR & SUV COMPARISON TABLE */}
        {activeVehicleTab === 'compare-cars' && (
          <div className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden">
            <div className="p-4 sm:p-5 bg-[#F5F3EE] border-b border-[#171B1E]/10">
              <div className="text-xs font-bold text-[#171B1E] mb-2">
                Select up to 4 Touring Cars / SUVs to Compare Side-by-Side:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TOP_10_CARS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleCarCompare(c.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      compareCarIds.includes(c.id)
                        ? 'bg-[#171B1E] text-white'
                        : 'bg-white border border-[#171B1E]/20 text-[#171B1E]'
                    }`}
                  >
                    #{c.rank} {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono-tabular">
                <thead>
                  <tr className="bg-[#171B1E] text-[#F5F3EE]">
                    <th className="py-3.5 px-4 font-sans font-semibold">Specification</th>
                    {selectedCars.map((c) => (
                      <th key={c.id} className="py-3.5 px-4 font-sans font-bold text-[#C8A77A]">
                        #{c.rank} {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171B1E]/10">
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Engine</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-sans">{c.engine}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Power & Torque</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4">{c.powerTorque}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Drivetrain</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-bold text-[#233D32]">{c.drivetrain}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Ground Clearance</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-bold">{c.groundClearanceMm} mm</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Boot Space</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-sans">{c.bootSpaceLitres}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Tank / Highway Range</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-bold text-[#D77B36]">
                        {c.fuelTankLitres}L (~{c.highwayRangeKm} km)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Safety Rating</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-sans">{c.safetyRating}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans font-semibold">Ex-Showroom Price</td>
                    {selectedCars.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-bold">{c.priceExShowroom}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
