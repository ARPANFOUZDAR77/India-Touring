import React, { useState } from 'react';
import { BUNDLED_PHOTOS } from '../data/vehiclesData';
import { LADAKH_ALTITUDE_PROFILE } from '../data/guidesAndSafetyData';
import {
  Download,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Thermometer,
  Fuel,
  ShieldAlert,
  MapPin,
  FileText
} from 'lucide-react';

interface LadakhExpeditionSectionProps {
  onSelectOriginToLeh: (originCity: string) => void;
  onDownloadLadakhGuide: () => void;
  isLadakhGuideDownloaded: boolean;
}

const LADAKH_STARTING_GATEWAYS = [
  { city: 'West Bengal', distanceViaManali: '2,385–2,510 km', distanceViaSrinagar: '2,565–2,690 km', recommendedDays: '15–18 Days Round-Trip', highway: 'NH 19 (Grand Trunk Road) → NH 44 → NH 3 (Manali) / NH 1 (Srinagar)' },
  { city: 'Delhi (NCT)', distanceViaManali: '965 km', distanceViaSrinagar: '1,245 km', recommendedDays: '9–11 Days Round-Trip', highway: 'NH 44 → Kiratpur–Manali NH 3 / Jammu–Srinagar NH 1' },
  { city: 'Maharashtra', distanceViaManali: '2,375 km', distanceViaSrinagar: '2,650 km', recommendedDays: '15–17 Days Round-Trip', highway: 'NH 48 (Maharashtra–Gujarat–Rajasthan–Delhi) → NH 44 → NH 3 / NH 1' },
  { city: 'Karnataka', distanceViaManali: '3,120 km', distanceViaSrinagar: '3,390 km', recommendedDays: '18–21 Days Round-Trip', highway: 'NH 44 (North–South Corridor via Hyderabad–Nagpur–Delhi) → NH 3 / NH 1' },
  { city: 'Punjab', distanceViaManali: '640 km', distanceViaSrinagar: '815 km', recommendedDays: '7–9 Days Round-Trip', highway: 'NH 44 / NH 3 via Manali or Pathankot–Jammu–Srinagar NH 1' },
  { city: 'Himachal Pradesh', distanceViaManali: '428–675 km', distanceViaSrinagar: '862 km (Loop)', recommendedDays: '2–4 Days One-Way (Stay Jispa)', highway: 'NH 3 via Atal Tunnel, Baralacha La & Tanglang La' },
  { city: 'Jammu & Kashmir (UT)', distanceViaManali: '862 km (Loop)', distanceViaSrinagar: '434–685 km', recommendedDays: '2–3 Days One-Way (Stay Kargil)', highway: 'NH 44 → NH 1 via Sonamarg, Zoji La, Drass, Kargil & Lamayuru' },
  { city: 'Uttar Pradesh', distanceViaManali: '1,480 km', distanceViaSrinagar: '1,760 km', recommendedDays: '11–13 Days Round-Trip', highway: 'Agra–Lucknow / NH 19 → Delhi NH 44 → NH 3 / NH 1' }
];

const LADAKH_18_KEY_DESTINATIONS = [
  { name: '01. Manali (6,726 ft)', region: 'Kullu Gateway', highlight: 'Final staging town for mechanical workshops, cold-weather riding gear, and Atal Tunnel approach.' },
  { name: '02. Keylong (10,100 ft)', region: 'Lahaul Headquarters', highlight: 'District hospital, Kardang Monastery, and adjacent to Tandi—the last reliable fuel pump for 365 km.' },
  { name: '03. Jispa (10,500 ft)', region: 'Bhaga River Valley', highlight: 'The medically recommended overnight acclimatization stop on the Manali–Leh highway.' },
  { name: '04. Sarchu (14,070 ft)', region: 'HP–Ladakh Border', highlight: 'High-altitude windswept plateau beyond Baralacha La (16,040 ft); best crossed during daylight.' },
  { name: '05. Pang (15,280 ft)', region: 'Lachulung River Gorge', highlight: 'Surreal sculpted mud-conglomerate cliffs and Indian Army seasonal transit medical post after 21 Gata Loops.' },
  { name: '06. More Plains (15,400 ft)', region: 'Changthang Tableland', highlight: '45-km-long arrow-straight high-altitude plateau flanked by 20,000-ft peaks and Kiang (wild asses).' },
  { name: '07. Tanglang La (17,480 ft)', region: 'Highest Pass on NH 3', highlight: 'Breathtaking 360-degree Karakoram & Zanskar views before descending to Rumtse and Upshi.' },
  { name: '08. Leh Town (11,500 ft)', region: 'Indus Valley Capital', highlight: 'Base hub with SNM Hospital, permit offices, Leh Palace, Shanti Stupa, and motorcycle mechanics.' },
  { name: '09. Khardung La (17,582 ft)', region: 'Ladakh Range Crest', highlight: 'Historic gateway pass from Leh into the Shyok and Nubra valleys; carry snow gloves year-round.' },
  { name: '10. Nubra Valley (10,000 ft)', region: 'Diskit & Hunder', highlight: '106-ft Maitreya Buddha at Diskit, cold-desert sand dunes of Hunder, and double-humped Bactrian camels.' },
  { name: '11. Turtuk & Thang (9,800 ft)', region: 'Baltistan Frontier', highlight: 'Northernmost Balti apricot village opened to tourists in 2010 along the turquoise Shyok River.' },
  { name: '12. Pangong Tso (14,270 ft)', region: 'Changthang Endorheic Lake', highlight: '134-km-long colour-shifting brackish alpine lake reached via Shyok River valley or Chang La (17,586 ft).' },
  { name: '13. Hanle (14,764 ft)', region: 'Dark Sky Reserve', highlight: 'Home to the Indian Astronomical Observatory, 17th-century Hanle Gompa, and gateway to Umling La (19,024 ft).' },
  { name: '14. Tso Moriri (14,836 ft)', region: 'Korzok Changthang', highlight: 'Sacred high-altitude Ramsar wetland lake ringed by 21,000-ft Mentok Kangri peaks.' },
  { name: '15. Zanskar Valley (12,000 ft)', region: 'Padum & Phugtal', highlight: 'Now linked directly via the NPD road across Shinku La (16,580 ft) and Sengge La (16,270 ft).' },
  { name: '16. Kargil (8,780 ft)', region: 'Suru River Hub', highlight: 'Ideal overnight stop on the Srinagar–Leh NH 1 corridor and gateway to Suru/Zanskar.' },
  { name: '17. Lamayuru (11,515 ft)', region: 'Moonland Paleolake', highlight: ' Ladakhi monastery perched above lunar-like eroded clay formations below Fotu La.' },
  { name: '18. Sham Valley (10,200 ft)', region: 'Apricot & Heritage Corridor', highlight: 'Lower-altitude circuit covering Sangam Confluence, Magnetic Hill, Basgo, Likir, and 1,000-year-old Alchi.' }
];

export const LadakhExpeditionSection: React.FC<LadakhExpeditionSectionProps> = ({
  onSelectOriginToLeh,
  onDownloadLadakhGuide,
  isLadakhGuideDownloaded
}) => {
  const [selectedGateway, setSelectedGateway] = useState(LADAKH_STARTING_GATEWAYS[0]);

  return (
    <section className="py-12 border-b border-[#171B1E]/10" id="ladakh-guide">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="text-xs font-medium text-[#233D32] mb-2">
              Special Expedition Monograph · Verified BRO & Leh District Data (2026)
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#171B1E]">
              The Complete Ladakh Overland Expedition Guide
            </h2>
            <p className="text-sm sm:text-base text-[#171B1E]/75 mt-2 max-w-3xl">
              Comprehensive engineering, medical acclimatization, fuel range planning, and route architecture from Bankura, Kolkata, Delhi, Chandigarh, Manali, Srinagar, Jammu, and Shimla to all 18 Ladakh & Zanskar hubs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onDownloadLadakhGuide}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                isLadakhGuideDownloaded
                  ? 'bg-[#233D32] text-[#F5F3EE]'
                  : 'bg-[#D77B36] text-white hover:bg-[#c06827]'
              }`}
            >
              {isLadakhGuideDownloaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Ladakh Expedition Guide Saved Offline</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Ladakh Expedition Guide</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero Banner + Medical Acclimatization Law */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden min-h-[300px] border border-[#171B1E]/15">
            <img
              src={BUNDLED_PHOTOS.heroLadakh}
              alt="High-altitude Himalayan switchbacks in Ladakh"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 flex flex-col justify-end text-[#F5F3EE]">
              <div className="text-xs text-[#C8A77A] mb-1">
                BRO Project Himank & Project Vijayak · NH 1 & NH 3 Corridors
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Two Great Gateways: Srinagar–Kargil–Leh (NH 1) vs Manali–Jispa–Leh (NH 3)
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F3EE]/85 mt-2">
                Enter via Srinagar (NH 1) for gradual physiological acclimatization (5,200 ft → 8,780 ft → 11,500 ft) and exit via Manali (NH 3) once your red-blood-cell oxygen adaptation is established.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#171B1E] text-[#F5F3EE] rounded-xl p-6 flex flex-col justify-between border border-[#171B1E]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#D77B36] font-semibold mb-2">
                <ShieldAlert className="w-4 h-4" />
                <span>Golden Rule of High-Altitude Acclimatization</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">
                Never Rush Above 10,500 ft Without Graded Ascent
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F3EE]/80 leading-relaxed mb-4">
                At 15,000–17,500 ft, barometric pressure drops by nearly 45%, meaning every breath delivers half the oxygen molecules available at sea level in Bankura, Kolkata, or Mumbai.
              </p>
              <ul className="space-y-2.5 text-xs text-[#F5F3EE]/90">
                <li>
                  <strong className="text-[#C8A77A]">1. Sleep Low, Climb High:</strong> On the Manali–Leh route, always sleep at Keylong or Jispa (10,500 ft)—never make your first high-altitude night halt at Sarchu (14,070 ft) or Pang (15,280 ft).
                </li>
                <li>
                  <strong className="text-[#C8A77A]">2. 48-Hour Fly-In Rule:</strong> If flying into Leh Airport (11,500 ft), enforce 48 hours of strict rest in Leh town before driving to Khardung La or Pangong.
                </li>
                <li>
                  <strong className="text-[#C8A77A]">3. Hydration & AMS Response:</strong> Drink 3.5–4L water/ORS daily. If severe headache, nausea, ataxia, or resting SpO2 below 75% persists, descend 3,000 ft immediately and visit SNM Hospital Leh or the nearest Army MI Room.
                </li>
              </ul>
            </div>
            <div className="mt-5 pt-3 border-t border-white/10 text-[11px] text-[#C8A77A]">
              Source: Leh District Administration & SNM Hospital High-Altitude Medical Advisory · Verified 2026-03-16
            </div>
          </div>
        </div>

        {/* Starting Gateways Selector (Bankura, Kolkata, Delhi, Chandigarh, Manali, Srinagar, Jammu, Shimla) */}
        <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5 sm:p-6 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#171B1E]">
                Select Your Indian Starting City for Ladakh Distance & Corridor Breakdown
              </h3>
              <p className="text-xs text-[#171B1E]/70">
                Pre-verified highway distances via both Manali (NH 3) and Srinagar (NH 1) approaches.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectOriginToLeh(selectedGateway.city)}
              className="px-4 py-2 bg-[#233D32] text-[#F5F3EE] text-xs font-semibold rounded-lg hover:bg-[#171B1E] transition-colors whitespace-nowrap shrink-0"
            >
              Load {selectedGateway.city.split(',')[0]} → Leh in Route Explorer
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {LADAKH_STARTING_GATEWAYS.map((gw) => (
              <button
                key={gw.city}
                type="button"
                onClick={() => setSelectedGateway(gw)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedGateway.city === gw.city
                    ? 'bg-[#171B1E] text-[#F5F3EE]'
                    : 'bg-[#F5F3EE] text-[#171B1E] hover:bg-[#C8A77A]/30'
                }`}
              >
                {gw.city}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 bg-[#F5F3EE] rounded-lg font-mono-tabular">
            <div>
              <div className="text-[11px] text-[#171B1E]/60 font-sans">Distance via Manali (NH 3)</div>
              <div className="text-base font-bold text-[#171B1E] mt-0.5">{selectedGateway.distanceViaManali}</div>
            </div>
            <div>
              <div className="text-[11px] text-[#171B1E]/60 font-sans">Distance via Srinagar (NH 1)</div>
              <div className="text-base font-bold text-[#233D32] mt-0.5">{selectedGateway.distanceViaSrinagar}</div>
            </div>
            <div>
              <div className="text-[11px] text-[#171B1E]/60 font-sans">Recommended Expedition Duration</div>
              <div className="text-base font-bold text-[#D77B36] mt-0.5">{selectedGateway.recommendedDays}</div>
            </div>
            <div>
              <div className="text-[11px] text-[#171B1E]/60 font-sans">Primary Highway Trunk</div>
              <div className="text-xs font-semibold text-[#171B1E] mt-1 font-sans">{selectedGateway.highway}</div>
            </div>
          </div>
        </div>

        {/* Altitude & Oxygen Step-By-Step Table */}
        <div className="bg-white border border-[#171B1E]/15 rounded-xl overflow-hidden mb-10">
          <div className="p-5 bg-[#233D32] text-[#F5F3EE] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold">
                Manali–Leh–Nubra–Pangong Step-by-Step Altitude & Effective Oxygen Table
              </h3>
              <p className="text-xs text-[#F5F3EE]/80">
                Verified altitudes and medical sleep recommendations across key Ladakh waypoints.
              </p>
            </div>
            <span className="text-xs text-[#C8A77A] font-mono-tabular">Source: BRO & Survey of India</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#171B1E]/10 bg-[#F5F3EE] text-[#171B1E]/75">
                  <th className="py-3 px-4 font-semibold">Waypoint / Pass</th>
                  <th className="py-3 px-4 font-semibold">Altitude (ft / m)</th>
                  <th className="py-3 px-4 font-semibold">Dist. from Manali</th>
                  <th className="py-3 px-4 font-semibold">Effective Oxygen</th>
                  <th className="py-3 px-4 font-semibold">Acclimatization Protocol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171B1E]/10 font-mono-tabular">
                {LADAKH_ALTITUDE_PROFILE.map((row) => (
                  <tr key={row.stop} className="hover:bg-[#F5F3EE]/60">
                    <td className="py-3 px-4 font-sans font-semibold text-[#171B1E]">{row.stop}</td>
                    <td className="py-3 px-4">
                      {row.altitudeFt.toLocaleString()} ft ({row.altitudeM} m)
                    </td>
                    <td className="py-3 px-4">{row.kmFromManali} km</td>
                    <td className="py-3 px-4 text-[#D77B36] font-semibold">{row.oxygenPctOfSeaLevel}</td>
                    <td className="py-3 px-4 font-sans text-xs text-[#171B1E]/85">{row.stayRecommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fuel Planning, Permits & Medical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D77B36] mb-2">
              <Fuel className="w-4 h-4" />
              <span>Fuel Range & Jerrycan Strategy</span>
            </div>
            <h4 className="text-base font-bold text-[#171B1E] mb-2">The 365 km Tandi–Karu Gap & Changthang Loop</h4>
            <p className="text-xs text-[#171B1E]/80 leading-relaxed">
              On NH 3, tank up to the brim at <strong>Tandi / Keylong IndianOil</strong>; the next guaranteed station is <strong>Karu (365 km ahead)</strong>. Inside Ladakh, pumps operate at Leh, Diskit (Nubra), Tangtse (near Pangong), Nyoma, and Padum (Zanskar). For the <strong>Pangong → Chushul → Hanle → Umling La → Tso Moriri → Tso Kar → Leh</strong> circuit (720 km), carry 10L extra fuel for motorcycles with tanks under 15 litres.
            </p>
          </div>

          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#233D32] mb-2">
              <FileText className="w-4 h-4" />
              <span>Inner Line Permits & Hanle / Umling La Rules</span>
            </div>
            <h4 className="text-base font-bold text-[#171B1E] mb-2">Official Permit Portal (lahdclehpermit.in)</h4>
            <p className="text-xs text-[#171B1E]/80 leading-relaxed">
              Apply online for the Ladakh Environment Development Fee / Inner Line Permit covering <strong>Nubra, Turtuk, Thang, Pangong, Changthang, Hanle, and Tso Moriri</strong>. Print 8 physical copies stamped at the Leh Tourist Information Centre (TIC) and submit one copy at each ITBP/Army TCP checkpost (South Pullu, Khalsar, Loma Bend, Mahe Bridge).
            </p>
          </div>

          <div className="bg-white border border-[#171B1E]/15 rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D77B36] mb-2">
              <Thermometer className="w-4 h-4" />
              <span>Medical Facilities & Mountain Driving Safety</span>
            </div>
            <h4 className="text-base font-bold text-[#171B1E] mb-2">SNM Hospital Leh & Army Transit MI Rooms</h4>
            <p className="text-xs text-[#171B1E]/80 leading-relaxed">
              24x7 high-altitude hyperbaric oxygen and emergency care is available at <strong>SNM District Hospital Leh (01982-252014)</strong>, CHC Diskit, CHC Tangtse, CHC Nyoma, CHC Padum, and seasonal Indian Army Medical Aid Posts at Sarchu, Pang, Khardung La, and Chang La. Always descend in 1st/2nd gear using engine braking—never coast in neutral.
            </p>
          </div>
        </div>

        {/* All 18 Required Ladakh & Connecting Destinations */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#171B1E] mb-4">
            18 Essential Ladakh, Zanskar & Approach Destinations Covered in This Guide
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LADAKH_18_KEY_DESTINATIONS.map((item) => (
              <div
                key={item.name}
                className="bg-white border border-[#171B1E]/10 rounded-lg p-4 hover:border-[#C8A77A] transition-colors"
              >
                <div className="text-[11px] text-[#D77B36] font-medium">{item.region}</div>
                <div className="text-sm font-bold text-[#171B1E] mt-0.5">{item.name}</div>
                <p className="text-xs text-[#171B1E]/75 mt-1.5 leading-relaxed">{item.highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
