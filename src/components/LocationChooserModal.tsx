import React, { useState } from 'react';
import { ALL_INDIA_LOCATIONS, INDIAN_STATES_FOR_START } from '../data/destinationsData';
import { IndianLocationNode } from '../types/touring';
import { Check, Compass, Search, X } from 'lucide-react';

interface LocationChooserModalProps {
  isOpen: boolean;
  mode: 'origin' | 'destination' | 'waypoint';
  currentValue: string;
  onChoose: (formattedLocation: string, node?: IndianLocationNode) => void;
  onClose: () => void;
}

const REGIONS = ['All', 'East', 'North', 'Northeast', 'West', 'South', 'Central'] as const;

export const LocationChooserModal: React.FC<LocationChooserModalProps> = ({
  isOpen,
  mode,
  currentValue,
  onChoose,
  onClose
}) => {
  const [regionFilter, setRegionFilter] = useState<(typeof REGIONS)[number]>('All');
  const [stateFilter, setStateFilter] = useState<string>('All States');
  const [searchText, setSearchText] = useState('');
  const [customInput, setCustomInput] = useState('');

  if (!isOpen) return null;

  // For starting the tour (mode === 'origin'), ONLY display Indian States & Union Territories (no districts)
  const isOriginStateMode = mode === 'origin';
  const sourceDataset = isOriginStateMode ? INDIAN_STATES_FOR_START : ALL_INDIA_LOCATIONS;

  const uniqueStates = Array.from(
    new Set(
      sourceDataset
        .filter((l) => (regionFilter === 'All' ? true : l.region === regionFilter))
        .map((l) => l.state)
    )
  ).sort();

  const filteredLocations = sourceDataset.filter((loc) => {
    const matchesRegion = regionFilter === 'All' || loc.region === regionFilter;
    const matchesState = isOriginStateMode || stateFilter === 'All States' || loc.state === stateFilter;
    const q = searchText.trim().toLowerCase();
    const matchesSearch =
      !q ||
      loc.name.toLowerCase().includes(q) ||
      loc.state.toLowerCase().includes(q) ||
      loc.majorHighways.some((h) => h.toLowerCase().includes(q));
    return matchesRegion && matchesState && matchesSearch;
  });

  const titleLabel =
    mode === 'origin'
      ? 'Choose Starting State / Union Territory (All 36 Indian States & UTs)'
      : mode === 'destination'
      ? 'Choose Expedition Destination'
      : 'Choose Intermediate Via Stop';

  const subtitleLabel =
    mode === 'origin'
      ? 'Start your tour from any Indian State or Union Territory — State-level selection only (no districts)'
      : 'All-India Destination & Highway Hub Selector · 41 Verified Hubs + Custom Destination Input';

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-5">
      <div className="bg-[#F5F3EE] text-[#171B1E] border border-[#171B1E]/20 rounded-xl w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-5 py-4 bg-[#171B1E] text-[#F5F3EE] flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#C8A77A] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#D77B36]" />
              <span>{subtitleLabel}</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{titleLabel}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-[#D77B36] text-white transition-colors"
            aria-label="Close location chooser"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filters & Search Bar */}
        <div className="p-4 bg-white border-b border-[#171B1E]/10 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Box */}
            <div className={`${isOriginStateMode ? 'sm:col-span-7' : 'sm:col-span-5'} flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F3EE] border border-[#171B1E]/15`}>
              <Search className="w-4 h-4 text-[#D77B36] shrink-0" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={
                  isOriginStateMode
                    ? 'Search any Indian State or Union Territory (e.g., West Bengal, Maharashtra, Kerala)...'
                    : 'Filter destination by name, state, valley, or NH...'
                }
                className="w-full bg-transparent text-xs sm:text-sm text-[#171B1E] placeholder-[#171B1E]/50 focus:outline-none"
              />
            </div>

            {/* State Dropdown (only needed in destination/waypoint mode since origin mode already lists States directly) */}
            {!isOriginStateMode && (
              <div className="sm:col-span-3">
                <select
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F5F3EE] border border-[#171B1E]/15 text-xs sm:text-sm text-[#171B1E] focus:outline-none"
                >
                  <option value="All States">All States & UTs</option>
                  {uniqueStates.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Custom Input */}
            <div className={`${isOriginStateMode ? 'sm:col-span-5' : 'sm:col-span-4'} flex gap-1.5`}>
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder={
                  isOriginStateMode
                    ? 'Or write your own Starting State...'
                    : 'Or write your own custom destination...'
                }
                className="flex-1 px-3 py-2 rounded-lg bg-[#F5F3EE] border border-[#171B1E]/15 text-xs text-[#171B1E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (customInput.trim()) {
                    onChoose(customInput.trim());
                    onClose();
                  }
                }}
                className="px-3 py-2 rounded-lg bg-[#233D32] hover:bg-[#D77B36] text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Region Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {REGIONS.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => {
                  setRegionFilter(reg);
                  setStateFilter('All States');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  regionFilter === reg
                    ? 'bg-[#171B1E] text-white'
                    : 'bg-[#F5F3EE] text-[#171B1E] hover:bg-[#C8A77A]/35'
                }`}
              >
                {reg === 'All'
                  ? isOriginStateMode
                    ? 'All India (36 States & UTs)'
                    : 'All Regions (41 Destinations)'
                  : `${reg} India`}
              </button>
            ))}
          </div>
        </div>

        {/* States / Destinations Grid */}
        <div className="p-4 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredLocations.map((loc) => {
            const formatted = isOriginStateMode ? loc.name : `${loc.name}, ${loc.state}`;
            const isCurrentlySelected =
              Boolean(currentValue.trim()) &&
              currentValue.toLowerCase().includes(loc.name.toLowerCase());

            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => {
                  onChoose(formatted, loc);
                  onClose();
                }}
                className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                  isCurrentlySelected
                    ? 'bg-[#233D32] text-white border-[#233D32]'
                    : 'bg-white text-[#171B1E] border-[#171B1E]/15 hover:border-[#D77B36]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className={
                        isCurrentlySelected ? 'text-[#C8A77A] font-semibold' : 'text-[#D77B36] font-semibold'
                      }
                    >
                      {isOriginStateMode
                        ? `${loc.region} India · State / UT`
                        : `${loc.region} India · ${loc.state}`}
                    </span>
                    <span className="font-mono-tabular opacity-80">{loc.altitudeMeters}m</span>
                  </div>

                  <div className="text-sm font-bold mt-1 flex items-center justify-between gap-2">
                    <span>{loc.name}</span>
                    {isCurrentlySelected && <Check className="w-4 h-4 text-[#C8A77A] shrink-0" />}
                  </div>

                  <div
                    className={`text-[11px] mt-1.5 font-mono-tabular ${
                      isCurrentlySelected ? 'text-white/80' : 'text-[#171B1E]/70'
                    }`}
                  >
                    Trunk NH: {loc.majorHighways.slice(0, 2).join(', ')}
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-current/10 flex items-center justify-between text-[11px]">
                  <span className="opacity-75 truncate">
                    {isOriginStateMode ? 'State / UT Starting Gateway' : loc.state}
                  </span>
                  <span
                    className={`font-semibold whitespace-nowrap ${
                      isCurrentlySelected ? 'text-[#C8A77A]' : 'text-[#233D32]'
                    }`}
                  >
                    {isCurrentlySelected
                      ? 'Selected'
                      : isOriginStateMode
                      ? 'Choose State →'
                      : 'Choose →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-white border-t border-[#171B1E]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#171B1E]/70">
            Current Selection:{' '}
            <strong className="text-[#171B1E]">
              {currentValue.trim() ? currentValue : 'None (Write or Choose Above)'}
            </strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#171B1E] text-white font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
