import { RouteOption, IndianLocationNode } from '../types/touring';
import { BUNDLED_PHOTOS } from './vehiclesData';
import { ALL_INDIA_LOCATIONS, INDIAN_STATES_FOR_START } from './destinationsData';
import { GREAT_INDIAN_ROAD_TRIPS, convertAdventureTripToRouteOption } from './roadTripsData';

export const CURATED_EXPEDITION_ROUTES: RouteOption[] = [
  {
    id: 'west-bengal-leh-via-manali',
    name: 'Route A: West Bengal → Agra → Manali → Atal Tunnel → Jispa → Sarchu → Leh (NH 19 + NH 44 + NH 3)',
    tagline: 'The Classic Trans-India & High-Pass Himalayan Expedition via Purvanchal/GT Road & Atal Tunnel',
    originName: 'West Bengal',
    destinationName: 'Leh, Ladakh',
    distanceKm: 2385,
    estimatedDrivingHours: '46–52 Driving Hours (Recommended 7–8 Days One-Way)',
    recommendedDays: 8,
    mainHighways: ['NH 19 / AH1 (West Bengal–Varanasi)', 'Purvanchal & Agra–Lucknow–Yamuna Expressways (Cars) / NH 19 (Motorcycles)', 'NH 44 (Delhi–Ambala)', 'NH 205 & NH 154 (Kiratpur–Mandi 4-Lane Tunnel Corridor)', 'NH 3 (Manali–Atal Tunnel–Keylong–Leh Highway)'],
    majorTowns: ['West Bengal (NH 19 Gateway)', 'Asansol', 'Aurangabad (Bihar)', 'Varanasi', 'Prayagraj / Lucknow', 'Agra', 'New Delhi / Sonipat', 'Chandigarh', 'Mandi', 'Manali', 'Keylong', 'Jispa', 'Sarchu', 'Upshi', 'Leh'],
    mountainPasses: ['Atal Tunnel (10,040 ft - Bypassing Rohtang La)', 'Baralacha La (16,040 ft)', 'Nakee La (15,547 ft)', 'Lachulung La (16,616 ft)', 'Tanglang La (17,480 ft)'],
    fuelStops: [
      'Bankura / Durgapur (0–48 km)',
      'Dobhi / Aurangabad NH 19 (345 km)',
      'Varanasi Bypass (550 km)',
      'Agra / Mathura (1,150 km)',
      'Karnal / Chandigarh (1,580 km)',
      'Manali / Tandi IndianOil (Last reliable pump before 365 km gap) / Keylong',
      'Karu IndianOil (365 km after Tandi, 35 km before Leh)'
    ],
    foodStops: [
      'Shaktigarh & Durgapur Highway Plazas (NH 19)',
      'Varanasi Bypass Highway Dhabas',
      'Murthal (Amrik Sukhdev / Garam Dharam on NH 44)',
      'Bilaspur / Sundernagar HPTDC Cafe',
      'Jispa Padma Lodge & Darcha Checkpost Dhabas',
      'Bharatpur Tent City & Pang Army/Local Tea Tents',
      'Upshi Market Momos & Thukpa Stalls'
    ],
    accommodationHubs: ['Varanasi (Day 1: 550 km)', 'Agra / Greater Noida (Day 2: 620 km)', 'Chandigarh / Mandi (Day 3: 480 km)', 'Manali (Day 4: 180 km - Rest & Check)', 'Jispa / Keylong (Day 5: 138 km - Acclimatization Night at 10,500 ft)', 'Leh (Day 6: 335 km direct from Jispa so you avoid sleeping at 14,000 ft Sarchu)'],
    roadDifficulty: 'Extreme High-Altitude',
    terrain: '1,950 km Multi-Lane Expressways & National Highways + 435 km High-Altitude Mountain Passes & River Valleys',
    seasonalAccessibility: 'Open Mid-May to Mid-October (Manali–Leh NH 3 closes in winter due to heavy snow at Baralacha La and Tanglang La).',
    roadQualityScore: 8.6,
    scenicScore: 9.9,
    fuelAvailabilityScore: 'Abundant up to Tandi; 365 km critical gap between Tandi/Keylong and Karu',
    facilitiesLevel: 'High up to Manali/Jispa; basic seasonal parachute tents between Darcha and Rumtse',
    estimatedFuelCostInr: 14500,
    estimatedTollInr: 3650,
    pros: {
      roadQuality: '6-lane NH 19 through Bengal/Jharkhand/Bihar, fast expressways across UP, new Kiratpur–Nerchowk 4-lane tunnels, and freshly blacktopped BRO tarmac across 85% of Manali–Leh.',
      scenicBeauty: 'Dramatic transition from Rarh Bengal plains and Gangetic heartland to lush Kullu pine valleys, Suraj Tal glacial lake at Baralacha La, 21 Gata Loops, and the 45-km-long high-altitude More Plains.',
      fuelAvailability: '24x7 fuel pumps every 15–30 km from Bankura all the way to Manali/Tandi.',
      accommodation: 'World-class hotels up to Manali and comfortable boutique river lodges/camps at Keylong and Jispa.',
      facilities: 'Atal Tunnel (9.02 km) eliminates the treacherous Rohtang Pass slush and saves 3 hours between Manali and Keylong.',
      attractions: 'Bishnupur/Bankura heritage, Varanasi Ghats, Taj Mahal (Agra), Atal Tunnel, Suraj Tal, Gata Loops, More Plains, and Tanglang La.'
    },
    cons: {
      terrainChallenges: 'Rapid altitude jump after Jispa (10,500 ft) across three 16,000–17,480 ft passes in a single push to Leh.',
      poorSections: 'Sinking road zones near Zingzingbar, Killing Sarai water crossings, and rough patches around Pang/Moore Plains edge.',
      landslideSnowRisks: 'Early-season (May–June) snow walls at Baralacha La and afternoon glacial meltwater torrents at Bharatpur/Killing Sarai.',
      trafficAndGaps: '365 km gap without formal petrol stations between Tandi/Keylong and Karu (black-market bottled fuel at Pang/Sarchu is unreliable and impure). Note: Two-wheelers are prohibited or restricted on certain UP access-controlled expressways; motorcycles should use NH 19 via Kanpur–Etawah–Agra.',
      seasonalClosures: 'Strictly closed from November to early May.'
    },
    stops: [
      {
        id: 'stop-bankura-durgapur',
        name: 'Bankura & Durgapur NH 19 Gateway',
        location: 'Bankura / Paschim Bardhaman',
        state: 'West Bengal',
        lat: 23.2324,
        lng: 87.0715,
        altitudeMeters: 78,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.northeastTawang,
        description: 'Starting hub in Rarh Bengal connecting north via Barjora (NH 14) directly onto the 6-lane Grand Trunk Road (NH 19) at Durgapur.',
        whyVisit: 'Historic Malla capital region with rapid access to the Golden Quadrilateral trunk corridor.',
        attractions: ['Susunia Hill', 'Bishnupur Terracotta Temples (34 km)', 'Durgapur Barrage on Damodar River'],
        activities: ['Pre-trip vehicle inspection', 'Early morning 4:30 AM departure to cross Jharkhand before noon'],
        recommendedTime: 'Departure Hub',
        foodAvailability: '24x7 highway plazas at Durgapur and Asansol',
        fuelAvailability: 'Multiple 24x7 COCO IndianOil & BPCL pumps',
        accommodation: 'Peerless Inn Durgapur / WBTDCL Tourist Lodge',
        medicalFacilities: 'Bankura Sammilani Medical College & Mission Hospital Durgapur',
        safetyInfo: 'Watch for coal trucks merging onto NH 19 between Raniganj and Barakar.',
        seasonalAccessibility: 'Open 365 days',
        source: { sourceName: 'NHAI & Bankura District Portal', sourceUrl: 'https://bankura.gov.in/', lastVerified: '2026-03-16' }
      },
      {
        id: 'stop-varanasi',
        name: 'Varanasi (Kashi Highway Stopover)',
        location: 'Varanasi',
        state: 'Uttar Pradesh',
        lat: 25.3176,
        lng: 82.9739,
        altitudeMeters: 81,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.desertJaisalmer,
        description: 'The ideal Day 1 overnight milestone (550 km from Bankura) along NH 19 with seamless Ring Road connectivity.',
        whyVisit: 'Breaks the 1,350 km Eastern-to-Northern plains transit into two comfortable halves while experiencing the world’s oldest living city.',
        attractions: ['Dashashwamedh Ghat Ganga Aarti', 'Kashi Vishwanath Corridor', 'Sarnath Buddhist Complex'],
        activities: ['Evening boat ride on the Ganga', 'Chain lubrication and tyre pressure check'],
        recommendedTime: 'Overnight Stop (12–16 hours)',
        foodAvailability: 'Banarasi Kachori Sabzi, Malaiyyo, and 24x7 highway restaurants on NH 19 bypass',
        fuelAvailability: 'Abundant 24x7 fuel stations including XP95 high-octane',
        accommodation: 'Hotels along Varanasi Bypass / Cantonment with secure basement parking',
        medicalFacilities: 'Sir Sunderlal Hospital (BHU Varanasi)',
        safetyInfo: 'Park expedition vehicles loaded with luggage only inside gated hotel compounds with CCTV.',
        seasonalAccessibility: 'Open 365 days',
        source: { sourceName: 'UP Tourism Official Portal', sourceUrl: 'https://uptourism.gov.in/', lastVerified: '2026-03-14' }
      },
      {
        id: 'stop-manali',
        name: 'Manali & Atal Tunnel South Portal',
        location: 'Kullu District',
        state: 'Himachal Pradesh',
        lat: 32.2432,
        lng: 77.1892,
        altitudeMeters: 2050,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.motorcycleSpiti,
        description: 'Basecamp for the trans-Himalayan climb where plains highways end and BRO high-altitude mountain engineering begins.',
        whyVisit: 'Essential staging town at 6,725 ft for final mechanical checks, brake pad inspection, and cold-weather layering.',
        attractions: ['Hadimba Devi Temple', 'Old Manali Cafes', 'Solang Valley & Atal Tunnel (9.02 km at 10,040 ft)'],
        activities: ['Stock up on Diamox, ORS, jerrycans, and spare tubes/puncture kits'],
        recommendedTime: '1 Full Night & Morning',
        foodAvailability: 'Multi-cuisine cafes, Himachali Trout, and Siddu stalls',
        fuelAvailability: 'Multiple petrol pumps in Manali and Chichoga',
        accommodation: 'HPTDC Kunzum, riverside resorts, and rider hostels in Old Manali',
        medicalFacilities: 'Lady Willingdon Hospital, Manali',
        safetyInfo: 'Maintain strict 60 km/h speed limit inside Atal Tunnel with headlights on low beam.',
        seasonalAccessibility: 'Open year-round up to Atal Tunnel / Keylong (except during heavy avalanche alerts)',
        source: { sourceName: 'Himachal Tourism & BRO', sourceUrl: 'https://himachaltourism.gov.in/', lastVerified: '2026-03-15' }
      },
      {
        id: 'stop-jispa-keylong',
        name: 'Keylong & Jispa (Bhaga River Valley)',
        location: 'Lahaul & Spiti',
        state: 'Himachal Pradesh',
        lat: 32.6383,
        lng: 77.1844,
        altitudeMeters: 3200,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.heroLadakh,
        description: 'Serene riverside village at 10,500 ft along the Bhaga River—the gold-standard overnight acclimatization stop before assaulting Baralacha La.',
        whyVisit: 'Sleeping at Jispa (10,500 ft) instead of Sarchu (14,070 ft) drastically reduces Acute Mountain Sickness (AMS) incidence.',
        attractions: ['Bhaga River Pebble Banks', 'Deepak Tal Glacial Lake (20 km ahead)', 'Kardang Monastery (Keylong)'],
        activities: ['Mandatory tank-up at Tandi/Keylong fuel pump', 'Acclimatization walk along the Bhaga river'],
        recommendedTime: '1 Overnight Stay (Mandatory for Acclimatization)',
        foodAvailability: 'Hotel Ibex, Padma Lodge dining, and Darcha dhabas',
        fuelAvailability: 'Tandi IndianOil (32 km before Jispa) & Keylong pump — LAST RELIABLE FUEL FOR 365 KM',
        accommodation: 'Hotel Ibex Jispa, Padma Lodge, and riverside Swiss camps',
        medicalFacilities: 'Regional Hospital Keylong',
        safetyInfo: 'Start from Jispa at 5:30 AM to cross Baralacha La and Leh in a single daylight push.',
        seasonalAccessibility: 'May to October for onward travel to Leh',
        source: { sourceName: 'Lahaul & Spiti District Administration', sourceUrl: 'https://hplahaulspiti.nic.in/', lastVerified: '2026-03-15' }
      },
      {
        id: 'stop-sarchu-pang',
        name: 'Baralacha La, Sarchu, Gata Loops & Pang',
        location: 'HP–Ladakh Border to Changthang Plateau',
        state: 'Ladakh (UT)',
        lat: 32.9056,
        lng: 77.5844,
        altitudeMeters: 4290,
        category: 'Seasonal',
        photo: BUNDLED_PHOTOS.suvZanskar,
        description: 'The raw high-altitude heart of the Manali–Leh highway featuring Suraj Tal lake (16,000 ft), 21 hairpin Gata Loops, and the dramatic canyon spires of Pang.',
        whyVisit: 'Unmatched Martian landscape leading up to the 45-km flat raceway at 15,400 ft known as More Plains and Tanglang La (17,480 ft).',
        attractions: ['Suraj Tal Lake at Baralacha La (16,040 ft)', '21 Gata Loops', 'Pang Sculpted Mud Cliffs', 'More Plains & Tanglang La (17,480 ft)'],
        activities: ['Mid-day hot soup and oxygen saturation check at Pang transit camp'],
        recommendedTime: 'Daylight Transit Stop (Avoid overnight sleep at Sarchu on first ascent)',
        foodAvailability: 'Seasonal parachute-tent dhabas at Bharatpur, Sarchu, and Pang (Maggi, Dal-Chawal, Ginger Tea)',
        fuelAvailability: 'No official fuel pump (Emergency black-market jerrycans only—do not rely on them)',
        accommodation: 'Seasonal windsock tent camps at Sarchu (use only if already acclimatized)',
        medicalFacilities: 'Indian Army Transit Medical Aid Post at Sarchu & Pang (Seasonal Summer)',
        safetyInfo: 'Do not linger more than 20 minutes atop Baralacha La or Tanglang La; gale-force afternoon winds drop wind-chill below -5°C even in July.',
        seasonalAccessibility: 'Mid-May to Mid-October',
        source: { sourceName: 'Border Roads Organisation (BRO Project Himank & Deepak)', sourceUrl: 'https://bro.gov.in/', lastVerified: '2026-03-16' }
      },
      {
        id: 'stop-leh-arrival',
        name: 'Leh Town (Indus Valley Capital)',
        location: 'Leh District',
        state: 'Ladakh (UT)',
        lat: 34.1526,
        lng: 77.5771,
        altitudeMeters: 3500,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.heroLadakh,
        description: 'Entering along the emerald Indus River past Upshi, Karu, and Thiksey Monastery into Leh at 11,500 ft.',
        whyVisit: 'Base hub for obtaining Inner Line Permits, servicing vehicles, and launching excursions to Khardung La, Nubra, Pangong, and Hanle.',
        attractions: ['Thiksey Monastery', 'Leh Palace', 'Shanti Stupa', 'Hall of Fame Museum'],
        activities: ['Rest day, vehicle air-filter cleaning, and permit generation'],
        recommendedTime: '3–5 Days Base Stay',
        foodAvailability: 'Tibetan Kitchen, German Bakeries, Ladakhi cafes, and full markets',
        fuelAvailability: 'Multiple IndianOil & HPCL stations at Karu and Leh Roundabout',
        accommodation: 'Homestays in Changspa, heritage hotels, and expedition guesthouses',
        medicalFacilities: 'SNM District Hospital Leh & Army Hospital Leh',
        safetyInfo: 'Hydrate with 3–4 litres of water daily and avoid alcohol during the first 48 hours at altitude.',
        seasonalAccessibility: 'Open year-round by air; May–October by road',
        source: { sourceName: 'Leh District Official Portal', sourceUrl: 'https://leh.nic.in/', lastVerified: '2026-03-16' }
      }
    ],
    coordinates: [
      [23.2324, 87.0715], // Bankura
      [23.5204, 87.3119], // Durgapur
      [25.3176, 82.9739], // Varanasi
      [27.1767, 78.0081], // Agra
      [28.6139, 77.2090], // Delhi
      [30.7333, 76.7794], // Chandigarh
      [32.2432, 77.1892], // Manali
      [32.6383, 77.1844], // Jispa
      [32.9056, 77.5844], // Sarchu
      [34.1526, 77.5771]  // Leh
    ],
    isVerifiedCorridor: true,
    source: {
      sourceName: 'NHAI, MoRTH & Border Roads Organisation (BRO)',
      sourceUrl: 'https://morth.nic.in/',
      lastVerified: '2026-03-16'
    }
  },
  {
    id: 'west-bengal-leh-via-srinagar',
    name: 'Route B: West Bengal → Varanasi → Delhi → Jammu → Srinagar → Kargil → Leh (NH 19 + NH 44 + NH 1)',
    tagline: 'The Gradual Acclimatization & All-Weather Highway Corridor via Kashmir Valley & Zoji La',
    originName: 'West Bengal',
    destinationName: 'Leh, Ladakh',
    distanceKm: 2565,
    estimatedDrivingHours: '50–56 Driving Hours (Recommended 8–9 Days One-Way)',
    recommendedDays: 8,
    mainHighways: ['NH 19 (West Bengal–Varanasi–Agra)', 'NH 44 (Delhi–Ludhiana–Pathankot–Jammu–Banihal Tunnel–Srinagar)', 'NH 1 (Srinagar–Sonamarg–Zoji La–Drass–Kargil–Lamayuru–Leh)'],
    majorTowns: ['West Bengal', 'Varanasi', 'Agra', 'New Delhi', 'Jalandhar', 'Pathankot', 'Jammu', 'Srinagar', 'Sonamarg', 'Drass', 'Kargil', 'Mulbekh', 'Lamayuru', 'Nimmu', 'Leh'],
    mountainPasses: ['Zoji La (11,575 ft)', 'Namika La (12,139 ft)', 'Fotu La (13,478 ft - Highest Point on Srinagar–Leh NH 1)'],
    fuelStops: [
      'Bankura / Durgapur (0–48 km)',
      'Varanasi / Agra / Karnal (Plentiful 24x7 NH 19 & NH 44 pumps)',
      'Jammu / Udhampur / Qazigund (NH 44)',
      'Srinagar & Sonamarg / Kangan',
      'Drass & Kargil (Multiple IndianOil/BPCL pumps)',
      'Khaltsi (95 km before Leh) & Leh'
    ],
    foodStops: [
      'NH 19 Highway Plazas (Bihar & UP)',
      'Haveli Jalandhar (NH 44)',
      'Peerah / Ramban Rajma-Chawal Dhabas (Jammu–Srinagar Highway)',
      'Srinagar Boulevard & Sonamarg Market',
      'Drass Market & Kargil Main Bazaar',
      'Lamayuru Monastery Cafes & Nimmu Confluence Dhabas'
    ],
    accommodationHubs: ['Varanasi (Day 1)', 'Agra / Delhi (Day 2)', 'Pathankot / Jammu (Day 3)', 'Srinagar (Day 4: 5,200 ft)', 'Kargil (Day 5: 8,780 ft - Ideal Step-Up Acclimatization)', 'Leh (Day 6: 11,500 ft)'],
    roadDifficulty: 'Challenging Mountain',
    terrain: '2,130 km 4/6-Lane National Highways + 434 km Paved Mountain Highway (Only Zoji La 18 km section is unpaved/slushy)',
    seasonalAccessibility: 'Open Late April / Early May to Mid-November (Longer operating window than Manali–Leh).',
    roadQualityScore: 9.1,
    scenicScore: 9.7,
    fuelAvailabilityScore: 'Excellent throughout (Maximum fuel gap is only 115 km between Kargil and Khaltsi)',
    facilitiesLevel: 'Permanent towns, brick hotels, hospitals, and fuel pumps every 60–115 km all the way to Leh',
    estimatedFuelCostInr: 15600,
    estimatedTollInr: 4100,
    pros: {
      roadQuality: 'Virtually 97% smooth tarmac from Bankura to Leh, except the 18 km Zoji La climb and short Ramban tunnel approach sections.',
      scenicBeauty: 'Lush Kashmir meadows at Sonamarg, Kargil War Memorial at Drass, Moonland rock formations at Lamayuru, Magnetic Hill, and Indus-Zanskar Sangam.',
      fuelAvailability: 'Zero fuel anxiety—no need to carry extra jerrycans for the main Srinagar–Leh stretch.',
      accommodation: 'Proper brick-and-mortar hotels with attached heated bathrooms at Srinagar, Sonamarg, and Kargil (no freezing tent camps required).',
      facilities: 'Medically superior gradual altitude profile: Srinagar (5,200 ft) → Kargil (8,780 ft) → Fotu La (13,478 ft) → Leh (11,500 ft).',
      attractions: 'Dal Lake Srinagar, Sonamarg, Zoji La, Kargil War Memorial (Drass), Mulbekh Maitreya Buddha, Lamayuru Monastery, and Sangam.'
    },
    cons: {
      terrainChallenges: 'Zoji La Pass (11,575 ft) is narrow, dusty, or slushy during snowmelt and subject to army convoy timing windows.',
      poorSections: 'Ramban–Banihal slope stabilization zones on NH 44 can experience delays after heavy rain.',
      landslideSnowRisks: 'Shooting stones between Ramban and Banihal during heavy downpours; early May avalanches on Zoji La.',
      trafficAndGaps: '180 km more total distance than the Manali route; convoy timings at Sonamarg checkpoint must be respected.',
      seasonalClosures: 'Zoji La closes during heavy winter snow (December–March) until the upcoming Zoji La Tunnel opens.'
    },
    stops: [
      {
        id: 'stop-srinagar-nh1',
        name: 'Srinagar & Sonamarg Meadow Gateway',
        location: 'Srinagar & Ganderbal',
        state: 'Jammu & Kashmir (UT)',
        lat: 34.0837,
        lng: 74.7973,
        altitudeMeters: 1585,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.heroLadakh,
        description: 'The verdant gateway to NH 1 where the Sindh River guides travellers up to Sonamarg (8,950 ft) at the foot of Zoji La.',
        whyVisit: 'Allows your body to adjust gently at 5,200–8,900 ft before entering the trans-Himalayan rain-shadow.',
        attractions: ['Dal Lake Shikara Ride', 'Shankaracharya Hill', 'Thajiwas Glacier at Sonamarg'],
        activities: ['Check next-morning Zoji La civilian traffic timing at Sonamarg police post'],
        recommendedTime: '1 Overnight Stay',
        foodAvailability: 'Kashmiri Wazwan, Trout restaurants, and Highway dhabas',
        fuelAvailability: '24x7 pumps in Srinagar, Kangan, and Sonamarg',
        accommodation: 'Dal Lake Houseboats, JKTDC Resorts, and Sonamarg glacier hotels',
        medicalFacilities: 'SKIMS Medical Institute, Srinagar',
        safetyInfo: 'Reach the Sonamarg Nilgrar TCP barrier early (by 6:00 AM) to cross Zoji La ahead of heavy supply trucks.',
        seasonalAccessibility: 'All-weather up to Sonamarg; Late April–November across Zoji La',
        source: { sourceName: 'J&K Traffic Police & Tourism Portal', sourceUrl: 'https://tourism.jk.gov.in/', lastVerified: '2026-03-15' }
      },
      {
        id: 'stop-drass-kargil',
        name: 'Drass War Memorial & Kargil Town',
        location: 'Kargil District',
        state: 'Ladakh (UT)',
        lat: 34.5539,
        lng: 76.1349,
        altitudeMeters: 2676,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.suvZanskar,
        description: 'After crossing Zoji La, the landscape turns dramatically arid as you pass Drass (second coldest inhabited place) and the Kargil War Memorial facing Tiger Hill.',
        whyVisit: 'Pay tribute to the heroes of Operation Vijay (1999) at Drass and sleep comfortably at 8,780 ft in Kargil along the Suru River.',
        attractions: ['Kargil War Memorial (Drass)', 'Tiger Hill & Tololing View', 'Hunderman Border Village Museum', 'Mulbekh 9m Rock-Cut Maitreya'],
        activities: ['Attend the evening briefing at Kargil War Memorial'],
        recommendedTime: '1 Overnight Stay in Kargil',
        foodAvailability: 'Drass & Kargil market restaurants, Army Cafe at War Memorial',
        fuelAvailability: 'Full-service IndianOil & HPCL stations in Drass and Kargil',
        accommodation: 'Hotel The Kargil, Zojila Residency, and riverside guesthouses',
        medicalFacilities: 'District Hospital Kargil',
        safetyInfo: 'Photography is prohibited near active military installations; allowed inside Kargil War Memorial complex.',
        seasonalAccessibility: 'May to November via Zoji La',
        source: { sourceName: 'Kargil District Official Portal', sourceUrl: 'https://kargil.nic.in/', lastVerified: '2026-03-15' }
      },
      {
        id: 'stop-lamayuru-sangam',
        name: 'Lamayuru Moonland, Magnetic Hill & Indus–Zanskar Sangam',
        location: 'Khalatse / Leh District',
        state: 'Ladakh (UT)',
        lat: 34.2828,
        lng: 76.7744,
        altitudeMeters: 3510,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.heroLadakh,
        description: 'Flawless BRO double-lane tarmac descending from Fotu La (13,478 ft) through pale yellow paleo-lake "Moonland" craters at Lamayuru and along the Indus gorge to Leh.',
        whyVisit: 'One of the smoothest and most photogenic riding sections in the entire Himalaya.',
        attractions: ['Lamayuru 11th-Century Monastery & Moonland', 'Alchi Choskor Frescoes', 'Basgo Fort Ruins', 'Indus–Zanskar River Confluence (Nimmu)', 'Gurdwara Pathar Sahib'],
        activities: ['Langar meal at Gurdwara Pathar Sahib (25 km before Leh)'],
        recommendedTime: '3–4 Hours Scenic Transit',
        foodAvailability: 'Lamayuru cafes, Nimmu A1 Dhaba, and Pathar Sahib Langar',
        fuelAvailability: 'Fuel station at Khaltsi (95 km before Leh)',
        accommodation: 'Moonland Hotel Lamayuru / Alchi resorts',
        medicalFacilities: 'CHC Khaltsi & SNM Hospital Leh',
        safetyInfo: 'The pristine blacktop near Magnetic Hill tempts high speed—watch for sudden sightseer vehicles parked on highway shoulders.',
        seasonalAccessibility: 'Open almost year-round between Kargil and Leh',
        source: { sourceName: 'Leh District Administration & BRO Project Vijayak', sourceUrl: 'https://leh.nic.in/', lastVerified: '2026-03-16' }
      }
    ],
    coordinates: [
      [23.2324, 87.0715], // Bankura
      [25.3176, 82.9739], // Varanasi
      [28.6139, 77.2090], // Delhi
      [32.7266, 74.8570], // Jammu
      [34.0837, 74.7973], // Srinagar
      [34.5539, 76.1349], // Kargil
      [34.2828, 76.7744], // Lamayuru
      [34.1526, 77.5771]  // Leh
    ],
    isVerifiedCorridor: true,
    source: {
      sourceName: 'NHAI & BRO Project Beacon / Vijayak',
      sourceUrl: 'https://bro.gov.in/',
      lastVerified: '2026-03-16'
    }
  },
  {
    id: 'west-bengal-leh-via-zanskar-npd',
    name: 'Route C: West Bengal → Manali → Shinku La → Padum (Zanskar) → Lamayuru → Leh (NPD Expedition Route)',
    tagline: 'The New Nimmu–Padum–Darcha (NPD) Trans-Zanskar Off-Grid Adventure Corridor',
    originName: 'West Bengal',
    destinationName: 'Leh, Ladakh',
    distanceKm: 2425,
    estimatedDrivingHours: '54–60 Driving Hours (Recommended 9 Days One-Way)',
    recommendedDays: 9,
    mainHighways: ['NH 19 (West Bengal–Delhi)', 'NH 44 & NH 3 (Delhi–Manali–Darcha)', 'BRO NPD Corridor (Darcha–Shinku La–Padum–Zangla–Sengge La–Wanla–Lamayuru)', 'NH 1 (Lamayuru–Leh)'],
    majorTowns: ['West Bengal', 'Varanasi', 'Delhi', 'Manali', 'Jispa', 'Darcha', 'Purney', 'Padum (Zanskar)', 'Zangla', 'Fotoksar', 'Wanla', 'Lamayuru', 'Leh'],
    mountainPasses: ['Atal Tunnel (10,040 ft)', 'Shinku La (16,580 ft)', 'Margum La (14,400 ft)', 'Sengge La (16,270 ft)', 'Kiupa La (14,400 ft)', 'Sirsir La (15,760 ft)'],
    fuelStops: ['Bankura to Tandi/Keylong (Regular pumps)', 'Padum IndianOil (Zanskar)', 'Khaltsi (NH 1) & Leh'],
    foodStops: ['NH 19 & NH 44 Highway Plazas', 'Jispa & Darcha Checkpost', 'Purney Homestays', 'Padum Main Market', 'Wanla & Lamayuru'],
    accommodationHubs: ['Varanasi (Day 1)', 'Delhi/Sonipat (Day 2)', 'Manali (Day 3)', 'Jispa (Day 4)', 'Padum, Zanskar (Day 5)', 'Lamayuru / Leh (Day 6–7)'],
    roadDifficulty: 'Extreme High-Altitude',
    terrain: '1,980 km Expressways + 445 km Remote Canyon Tracks, Glacial Crossings & High Passes',
    seasonalAccessibility: 'Mid-June to Early October',
    roadQualityScore: 7.4,
    scenicScore: 10.0,
    fuelAvailabilityScore: 'Fuel available at Keylong/Tandi, Padum, and Khaltsi (Carry 5–10L extra reserve)',
    facilitiesLevel: 'Remote homestays between Darcha and Lamayuru; limited cellular connectivity (BSNL/Airtel only in Padum)',
    estimatedFuelCostInr: 15200,
    estimatedTollInr: 3650,
    pros: {
      roadQuality: 'Brand-new BRO Project Yojak trace cuts through vertical Zanskar gorges that were trekking-only trails until recently.',
      scenicBeauty: 'Pass directly beneath the sacred monolith of Gonbo Rangjon and climb Sengge La (Lion Pass) with views that rival anywhere on earth.',
      fuelAvailability: 'Operational IndianOil fuel pump at Padum town bridges the gap between Keylong and Khaltsi.',
      accommodation: 'Authentic Zanskari family homestays at Purney, Padum, and Photoksar.',
      facilities: 'Far less commercial tourist traffic than the main Manali–Sarchu highway.',
      attractions: 'Shinku La (16,580 ft), Gonbo Rangjon, Phugtal Monastery hike, Karsha Monastery, Sengge La, and Lamayuru.'
    },
    cons: {
      terrainChallenges: 'Unpaved gravel switchbacks, narrow cliff shelves along the Zanskar River, and afternoon water crossings near Kargyak.',
      poorSections: 'Rough boulder and dust stretches between Purney and Padum and around Photoksar.',
      landslideSnowRisks: 'High rockfall risk in the Zanskar gorge during unseasonal rain.',
      trafficAndGaps: 'Zero mobile network between Darcha and Padum, and again between Zangla and Wanla.',
      seasonalClosures: 'Shinku La and Sengge La close immediately after early October blizzards.'
    },
    stops: [
      {
        id: 'stop-gonbo-padum',
        name: 'Shinku La, Gonbo Rangjon & Padum (Zanskar)',
        location: 'Zanskar Sub-Division, Kargil District',
        state: 'Ladakh (UT)',
        lat: 33.4665,
        lng: 76.8768,
        altitudeMeters: 3657,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.suvZanskar,
        description: 'Crossing Shinku La (16,580 ft) from Lahaul into the Kargyak valley brings you face-to-face with the towering dark granite spire of Gonbo Rangjon.',
        whyVisit: 'Experiences the untouched heart of Zanskar before the road becomes fully commercialized.',
        attractions: ['Gonbo Rangjon Sacred Peak', 'Phugtal Cave Monastery (via Purney)', 'Karsha Monastery & Padum Valley'],
        activities: ['Photography at Gonbo Rangjon meadow', 'Refuel at Padum IndianOil'],
        recommendedTime: '1–2 Days in Zanskar',
        foodAvailability: 'Local dhabas and Tibetan cafes in Padum market',
        fuelAvailability: 'IndianOil Fuel Station at Padum',
        accommodation: 'Homestays and guesthouses in Purney and Padum',
        medicalFacilities: 'CHC Hospital Padum',
        safetyInfo: 'Ensure minimum 185 mm ground clearance for cars/SUVs and bash-plate protection for motorcycles.',
        seasonalAccessibility: 'June to October',
        source: { sourceName: 'BRO Project Yojak & Kargil District Portal', sourceUrl: 'https://kargil.nic.in/', lastVerified: '2026-03-16' }
      }
    ],
    coordinates: [
      [23.2324, 87.0715], // Bankura
      [25.3176, 82.9739], // Varanasi
      [28.6139, 77.2090], // Delhi
      [32.2432, 77.1892], // Manali
      [32.6383, 77.1844], // Jispa
      [33.4665, 76.8768], // Padum Zanskar
      [34.2828, 76.7744], // Lamayuru
      [34.1526, 77.5771]  // Leh
    ],
    isVerifiedCorridor: true,
    source: {
      sourceName: 'Border Roads Organisation (Project Yojak)',
      sourceUrl: 'https://bro.gov.in/',
      lastVerified: '2026-03-16'
    }
  },
  {
    id: 'delhi-spiti-full-circuit',
    name: 'Delhi → Shimla → Kinnaur → Kaza (Spiti) → Chandratal → Manali Circuit',
    tagline: 'The Complete Hindustan–Tibet Highway & Spiti Valley Loop (NH 5 + NH 505)',
    originName: 'New Delhi',
    destinationName: 'Spiti Valley (Kaza)',
    distanceKm: 1120,
    estimatedDrivingHours: '32–36 Hours (Recommended 7–8 Days Full Loop)',
    recommendedDays: 7,
    mainHighways: ['NH 44 (Delhi–Ambala)', 'NH 5 (Chandigarh–Shimla–Rampur–Reckong Peo–Khab)', 'NH 505 (Sumdo–Tabo–Kaza–Kunzum La–Gramphu)', 'NH 3 (Atal Tunnel–Manali–Chandigarh)'],
    majorTowns: ['New Delhi', 'Chandigarh', 'Shimla', 'Narkanda', 'Rampur', 'Kalpa', 'Nako', 'Tabo', 'Kaza', 'Losar', 'Manali'],
    mountainPasses: ['Kunzum La (15,060 ft)', 'Atal Tunnel (10,040 ft)'],
    fuelStops: ['Delhi to Narkanda (Frequent)', 'Rampur & Jeori', 'Reckong Peo & Powari', 'Spillow', 'Kaza IndianOil', 'Tandi / Manali'],
    foodStops: ['Murthal NH 44', 'Narkanda Negi Dhaba', 'Kalpa & Reckong Peo', 'Nako Lake Cafes', 'Tabo & Kaza Market', 'Chacha Chachi Chandra Dhaba at Batal'],
    accommodationHubs: ['Narkanda / Sarahan (Day 1)', 'Kalpa / Sangla (Day 2)', 'Nako / Tabo (Day 3)', 'Kaza (Day 4–5)', 'Chandratal Camp (Day 6)', 'Manali (Day 7)'],
    roadDifficulty: 'Challenging Mountain',
    terrain: 'Rock-cut Kinnaur cliff roads, high-altitude cold desert tarmac in Spiti, and 62 km unpaved boulder track between Losar, Batal, and Gramphu',
    seasonalAccessibility: 'Full loop open June to mid-October; Shimla–Kaza side open almost year-round.',
    roadQualityScore: 7.9,
    scenicScore: 9.8,
    fuelAvailabilityScore: 'Reliable pumps at Reckong Peo, Spillow, Kaza, and Tandi',
    facilitiesLevel: 'Good hotels and homestays throughout',
    estimatedFuelCostInr: 7400,
    estimatedTollInr: 1450,
    pros: {
      roadQuality: 'NH 5 through Kinnaur and NH 505 from Sumdo to Losar offer some of the most dramatic cliff-cut tarmac in the world.',
      scenicBeauty: 'Snow-clad Kinnaur Kailash, 1,000-year-old Tabo frescoes, Key Monastery, Chicham Bridge, and turquoise Chandratal Lake.',
      fuelAvailability: 'Kaza IndianOil station sits right in the middle of the circuit.',
      accommodation: 'Rich network of HPTDC hotels and authentic Spitian homestays.',
      facilities: 'Clockwise entry via Shimla guarantees gradual acclimatization.',
      attractions: 'Chitkul, Kalpa, Nako, Tabo, Dhankar, Key Monastery, Hikkim, Komic, Langza, and Chandratal.'
    },
    cons: {
      terrainChallenges: 'The 62 km Gramphu–Batal–Kunzum stretch is an unpaved riverbed track with water crossings (Pagal Nullah).',
      poorSections: 'Malling Nullah above Nako and Nigulsari in Kinnaur are prone to active rockslides.',
      landslideSnowRisks: 'Avoid Kinnaur during peak July–August monsoon rain due to shooting stones.',
      trafficAndGaps: '198 km gap without petrol stations between Kaza and Tandi.',
      seasonalClosures: 'Kunzum La and Chandratal road close from mid-October to late May.'
    },
    stops: [],
    coordinates: [
      [28.6139, 77.2090], // Delhi
      [31.1048, 77.1734], // Shimla
      [31.5372, 78.2518], // Kalpa
      [32.2276, 78.0719], // Kaza
      [32.2432, 77.1892]  // Manali
    ],
    isVerifiedCorridor: true,
    source: {
      sourceName: 'Himachal Pradesh Public Works Department & BRO',
      sourceUrl: 'https://hplahaulspiti.nic.in/',
      lastVerified: '2026-03-14'
    }
  },
  {
    id: 'mumbai-konkan-goa-gokarna',
    name: 'Mumbai → Alibaug → Ganpatipule → Goa → Gokarna Coastal Odyssey',
    tagline: 'Arabian Sea Cliff Highways, Ferry Crossings & Western Ghats (MSH 4 + NH 66)',
    originName: 'Mumbai',
    destinationName: 'Gokarna',
    distanceKm: 735,
    estimatedDrivingHours: '16–18 Hours (Recommended 4–5 Days Coastal Explorer)',
    recommendedDays: 4,
    mainHighways: ['MSH 4 (Konkan Coastal Sagari Mahamarg)', 'NH 66 (Mumbai–Goa–Karwar–Gokarna Highway)'],
    majorTowns: ['Mumbai', 'Alibaug', 'Murud', 'Harihareshwar', 'Guhagar', 'Ganpatipule', 'Ratnagiri', 'Malvan', 'Panaji (Goa)', 'Karwar', 'Gokarna'],
    mountainPasses: ['Kashedi Ghat', 'Anuskura / Amboli Detour Ghats', 'Karwar Kali River Estuary'],
    fuelStops: ['Alibaug', 'Chiplun / Guhagar', 'Ratnagiri', 'Kudal / Sawantwadi', 'Mapusa / Madgaon (Goa)', 'Ankola / Gokarna'],
    foodStops: ['Alibaug Sanman Seafood', 'Guhagar & Ganpatipule Konkani Khanavals', 'Sawantwadi Malvani Thali', 'Panjim Fontainhas Cafes', 'Gokarna Namaste Cafe'],
    accommodationHubs: ['Diveagar / Harihareshwar (Day 1)', 'Ganpatipule / Ratnagiri (Day 2)', 'South Goa / Palolem (Day 3)', 'Gokarna (Day 4)'],
    roadDifficulty: 'Scenic Coastal / Ghats',
    terrain: 'Winding cliffside coastal roads, Ro-Ro ferry crossings across estuaries, and 4-lane NH 66 corridors',
    seasonalAccessibility: 'Open 365 days (Best October to March)',
    roadQualityScore: 8.5,
    scenicScore: 9.6,
    fuelAvailabilityScore: 'Abundant throughout',
    facilitiesLevel: 'High density of coastal resorts, hospitals, and workshops',
    estimatedFuelCostInr: 4900,
    estimatedTollInr: 780,
    pros: {
      roadQuality: 'MSH 4 coastal sections like the Aare-Ware cliff road offer breathtaking ocean vistas with minimal truck traffic.',
      scenicBeauty: 'Unbroken Arabian Sea panoramas, coconut groves, sea forts, and red laterite cliffs.',
      fuelAvailability: 'Petrol pumps every 15–25 km.',
      accommodation: 'Beachfront MTDC resorts, homestays, and Goan heritage hotels.',
      facilities: 'Ro-Ro ferry barges carry motorcycles and cars across Konkan creeks.',
      attractions: 'Murud Janjira, Ganpatipule, Sindhudurg Fort, Old Goa, Cabo de Rama, and Om Beach Gokarna.'
    },
    cons: {
      terrainChallenges: 'Steep blind curves along coastal headlands and narrow village market streets.',
      poorSections: 'Occasional unfinished concrete expansion patches on NH 66 near Mangaon–Indapur.',
      landslideSnowRisks: 'Heavy monsoon downpours in July can cause temporary waterlogging near Chiplun.',
      trafficAndGaps: 'Ro-Ro ferries stop operating after dusk (~5:30 PM).',
      seasonalClosures: 'Open year-round.'
    },
    stops: [],
    coordinates: [
      [19.0760, 72.8777], // Mumbai
      [18.6414, 72.8722], // Alibaug
      [16.9902, 73.3120], // Ratnagiri
      [15.4909, 73.8278], // Goa
      [14.5479, 74.3188]  // Gokarna
    ],
    isVerifiedCorridor: true,
    source: {
      sourceName: 'NHAI & Maharashtra Tourism (MTDC)',
      sourceUrl: 'https://www.mtdc.co/',
      lastVerified: '2026-03-14'
    }
  }
];

function calculateHaversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function findLocationNode(query: string): IndianLocationNode {
  const q = query.trim().toLowerCase();

  if (!q) {
    return {
      id: 'unselected-node',
      name: 'Not Selected Yet',
      district: 'Awaiting User Selection',
      state: 'India',
      region: 'Central',
      lat: 23.2599,
      lng: 77.4126,
      altitudeMeters: 350,
      nearestRailStation: 'Choose or enter a State / Destination above',
      nearestAirport: 'Choose or enter a State / Destination above',
      fuelAvailable: true,
      medicalFacility: 'Choose or enter a State / Destination above',
      majorHighways: ['NH 44', 'NH 19', 'NH 48', 'NH 16']
    };
  }

  // 1. Check exact state match in INDIAN_STATES_FOR_START (when query is strictly a State/UT name)
  const exactStateOnly = INDIAN_STATES_FOR_START.find(
    (st) =>
      st.id.toLowerCase() === q ||
      st.name.toLowerCase() === q ||
      st.state.toLowerCase() === q
  );
  if (exactStateOnly) return exactStateOnly;

  // 2. Check match in ALL_INDIA_LOCATIONS (46 India & Nepal expedition destination hubs)
  const exactHub = ALL_INDIA_LOCATIONS.find((loc) => {
    const locNameLower = loc.name.toLowerCase();
    const locPrimaryWord = locNameLower.split(/[(&,]/)[0].trim();
    return (
      loc.id.toLowerCase() === q ||
      locNameLower === q ||
      locNameLower.includes(q) ||
      q.includes(locNameLower) ||
      (locPrimaryWord.length >= 3 && q.includes(locPrimaryWord)) ||
      `${loc.name}, ${loc.state}`.toLowerCase() === q
    );
  });
  if (exactHub) return exactHub;

  // 3. Check partial state match in INDIAN_STATES_FOR_START
  const partialState = INDIAN_STATES_FOR_START.find(
    (st) =>
      st.name.toLowerCase().includes(q) ||
      q.includes(st.name.toLowerCase())
  );
  if (partialState) return partialState;

  // 4. Fallback node for any custom user-typed location or state
  return {
    id: `custom-${q.replace(/[^a-z0-9]+/g, '-')}`,
    name: query.trim(),
    district: 'Custom User Entry',
    state: query.trim(),
    region: 'Central',
    lat: 23.2599,
    lng: 77.4126,
    altitudeMeters: 350,
    nearestRailStation: `${query.trim()} / Nearest Zonal Junction (Verification required)`,
    nearestAirport: 'Nearest Domestic Airport (Verification required)',
    fuelAvailable: true,
    medicalFacility: 'State / District Headquarters Hospital (Verification required)',
    majorHighways: ['National Highway Trunk Network (NH 44 / NH 19 / NH 48 / NH 16)']
  };
}

export function getRoutesForOriginDestination(
  originInput: string,
  destinationInput: string,
  intermediateStops: string[] = [],
  selectedTripId?: string | null
): {
  originNode: IndianLocationNode;
  destinationNode: IndianLocationNode;
  routes: RouteOption[];
} {
  const originNode = findLocationNode(originInput);
  const destinationNode = findLocationNode(destinationInput);

  // If the user explicitly clicked one of the 28 curated trips, guarantee that exact trip is converted and placed at #1
  const explicitlyChosenTrip = selectedTripId
    ? GREAT_INDIAN_ROAD_TRIPS.find((t) => t.id === selectedTripId)
    : undefined;

  // Also check if any of the 28 Great Indian & Nepal Road Trips match the entered Origin & Destination
  const matchedCuratedTrips = GREAT_INDIAN_ROAD_TRIPS.filter((trip) => {
    if (explicitlyChosenTrip && trip.id === explicitlyChosenTrip.id) return true;
    if (!originInput.trim() || !destinationInput.trim()) return false;
    const origLower = originInput.trim().toLowerCase();
    const destLower = destinationInput.trim().toLowerCase();
    const tripOrigLower = trip.origin.toLowerCase();
    const tripDestLower = trip.destination.toLowerCase();
    return (
      (tripOrigLower === origLower || tripOrigLower.includes(origLower) || origLower.includes(tripOrigLower)) &&
      (tripDestLower === destLower ||
        tripDestLower.includes(destLower) ||
        destLower.includes(tripDestLower.split(',')[0].trim()))
    );
  })
    .sort((a, b) => (explicitlyChosenTrip && a.id === explicitlyChosenTrip.id ? -1 : explicitlyChosenTrip && b.id === explicitlyChosenTrip.id ? 1 : 0))
    .map((t) => convertAdventureTripToRouteOption(t));

  const isWestBengalToLeh =
    (originNode.id === 'state-west-bengal' || originNode.state.toLowerCase().includes('west bengal')) &&
    (destinationNode.id === 'leh' || destinationNode.id === 'state-ladakh') &&
    !destinationInput.toLowerCase().includes('hanle');
  const isLehToWestBengal =
    (originNode.id === 'leh' || originNode.id === 'state-ladakh') &&
    (destinationNode.id === 'state-west-bengal' || destinationNode.state.toLowerCase().includes('west bengal'));

  if (isWestBengalToLeh) {
    const wbLehRoutes = CURATED_EXPEDITION_ROUTES.filter((r) =>
      r.id.startsWith('west-bengal-leh')
    );
    return {
      originNode,
      destinationNode,
      routes: matchedCuratedTrips.length > 0 ? [...matchedCuratedTrips, ...wbLehRoutes] : wbLehRoutes
    };
  }

  if (isLehToWestBengal) {
    return {
      originNode,
      destinationNode,
      routes: CURATED_EXPEDITION_ROUTES.filter((r) =>
        r.id.startsWith('west-bengal-leh')
      ).map((r) => ({
        ...r,
        id: `${r.id}-reverse`,
        name: `${r.name.replace('West Bengal →', 'Leh →').replace('→ Leh', '→ West Bengal')} (Return Expedition)`,
        originName: 'Leh, Ladakh',
        destinationName: 'West Bengal',
        majorTowns: [...r.majorTowns].reverse(),
        stops: [...r.stops].reverse(),
        coordinates: [...r.coordinates].reverse()
      }))
    };
  }

  // Check if destination is Leh from ANY other Indian state/city
  if (destinationNode.id === 'leh') {
    const airDistToDelhi = calculateHaversineKm(originNode.lat, originNode.lng, 28.6139, 77.2090);
    const roadDistToManali = Math.round(airDistToDelhi * 1.26 + 530);
    const roadDistToSrinagar = Math.round(airDistToDelhi * 1.26 + 810);
    const totalViaManali = originNode.id === 'manali' ? 428 : originNode.id === 'delhi' ? 965 : originNode.id === 'chandigarh' ? 720 : roadDistToManali + 428;
    const totalViaSrinagar = originNode.id === 'srinagar' ? 434 : originNode.id === 'jammu' ? 685 : originNode.id === 'delhi' ? 1245 : roadDistToSrinagar + 434;

    const baseManaliRoute = CURATED_EXPEDITION_ROUTES[0];
    const baseSrinagarRoute = CURATED_EXPEDITION_ROUTES[1];

    const routeViaManali: RouteOption = {
      ...baseManaliRoute,
      id: `${originNode.id}-leh-manali`,
      name: `Route 1: ${originNode.name} → Manali → Atal Tunnel → Jispa → Sarchu → Leh`,
      originName: `${originNode.name}, ${originNode.state}`,
      destinationName: 'Leh, Ladakh',
      distanceKm: totalViaManali,
      estimatedDrivingHours: `${Math.round(totalViaManali / 45)}–${Math.round(totalViaManali / 38)} Hours (${Math.max(3, Math.ceil(totalViaManali / 330))} Days Recommended)`,
      recommendedDays: Math.max(3, Math.ceil(totalViaManali / 330)),
      mainHighways: Array.from(new Set([...originNode.majorHighways, 'NH 44', 'NH 3 (Manali–Leh Highway)'])),
      majorTowns: [originNode.name, ...(intermediateStops.length ? intermediateStops : []), 'Chandigarh', 'Manali', 'Keylong', 'Jispa', 'Sarchu', 'Leh'],
      estimatedFuelCostInr: Math.round(totalViaManali * 6.2),
      estimatedTollInr: Math.round(totalViaManali * 1.4),
      coordinates: [
        [originNode.lat, originNode.lng],
        [32.2432, 77.1892],
        [32.6383, 77.1844],
        [34.1526, 77.5771]
      ]
    };

    const routeViaSrinagar: RouteOption = {
      ...baseSrinagarRoute,
      id: `${originNode.id}-leh-srinagar`,
      name: `Route 2: ${originNode.name} → Jammu → Srinagar → Zoji La → Kargil → Leh`,
      originName: `${originNode.name}, ${originNode.state}`,
      destinationName: 'Leh, Ladakh',
      distanceKm: totalViaSrinagar,
      estimatedDrivingHours: `${Math.round(totalViaSrinagar / 45)}–${Math.round(totalViaSrinagar / 38)} Hours (${Math.max(3, Math.ceil(totalViaSrinagar / 340))} Days Recommended)`,
      recommendedDays: Math.max(3, Math.ceil(totalViaSrinagar / 340)),
      mainHighways: Array.from(new Set([...originNode.majorHighways, 'NH 44 (Jammu–Srinagar)', 'NH 1 (Srinagar–Kargil–Leh)'])),
      majorTowns: [originNode.name, ...(intermediateStops.length ? intermediateStops : []), 'Jammu', 'Srinagar', 'Sonamarg', 'Drass', 'Kargil', 'Lamayuru', 'Leh'],
      estimatedFuelCostInr: Math.round(totalViaSrinagar * 6.1),
      estimatedTollInr: Math.round(totalViaSrinagar * 1.5),
      coordinates: [
        [originNode.lat, originNode.lng],
        [32.7266, 74.8570],
        [34.0837, 74.7973],
        [34.5539, 76.1349],
        [34.1526, 77.5771]
      ]
    };

    return {
      originNode,
      destinationNode,
      routes: [...matchedCuratedTrips, routeViaManali, routeViaSrinagar]
    };
  }

  // Dynamic route computation between ANY two Indian locations using great-circle distance & highway winding factor
  const straightKm = calculateHaversineKm(originNode.lat, originNode.lng, destinationNode.lat, destinationNode.lng);
  const windingFactor =
    destinationNode.altitudeMeters > 2000 || originNode.altitudeMeters > 2000 ? 1.42 : 1.27;
  const primaryDistKm = Math.max(45, Math.round(straightKm * windingFactor));
  const altDistKm = Math.round(primaryDistKm * 1.12);
  const highAltitudeDest = destinationNode.altitudeMeters >= 2000;

  const midLat = (originNode.lat + destinationNode.lat) / 2;
  const midLng = (originNode.lng + destinationNode.lng) / 2;
  const nearestMidNode = ALL_INDIA_LOCATIONS.reduce((best, curr) => {
    if (curr.id === originNode.id || curr.id === destinationNode.id) return best;
    const dCurr = calculateHaversineKm(midLat, midLng, curr.lat, curr.lng);
    const dBest = calculateHaversineKm(midLat, midLng, best.lat, best.lng);
    return dCurr < dBest ? curr : best;
  }, ALL_INDIA_LOCATIONS[0]);

  const primaryHighways = Array.from(
    new Set([...originNode.majorHighways, ...destinationNode.majorHighways])
  );

  const routePrimary: RouteOption = {
    id: `${originNode.id}-to-${destinationNode.id}-primary`,
    name: `Primary National Highway Corridor: ${originNode.name} → ${nearestMidNode.name} → ${destinationNode.name}`,
    tagline: `Direct NHAI Trunk Corridor (${primaryHighways.join(' + ')})`,
    originName: `${originNode.name}, ${originNode.state}`,
    destinationName: `${destinationNode.name}, ${destinationNode.state}`,
    distanceKm: primaryDistKm,
    estimatedDrivingHours: `${Math.max(2, Math.round(primaryDistKm / 52))}–${Math.max(3, Math.round(primaryDistKm / 42))} Hours (Geodesic Road Estimate · Verification Required for Local Detours)`,
    recommendedDays: Math.max(1, Math.ceil(primaryDistKm / 420)),
    mainHighways: primaryHighways,
    majorTowns: [
      originNode.name,
      ...(intermediateStops.length ? intermediateStops : [nearestMidNode.name]),
      destinationNode.name
    ],
    mountainPasses: highAltitudeDest
      ? ['Regional Ghat / Mountain Ascent Approach (Verify seasonal BRO/PWD advisory)']
      : ['None (Plains / Plateau Highway Corridor)'],
    fuelStops: [
      `${originNode.name} (24x7 IndianOil / BPCL / HPCL)`,
      `${nearestMidNode.name} Highway Fuel Plaza`,
      `${destinationNode.name} Fuel Station`
    ],
    foodStops: [
      `${originNode.name} Highway Exit Plaza`,
      `${nearestMidNode.name} State Tourism Midway & Highway Dhabas`,
      `${destinationNode.name} Local Cuisine Hub`
    ],
    accommodationHubs: [
      primaryDistKm > 450 ? `${nearestMidNode.name} (Midway Overnight Stay)` : `${destinationNode.name}`,
      `${destinationNode.name} (${destinationNode.state} Tourism & Verified Hotels)`
    ],
    roadDifficulty:
      destinationNode.altitudeMeters > 3000
        ? 'Extreme High-Altitude'
        : destinationNode.altitudeMeters > 1500
        ? 'Challenging Mountain'
        : 'Moderate Highway',
    terrain: highAltitudeDest
      ? 'Multi-lane National Highway approach transitioning to two-lane mountain switchbacks'
      : '4-to-6 Lane National Highway & State Highway network',
    seasonalAccessibility:
      destinationNode.altitudeMeters > 3000
        ? 'May to October (Subject to winter snow clearance)'
        : 'Open 365 days (Check IMD monsoon advisories in July–August)',
    roadQualityScore: highAltitudeDest ? 8.3 : 9.0,
    scenicScore: highAltitudeDest ? 9.6 : 8.7,
    fuelAvailabilityScore: destinationNode.fuelAvailable
      ? 'High availability along National Highway corridor'
      : 'Tank up at last major district headquarters before final ascent',
    facilitiesLevel: 'Standard NHAI wayside amenities, 1033 highway patrol, and district hospitals',
    estimatedFuelCostInr: Math.round(primaryDistKm * 5.8),
    estimatedTollInr: Math.round(primaryDistKm * 1.5),
    pros: {
      roadQuality: `Uses primary National Highways (${primaryHighways.join(', ')}) with wide shoulders and FASTag toll plazas.`,
      scenicBeauty: `Crosses from ${originNode.region} India (${originNode.state}) into ${destinationNode.region} India (${destinationNode.state}).`,
      fuelAvailability: 'Regular PSU petrol and diesel pumps every 25–40 km on the trunk section.',
      accommodation: `Verified hotels and state tourism properties at ${nearestMidNode.name} and ${destinationNode.name}.`,
      facilities: `Emergency medical coverage at ${originNode.medicalFacility} and ${destinationNode.medicalFacility}.`,
      attractions: `Explore ${nearestMidNode.name} en route and regional highlights around ${destinationNode.name}.`
    },
    cons: {
      terrainChallenges: highAltitudeDest
        ? `Final approach climbs to ${destinationNode.altitudeMeters}m altitude with steep hairpin bends.`
        : 'Heavy commercial freight traffic near urban ring roads and state borders.',
      poorSections: 'Possible local bypass construction or monsoon patch repairs (Verification required before departure).',
      landslideSnowRisks: highAltitudeDest
        ? 'Mountain slope instability during heavy monsoon rain or winter snow.'
        : 'Low landslide risk; watch for dense morning fog in winter (December–January) across northern plains.',
      trafficAndGaps: 'City exit congestion during peak morning/evening hours.',
      seasonalClosures:
        destinationNode.altitudeMeters > 3000
          ? 'High passes may close during winter blizzards.'
          : 'No seasonal closures.'
    },
    stops: [
      {
        id: `stop-origin-${originNode.id}`,
        name: `${originNode.name} Departure Hub`,
        location: `${originNode.district}, ${originNode.state}`,
        state: originNode.state,
        lat: originNode.lat,
        lng: originNode.lng,
        altitudeMeters: originNode.altitudeMeters,
        category: 'Must-Visit',
        photo: BUNDLED_PHOTOS.coastalKonkan,
        description: `Origin departure point in ${originNode.state} connected via ${originNode.majorHighways.join(', ')}.`,
        whyVisit: 'Pre-departure vehicle check, tyre pressure calibration, and fuel top-up.',
        attractions: [`${originNode.name} Regional Landmarks`],
        activities: ['Early morning 5:30 AM departure'],
        recommendedTime: 'Departure Point',
        foodAvailability: 'Full city and highway dining',
        fuelAvailability: '24x7 Fuel Stations available',
        accommodation: `${originNode.name} Hotels & Circuit House`,
        medicalFacilities: originNode.medicalFacility,
        safetyInfo: 'Verify FASTag balance and spare tyre pressure before joining the highway.',
        seasonalAccessibility: 'Year-round',
        source: { sourceName: 'NHAI & State Transport Portal', sourceUrl: 'https://morth.nic.in/', lastVerified: '2026-03-15' }
      },
      {
        id: `stop-mid-${nearestMidNode.id}`,
        name: `${nearestMidNode.name} Midway Transit Hub`,
        location: `${nearestMidNode.district}, ${nearestMidNode.state}`,
        state: nearestMidNode.state,
        lat: nearestMidNode.lat,
        lng: nearestMidNode.lng,
        altitudeMeters: nearestMidNode.altitudeMeters,
        category: 'Optional',
        photo: BUNDLED_PHOTOS.desertJaisalmer,
        description: `Strategic midway waypoint in ${nearestMidNode.state} offering fuel, rest, and regional sightseeing.`,
        whyVisit: 'Ideal rest break or overnight halt to prevent driver fatigue on multi-state journeys.',
        attractions: [`${nearestMidNode.name} Heritage & Scenic Highlights`],
        activities: ['Meal break, refuelling, and rider hydration'],
        recommendedTime: '2 Hours or Overnight Halt',
        foodAvailability: 'Highway dhabas and city restaurants',
        fuelAvailability: 'Multiple 24x7 fuel outlets',
        accommodation: `Hotels in ${nearestMidNode.name}`,
        medicalFacilities: nearestMidNode.medicalFacility,
        safetyInfo: 'Avoid night driving after 8:00 PM on unfamiliar single-carriageway links.',
        seasonalAccessibility: 'Year-round',
        source: { sourceName: 'MoRTH & State Tourism Department', sourceUrl: 'https://morth.nic.in/', lastVerified: '2026-03-15' }
      },
      {
        id: `stop-dest-${destinationNode.id}`,
        name: `${destinationNode.name} Destination Arrival`,
        location: `${destinationNode.district}, ${destinationNode.state}`,
        state: destinationNode.state,
        lat: destinationNode.lat,
        lng: destinationNode.lng,
        altitudeMeters: destinationNode.altitudeMeters,
        category: 'Must-Visit',
        photo: highAltitudeDest ? BUNDLED_PHOTOS.heroLadakh : BUNDLED_PHOTOS.northeastTawang,
        description: `Destination hub in ${destinationNode.state} at ${destinationNode.altitudeMeters}m elevation.`,
        whyVisit: `Primary expedition destination in ${destinationNode.region} India.`,
        attractions: [`${destinationNode.name} Major Attractions`],
        activities: ['Local sightseeing, cultural exploration, and photography'],
        recommendedTime: '2–4 Days',
        foodAvailability: 'Local specialties and tourist restaurants',
        fuelAvailability: destinationNode.fuelAvailable ? 'Fuel stations available in town' : 'Limited local pump—refuel at nearest town',
        accommodation: 'State Tourism lodges, homestays, and hotels',
        medicalFacilities: destinationNode.medicalFacility,
        safetyInfo:
          destinationNode.altitudeMeters > 2500
            ? 'Acclimatize on arrival and stay hydrated.'
            : 'Follow local parking and eco-zone regulations.',
        seasonalAccessibility: destinationNode.altitudeMeters > 3000 ? 'May to October' : 'Open year-round',
        source: { sourceName: 'Official State Tourism Portal', sourceUrl: 'https://incredibleindia.gov.in/', lastVerified: '2026-03-15' }
      }
    ],
    coordinates: [
      [originNode.lat, originNode.lng],
      [nearestMidNode.lat, nearestMidNode.lng],
      [destinationNode.lat, destinationNode.lng]
    ],
    isVerifiedCorridor: false,
    source: {
      sourceName: 'MoRTH / NHAI Highway Corridor Reference (Geodesic Road Distance Calculation — Verification required for live diversions)',
      sourceUrl: 'https://nhai.gov.in/',
      lastVerified: '2026-03-16'
    }
  };

  const routeScenicAlt: RouteOption = {
    ...routePrimary,
    id: `${originNode.id}-to-${destinationNode.id}-scenic`,
    name: `Alternative Scenic State & Regional Circuit: ${originNode.name} → ${destinationNode.name}`,
    tagline: 'Scenic Secondary Highway & Cultural Backroad Alternative',
    distanceKm: altDistKm,
    estimatedDrivingHours: `${Math.max(3, Math.round(altDistKm / 46))}–${Math.max(4, Math.round(altDistKm / 38))} Hours (Geodesic Road Estimate · Verification Required)`,
    recommendedDays: Math.max(1, Math.ceil(altDistKm / 360)),
    roadQualityScore: 7.8,
    scenicScore: 9.4,
    estimatedFuelCostInr: Math.round(altDistKm * 6.0),
    estimatedTollInr: Math.round(altDistKm * 0.85),
    pros: {
      ...routePrimary.pros,
      scenicBeauty: 'Higher scenic variety through state highways, rural landscapes, and heritage towns with lower toll expenses.',
      roadQuality: 'Relaxed two-lane state highways away from heavy container truck corridors.'
    },
    cons: {
      ...routePrimary.cons,
      trafficAndGaps: 'Slower average speeds through town markets and fewer 24x7 fuel stations after 10:00 PM.'
    }
  };

  return {
    originNode,
    destinationNode,
    routes: [...matchedCuratedTrips, routePrimary, routeScenicAlt]
  };
}
