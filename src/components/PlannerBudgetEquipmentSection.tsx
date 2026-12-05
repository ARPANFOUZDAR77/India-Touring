import React, { useEffect, useState } from 'react';
import {
  EquipmentItem,
  RouteOption,
  SavedItineraryDay,
  SavedTrip
} from '../types/touring';
import { TOP_10_MOTORCYCLES, TOP_10_CARS } from '../data/vehiclesData';
import { TOURING_EQUIPMENT_LIST } from '../data/guidesAndSafetyData';
import { downloadExpeditionPdf } from '../utils/offlineMapExporter';
import {
  ArrowDown,
  ArrowUp,
  Calculator,
  CheckSquare,
  Download,
  FileText,
  Plus,
  Save,
  ShieldAlert,
  Trash2
} from 'lucide-react';

interface PlannerBudgetEquipmentProps {
  activeRoute: RouteOption;
  selectedMode: string;
  selectedVehicleName: string;
  savedTrips: SavedTrip[];
  onSaveTrip: (trip: SavedTrip) => void;
  onDeleteTrip: (tripId: string) => void;
}

function buildRealisticItineraryDays(route: RouteOption): SavedItineraryDay[] {
  const towns = route.majorTowns;
  if (towns.length < 2) {
    return [
      {
        dayNumber: 1,
        from: route.originName,
        to: route.destinationName,
        distanceKm: route.distanceKm,
        estimatedHours: route.estimatedDrivingHours,
        altitudeGainNote: 'Standard corridor elevation profile',
        stops: route.fuelStops.slice(0, 2),
        attractions: [route.destinationName],
        fuelPlan: 'Top up at departure and midway highway station',
        foodStop: route.foodStops[0] || 'Highway Plaza',
        overnightStay: route.destinationName,
        safetyWarning: 'Start by 6:00 AM and avoid unlit rural sections after dark.'
      }
    ];
  }

  // Build safe daily stages (never exceeding 550-620 km on plains or 260-335 km in high mountains)
  if (route.id.includes('west-bengal-leh-via-manali') || route.id.includes('bankura-leh-via-manali')) {
    return [
      {
        dayNumber: 1,
        from: 'West Bengal',
        to: 'Varanasi, Uttar Pradesh',
        distanceKm: 550,
        estimatedHours: '9.5–10.5 Hours',
        altitudeGainNote: 'Plains Transit (78m → 81m)',
        stops: ['NH 19 Junction', 'Asansol', 'Topchanchi', 'Aurangabad (Bihar)'],
        attractions: ['Barakar River Crossing', 'Evening Ganga Aarti at Varanasi'],
        fuelPlan: 'Full tank in West Bengal (NH 19) → Refuel at Dobhi/Aurangabad (345 km) → Top up at Varanasi Bypass',
        foodStop: 'Shaktigarh / NH 19 Highway Plaza & Aurangabad Highway Dhaba',
        overnightStay: 'Varanasi Bypass / Cantonment Hotel (Secure Gated Parking)',
        safetyWarning: 'Start at 4:30 AM from West Bengal to clear Jharkhand/Bihar mining truck traffic easily.'
      },
      {
        dayNumber: 2,
        from: 'Varanasi, Uttar Pradesh',
        to: 'Agra / Greater Noida, Uttar Pradesh',
        distanceKm: 615,
        estimatedHours: '9–10.5 Hours',
        altitudeGainNote: 'Gangetic Plains (81m → 170m)',
        stops: ['Prayagraj Bypass', 'Kanpur Elevated Corridor', 'Etawah'],
        attractions: ['Prayagraj Sangam Bypass', 'Agra Taj Nature Walk'],
        fuelPlan: 'Refuel at Prayagraj Bypass (130 km) and Etawah (470 km)',
        foodStop: 'Prayagraj & Etawah Highway Food Courts',
        overnightStay: 'Agra / Greater Noida Expressway Exit Hotel',
        safetyWarning: 'Motorcycles should remain on 6-lane NH 19 where access-controlled expressway 2-wheeler rules apply.'
      },
      {
        dayNumber: 3,
        from: 'Agra / Greater Noida',
        to: 'Chandigarh / Mandi, Himachal Pradesh',
        distanceKm: 465,
        estimatedHours: '8.5–9.5 Hours',
        altitudeGainNote: 'Plains to Foothills (170m → 760m)',
        stops: ['Eastern Peripheral Expressway', 'Murthal (NH 44)', 'Ambala', 'Kiratpur 4-Lane Tunnels'],
        attractions: ['Murthal Highway Hub', 'Gobind Sagar Reservoir View via Kiratpur Tunnels'],
        fuelPlan: 'Refuel at Karnal (NH 44) and Bilaspur/Mandi',
        foodStop: 'Amrik Sukhdev / Haveli Murthal (NH 44)',
        overnightStay: 'Chandigarh or Mandi Riverside Hotel',
        safetyWarning: 'Maintain strict lane speed cameras on NH 44 (90 km/h car limit, 80 km/h motorcycle limit) and Kiratpur tunnels.'
      },
      {
        dayNumber: 4,
        from: 'Chandigarh / Mandi',
        to: 'Manali, Himachal Pradesh',
        distanceKm: 185,
        estimatedHours: '4.5–5.5 Hours',
        altitudeGainNote: 'Foothills to Sub-Alpine Staging (760m → 2,050m / 6,726 ft)',
        stops: ['Pandoh Dam', 'Aut Tunnel', 'Kullu'],
        attractions: ['Beas River Gorge', 'Hadimba Temple & Old Manali'],
        fuelPlan: 'Top up at Manali Town',
        foodStop: 'Kullu / Manali Trout Cafes',
        overnightStay: 'Manali (Basecamp Staging & Mechanical Inspection Night)',
        safetyWarning: 'Inspect brake pads, chain tension, tyre pressure, and pack 5–10L fuel jerrycan if bike tank is under 15L.'
      },
      {
        dayNumber: 5,
        from: 'Manali (6,726 ft)',
        to: 'Jispa, Lahaul Valley (10,500 ft)',
        distanceKm: 92,
        estimatedHours: '3–3.5 Hours',
        altitudeGainNote: 'CRITICAL ACCLIMATIZATION STEP (6,726 ft → 10,500 ft via Atal Tunnel)',
        stops: ['Solang Valley', 'Atal Tunnel (10,040 ft)', 'Sissu Waterfall', 'Tandi Fuel Station', 'Keylong'],
        attractions: ['Atal Tunnel North Portal', 'Sissu Lake', 'Kardang Monastery', 'Bhaga River Banks at Jispa'],
        fuelPlan: 'MANDATORY FULL TANK at Tandi / Keylong IndianOil (Last reliable pump for 365 km until Karu)',
        foodStop: 'Sissu & Keylong Local Cafes',
        overnightStay: 'Jispa (10,500 ft — Sleep here to acclimatize safely before crossing 16,000+ ft passes)',
        safetyWarning: 'NEVER push directly from Manali to Sarchu (14,070 ft) on Day 5; sleeping at Jispa prevents severe AMS.'
      },
      {
        dayNumber: 6,
        from: 'Jispa (10,500 ft)',
        to: 'Leh, Ladakh (11,500 ft)',
        distanceKm: 335,
        estimatedHours: '10–11.5 Hours (5:30 AM Departure)',
        altitudeGainNote: 'Crosses Baralacha La (16,040 ft), Lachulung La (16,616 ft) & Tanglang La (17,480 ft) → Descends to Leh (11,500 ft)',
        stops: ['Darcha Checkpost', 'Deepak Tal', 'Suraj Tal', 'Baralacha La', 'Sarchu', '21 Gata Loops', 'Pang', 'More Plains', 'Tanglang La', 'Upshi', 'Karu'],
        attractions: ['Suraj Tal Glacial Lake', 'Pang Canyon', '45 km More Plains', 'Tanglang La Top', 'Thiksey Monastery'],
        fuelPlan: 'Zero official fuel pumps between Keylong and Karu (365 km) — Refuel immediately on reaching Karu IndianOil',
        foodStop: 'Bharatpur Tent City (Breakfast), Pang Transit Tent (Hot Soup Lunch), Upshi Market',
        overnightStay: 'Leh Town (11,500 ft)',
        safetyWarning: 'Depart Jispa at 5:30 AM sharp to cross Killing Sarai water streams before 9:00 AM snowmelt surge. Do not stop longer than 15 minutes at pass summits.'
      },
      {
        dayNumber: 7,
        from: 'Leh (11,500 ft)',
        to: 'Leh Acclimatization, Permit Stamping & Sham Valley Loop',
        distanceKm: 75,
        estimatedHours: '3–4 Hours Relaxed Loop',
        altitudeGainNote: 'Active Recovery at 10,500–11,500 ft',
        stops: ['Hall of Fame', 'Gurdwara Pathar Sahib', 'Magnetic Hill', 'Indus–Zanskar Sangam (Nimmu)', 'Shanti Stupa'],
        attractions: ['Sangam Confluence', 'Shanti Stupa Sunset', 'Leh Palace'],
        fuelPlan: 'Top up at Leh Main Fuel Pump for next day’s Khardung La – Nubra – Pangong loop',
        foodStop: 'Pathar Sahib Langar & Leh Main Market Cafes',
        overnightStay: 'Leh Town',
        safetyWarning: 'Verify resting SpO2 (>82% in Leh) and obtain stamped Inner Line Permits before heading to Khardung La/Pangong.'
      }
    ];
  }

  const numDays = Math.max(1, route.recommendedDays);
  const dailyDist = Math.round(route.distanceKm / numDays);

  return Array.from({ length: numDays }, (_, idx) => {
    const startIdx = Math.floor((idx * (towns.length - 1)) / numDays);
    const endIdx = Math.min(towns.length - 1, Math.ceil(((idx + 1) * (towns.length - 1)) / numDays));
    const fromTown = towns[startIdx] || route.originName;
    const toTown = towns[endIdx] || route.destinationName;

    return {
      dayNumber: idx + 1,
      from: fromTown,
      to: toTown === fromTown ? route.destinationName : toTown,
      distanceKm: dailyDist,
      estimatedHours: `${Math.max(2, Math.round(dailyDist / 50))}–${Math.max(3, Math.round(dailyDist / 40))} Hours`,
      altitudeGainNote: idx === numDays - 1 ? `Final approach into ${route.destinationName}` : 'Highway transit stage',
      stops: [fromTown, toTown],
      attractions: [`${toTown} Regional Landmarks`],
      fuelPlan: `Refuel at ${fromTown} departure and ${toTown} arrival`,
      foodStop: route.foodStops[idx % route.foodStops.length] || `${toTown} Highway Plaza`,
      overnightStay: `${toTown} Verified Hotel / Homestay`,
      safetyWarning:
        dailyDist > 450
          ? 'Early 5:30 AM departure recommended; take a 15-minute hydration break every 120 km.'
          : 'Follow posted ghat/highway speed limits and complete driving before sunset.'
    };
  });
}

export const PlannerBudgetEquipmentSection: React.FC<PlannerBudgetEquipmentProps> = ({
  activeRoute,
  selectedMode,
  selectedVehicleName,
  savedTrips,
  onSaveTrip,
  onDeleteTrip
}) => {
  const [activeToolTab, setActiveToolTab] = useState<'planner' | 'budget' | 'equipment' | 'saved-trips'>('planner');

  // Trip Planner State
  const isRouteChosen =
    !activeRoute.originName.includes('Not Selected') &&
    !activeRoute.destinationName.includes('Not Selected');
  const [tripTitle, setTripTitle] = useState(
    isRouteChosen ? `${activeRoute.originName} to ${activeRoute.destinationName} Expedition` : ''
  );
  const [travellersCount, setTravellersCount] = useState(2);
  const [vehicleChoice, setVehicleChoice] = useState(
    selectedVehicleName || TOP_10_MOTORCYCLES[0].name
  );
  const [itineraryDays, setItineraryDays] = useState<SavedItineraryDay[]>(() =>
    buildRealisticItineraryDays(activeRoute)
  );
  const [newDayFrom, setNewDayFrom] = useState('');
  const [newDayTo, setNewDayTo] = useState('');
  const [newDayDist, setNewDayDist] = useState(180);

  // Sync itinerary when activeRoute changes
  useEffect(() => {
    const chosen =
      !activeRoute.originName.includes('Not Selected') &&
      !activeRoute.destinationName.includes('Not Selected');
    setTripTitle(
      chosen ? `${activeRoute.originName} to ${activeRoute.destinationName} Expedition` : ''
    );
    setItineraryDays(buildRealisticItineraryDays(activeRoute));
  }, [activeRoute]);

  useEffect(() => {
    if (selectedVehicleName) {
      setVehicleChoice(selectedVehicleName);
    }
  }, [selectedVehicleName]);

  // Budget Calculator State
  const [budgetDurationDays, setBudgetDurationDays] = useState(Math.max(2, activeRoute.recommendedDays * 2));
  const [stayTier, setStayTier] = useState<'Budget Homestay (₹1,200/night)' | 'Mid-Range Touring Hotel (₹2,800/night)' | 'Premium Boutique Resort (₹6,000/night)'>('Mid-Range Touring Hotel (₹2,800/night)');
  const [fuelPricePerLitre, setFuelPricePerLitre] = useState(102);
  const [customMileageKmpl, setCustomMileageKmpl] = useState(
    selectedMode === 'Car / SUV' ? 14.5 : 30
  );
  const [manualTollInr, setManualTollInr] = useState(
    selectedMode === 'Motorcycle' ? 0 : activeRoute.estimatedTollInr * 2
  );
  const [manualPermitsInr, setManualPermitsInr] = useState(1200);
  const [manualTicketsInr, setManualTicketsInr] = useState(0);

  useEffect(() => {
    setBudgetDurationDays(Math.max(2, activeRoute.recommendedDays * 2));
    setManualTollInr(selectedMode === 'Motorcycle' ? 0 : activeRoute.estimatedTollInr * 2);
    // Find matching vehicle mileage
    const foundBike = TOP_10_MOTORCYCLES.find((b) => b.name === vehicleChoice);
    const foundCar = TOP_10_CARS.find((c) => c.name === vehicleChoice);
    if (foundBike) setCustomMileageKmpl(foundBike.mileageKmpl);
    if (foundCar) setCustomMileageKmpl(foundCar.mileageKmpl);
  }, [activeRoute, selectedMode, vehicleChoice]);

  // Equipment Checklist State (Saved Offline in LocalStorage)
  const [checkedEquipmentIds, setCheckedEquipmentIds] = useState<string[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem('it_checked_equipment_ids') ||
          '["eq-mc-helmet","eq-per-id","eq-per-dl","eq-per-rc","eq-per-cash"]'
      );
    } catch {
      return ['eq-mc-helmet', 'eq-per-id', 'eq-per-dl'];
    }
  });
  const [equipFilterCat, setEquipFilterCat] = useState<'All' | 'Motorcycle' | 'Car' | 'Camping' | 'Personal'>('All');

  const toggleEquipmentCheck = (id: string) => {
    const updated = checkedEquipmentIds.includes(id)
      ? checkedEquipmentIds.filter((item) => item !== id)
      : [...checkedEquipmentIds, id];
    setCheckedEquipmentIds(updated);
    localStorage.setItem('it_checked_equipment_ids', JSON.stringify(updated));
  };

  // Day Reorder / Remove / Add Handlers
  const moveDay = (index: number, direction: 'up' | 'down') => {
    const copy = [...itineraryDays];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= copy.length) return;
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;
    const renumbered = copy.map((d, i) => ({ ...d, dayNumber: i + 1 }));
    setItineraryDays(renumbered);
  };

  const removeDay = (index: number) => {
    if (itineraryDays.length <= 1) return;
    const filtered = itineraryDays
      .filter((_, i) => i !== index)
      .map((d, i) => ({ ...d, dayNumber: i + 1 }));
    setItineraryDays(filtered);
  };

  const addCustomDay = () => {
    if (!newDayFrom.trim() || !newDayTo.trim()) return;
    const safeDist = Math.min(650, Math.max(20, Number(newDayDist) || 180));
    const nextDay: SavedItineraryDay = {
      dayNumber: itineraryDays.length + 1,
      from: newDayFrom.trim(),
      to: newDayTo.trim(),
      distanceKm: safeDist,
      estimatedHours: `${Math.max(2, Math.round(safeDist / 45))}–${Math.max(3, Math.round(safeDist / 36))} Hours`,
      altitudeGainNote: 'Custom added excursion stage',
      stops: [newDayFrom.trim(), newDayTo.trim()],
      attractions: [`${newDayTo.trim()} Local Highlights`],
      fuelPlan: `Refuel at ${newDayFrom.trim()} before departure`,
      foodStop: 'En-route local dhaba / cafe',
      overnightStay: `${newDayTo.trim()} Homestay / Hotel`,
      safetyWarning: 'Maintain daylight driving window and check local weather advisory.'
    };
    setItineraryDays([...itineraryDays, nextDay]);
    setNewDayFrom('');
    setNewDayTo('');
  };

  const handleSaveCurrentTrip = () => {
    const totalKm = itineraryDays.reduce((acc, d) => acc + d.distanceKm, 0);
    const newTrip: SavedTrip = {
      id: `trip-${Date.now()}`,
      title: tripTitle,
      createdAt: new Date().toISOString().slice(0, 10),
      origin: activeRoute.originName,
      destination: activeRoute.destinationName,
      transportMode: (selectedMode as SavedTrip['transportMode']) || 'Motorcycle',
      season: 'Summer / Autumn',
      travellers: travellersCount,
      selectedVehicle: vehicleChoice,
      totalDistanceKm: totalKm,
      days: itineraryDays
    };
    onSaveTrip(newTrip);
  };

  // Budget Calculations (Round-Trip + Local Sightseeing Buffer)
  const roundTripDistanceKm = Math.round(activeRoute.distanceKm * 2.15);
  const fuelCostInr = Math.round((roundTripDistanceKm / Math.max(5, customMileageKmpl)) * fuelPricePerLitre);
  const nightlyRoomRate =
    stayTier.startsWith('Budget') ? 1200 : stayTier.startsWith('Mid-Range') ? 2800 : 6000;
  const roomsNeeded = Math.max(1, Math.ceil(travellersCount / 2));
  const accommodationCostInr = nightlyRoomRate * roomsNeeded * budgetDurationDays;
  const foodCostInr = 750 * travellersCount * budgetDurationDays;
  const entryAndParkingInr = 220 * budgetDurationDays;
  const maintenanceAllowanceInr = Math.round(roundTripDistanceKm * 1.1);
  const subtotalInr =
    fuelCostInr +
    manualTollInr +
    accommodationCostInr +
    foodCostInr +
    manualPermitsInr +
    manualTicketsInr +
    entryAndParkingInr +
    maintenanceAllowanceInr;
  const emergencyReserveInr = Math.round(subtotalInr * 0.12);
  const totalEstimatedExpenseInr = subtotalInr + emergencyReserveInr;
  const costPerPersonInr = Math.round(totalEstimatedExpenseInr / Math.max(1, travellersCount));
  const dailyExpenseInr = Math.round(totalEstimatedExpenseInr / Math.max(1, budgetDurationDays));

  const filteredEquipment: EquipmentItem[] = TOURING_EQUIPMENT_LIST.filter((item) =>
    equipFilterCat === 'All' ? true : item.category === equipFilterCat
  );
  const completionPct = Math.round(
    (checkedEquipmentIds.length / TOURING_EQUIPMENT_LIST.length) * 100
  );

  return (
    <section className="py-12 border-b border-[#171B1E]/10" id="travel-planner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="text-xs font-medium text-[#233D32] mb-1.5">
              Offline-Persisted Expedition Suite · IndexedDB & LocalStorage
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#171B1E]">
              Trip Planner, Budget Calculator & Touring Equipment Checklist
            </h2>
            <p className="text-sm sm:text-base text-[#171B1E]/75 mt-1.5 max-w-3xl">
              Build safe day-by-day itineraries with altitude acclimatization rules, compute transparent round-trip expenses, and track your 49-item packing checklist offline.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#171B1E] p-1.5 rounded-xl shrink-0 no-print">
            <button
              type="button"
              onClick={() => setActiveToolTab('planner')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeToolTab === 'planner'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              1. Day-by-Day Trip Planner
            </button>
            <button
              type="button"
              onClick={() => setActiveToolTab('budget')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeToolTab === 'budget'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              2. Budget Calculator
            </button>
            <button
              type="button"
              onClick={() => setActiveToolTab('equipment')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeToolTab === 'equipment'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              3. Equipment Checklist ({completionPct}%)
            </button>
            <button
              type="button"
              onClick={() => setActiveToolTab('saved-trips')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeToolTab === 'saved-trips'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              4. Saved Trips ({savedTrips.length})
            </button>
          </div>
        </div>

        {/* TAB 1: TRIP PLANNER & ITINERARY BUILDER */}
        {activeToolTab === 'planner' && (
          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5 sm:p-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b border-[#171B1E]/10 items-end no-print">
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-[#171B1E] mb-1">
                  Expedition Title
                </label>
                <input
                  type="text"
                  value={tripTitle}
                  onChange={(e) => setTripTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 text-xs sm:text-sm"
                />
              </div>

              <div className="md:col-span-4">
                <label className="block text-xs font-semibold text-[#171B1E] mb-1">
                  Selected Touring Vehicle
                </label>
                <select
                  value={vehicleChoice}
                  onChange={(e) => setVehicleChoice(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 text-xs sm:text-sm bg-white"
                >
                  <optgroup label="Top 10 Touring Motorcycles">
                    {TOP_10_MOTORCYCLES.map((m) => (
                      <option key={m.id} value={m.name}>
                        #{m.rank} {m.name} ({m.mileageKmpl} km/l)
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Top 10 Touring Cars & SUVs">
                    {TOP_10_CARS.map((c) => (
                      <option key={c.id} value={c.name}>
                        #{c.rank} {c.name} ({c.mileageKmpl} km/l)
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="md:col-span-1">
                <label className="block text-xs font-semibold text-[#171B1E] mb-1">
                  Travellers
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={travellersCount}
                  onChange={(e) => setTravellersCount(Math.max(1, Number(e.target.value)))}
                  className="w-full px-2.5 py-2 rounded-lg border border-[#171B1E]/20 text-xs sm:text-sm font-mono-tabular"
                />
              </div>

              <div className="md:col-span-3 flex flex-wrap gap-2 justify-end">
                <button
                  type="button"
                  onClick={handleSaveCurrentTrip}
                  className="px-3.5 py-2 rounded-lg bg-[#233D32] hover:bg-[#171B1E] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Trip Offline</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadExpeditionPdf(
                      activeRoute,
                      itineraryDays,
                      vehicleChoice,
                      selectedMode
                    )
                  }
                  className="px-3.5 py-2 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  title="Instantly download a complete offline PDF expedition itinerary to your device"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Download PDF (.PDF)</span>
                </button>
              </div>
            </div>

            {/* Day-by-Day Cards */}
            <div className="py-6 space-y-4">
              {itineraryDays.map((day, idx) => (
                <div
                  key={day.dayNumber}
                  className="p-4 sm:p-5 rounded-xl bg-[#F5F3EE] border border-[#171B1E]/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#171B1E]/10">
                    <div>
                      <span className="text-xs font-mono-tabular font-bold text-[#D77B36]">
                        DAY {String(day.dayNumber).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-sm sm:text-base font-bold text-[#171B1E]">
                        {day.from} → {day.to}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-xs font-mono-tabular font-semibold text-[#233D32]">
                        {day.distanceKm} km ({day.estimatedHours})
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 no-print">
                      <button
                        type="button"
                        onClick={() => moveDay(idx, 'up')}
                        disabled={idx === 0}
                        title="Move Day Up"
                        className="p-1.5 rounded bg-white border border-[#171B1E]/15 disabled:opacity-40"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveDay(idx, 'down')}
                        disabled={idx === itineraryDays.length - 1}
                        title="Move Day Down"
                        className="p-1.5 rounded bg-white border border-[#171B1E]/15 disabled:opacity-40"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeDay(idx)}
                        title="Remove Stage"
                        className="p-1.5 rounded bg-white border border-[#171B1E]/15 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 text-xs">
                    <div>
                      <strong className="text-[#171B1E]">Stops & Attractions:</strong>
                      <p className="text-[#171B1E]/80 mt-0.5">
                        {day.stops.join(', ')} · {day.attractions.join(', ')}
                      </p>
                    </div>
                    <div>
                      <strong className="text-[#233D32]">Fuel Plan:</strong>
                      <p className="text-[#171B1E]/80 mt-0.5">{day.fuelPlan}</p>
                    </div>
                    <div>
                      <strong className="text-[#171B1E]">Food & Overnight Stay:</strong>
                      <p className="text-[#171B1E]/80 mt-0.5">
                        {day.foodStop} · <strong>Stay:</strong> {day.overnightStay}
                      </p>
                    </div>
                    <div>
                      <strong className="text-[#D77B36]">Safety & Altitude Note:</strong>
                      <p className="text-[#171B1E]/80 mt-0.5">
                        {day.altitudeGainNote} — {day.safetyWarning}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Custom Stage Form */}
            <div className="pt-4 border-t border-[#171B1E]/10 flex flex-wrap items-end gap-3 no-print">
              <div>
                <label className="block text-xs text-[#171B1E]/70 mb-1">Add Stage From</label>
                <input
                  type="text"
                  value={newDayFrom}
                  onChange={(e) => setNewDayFrom(e.target.value)}
                  placeholder="e.g., Leh"
                  className="px-3 py-1.5 rounded-lg border border-[#171B1E]/20 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs text-[#171B1E]/70 mb-1">Destination Stop</label>
                <input
                  type="text"
                  value={newDayTo}
                  onChange={(e) => setNewDayTo(e.target.value)}
                  placeholder="e.g., Nubra Valley (Hunder)"
                  className="px-3 py-1.5 rounded-lg border border-[#171B1E]/20 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs text-[#171B1E]/70 mb-1">Distance (km, Max 650)</label>
                <input
                  type="number"
                  value={newDayDist}
                  onChange={(e) => setNewDayDist(Number(e.target.value))}
                  className="w-28 px-3 py-1.5 rounded-lg border border-[#171B1E]/20 text-xs font-mono-tabular"
                />
              </div>
              <button
                type="button"
                onClick={addCustomDay}
                className="px-3.5 py-1.5 rounded-lg bg-[#171B1E] hover:bg-[#D77B36] text-white text-xs font-semibold flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Day Stage</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: BUDGET CALCULATOR */}
        {activeToolTab === 'budget' && (
          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Inputs */}
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-lg font-bold text-[#171B1E] flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#D77B36]" />
                  <span>Expedition Expense Parameters (Editable)</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      Round-Trip + Local Sightseeing Distance
                    </label>
                    <div className="px-3 py-2 rounded-lg bg-[#F5F3EE] font-mono-tabular font-bold text-[#171B1E]">
                      {roundTripDistanceKm.toLocaleString()} km (2x {activeRoute.distanceKm} km + 15% Local)
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      Total Expedition Days
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      value={budgetDurationDays}
                      onChange={(e) => setBudgetDurationDays(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 font-mono-tabular"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      Vehicle Mileage (km/l — Verified Spec)
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min={5}
                      max={80}
                      value={customMileageKmpl}
                      onChange={(e) => setCustomMileageKmpl(Math.max(5, Number(e.target.value)))}
                      className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 font-mono-tabular"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      Fuel Price (₹/Litre Average)
                    </label>
                    <input
                      type="number"
                      min={80}
                      max={140}
                      value={fuelPricePerLitre}
                      onChange={(e) => setFuelPricePerLitre(Math.max(80, Number(e.target.value)))}
                      className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 font-mono-tabular"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      Accommodation Preference
                    </label>
                    <select
                      value={stayTier}
                      onChange={(e) => setStayTier(e.target.value as typeof stayTier)}
                      className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 bg-white"
                    >
                      <option value="Budget Homestay (₹1,200/night)">Budget Homestay (₹1,200/night)</option>
                      <option value="Mid-Range Touring Hotel (₹2,800/night)">Mid-Range Touring Hotel (₹2,800/night)</option>
                      <option value="Premium Boutique Resort (₹6,000/night)">Premium Boutique Resort (₹6,000/night)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      Number of Travellers
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={travellersCount}
                      onChange={(e) => setTravellersCount(Math.max(1, Number(e.target.value)))}
                      className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 font-mono-tabular"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      FASTag Tolls (₹0 for Motorcycles on NH)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={manualTollInr}
                      onChange={(e) => setManualTollInr(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 font-mono-tabular"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#171B1E] mb-1">
                      Permits / ILP / Train Parcel Tickets (₹)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={manualPermitsInr + manualTicketsInr}
                      onChange={(e) => setManualPermitsInr(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-2 rounded-lg border border-[#171B1E]/20 font-mono-tabular"
                    />
                  </div>
                </div>
              </div>

              {/* Category-wise Breakdown */}
              <div className="lg:col-span-6 bg-[#171B1E] text-[#F5F3EE] rounded-xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#C8A77A] mb-1">
                    Transparent Category-Wise Breakdown · Verified vs Estimated Costs
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4">
                    Total Estimated Expedition Cost: <span className="text-[#D77B36] font-mono-tabular">₹{totalEstimatedExpenseInr.toLocaleString()}</span>
                  </h4>

                  <div className="grid grid-cols-2 gap-3 p-3.5 bg-white/10 rounded-lg mb-5 font-mono-tabular">
                    <div>
                      <div className="text-[11px] text-[#C8A77A] font-sans">Cost Per Person ({travellersCount} Pax)</div>
                      <div className="text-lg font-bold text-white">₹{costPerPersonInr.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#C8A77A] font-sans">Average Daily Group Expense</div>
                      <div className="text-lg font-bold text-white">₹{dailyExpenseInr.toLocaleString()}/day</div>
                    </div>
                  </div>

                  <dl className="space-y-2 text-xs font-mono-tabular">
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <dt className="font-sans text-[#F5F3EE]/80">1. Fuel ({roundTripDistanceKm} km @ {customMileageKmpl} km/l · Calculated):</dt>
                      <dd className="font-bold">₹{fuelCostInr.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <dt className="font-sans text-[#F5F3EE]/80">2. NHAI FASTag Highway Tolls (Estimated):</dt>
                      <dd className="font-bold">₹{manualTollInr.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <dt className="font-sans text-[#F5F3EE]/80">3. Accommodation ({budgetDurationDays} Nights × {roomsNeeded} Room(s) · Estimated):</dt>
                      <dd className="font-bold">₹{accommodationCostInr.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <dt className="font-sans text-[#F5F3EE]/80">4. Food, Hydration & ORS (₹750/person/day · Estimated):</dt>
                      <dd className="font-bold">₹{foodCostInr.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <dt className="font-sans text-[#F5F3EE]/80">5. Inner Line Permits, Ro-Ro Ferries & Tickets (Verified Tariff):</dt>
                      <dd className="font-bold">₹{(manualPermitsInr + manualTicketsInr).toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <dt className="font-sans text-[#F5F3EE]/80">6. Monument Entry Fees & Secure Parking:</dt>
                      <dd className="font-bold">₹{entryAndParkingInr.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/10">
                      <dt className="font-sans text-[#F5F3EE]/80">7. Post-Trip Service, Chain Lube & consumables Allowance:</dt>
                      <dd className="font-bold">₹{maintenanceAllowanceInr.toLocaleString()}</dd>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <dt className="font-sans text-[#C8A77A]">8. 12% High-Altitude / Emergency Cash Reserve:</dt>
                      <dd className="font-bold text-[#C8A77A]">₹{emergencyReserveInr.toLocaleString()}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TOURING EQUIPMENT ENCYCLOPEDIA & OFFLINE CHECKLIST */}
        {activeToolTab === 'equipment' && (
          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#171B1E]/10">
              <div>
                <h3 className="text-lg font-bold text-[#171B1E]">
                  Complete Touring Equipment Encyclopedia ({checkedEquipmentIds.length}/{TOURING_EQUIPMENT_LIST.length} Packed · {completionPct}%)
                </h3>
                <p className="text-xs text-[#171B1E]/70">
                  Progress is automatically saved offline in your browser LocalStorage.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Motorcycle', 'Car', 'Camping', 'Personal'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setEquipFilterCat(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      equipFilterCat === cat
                        ? 'bg-[#171B1E] text-white'
                        : 'bg-[#F5F3EE] text-[#171B1E] hover:bg-[#C8A77A]/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5">
              {filteredEquipment.map((item) => {
                const isChecked = checkedEquipmentIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleEquipmentCheck(item.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                      isChecked
                        ? 'bg-[#233D32]/10 border-[#233D32]'
                        : 'bg-[#F5F3EE]/60 border-[#171B1E]/15 hover:border-[#D77B36]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="mt-1 h-4 w-4 accent-[#233D32] rounded cursor-pointer"
                        />
                        <div>
                          <div className="text-[11px] font-semibold text-[#D77B36]">
                            {item.category} · {item.priority}
                          </div>
                          <h4 className="text-sm font-bold text-[#171B1E]">{item.name}</h4>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 pl-6 space-y-1 text-xs text-[#171B1E]/80">
                      <p><strong>What it is:</strong> {item.whatItIs}</p>
                      <p><strong>Why useful:</strong> {item.whyUseful}</p>
                      <p><strong>When necessary:</strong> {item.whenNecessary}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: SAVED TRIPS */}
        {activeToolTab === 'saved-trips' && (
          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5 sm:p-6">
            <h3 className="text-lg font-bold text-[#171B1E] mb-4">
              Saved Offline Expeditions & Itineraries ({savedTrips.length})
            </h3>
            {savedTrips.length === 0 ? (
              <div className="p-8 text-center bg-[#F5F3EE] rounded-xl text-xs text-[#171B1E]/75">
                No saved itineraries yet. Click <strong>"Save Trip Offline"</strong> inside the Day-by-Day Trip Planner tab to store multiple itineraries in IndexedDB.
              </div>
            ) : (
              <div className="space-y-4">
                {savedTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="p-4 rounded-xl bg-[#F5F3EE] border border-[#171B1E]/15 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs text-[#233D32] font-semibold">
                        Saved {trip.createdAt} · {trip.transportMode} · {trip.selectedVehicle}
                      </div>
                      <h4 className="text-base font-bold text-[#171B1E]">{trip.title}</h4>
                      <div className="text-xs text-[#171B1E]/75 mt-0.5 font-mono-tabular">
                        {trip.days.length} Days · {trip.totalDistanceKm.toLocaleString()} km · {trip.travellers} Travellers
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTripTitle(trip.title);
                          setItineraryDays(trip.days);
                          setActiveToolTab('planner');
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#171B1E] text-white text-xs font-semibold"
                      >
                        Load into Planner
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteTrip(trip.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-800 text-white text-xs font-semibold"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
