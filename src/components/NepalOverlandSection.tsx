import React, { useMemo, useState } from 'react';
import {
  CuratedAdventureTrip,
  GREAT_INDIAN_ROAD_TRIPS,
  convertAdventureTripToRouteOption
} from '../data/roadTripsData';
import { downloadStandaloneOfflineMapHtml } from '../utils/offlineMapExporter';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCheck2,
  MapPin,
  Navigation,
  ShieldCheck,
  Stamp
} from 'lucide-react';

interface NepalOverlandSectionProps {
  onLoadTripIntoRouteExplorer: (trip: CuratedAdventureTrip) => void;
  onSendTripToPlanner: (trip: CuratedAdventureTrip) => void;
  onSelectBorderRoute: (indianState: string, nepalDestination: string, viaBorder: string) => void;
}

interface BorderCheckpoint {
  id: string;
  indianBorderTown: string;
  indianState: string;
  nepalBorderTown: string;
  bestForStartingFrom: string;
  bestNepalDestinations: string;
  indianHighway: string;
  nepalHighway: string;
  customsTimings: string;
  recommendedTargetDest: string;
}

const INDO_NEPAL_BORDERS: BorderCheckpoint[] = [
  {
    id: 'sunauli-bhairahawa',
    indianBorderTown: 'Sunauli (Maharajganj)',
    indianState: 'Uttar Pradesh',
    nepalBorderTown: 'Belahiya / Bhairahawa (Siddharthanagar)',
    bestForStartingFrom: 'Uttar Pradesh, Delhi NCR, Madhya Pradesh, Maharashtra, Central & South India',
    bestNepalDestinations: 'Lumbini (22 km), Pokhara (185 km), Muktinath / Mustang (355 km), Chitwan & Kathmandu',
    indianHighway: 'NH 24 (Gorakhpur – Nautanwa – Sunauli)',
    nepalHighway: 'Siddhartha Highway (H10) & East–West Mahendra Highway (H01)',
    customsTimings: '06:00 AM – 10:00 PM NPT (24×7 border gate; Bhansar counter best 07:00 AM – 08:00 PM)',
    recommendedTargetDest: 'Pokhara & Annapurna Circuit Gateway, Nepal'
  },
  {
    id: 'raxaul-birgunj',
    indianBorderTown: 'Raxaul (East Champaran)',
    indianState: 'Bihar',
    nepalBorderTown: 'Birgunj (Parsa)',
    bestForStartingFrom: 'Bihar, Jharkhand, Odisha, Eastern UP, Chhattisgarh',
    bestNepalDestinations: 'Chitwan National Park (125 km), Kathmandu (135 km via Tribhuvan Hwy), Hetauda & Pokhara',
    indianHighway: 'NH 27 & NH 527D (Muzaffarpur – Motihari – Raxaul)',
    nepalHighway: 'Tribhuvan Highway (H02) & Narayanghat–Mugling Highway',
    customsTimings: '06:00 AM – 09:00 PM NPT (Integrated Check Post ICP Raxaul–Birgunj)',
    recommendedTargetDest: 'Kathmandu Valley, Nepal'
  },
  {
    id: 'panitanki-kakarbhitta',
    indianBorderTown: 'Panitanki (Siliguri / Darjeeling)',
    indianState: 'West Bengal',
    nepalBorderTown: 'Kakarbhitta (Jhapa, Mechi Bridge)',
    bestForStartingFrom: 'West Bengal, Sikkim, Assam, Meghalaya, Northeast India & Odisha Coast',
    bestNepalDestinations: 'Ilam Tea Gardens (85 km), Dharan, Koshi Tappu, Janakpur & Kathmandu via BP Highway (H06)',
    indianHighway: 'NH 27 & NH 327B (Siliguri – Bagdogra – Panitanki)',
    nepalHighway: 'Mahendra Highway (H01) & BP Koirala Sindhuli Highway (H06)',
    customsTimings: '06:00 AM – 08:30 PM NPT (Mechi Bridge SSB & Kakarbhitta Bhansar Office)',
    recommendedTargetDest: 'Ilam Tea Gardens & Kakarbhitta Eastern Portal, Nepal'
  },
  {
    id: 'banbasa-mahendranagar',
    indianBorderTown: 'Banbasa (Champawat)',
    indianState: 'Uttarakhand',
    nepalBorderTown: 'Gaddachauki / Mahendranagar (Bhimdatta)',
    bestForStartingFrom: 'Uttarakhand, Delhi NCR, Haryana, Punjab, Himachal Pradesh, Rajasthan',
    bestNepalDestinations: 'Shuklaphanta, Karnali Cable-Stayed Bridge, Bardia Tiger Reserve, Lumbini, Pokhara & West-to-East Traverse',
    indianHighway: 'NH 9 (Delhi – Moradabad – Rudrapur – Khatima – Banbasa)',
    nepalHighway: 'Mahendra Highway (H01) Far-Western Corridor',
    customsTimings: '06:00 AM – 07:00 PM IST/NPT (Sharda Barrage Bridge regulates gate windows; cross before 05:00 PM)',
    recommendedTargetDest: 'Pokhara & Annapurna Circuit Gateway, Nepal'
  },
  {
    id: 'rupaidiha-nepalgunj',
    indianBorderTown: 'Rupaidiha (Bahraich)',
    indianState: 'Uttar Pradesh',
    nepalBorderTown: 'Nepalgunj (Banke)',
    bestForStartingFrom: 'Lucknow, Central Uttar Pradesh, Kanpur, Agra',
    bestNepalDestinations: 'Bardia National Park (75 km), Surkhet, Rara Lake Expedition & Western Nepal',
    indianHighway: 'NH 927 (Lucknow – Barabanki – Bahraich – Rupaidiha)',
    nepalHighway: 'Ratna Highway (H12) & Mahendra Highway (H01)',
    customsTimings: '06:00 AM – 09:00 PM NPT (Integrated Check Post Rupaidiha)',
    recommendedTargetDest: 'Lumbini & Chitwan National Park, Nepal'
  },
  {
    id: 'jogbani-biratnagar',
    indianBorderTown: 'Jogbani (Araria)',
    indianState: 'Bihar',
    nepalBorderTown: 'Biratnagar (Morang)',
    bestForStartingFrom: 'North Bihar (Purnia, Katihar, Darbhanga) & Malda / North Bengal',
    bestNepalDestinations: 'Biratnagar, Dharan, Bhedetar Hill Station, Koshi Barrage & Eastern Nepal Hills',
    indianHighway: 'NH 27 & NH 527B (Forbesganj – Jogbani)',
    nepalHighway: 'Koshi Highway (H08) & Mahendra Highway (H01)',
    customsTimings: '06:00 AM – 09:00 PM NPT (ICP Jogbani–Biratnagar)',
    recommendedTargetDest: 'Ilam Tea Gardens & Kakarbhitta Eastern Portal, Nepal'
  }
];

const SEVEN_STEP_PROCESS = [
  {
    stepNumber: 'STEP 01',
    title: 'Citizen Identity Documents (Zero Visa Required for Indian Nationals)',
    authority: '1950 Indo-Nepal Treaty of Peace & Friendship · Bureau of Immigration (India)',
    details: [
      'Indian citizens do NOT need a visa to enter Nepal by land or air.',
      'MANDATORY ID: Carry a valid Indian Passport OR an Original Election Commission Voter ID Card.',
      'IMPORTANT WARNING ON AADHAAR / PAN / DL: While Aadhaar is sometimes informally glanced at by border guards at land gates, official Nepal Immigration & SSB checkpoints strictly require a valid Passport or Original Voter ID (and airlines/hotels in Kathmandu or Pokhara frequently refuse Aadhaar alone).',
      'For children under 18 accompanying parents: Birth Certificate or School ID along with parents’ Passport/Voter ID; carry 6 passport-size photographs per traveller.'
    ]
  },
  {
    stepNumber: 'STEP 02',
    title: 'Indian Vehicle Documents & Notarized NOC Affidavit (Before Reaching Border)',
    authority: 'MoRTH India · Nepal Department of Customs',
    details: [
      'Carry PHYSICAL ORIGINAL copies (plus 4 self-attested photocopies) of: (1) Vehicle Registration Certificate (RC Smart Card), (2) Valid Indian Driving Licence, (3) Comprehensive Motor Insurance Policy, and (4) Valid Pollution Under Control (PUC) Certificate.',
      'High-Security Registration Plate (HSRP) must be properly riveted on both front and rear.',
      'CRITICAL RULE IF VEHICLE IS NOT IN YOUR NAME: If the motorcycle or car is registered in your parent’s, spouse’s, friend’s, or company’s name, Nepal Customs WILL NOT issue a Bhansar permit unless you present an Original Notarized NOC (No Objection Certificate) Affidavit on ₹100 Stamp Paper signed by the registered owner along with a copy of the owner’s ID.',
      'Optional India Customs Extension: Tip-in Indian motor insurance policies cover India only; you can ask your Indian insurer for a "Geographical Extension to Nepal" endorsement (typically ₹300–₹600) prior to departure.'
    ]
  },
  {
    stepNumber: 'STEP 03',
    title: 'Indian Border Exit Registration (SSB & Indian Land Customs Checkpost)',
    authority: 'Sashastra Seema Bal (SSB) & Indian Customs (Sunauli / Raxaul / Panitanki / Banbasa)',
    details: [
      'Park 100 meters before the India–Nepal Friendship Gate at the Sashastra Seema Bal (SSB) checkpost.',
      'Present your Original RC, Driving Licence, and Passport / Voter ID at the SSB Vehicle Register desk.',
      'The SSB officer logs your vehicle registration number, chassis/engine digits, rider name, mobile number, and expected return date. This entry is completely FREE (₹0).',
      'Keep note of the entry date—upon returning from Nepal to India, verify your exit at the border if requested.'
    ]
  },
  {
    stepNumber: 'STEP 04',
    title: 'Nepal Customs Temporary Import Permit ("Bhansar" Slip)',
    authority: 'Department of Customs, Government of Nepal (Bhansar Karyalaya)',
    details: [
      'Ride or drive across the Zero Point gate and stop immediately at the Nepal Customs (Bhansar Karyalaya) building on the Nepal side.',
      'Submit your Original RC + Driving Licence + ID at the Bhansar counter and specify the exact number of days you will travel inside Nepal (up to a maximum of 30 days in one calendar year for private tourist vehicles).',
      'OFFICIAL BHANSAR FEE (2025–2026 Tariff): Two-Wheelers (Motorcycles) = NPR 200 per day (~₹125 INR/day) + 13% VAT (~NPR 226/day). Four-Wheelers (Cars / SUVs) = NPR 600 per day (~₹375 INR/day) + 13% VAT (~NPR 678/day).',
      'Pay in cash at the customs bank counter (Indian ₹100 notes or Nepalese Rupees) and collect your printed green/white computerised Bhansar Permit Slip. Keep it in a waterproof pouch—Nepal Traffic Police check it at every district barrier.'
    ]
  },
  {
    stepNumber: 'STEP 05',
    title: 'Nepal Road Route Permit ("Yatayat" Slip at Transport Management Office)',
    authority: 'Department of Transport Management (DoTM / Yatayat Vyavastha Karyalaya, Nepal)',
    details: [
      'NOTE: A Bhansar permit allows customs entry into the border town, whereas travelling deeper along Nepal’s national highways (to Kathmandu, Pokhara, Chitwan, Mustang, or Ilam) requires a Yatayat Road Route Permit.',
      'Take your printed Bhansar slip to the nearby Yatayat Karyalaya (located 1–3 km inside the border town at Bhairahawa, Birgunj, Kakarbhitta, or Mahendranagar).',
      'Pay the nominal road permit fee (approx. NPR 50–150 for motorcycles; NPR 250–500 for cars/SUVs depending on duration) and receive your stamped Yatayat Route Permit.',
      'Tip: Arrive at the border between 08:00 AM and 03:00 PM (Sunday to Friday; note that Saturday is the weekly government holiday in Nepal, when Yatayat counters may have limited staffing though Bhansar remains open).'
    ]
  },
  {
    stepNumber: 'STEP 06',
    title: 'Conservation Area Permits (ACAP for Lower Mustang & Muktinath)',
    authority: 'Nepal Tourism Board (NTB) & National Trust for Nature Conservation (NTNC)',
    details: [
      'No conservation permit is needed for Kathmandu, Pokhara, Lumbini, Chitwan highway corridors, or Ilam.',
      'MANDATORY FOR JOMSOM, KAGBENI & MUKTINATH (12,467 ft): Indian nationals riding or driving past Beni into the Kali Gandaki Gorge (Mustang District) must obtain an Annapurna Conservation Area Project (ACAP) Entry Permit.',
      'Where & Cost: Issued in 20 minutes at the Nepal Tourism Board (NTB) ACAP Counter at Damside, Pokhara (or Bhrikutimandap, Kathmandu). Cost for SAARC/Indian Nationals = NPR 1,000 (~₹625 INR) per person + 2 passport-size photos.',
      'Note: Upper Mustang beyond Kagbeni (Lo Manthang) is a restricted demilitarized zone with a $500 USD trekking permit and is closed to private Indian vehicles; turn around at Muktinath / Kagbeni.'
    ]
  },
  {
    stepNumber: 'STEP 07',
    title: 'Currency Exchange (₹1 INR = 1.60 NPR), SIM Card, Fuel & Traffic Rules',
    authority: 'Nepal Rastra Bank (NRB) · Nepal Traffic Police',
    details: [
      'FIXED CURRENCY PEG: ₹1.00 Indian Rupee = 1.60 Nepalese Rupees (NPR) (₹100 INR = NPR 160).',
      'RBI & NRB CURRENCY NOTE RULE: Indian ₹100 (and lower) bank notes are universally accepted across Nepal. Indian ₹200 and ₹500 denomination notes are legally restricted in Nepal—carry crisp ₹100 INR bundles or exchange into NPR notes at authorized border counters, or withdraw NPR from Nepal SBI / Everest Bank ATMs. Cross-border Fonepay-UPI QR payments now work at major Pokhara and Kathmandu merchants.',
      'LOCAL SIM CARD: Buy an Ncell or Nepal Telecom (NTC) 4G SIM right at the border town (cost ~NPR 100–300; requires 1 passport photo + Passport/Voter ID photocopy) so offline & live navigation work across mountain gorges.',
      'TRAFFIC & HELMET ENFORCEMENT: Zero tolerance for drink-driving ("MaPaSe" breathalyzer checkpoints every evening in Kathmandu & Pokhara), mandatory ISI/DOT helmet for both rider and pillion, and NEVER overstay your Bhansar permit days (extend at local customs before expiry to avoid a 100% daily penalty).'
    ]
  }
];

export const NepalOverlandSection: React.FC<NepalOverlandSectionProps> = ({
  onLoadTripIntoRouteExplorer,
  onSendTripToPlanner,
  onSelectBorderRoute
}) => {
  // Interactive Bhansar & Permit Calculator State
  const [vehicleType, setVehicleType] = useState<'Motorcycle' | 'Car / SUV'>('Motorcycle');
  const [daysInNepal, setDaysInNepal] = useState<number>(8);
  const [travellersCount, setTravellersCount] = useState<number>(1);
  const [includeMuktinathAcap, setIncludeMuktinathAcap] = useState<boolean>(true);

  const nepalRoadTrips = useMemo(
    () => GREAT_INDIAN_ROAD_TRIPS.filter((t) => t.category === 'Nepal Cross-Border'),
    []
  );

  const permitCalculation = useMemo(() => {
    const safeDays = Math.max(1, Math.min(30, daysInNepal));
    const safeTravellers = Math.max(1, Math.min(10, travellersCount));
    const dailyBhansarBaseNpr = vehicleType === 'Motorcycle' ? 200 : 600;
    const bhansarSubtotalNpr = dailyBhansarBaseNpr * safeDays;
    const bhansarVatNpr = Math.round(bhansarSubtotalNpr * 0.13);
    const bhansarTotalNpr = bhansarSubtotalNpr + bhansarVatNpr;

    const yatayatFeeNpr =
      vehicleType === 'Motorcycle'
        ? safeDays <= 7
          ? 100
          : 150
        : safeDays <= 7
        ? 300
        : 500;

    const acapFeeNpr = includeMuktinathAcap ? safeTravellers * 1000 : 0;

    const totalNpr = bhansarTotalNpr + yatayatFeeNpr + acapFeeNpr;
    const totalInr = Math.round(totalNpr / 1.6);

    return {
      safeDays,
      safeTravellers,
      dailyBhansarBaseNpr,
      bhansarSubtotalNpr,
      bhansarVatNpr,
      bhansarTotalNpr,
      yatayatFeeNpr,
      acapFeeNpr,
      totalNpr,
      totalInr
    };
  }, [vehicleType, daysInNepal, travellersCount, includeMuktinathAcap]);

  return (
    <section
      className="py-12 bg-[#171B1E] text-[#F5F3EE] border-b border-white/10"
      id="nepal-overland-guide"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8A77A] mb-2">
              <Stamp className="w-4 h-4 text-[#D77B36]" />
              <span>CROSS-BORDER OVERLAND MONOGRAPH · INDIA TO NEPAL BY MOTORCYCLE & CAR/SUV</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              India to Nepal Road Trips & Complete Cross-Border Process
            </h2>
            <p className="text-sm sm:text-base text-[#F5F3EE]/80 mt-2 max-w-3xl leading-relaxed">
              Ride or drive your Indian-registered motorcycle or SUV across the open Indo-Nepal land frontier into Kathmandu, Pokhara, Lumbini, Chitwan, Ilam, and the 12,467 ft Kali Gandaki Gorge to Muktinath. Verified step-by-step Bhansar customs process, Yatayat road permits, border checkpoints, and 4 complete cross-border itineraries.
            </p>
          </div>

          <div className="bg-[#233D32] border border-[#C8A77A]/35 rounded-xl p-4 shrink-0 text-xs space-y-1">
            <div className="text-[#C8A77A] font-semibold">OFFICIAL QUICK REFERENCE (2025–2026)</div>
            <div className="font-mono-tabular text-white">
              • Indian Citizen Visa: <strong className="text-[#C8A77A]">FREE (Zero Visa)</strong>
            </div>
            <div className="font-mono-tabular text-white">
              • Bike Bhansar: <strong className="text-[#D77B36]">NPR 200/day + 13% VAT (~₹141/day)</strong>
            </div>
            <div className="font-mono-tabular text-white">
              • Car/SUV Bhansar: <strong className="text-[#D77B36]">NPR 600/day + 13% VAT (~₹424/day)</strong>
            </div>
            <div className="font-mono-tabular text-white">
              • Fixed Exchange Peg: <strong className="text-[#C8A77A]">₹1.00 INR = 1.60 NPR</strong>
            </div>
          </div>
        </div>

        {/* PART 1: STEP-BY-STEP PROCESS OF GOING TO NEPAL FROM INDIA BY ROAD */}
        <div className="bg-white/5 border border-white/15 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <div className="text-xs font-semibold text-[#D77B36]">
                VERIFIED BORDER CROSSING PROTOCOL · STEP 01 TO STEP 07
              </div>
              <h3 className="text-xl font-bold text-white mt-0.5">
                How to Take Your Motorcycle or Car from India to Nepal (Complete Step-by-Step Process)
              </h3>
            </div>
            <a
              href="https://www.customs.gov.np"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#C8A77A] hover:underline flex items-center gap-1 shrink-0"
            >
              <span>Source: Nepal Dept. of Customs & Embassy of India</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            {SEVEN_STEP_PROCESS.map((item, idx) => (
              <div
                key={item.stepNumber}
                className={`p-4 rounded-xl border border-white/10 bg-[#171B1E]/90 flex flex-col justify-between ${
                  idx === 6 ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded bg-[#D77B36] text-white text-[11px] font-bold font-mono-tabular">
                      {item.stepNumber}
                    </span>
                    <span className="text-[11px] text-[#C8A77A] font-mono-tabular truncate">
                      {item.authority}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white mb-2">
                    {item.title}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#F5F3EE]/85 leading-relaxed">
                    {item.details.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A77A] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PART 2: INTERACTIVE NEPAL BHANSAR, YATAYAT & ACAP PERMIT CALCULATOR + DOCUMENT CHECKLIST */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Interactive Bhansar Fee Calculator */}
          <div className="lg:col-span-7 bg-[#233D32]/65 border border-[#C8A77A]/30 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C8A77A] mb-1">
                <Calculator className="w-4 h-4 text-[#D77B36]" />
                <span>LIVE NEPAL CUSTOMS & PERMIT FEE CALCULATOR (NPR & INR)</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Calculate Exact Nepal Bhansar, Yatayat & Muktinath ACAP Permit Costs
              </h3>
              <p className="text-xs text-[#F5F3EE]/75 mt-1">
                Based on official Nepal Department of Customs temporary import tariffs (NPR 200/day for Two-Wheelers, NPR 600/day for Cars/SUVs + 13% VAT) and fixed ₹1 INR = 1.60 NPR conversion.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div>
                  <label className="block text-xs text-[#C8A77A] font-semibold mb-1.5">
                    1. Select Your Vehicle Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Motorcycle', 'Car / SUV'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVehicleType(type)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                          vehicleType === type
                            ? 'bg-[#D77B36] text-white border-[#D77B36]'
                            : 'bg-[#171B1E] text-[#F5F3EE]/80 border-white/15 hover:border-[#C8A77A]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#C8A77A] font-semibold mb-1.5">
                    2. Days Inside Nepal (1 to 30 Days Max)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={daysInNepal}
                    onChange={(e) => setDaysInNepal(Number(e.target.value) || 1)}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#171B1E] border border-white/20 text-sm text-white font-mono-tabular focus:outline-none focus:border-[#D77B36]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#C8A77A] font-semibold mb-1.5">
                    3. Number of Riders / Passengers
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={travellersCount}
                    onChange={(e) => setTravellersCount(Number(e.target.value) || 1)}
                    className="w-full px-3.5 py-2 rounded-lg bg-[#171B1E] border border-white/20 text-sm text-white font-mono-tabular focus:outline-none focus:border-[#D77B36]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#C8A77A] font-semibold mb-1.5">
                    4. Riding to Lower Mustang / Muktinath?
                  </label>
                  <button
                    type="button"
                    onClick={() => setIncludeMuktinathAcap(!includeMuktinathAcap)}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-semibold border text-left flex items-center justify-between transition-colors ${
                      includeMuktinathAcap
                        ? 'bg-[#171B1E] border-[#C8A77A] text-white'
                        : 'bg-[#171B1E]/60 border-white/15 text-[#F5F3EE]/70'
                    }`}
                  >
                    <span>Include ACAP Permit (NPR 1,000/person)</span>
                    <span className="text-[#D77B36] font-bold">
                      {includeMuktinathAcap ? 'YES' : 'NO'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Calculated Output Breakdown */}
            <div className="mt-6 pt-4 border-t border-white/15 bg-[#171B1E] rounded-xl p-4 space-y-2 text-xs font-mono-tabular">
              <div className="flex items-center justify-between text-[#F5F3EE]/85">
                <span>
                  Nepal Bhansar Base ({permitCalculation.safeDays} days × NPR {permitCalculation.dailyBhansarBaseNpr}/day):
                </span>
                <span>NPR {permitCalculation.bhansarSubtotalNpr.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-[#F5F3EE]/85">
                <span>Nepal Customs 13% VAT on Bhansar:</span>
                <span>NPR {permitCalculation.bhansarVatNpr.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-[#F5F3EE]/85">
                <span>Yatayat (DoTM) National Highway Route Permit:</span>
                <span>NPR {permitCalculation.yatayatFeeNpr.toLocaleString()}</span>
              </div>
              {includeMuktinathAcap && (
                <div className="flex items-center justify-between text-[#C8A77A]">
                  <span>
                    ACAP Mustang/Muktinath Entry ({permitCalculation.safeTravellers} SAARC person × NPR 1,000):
                  </span>
                  <span>NPR {permitCalculation.acapFeeNpr.toLocaleString()}</span>
                </div>
              )}
              <div className="pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                <span className="text-white">Total Border & Permit Cost:</span>
                <div className="text-right">
                  <span className="text-[#D77B36]">
                    NPR {permitCalculation.totalNpr.toLocaleString()}
                  </span>
                  <span className="text-[#C8A77A] ml-2">
                    (≈ ₹{permitCalculation.totalInr.toLocaleString()} INR)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Mandatory Border Document Checklist Pouch */}
          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D77B36] mb-1">
                <FileCheck2 className="w-4 h-4" />
                <span>MANDATORY BORDER FOLDER CHECKLIST</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Documents to Carry in Your Tank-Bag / Glovebox
              </h3>
              <p className="text-xs text-[#F5F3EE]/75 mt-1">
                Keep 4 photocopies of every document below inside a zip-lock waterproof folder for SSB, Bhansar, Yatayat, and Nepal Traffic Police checkposts:
              </p>

              <ul className="mt-4 space-y-2.5 text-xs text-[#F5F3EE]/90">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8A77A] shrink-0 mt-0.5" />
                  <span>
                    <strong>1. Original Indian Passport OR Original Voter ID Card</strong> (Do not rely on Aadhaar card alone).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8A77A] shrink-0 mt-0.5" />
                  <span>
                    <strong>2. Physical Original Vehicle RC Smart Card</strong> (DigiLocker / mParivahan app is NOT accepted by Nepal Customs; physical card is mandatory).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8A77A] shrink-0 mt-0.5" />
                  <span>
                    <strong>3. Physical Original Indian Driving Licence</strong> (Valid for Motorcycle with Gear / LMV).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8A77A] shrink-0 mt-0.5" />
                  <span>
                    <strong>4. Valid Motor Insurance & PUC Certificate</strong> (Printed copy with policy validity covering trip dates).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#D77B36] shrink-0 mt-0.5" />
                  <span>
                    <strong>5. Notarized ₹100 Stamp-Paper NOC Affidavit</strong> (Mandatory ONLY if the RC is registered in a parent’s, spouse’s, friend’s, or company’s name).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8A77A] shrink-0 mt-0.5" />
                  <span>
                    <strong>6. 6 Passport-Size Photographs + Crisp ₹100 INR Notes</strong> (For Ncell/NTC SIM card, ACAP Muktinath form, and Bhansar counter payment).
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-5 p-3 rounded-lg bg-[#D77B36]/15 border border-[#D77B36]/40 text-[11px] text-[#F5F3EE]">
              <strong>Nepal Emergency Numbers (Work from Ncell / NTC SIM):</strong> Nepal Police: <strong>100</strong> · Traffic Police Control: <strong>103</strong> · Tourist Police (Kathmandu/Pokhara): <strong>1144</strong> · Embassy of India (Kathmandu) 24×7 Consular Helpline: <strong>+977-1-4410900</strong>.
            </div>
          </div>
        </div>

        {/* PART 3: 6 OPEN INDO-NEPAL LAND BORDER CHECKPOINTS COMPARISON TABLE */}
        <div className="bg-white/5 border border-white/15 rounded-xl p-6">
          <div className="mb-4">
            <div className="text-xs font-semibold text-[#C8A77A]">
              6 OFFICIAL OPEN LAND BORDER GATES WITH CUSTOMS (BHANSAR) OFFICES
            </div>
            <h3 className="text-xl font-bold text-white mt-0.5">
              Which Indo-Nepal Border Checkpoint Should You Choose From Your Indian State?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDO_NEPAL_BORDERS.map((border) => (
              <div
                key={border.id}
                className="bg-[#171B1E] border border-white/15 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#233D32] text-[#C8A77A] font-semibold">
                      {border.indianState} Gate
                    </span>
                    <span className="text-[11px] text-[#F5F3EE]/60 font-mono-tabular">
                      Bhansar + Yatayat
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white">
                    {border.indianBorderTown} ↔ {border.nepalBorderTown}
                  </h4>

                  <div className="text-[#F5F3EE]/80">
                    <strong className="text-[#C8A77A]">Best Starting States:</strong>{' '}
                    {border.bestForStartingFrom}
                  </div>
                  <div className="text-[#F5F3EE]/80">
                    <strong className="text-[#D77B36]">Nepal Destinations:</strong>{' '}
                    {border.bestNepalDestinations}
                  </div>
                  <div className="text-[11px] text-[#F5F3EE]/70 font-mono-tabular">
                    <strong>Highways:</strong> {border.indianHighway} → {border.nepalHighway}
                  </div>
                  <div className="text-[11px] text-[#F5F3EE]/70">
                    <strong>Timings:</strong> {border.customsTimings}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectBorderRoute(
                      border.indianState,
                      border.recommendedTargetDest,
                      `${border.indianBorderTown.split(' ')[0]} Border`
                    )
                  }
                  className="w-full py-2 px-3 rounded-lg bg-[#233D32] hover:bg-[#D77B36] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Load {border.indianBorderTown.split(' ')[0]} Border Route on Map</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* PART 4: INSTANT NEPAL OVERLAND PDF DOWNLOAD & QUICK TRIP FILTER */}
        <div className="bg-[#233D32] border border-[#C8A77A]/35 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#C8A77A]">
              OFFLINE CROSS-BORDER HANDBOOK & 4 NEPAL EXPEDITIONS (#25–#28)
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
              Download the India-to-Nepal Overland PDF Guide or Explore All 4 Nepal Circuits Above
            </h3>
            <p className="text-xs text-[#F5F3EE]/80 mt-0.5">
              All 4 cross-border Nepal road trips (#25 East India–Kakarbhitta–Kathmandu, #26 Lower Mustang & Muktinath 12,467 ft, #27 Banbasa–Karnali–Pokhara, and #28 Raxaul–Chitwan–Kathmandu–Lumbini) are available under the &ldquo;Nepal Cross-Border&rdquo; filter in the 28 Road Trips directory above.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {nepalRoadTrips[1] && (
              <button
                type="button"
                onClick={() => {
                  const routeObj = convertAdventureTripToRouteOption(nepalRoadTrips[1]);
                  downloadExpeditionPdf(routeObj);
                }}
                className="px-4 py-2.5 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Download Nepal & Muktinath PDF (.PDF)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
