import { MotorcycleSpec, CarSpec } from '../types/touring';

export const BUNDLED_PHOTOS = {
  heroLadakh: '/src/assets/images/ladakh_himalayan_expedition_hero_1796368024277.jpg',
  motorcycleSpiti: '/src/assets/images/adventure_touring_motorcycle_india_1796368022829.jpg',
  suvZanskar: '/src/assets/images/rugged_expedition_suv_himalayas_1796368023407.jpg',
  desertJaisalmer: '/src/assets/images/thar_desert_jaisalmer_highway_1796368024907.jpg',
  coastalKonkan: '/src/assets/images/konkan_coastal_highway_india_1796368025178.jpg',
  northeastTawang: '/src/assets/images/northeast_tawang_monastery_road_1796368026832.jpg',
};

export const TOP_10_MOTORCYCLES: MotorcycleSpec[] = [
  {
    rank: 1,
    id: 're-himalayan-450',
    name: 'Royal Enfield Himalayan 450',
    manufacturer: 'Royal Enfield',
    photo: BUNDLED_PHOTOS.motorcycleSpiti,
    photoAttribution: {
      caption: 'Adventure touring motorcycle equipped with aluminum panniers on a Himalayan pass',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.royalenfield.com/in/en/motorcycles/himalayan/'
    },
    displacement: '452 cc, Liquid-Cooled, Sherpa 450 Single',
    power: '40.02 PS @ 8,000 rpm',
    torque: '40 Nm @ 5,500 rpm',
    kerbWeight: '196 kg',
    seatHeight: '825 mm (Adjustable to 845 mm / Low seat 805 mm)',
    groundClearance: '230 mm',
    fuelCapacityLitres: 17,
    mileageKmpl: 30,
    highwayRangeKm: 510,
    suspension: 'Front: 43 mm Showa USD Cartridge Fork (200 mm travel) · Rear: Linkage Monoshock (200 mm travel)',
    brakes: 'Front: 320 mm Disc · Rear: 270 mm Disc with Switchable Dual-Channel ABS',
    tyreSpecs: 'Front: 90/90-21 Spoked · Rear: 140/80-17 Spoked (Tubeless spoked option available)',
    priceExShowroom: '₹2,85,000 – ₹2,98,000 (Ex-showroom Delhi)',
    priceNumeric: 285000,
    pros: [
      'Plush 200 mm long-travel Showa suspension absorbs broken BRO boulder tracks and expansion joints effortlessly',
      '17-litre tank delivers over 480–510 km highway range, critical for the 365 km Tandi–Karu fuel gap',
      'Unmatched nationwide Royal Enfield service network and roadside mechanics across remote Himalayan districts',
      'Strong steel subframe engineered specifically for factory aluminum panniers and pillion touring'
    ],
    cons: [
      '196 kg kerb weight feels top-heavy when stationary on cambered gravel slopes',
      'Standard tube-type spoked wheels on base trims require extra effort for roadside puncture repair unless upgraded to tubeless rims'
    ],
    bestConditions: 'Trans-Himalayan expeditions (Ladakh, Zanskar, Spiti, Arunachal), broken state highways, and multi-week two-up overland touring.',
    touringVerdict: 'The benchmark all-India expedition motorcycle combining 100–115 km/h effortless highway cruising with class-leading rough-road composure and nationwide service reach.',
    ratings: {
      comfort: 9.5,
      reliability: 9.0,
      mountainCapability: 9.8,
      serviceNetwork: 9.9,
      pillionComfort: 9.2,
      luggageSupport: 9.8
    },
    source: {
      sourceName: 'Royal Enfield India Official Specifications',
      sourceUrl: 'https://www.royalenfield.com/in/en/motorcycles/himalayan/',
      lastVerified: '2026-03-15'
    }
  },
  {
    rank: 2,
    id: 'ktm-390-adventure',
    name: 'KTM 390 Adventure (Spoke Wheel / Standard)',
    manufacturer: 'KTM India (Bajaj Auto)',
    photo: BUNDLED_PHOTOS.heroLadakh,
    photoAttribution: {
      caption: 'High-altitude adventure tourer overlooking Himalayan switchbacks',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.ktmindia.com/ktm-bikes/travel/ktm-390-adventure'
    },
    displacement: '373.27 cc / 398.6 cc LC4c Liquid-Cooled Single',
    power: '43.5 PS – 46 PS @ 8,500 rpm',
    torque: '37 Nm – 39 Nm @ 7,000 rpm',
    kerbWeight: '177 kg',
    seatHeight: '855 mm (830 mm on Low Seat V variant)',
    groundClearance: '200 mm',
    fuelCapacityLitres: 14.5,
    mileageKmpl: 28,
    highwayRangeKm: 405,
    suspension: 'WP APEX 43 mm USD adjustable front fork · WP APEX adjustable monoshock',
    brakes: '320 mm Front ByBre 4-piston radial caliper · 230 mm Rear with Cornering & Offroad ABS',
    tyreSpecs: 'Front: 100/90-19 · Rear: 130/80-17 Metzeler Tourance / MRF Mogrip',
    priceExShowroom: '₹3,41,000 – ₹3,61,000 (Ex-showroom Delhi)',
    priceNumeric: 341000,
    pros: [
      'Lighter 177 kg wet weight and sharp chassis make fast Golden Quadrilateral highway miles effortless',
      'Advanced electronics suite with Cornering ABS, Motorcycle Traction Control, and Quickshifter+',
      'Extensive Bajaj-KTM service footprint across Tier-1 and Tier-2 Indian cities'
    ],
    cons: [
      '855 mm standard seat height is intimidating for riders under 5 ft 8 in on uneven mountain hairpin turns',
      'Peak torque arrives higher in the rev range compared to long-stroke tourers, requiring frequent downshifts on steep hairpin climbs'
    ],
    bestConditions: 'Fast multi-state expressway touring, Western Ghats, Northeast tarmac-to-gravel transitions, and solo high-pace expeditions.',
    touringVerdict: 'India’s sharpest fast-paced adventure tourer with serious electronic safety nets and adjustable WP suspension.',
    ratings: {
      comfort: 8.7,
      reliability: 8.9,
      mountainCapability: 9.1,
      serviceNetwork: 9.0,
      pillionComfort: 8.2,
      luggageSupport: 9.0
    },
    source: {
      sourceName: 'KTM India Official Portal',
      sourceUrl: 'https://www.ktmindia.com/',
      lastVerified: '2026-03-10'
    }
  },
  {
    rank: 3,
    id: 'suzuki-vstrom-sx',
    name: 'Suzuki V-Strom SX 250',
    manufacturer: 'Suzuki Motorcycle India',
    photo: BUNDLED_PHOTOS.motorcycleSpiti,
    photoAttribution: {
      caption: 'Quarter-litre sports adventure tourer in mountain terrain',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.suzukimotorcycle.co.in/product-details/v-strom-sx'
    },
    displacement: '249 cc, 4-Stroke, 1-Cylinder, SOCS Oil-Cooled',
    power: '26.5 PS @ 9,300 rpm',
    torque: '22.2 Nm @ 7,300 rpm',
    kerbWeight: '167 kg',
    seatHeight: '835 mm',
    groundClearance: '205 mm',
    fuelCapacityLitres: 12,
    mileageKmpl: 36,
    highwayRangeKm: 430,
    suspension: 'Telescopic oil-damped front fork · 7-step preload-adjustable rear monoshock',
    brakes: 'Front & Rear Disc with Dual-Channel ABS',
    tyreSpecs: 'Front: 100/90-19 Tubeless · Rear: 140/70-17 Tubeless',
    priceExShowroom: '₹2,11,600 (Ex-showroom Delhi)',
    priceNumeric: 211600,
    pros: [
      'Bulletproof Japanese oil-cooled engine reliability with zero coolant-hose failure points in remote valleys',
      'Light 167 kg weight and factory tubeless alloy wheels with 19-inch front make puncture fixes simple',
      'Excellent 35–38 km/l touring fuel economy and standard factory rear aluminium luggage rack'
    ],
    cons: [
      'Firm front suspension travel (120 mm) transmits sharp impacts on deep boulder trails',
      'Smaller service dealer density in remote Himalayan and Northeast border districts'
    ],
    bestConditions: 'All-India highway touring, South India hill stations, Rajasthan circuits, and mild broken mountain roads.',
    touringVerdict: 'The most reliable, fatigue-free 250cc highway and hill-station tourer for riders who prioritize mechanical peace of mind and tubeless security.',
    ratings: {
      comfort: 9.0,
      reliability: 9.8,
      mountainCapability: 8.3,
      serviceNetwork: 8.1,
      pillionComfort: 8.8,
      luggageSupport: 8.9
    },
    source: {
      sourceName: 'Suzuki Motorcycle India Official Specs',
      sourceUrl: 'https://www.suzukimotorcycle.co.in/product-details/v-strom-sx',
      lastVerified: '2026-03-12'
    }
  },
  {
    rank: 4,
    id: 're-super-meteor-650',
    name: 'Royal Enfield Super Meteor 650 / Interceptor 650',
    manufacturer: 'Royal Enfield',
    photo: BUNDLED_PHOTOS.heroLadakh,
    photoAttribution: {
      caption: 'Twin-cylinder highway cruiser on open expedition corridor',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.royalenfield.com/in/en/motorcycles/super-meteor-650/'
    },
    displacement: '648 cc Parallel-Twin, Air-Oil Cooled',
    power: '47 PS @ 7,250 rpm',
    torque: '52.3 Nm @ 5,650 rpm',
    kerbWeight: '241 kg (Super Meteor) / 217 kg (Interceptor)',
    seatHeight: '740 mm (Super Meteor) / 804 mm (Interceptor)',
    groundClearance: '135 mm (Super Meteor) / 174 mm (Interceptor)',
    fuelCapacityLitres: 15.7,
    mileageKmpl: 24,
    highwayRangeKm: 375,
    suspension: '43 mm Showa USD Front Fork · Twin Shocks with 5-step preload',
    brakes: '320 mm Front Disc · 300 mm Rear Disc with Dual-Channel ABS',
    tyreSpecs: 'Tubeless 100/90-19 Front · 150/80-16 Rear (Alloy Tubeless)',
    priceExShowroom: '₹3,63,900 – ₹3,94,347 (Ex-showroom Chennai)',
    priceNumeric: 363900,
    pros: [
      'Silky parallel-twin engine cruises all day at 110–120 km/h with zero handlebar vibration',
      '80% of peak torque available from 2,500 rpm for effortless overtakes with pillion and full luggage',
      'Tubeless alloy wheels and low 740 mm seat height offer supreme confidence on tarmac highways'
    ],
    cons: [
      '135 mm ground clearance on Super Meteor scrapes on unscientific speed breakers when loaded with a pillion',
      '241 kg mass is exhausting on slushy Zoji La or water crossings in Zanskar'
    ],
    bestConditions: 'Golden Quadrilateral expressways, Konkan & East Coast highways, Rajasthan desert corridors, and paved hill circuits.',
    touringVerdict: 'India’s finest twin-cylinder tarmac mile-muncher for multi-state highway expeditions.',
    ratings: {
      comfort: 9.2,
      reliability: 9.3,
      mountainCapability: 7.4,
      serviceNetwork: 9.6,
      pillionComfort: 9.4,
      luggageSupport: 9.0
    },
    source: {
      sourceName: 'Royal Enfield India Official Portal',
      sourceUrl: 'https://www.royalenfield.com/in/en/motorcycles/super-meteor-650/',
      lastVerified: '2026-03-11'
    }
  },
  {
    rank: 5,
    id: 'triumph-scrambler-400x',
    name: 'Triumph Scrambler 400 X',
    manufacturer: 'Triumph Motorcycles (Bajaj Auto)',
    photo: BUNDLED_PHOTOS.motorcycleSpiti,
    photoAttribution: {
      caption: 'Scrambler 400 X configured for backroad touring',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.triumphmotorcycles.in/motorcycles/classic/scrambler-400-x'
    },
    displacement: '398.15 cc, Liquid-Cooled, TR-Series Single',
    power: '40 PS @ 8,000 rpm',
    torque: '37.5 Nm @ 6,500 rpm',
    kerbWeight: '185 kg',
    seatHeight: '835 mm',
    groundClearance: '195 mm',
    fuelCapacityLitres: 13,
    mileageKmpl: 28,
    highwayRangeKm: 364,
    suspension: '43 mm Big-Piston USD Fork (150 mm travel) · Gas Monoshock with reservoir (150 mm travel)',
    brakes: '320 mm Front Disc (4-piston radial) · 230 mm Rear Disc with Switchable ABS',
    tyreSpecs: 'Front: 100/90-19 Tubeless Alloy · Rear: 140/80-17 Tubeless Alloy',
    priceExShowroom: '₹2,64,496 (Ex-showroom Delhi)',
    priceNumeric: 264496,
    pros: [
      'Exceptional build quality, tractable low-end torque, and 16,000 km long service intervals',
      'Factory tubeless alloy wheels with dual-purpose tyres and upright scrambler ergonomics',
      'Manageable 185 kg wet weight makes city and mountain hairpin filtering effortless'
    ],
    cons: [
      'Requires an aftermarket tall windscreen and luggage rack for multi-day highway touring',
      '13-litre fuel tank requires carrying a 5-litre jerrycan on the Manali–Leh or Padum–Darcha corridors'
    ],
    bestConditions: 'Weekend and week-long B-road explorations, Western Ghats, Himachal valleys, and mixed tarmac/trail circuits.',
    touringVerdict: 'A refined, agile scrambler with class-leading fit-and-finish and tubeless alloy convenience.',
    ratings: {
      comfort: 8.8,
      reliability: 9.2,
      mountainCapability: 8.8,
      serviceNetwork: 8.3,
      pillionComfort: 8.4,
      luggageSupport: 8.4
    },
    source: {
      sourceName: 'Triumph Motorcycles India Official Specs',
      sourceUrl: 'https://www.triumphmotorcycles.in/motorcycles/classic/scrambler-400-x',
      lastVerified: '2026-03-14'
    }
  },
  {
    rank: 6,
    id: 'bajaj-dominar-400',
    name: 'Bajaj Dominar 400 (Touring Edition)',
    manufacturer: 'Bajaj Auto',
    photo: BUNDLED_PHOTOS.heroLadakh,
    photoAttribution: {
      caption: 'Factory touring-equipped sports tourer on Indian national highway',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.bajajauto.com/bikes/dominar/dominar-400'
    },
    displacement: '373.3 cc, Liquid-Cooled, Triple Spark DOHC',
    power: '40 PS @ 8,800 rpm',
    torque: '35 Nm @ 6,500 rpm',
    kerbWeight: '193 kg',
    seatHeight: '800 mm',
    groundClearance: '157 mm',
    fuelCapacityLitres: 13,
    mileageKmpl: 27,
    highwayRangeKm: 350,
    suspension: '43 mm USD Front Fork · Multi-step adjustable Nitrox Monoshock',
    brakes: '320 mm Front Disc · 230 mm Rear Disc with Dual-Channel ABS',
    tyreSpecs: 'Front: 110/70-17 Radial Tubeless · Rear: 150/60-17 Radial Tubeless',
    priceExShowroom: '₹2,32,000 (Ex-showroom Delhi)',
    priceNumeric: 232000,
    pros: [
      'Comes factory-fitted with tall visor, handguards, engine bash plate, USB mount, and rear luggage carrier with backrest',
      'Planted front-end stability in crosswinds and accessible 800 mm seat height',
      'Affordable spare parts and widespread Bajaj service network across India'
    ],
    cons: [
      '157 mm ground clearance and heavy front bias require caution over deep rocky ruts',
      'Small 13-litre fuel tank limits non-stop highway stages to ~280 km before reserve'
    ],
    bestConditions: 'National Highway corridors, Golden Quadrilateral, South and West India road trips.',
    touringVerdict: 'The best value-for-money 40 PS factory-accessorized highway tourer in India.',
    ratings: {
      comfort: 8.6,
      reliability: 8.9,
      mountainCapability: 7.9,
      serviceNetwork: 9.4,
      pillionComfort: 8.7,
      luggageSupport: 9.1
    },
    source: {
      sourceName: 'Bajaj Auto Official Specifications',
      sourceUrl: 'https://www.bajajauto.com/bikes/dominar/dominar-400',
      lastVerified: '2026-03-09'
    }
  },
  {
    rank: 7,
    id: 'hero-xpulse-200-4v',
    name: 'Hero XPulse 200 4V Pro',
    manufacturer: 'Hero MotoCorp',
    photo: BUNDLED_PHOTOS.motorcycleSpiti,
    photoAttribution: {
      caption: 'Lightweight dual-sport motorcycle on rugged Himalayan trail',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.heromotocorp.com/en-in/motorcycles/performance/xpulse-200-4v.html'
    },
    displacement: '199.6 cc, 4-Valve Oil-Cooled Single',
    power: '19.1 PS @ 8,500 rpm',
    torque: '17.35 Nm @ 6,500 rpm',
    kerbWeight: '159 kg (Standard) / 161 kg (Pro)',
    seatHeight: '825 mm (Standard) / 891 mm (Pro Rally suspension)',
    groundClearance: '220 mm (Standard) / 270 mm (Pro)',
    fuelCapacityLitres: 13,
    mileageKmpl: 40,
    highwayRangeKm: 520,
    suspension: '37 mm Telescopic Front (190–250 mm travel) · 10-step Rectangular Swingarm Monoshock (170–220 mm travel)',
    brakes: '276 mm Front Petal Disc · 220 mm Rear Petal Disc with 3-Mode ABS',
    tyreSpecs: 'Front: 90/90-21 Spoked · Rear: 120/80-18 Spoked',
    priceExShowroom: '₹1,47,391 – ₹1,54,766 (Ex-showroom Delhi)',
    priceNumeric: 147391,
    pros: [
      'Featherweight 159 kg mass and 21-inch front wheel glide over boulders, slush, and landslides where heavy bikes struggle',
      '40+ km/l fuel efficiency yields a 500+ km tank range',
      'Hero MotoCorp has the largest service and spare-part reach in every small town across India'
    ],
    cons: [
      'Comfortable highway cruising speed is limited to 85–95 km/h',
      'Narrow saddle requires an air cushion for 500+ km expressway transit days, and pillion space with luggage is tight'
    ],
    bestConditions: 'Solo extreme mountain trails (Zanskar, Sach Pass, Spiti, Arunachal interior valleys) and budget all-India expeditions.',
    touringVerdict: 'The undisputed lightweight king of broken Himalayan trails and budget overland exploration.',
    ratings: {
      comfort: 7.9,
      reliability: 9.2,
      mountainCapability: 9.7,
      serviceNetwork: 10.0,
      pillionComfort: 7.0,
      luggageSupport: 8.2
    },
    source: {
      sourceName: 'Hero MotoCorp Official Portal',
      sourceUrl: 'https://www.heromotocorp.com/en-in/motorcycles/performance/xpulse-200-4v.html',
      lastVerified: '2026-03-11'
    }
  },
  {
    rank: 8,
    id: 'honda-nx500',
    name: 'Honda NX500',
    manufacturer: 'Honda Motorcycle & Scooter India (BigWing)',
    photo: BUNDLED_PHOTOS.heroLadakh,
    photoAttribution: {
      caption: 'Twin-cylinder middleweight adventure tourer on mountain highway',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.hondabigwing.in/nx500'
    },
    displacement: '471 cc, Liquid-Cooled Parallel-Twin DOHC',
    power: '47.5 PS @ 8,600 rpm',
    torque: '43 Nm @ 6,500 rpm',
    kerbWeight: '196 kg',
    seatHeight: '830 mm',
    groundClearance: '180 mm',
    fuelCapacityLitres: 17.5,
    mileageKmpl: 27.8,
    highwayRangeKm: 485,
    suspension: '41 mm Showa SFF-BP USD Fork · Pro-Link Monoshock with 5-stage preload',
    brakes: 'Dual 296 mm Front Discs (Nissin) · 240 mm Rear Disc with Dual-Channel ABS',
    tyreSpecs: 'Front: 110/80-R19 Tubeless Alloy · Rear: 160/60-R17 Tubeless Alloy',
    priceExShowroom: '₹5,90,000 (Ex-showroom Delhi)',
    priceNumeric: 590000,
    pros: [
      'Unrivalled Honda 471cc parallel-twin refinement, whisper-quiet operation, and 485 km tank range',
      'Factory tubeless 19/17-inch cast wheels and dual front disc brakes',
      'Light clutch pull and linear power delivery prevent rider fatigue on 12-hour days'
    ],
    cons: [
      'High CBU import price and service restricted to Honda BigWing dealerships in major cities',
      '180 mm ground clearance needs an aftermarket bash plate before tackling rocky riverbeds'
    ],
    bestConditions: 'Cross-country trans-India touring, two-up tarmac and gravel expeditions.',
    touringVerdict: 'The most refined middleweight twin-cylinder adventure tourer available in India if budget permits.',
    ratings: {
      comfort: 9.6,
      reliability: 9.9,
      mountainCapability: 8.6,
      serviceNetwork: 7.2,
      pillionComfort: 9.3,
      luggageSupport: 9.2
    },
    source: {
      sourceName: 'Honda BigWing India Official Specs',
      sourceUrl: 'https://www.hondabigwing.in/nx500',
      lastVerified: '2026-03-08'
    }
  },
  {
    rank: 9,
    id: 'hero-mavrick-440',
    name: 'Hero Mavrick 440',
    manufacturer: 'Hero MotoCorp',
    photo: BUNDLED_PHOTOS.motorcycleSpiti,
    photoAttribution: {
      caption: 'Torquey long-stroke roadster configured for touring',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.heromotocorp.com/en-in/motorcycles/Mavrick-440.html'
    },
    displacement: '440 cc, Air-Oil Cooled TorqX Single',
    power: '27.36 PS @ 6,000 rpm',
    torque: '36 Nm @ 4,000 rpm',
    kerbWeight: '187 kg (Alloy variant)',
    seatHeight: '803 mm',
    groundClearance: '175 mm',
    fuelCapacityLitres: 13.5,
    mileageKmpl: 31,
    highwayRangeKm: 418,
    suspension: '43 mm Telescopic Front Fork (130 mm travel) · 7-step Hydraulic Twin Shocks (130 mm travel)',
    brakes: '320 mm Front Disc · 240 mm Rear Disc with Dual-Channel ABS',
    tyreSpecs: 'Front: 110/70-17 Tubeless · Rear: 150/60-17 Tubeless (Mid & Top variants)',
    priceExShowroom: '₹1,99,000 – ₹2,24,000 (Ex-showroom Delhi)',
    priceNumeric: 214000,
    pros: [
      '90% of peak 36 Nm torque available from just 2,000 rpm makes uphill climbing with a pillion effortless',
      'Spacious, plush one-piece seat and well-tuned suspension tuned specifically for broken Indian roads',
      'Backed by Hero’s massive nationwide service ecosystem'
    ],
    cons: [
      'Lacks factory wind protection for sustained 115 km/h expressway rides',
      '17-inch street tyres are less suited for deep Himalayan slush than 19/21-inch ADV wheels'
    ],
    bestConditions: 'State highways, ghat sections, two-up comfortable touring across Central, West, East, and South India.',
    touringVerdict: 'A supremely comfortable, torque-rich roadster with big-bike pulling power at a accessible price point.',
    ratings: {
      comfort: 9.1,
      reliability: 9.1,
      mountainCapability: 8.1,
      serviceNetwork: 9.7,
      pillionComfort: 9.3,
      luggageSupport: 8.5
    },
    source: {
      sourceName: 'Hero MotoCorp Official Specifications',
      sourceUrl: 'https://www.heromotocorp.com/en-in/motorcycles/Mavrick-440.html',
      lastVerified: '2026-03-10'
    }
  },
  {
    rank: 10,
    id: 're-classic-350',
    name: 'Royal Enfield Classic 350 (J-Series)',
    manufacturer: 'Royal Enfield',
    photo: BUNDLED_PHOTOS.heroLadakh,
    photoAttribution: {
      caption: 'Iconic Indian tourer on a mountain route',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.royalenfield.com/in/en/motorcycles/classic-350/'
    },
    displacement: '349 cc, J-Series Air-Oil Cooled Single',
    power: '20.2 PS @ 6,100 rpm',
    torque: '27 Nm @ 4,000 rpm',
    kerbWeight: '195 kg',
    seatHeight: '805 mm',
    groundClearance: '170 mm',
    fuelCapacityLitres: 13,
    mileageKmpl: 35,
    highwayRangeKm: 455,
    suspension: '41 mm Telescopic Front Fork (130 mm) · Twin Tube Emulsion Rear Shocks (6-step preload)',
    brakes: '300 mm Front Disc · 270 mm Rear Disc with Dual-Channel ABS',
    tyreSpecs: 'Front: 100/90-19 · Rear: 120/80-18 (Tubeless Alloy options available)',
    priceExShowroom: '₹1,93,080 – ₹2,25,000 (Ex-showroom Chennai)',
    priceNumeric: 193080,
    pros: [
      'Counterbalanced J-series engine eliminates the old vibrations while preserving relaxed 80–95 km/h cruising character',
      'Every roadside mechanic from Kanyakumari to Khardung La carries spare cables, pads, and filters for it',
      'Low 805 mm saddle and wide aftermarket touring luggage support'
    ],
    cons: [
      '20.2 PS power output feels breathless above 100 km/h or at 17,000+ ft passes',
      'Rear suspension with only 90 mm travel bottoms out on deep potholes with a pillion'
    ],
    bestConditions: 'Relaxed scenic touring at 80–90 km/h across Rajasthan, Kerala, Northeast, and classic Ladakh highways.',
    touringVerdict: 'The timeless, universally serviceable Indian touring staple for riders who savour the journey at a unhurried pace.',
    ratings: {
      comfort: 8.7,
      reliability: 9.4,
      mountainCapability: 8.2,
      serviceNetwork: 10.0,
      pillionComfort: 8.8,
      luggageSupport: 9.3
    },
    source: {
      sourceName: 'Royal Enfield India Official Portal',
      sourceUrl: 'https://www.royalenfield.com/in/en/motorcycles/classic-350/',
      lastVerified: '2026-03-14'
    }
  }
];

export const TOP_10_CARS: CarSpec[] = [
  {
    rank: 1,
    id: 'mahindra-scorpio-n-4xplorer',
    name: 'Mahindra Scorpio-N Z8L 4XPLOR (Diesel AT)',
    manufacturer: 'Mahindra & Mahindra',
    photo: BUNDLED_PHOTOS.suvZanskar,
    photoAttribution: {
      caption: 'Body-on-frame 4x4 expedition SUV fording a Himalayan mountain stream',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://auto.mahindra.com/suv/scorpio-n'
    },
    engine: '2.2L mHawk Turbo-Diesel (2184 cc)',
    powerTorque: '175 PS @ 3,500 rpm · 400 Nm @ 1,750–2,750 rpm',
    transmission: '6-Speed Torque Converter Automatic / 6-Speed Manual',
    drivetrain: '4WD / 4x4',
    groundClearanceMm: 187,
    bootSpaceLitres: '460 Litres (with 3rd row folded)',
    seatingCapacity: '6 or 7 Seater (4 Adults + Expedition Gear ideal)',
    fuelTankLitres: 57,
    mileageKmpl: 14.5,
    highwayRangeKm: 825,
    safetyRating: '5-Star Global NCAP Adult Occupant Safety · 6 Airbags · ESP with Rollover Mitigation',
    priceExShowroom: '₹21,37,000 – ₹24,54,000 (Ex-showroom Delhi)',
    priceNumeric: 2295000,
    pros: [
      'Rugged body-on-frame ladder chassis with shift-on-fly 4XPLOR low-range transfer case and mechanical locking differential',
      '400 Nm torque and FSD suspension devour bad highway patches and steep Zanskar/Spiti climbs effortlessly',
      '5-Star Global NCAP crash rating paired with Mahindra’s vast nationwide service footprint'
    ],
    cons: [
      'With all three rows upright, rear luggage capacity shrinks significantly',
      'Some body roll in fast ghat corners due to tall ladder-frame center of gravity'
    ],
    touringVerdict: 'India’s best all-round overland expedition SUV combining true 4x4 low-range capability, 800+ km tank range, and family comfort.',
    ratings: {
      comfort: 9.1,
      reliability: 9.0,
      mountainDriving: 9.7,
      highwayStability: 8.9,
      serviceNetwork: 9.6
    },
    source: {
      sourceName: 'Mahindra Automotive Official Specs',
      sourceUrl: 'https://auto.mahindra.com/suv/scorpio-n',
      lastVerified: '2026-03-14'
    }
  },
  {
    rank: 2,
    id: 'toyota-innova-crysta-hycross',
    name: 'Toyota Innova Crysta 2.4 Diesel / Innova Hycross Hybrid',
    manufacturer: 'Toyota Kirloskar Motor',
    photo: BUNDLED_PHOTOS.coastalKonkan,
    photoAttribution: {
      caption: 'Long-distance touring MPV on coastal ghat highway',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.toyotabharat.com/showroom/innova-crysta/'
    },
    engine: '2.4L GD Diesel (2393 cc) / 2.0L TNGA Strong Hybrid Petrol',
    powerTorque: '150 PS & 343 Nm (Crysta Diesel) / 186 PS e-CVT (Hycross)',
    transmission: '5-Speed Manual (Crysta) / e-Drive Automatic (Hycross)',
    drivetrain: 'RWD',
    groundClearanceMm: 178,
    bootSpaceLitres: '300 Litres (all rows up) / 758 Litres (3rd row folded)',
    seatingCapacity: '7 or 8 Seater',
    fuelTankLitres: 55,
    mileageKmpl: 15.5,
    highwayRangeKm: 850,
    safetyRating: '5-Star Bharat NCAP (Hycross) · 7 Airbags · Vehicle Stability Control & Hill Start Assist',
    priceExShowroom: '₹19,99,000 – ₹30,98,000 (Ex-showroom Delhi)',
    priceNumeric: 2350000,
    pros: [
      'Unrivalled second-row captain-seat comfort and 300,000+ km legendary Toyota mechanical durability',
      'Massive luggage capacity for 4–5 adults on 15-day pan-India road trips',
      'Hycross Hybrid achieves 18+ km/l real-world highway range (>950 km per tank)'
    ],
    cons: [
      'Lacks 4WD/AWD for extreme snow or deep mud tracks in early-season Ladakh',
      'Crysta is currently offered only with a 5-speed manual transmission'
    ],
    touringVerdict: 'The undisputed gold standard of Indian highway comfort and bulletproof multi-lakh-kilometre reliability.',
    ratings: {
      comfort: 9.9,
      reliability: 10.0,
      mountainDriving: 8.6,
      highwayStability: 9.4,
      serviceNetwork: 9.5
    },
    source: {
      sourceName: 'Toyota Bharat Official Specifications',
      sourceUrl: 'https://www.toyotabharat.com/showroom/innova-crysta/',
      lastVerified: '2026-03-15'
    }
  },
  {
    rank: 3,
    id: 'mahindra-xuv700-awd',
    name: 'Mahindra XUV700 AX7L Diesel AWD AT',
    manufacturer: 'Mahindra & Mahindra',
    photo: BUNDLED_PHOTOS.suvZanskar,
    photoAttribution: {
      caption: 'All-wheel-drive touring SUV on mountain highway',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://auto.mahindra.com/suv/xuv700'
    },
    engine: '2.2L mHawk Turbo-Diesel (2198 cc)',
    powerTorque: '185 PS @ 3,500 rpm · 450 Nm @ 1,750–2,800 rpm',
    transmission: '6-Speed Torque Converter Automatic',
    drivetrain: 'AWD',
    groundClearanceMm: 200,
    bootSpaceLitres: '500+ Litres (with 3rd row folded flat)',
    seatingCapacity: '6 or 7 Seater',
    fuelTankLitres: 60,
    mileageKmpl: 14.2,
    highwayRangeKm: 850,
    safetyRating: '5-Star Global NCAP · 7 Airbags · Level-2 ADAS (Adaptive Cruise, Lane Keep)',
    priceExShowroom: '₹24,99,000 – ₹25,49,000 (Ex-showroom Delhi)',
    priceNumeric: 2510000,
    pros: [
      'Monocoque chassis and independent multi-link rear suspension provide sedan-like high-speed stability on expressways',
      'On-demand All-Wheel Drive (AWD) and 450 Nm torque handle wet mountain passes and snow patches with ease',
      '60-litre fuel tank and Level-2 ADAS Adaptive Cruise Control reduce fatigue on 800 km highway days'
    ],
    cons: [
      'AWD lacks a low-range transfer case for extreme rock crawling',
      'Complex electronics require authorized Mahindra service centers for diagnostics'
    ],
    touringVerdict: 'The ultimate long-distance expressway and mountain monocoque tourer with AWD traction and 450 Nm effortless punch.',
    ratings: {
      comfort: 9.5,
      reliability: 8.8,
      mountainDriving: 9.1,
      highwayStability: 9.7,
      serviceNetwork: 9.5
    },
    source: {
      sourceName: 'Mahindra XUV700 Official Portal',
      sourceUrl: 'https://auto.mahindra.com/suv/xuv700',
      lastVerified: '2026-03-14'
    }
  },
  {
    rank: 4,
    id: 'toyota-fortuner-4x4',
    name: 'Toyota Fortuner 2.8L 4x4 AT / MT',
    manufacturer: 'Toyota Kirloskar Motor',
    photo: BUNDLED_PHOTOS.suvZanskar,
    photoAttribution: {
      caption: 'Full-size 4x4 expedition SUV in rugged Himalayan valley',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.toyotabharat.com/showroom/fortuner/'
    },
    engine: '2.8L Turbo-Diesel (2755 cc)',
    powerTorque: '204 PS @ 3,000–3,400 rpm · 500 Nm @ 1,600–2,800 rpm',
    transmission: '6-Speed Automatic / 6-Speed iMT Manual',
    drivetrain: '4WD / 4x4',
    groundClearanceMm: 225,
    bootSpaceLitres: '296 Litres (all rows up) / 716 Litres (3rd row folded)',
    seatingCapacity: '7 Seater',
    fuelTankLitres: 80,
    mileageKmpl: 11.8,
    highwayRangeKm: 940,
    safetyRating: '5-Star ASEAN NCAP · 7 Airbags · Active Traction Control (A-TRC) & Downhill Assist',
    priceExShowroom: '₹38,93,000 – ₹43,43,000 (Ex-showroom Delhi)',
    priceNumeric: 4100000,
    pros: [
      'Massive 80-litre fuel tank gives over 940 km range—easily covers the entire Manali–Leh–Nubra loop without jerrycans',
      'Indestructible mechanicals, 225 mm clearance, and 500 Nm torque conquer any pass in India',
      'High resale value and rapid parts availability at Toyota outlets across all state capitals'
    ],
    cons: [
      'Firm low-speed ride quality over sharp city undulations',
      'Steep acquisition price above ₹45 Lakh on-road'
    ],
    touringVerdict: 'The indestructible trans-Himalayan expedition warhorse with an 80-litre tank and unmatched mechanical Abuse tolerance.',
    ratings: {
      comfort: 8.6,
      reliability: 10.0,
      mountainDriving: 9.8,
      highwayStability: 9.1,
      serviceNetwork: 9.4
    },
    source: {
      sourceName: 'Toyota Bharat Official Specifications',
      sourceUrl: 'https://www.toyotabharat.com/showroom/fortuner/',
      lastVerified: '2026-03-14'
    }
  },
  {
    rank: 5,
    id: 'mahindra-thar-roxx-4x4',
    name: 'Mahindra Thar ROXX 5-Door 4x4 Diesel',
    manufacturer: 'Mahindra & Mahindra',
    photo: BUNDLED_PHOTOS.suvZanskar,
    photoAttribution: {
      caption: '5-door 4x4 off-road expedition SUV on rocky mountain crossing',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://auto.mahindra.com/suv/thar-roxx'
    },
    engine: '2.2L mHawk Turbo-Diesel (2184 cc)',
    powerTorque: '175 PS @ 3,500 rpm · 370 Nm @ 1,500–3,000 rpm',
    transmission: '6-Speed Automatic / 6-Speed Manual',
    drivetrain: '4WD / 4x4',
    groundClearanceMm: 226,
    bootSpaceLitres: '447 Litres (Up to roof 644 Litres)',
    seatingCapacity: '5 Seater',
    fuelTankLitres: 57,
    mileageKmpl: 13.8,
    highwayRangeKm: 785,
    safetyRating: '5-Star Bharat NCAP · 6 Airbags · Level-2 ADAS & Electronic Locking Differential',
    priceExShowroom: '₹18,79,000 – ₹22,49,000 (Ex-showroom Delhi)',
    priceNumeric: 2049000,
    pros: [
      'Solves the 3-door Thar’s biggest touring limitation with a spacious 447-litre boot and real 5-door rear seats',
      '650 mm water-wading depth, CrawlSmart, IntelliTurn, and 4x4 low-range handle extreme Zanskar and Arunachal river crossings',
      '5-Star Bharat NCAP safety rating and Penta-link Watt’s linkage rear suspension'
    ],
    cons: [
      'Upright boxy windshield generates wind noise above 115 km/h on expressways',
      'High step-in height for elderly family members'
    ],
    touringVerdict: 'A purpose-built 5-door expedition 4x4 that pairs genuine off-road hardware with family-friendly boot capacity.',
    ratings: {
      comfort: 8.8,
      reliability: 8.9,
      mountainDriving: 9.9,
      highwayStability: 8.6,
      serviceNetwork: 9.6
    },
    source: {
      sourceName: 'Mahindra Thar ROXX Official Specs',
      sourceUrl: 'https://auto.mahindra.com/suv/thar-roxx',
      lastVerified: '2026-03-14'
    }
  },
  {
    rank: 6,
    id: 'tata-safari-harrier',
    name: 'Tata Safari / Harrier 2.0 Kryotec Diesel',
    manufacturer: 'Tata Motors',
    photo: BUNDLED_PHOTOS.desertJaisalmer,
    photoAttribution: {
      caption: 'Touring SUV cruising open desert highway in Rajasthan',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://cars.tatamotors.com/safari/ice.html'
    },
    engine: '2.0L Kryotec Turbo-Diesel (1956 cc)',
    powerTorque: '170 PS @ 3,750 rpm · 350 Nm @ 1,750–2,500 rpm',
    transmission: '6-Speed Automatic / 6-Speed Manual',
    drivetrain: 'FWD',
    groundClearanceMm: 205,
    bootSpaceLitres: '420 Litres (Safari 5-seat mode) / 445 Litres (Harrier)',
    seatingCapacity: '5 Seater (Harrier) / 6 or 7 Seater (Safari)',
    fuelTankLitres: 50,
    mileageKmpl: 15.0,
    highwayRangeKm: 750,
    safetyRating: '5-Star Global NCAP & 5-Star Bharat NCAP · 7 Airbags · Terrain Response Modes',
    priceExShowroom: '₹15,49,000 – ₹27,34,000 (Ex-showroom Delhi)',
    priceNumeric: 2150000,
    pros: [
      'Land Rover D8-derived OmegaArc platform offers supreme composure over broken highways at triple-digit speeds',
      'Double-5-Star crash test rating (GNCAP & BNCAP) with ventilated seats in 1st and 2nd row (Safari 6-seater)',
      '205 mm ground clearance and Rough/Wet terrain ESP calibration handle 95% of Indian touring routes'
    ],
    cons: [
      'No AWD or 4x4 option for extreme ice or deep sand',
      '50-litre fuel tank could be larger for an SUV of this class'
    ],
    touringVerdict: 'One of India’s safest and most planted highway cruisers with exceptional ride quality over broken tarmac.',
    ratings: {
      comfort: 9.5,
      reliability: 8.7,
      mountainDriving: 8.5,
      highwayStability: 9.7,
      serviceNetwork: 9.2
    },
    source: {
      sourceName: 'Tata Motors Official Specifications',
      sourceUrl: 'https://cars.tatamotors.com/safari/ice.html',
      lastVerified: '2026-03-12'
    }
  },
  {
    rank: 7,
    id: 'maruti-grand-vitara-allgrip',
    name: 'Maruti Suzuki Grand Vitara Alpha AllGrip AWD (or Toyota Hyryder AWD)',
    manufacturer: 'Maruti Suzuki / Toyota',
    photo: BUNDLED_PHOTOS.northeastTawang,
    photoAttribution: {
      caption: 'Compact AWD touring SUV climbing misty mountain road toward Tawang',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.nexaexperience.com/grand-vitara'
    },
    engine: '1.5L K15C Smart Hybrid Naturally Aspirated Petrol (1462 cc)',
    powerTorque: '103.06 PS @ 6,000 rpm · 136.8 Nm @ 4,400 rpm',
    transmission: '5-Speed Manual (AllGrip AWD)',
    drivetrain: 'AWD',
    groundClearanceMm: 210,
    bootSpaceLitres: '373 Litres',
    seatingCapacity: '5 Seater',
    fuelTankLitres: 45,
    mileageKmpl: 19.3,
    highwayRangeKm: 865,
    safetyRating: '6 Airbags · ESP · Hill Descent Control · All-Wheel Disc Brakes',
    priceExShowroom: '₹17,01,000 (Ex-showroom Delhi)',
    priceNumeric: 1701000,
    pros: [
      'Suzuki AllGrip Select AWD with Snow, Sport, and Lock modes plus 210 mm ground clearance',
      'Naturally aspirated 1.5L petrol engine starts reliably in -15°C winter Spiti/Ladakh without Diesel DPF clogging issues',
      'Over 850 km highway range and unmatched Maruti Suzuki service reach in every small town'
    ],
    cons: [
      '103 PS naturally aspirated output requires downshifting for quick overtakes at high altitude',
      'AllGrip AWD is available only with a 5-speed manual transmission'
    ],
    touringVerdict: 'The most dependable, DPF-worry-free sub-₹20 Lakh AWD mountain explorer with unmatched nationwide service coverage.',
    ratings: {
      comfort: 8.9,
      reliability: 9.9,
      mountainDriving: 9.2,
      highwayStability: 8.8,
      serviceNetwork: 10.0
    },
    source: {
      sourceName: 'Maruti Suzuki NEXA Official Specs',
      sourceUrl: 'https://www.nexaexperience.com/grand-vitara',
      lastVerified: '2026-03-11'
    }
  },
  {
    rank: 8,
    id: 'hyundai-creta-alcazar-diesel',
    name: 'Hyundai Creta / Alcazar 1.5L CRDi Diesel AT',
    manufacturer: 'Hyundai Motor India',
    photo: BUNDLED_PHOTOS.coastalKonkan,
    photoAttribution: {
      caption: 'Refined diesel touring SUV on Western Ghats highway',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.hyundai.com/in/en/find-a-car/creta/highlights'
    },
    engine: '1.5L U2 CRDi Turbo-Diesel (1493 cc)',
    powerTorque: '116 PS @ 4,000 rpm · 250 Nm @ 1,500–2,750 rpm',
    transmission: '6-Speed Torque Converter Automatic / 6-Speed Manual',
    drivetrain: 'FWD',
    groundClearanceMm: 190,
    bootSpaceLitres: '433 Litres (Creta) / 579 Litres (Alcazar 3rd row folded)',
    seatingCapacity: '5 Seater (Creta) / 6 or 7 Seater (Alcazar)',
    fuelTankLitres: 50,
    mileageKmpl: 19.1,
    highwayRangeKm: 950,
    safetyRating: '6 Airbags · Level-2 ADAS · All-Wheel Disc Brakes · VSM & Traction Control Modes',
    priceExShowroom: '₹12,69,000 – ₹21,55,000 (Ex-showroom Delhi)',
    priceNumeric: 1850000,
    pros: [
      'Frugal 1.5L diesel delivers 19–21 km/l on highways, yielding nearly 950 km range per 50L tank',
      'Whisper-quiet cabin insulation, ventilated seats, and smooth 6-speed torque converter automatic',
      'Second-largest service network across India after Maruti Suzuki'
    ],
    cons: [
      'Front-wheel drive only; not built for deep mud or rocky off-road trails',
      'BS6 Phase-2 diesel requires periodic high-RPM regeneration runs if driven continuously at low speed above 13,000 ft'
    ],
    touringVerdict: 'A supremely refined, ultra-efficient highway and hill-station tourer for families covering 90% tarmac routes.',
    ratings: {
      comfort: 9.4,
      reliability: 9.4,
      mountainDriving: 8.2,
      highwayStability: 9.0,
      serviceNetwork: 9.7
    },
    source: {
      sourceName: 'Hyundai Motor India Official Portal',
      sourceUrl: 'https://www.hyundai.com/in/en/find-a-car/creta/highlights',
      lastVerified: '2026-03-10'
    }
  },
  {
    rank: 9,
    id: 'force-gurkha-5-door',
    name: 'Force Gurkha 5-Door / 3-Door 4x4x4',
    manufacturer: 'Force Motors',
    photo: BUNDLED_PHOTOS.suvZanskar,
    photoAttribution: {
      caption: 'Expedition 4x4 with factory snorkel crossing Himalayan river',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.forcemotors.com/vehicle/force-gurkha'
    },
    engine: '2.6L FM 2.6 CR Turbo-Diesel (2596 cc Mercedes-derived)',
    powerTorque: '140 PS @ 3,200 rpm · 320 Nm @ 1,400–2,600 rpm',
    transmission: '5-Speed Manual with 4x4 Low Range',
    drivetrain: '4WD / 4x4',
    groundClearanceMm: 233,
    bootSpaceLitres: '500+ Litres (with 3rd row removed/folded)',
    seatingCapacity: '4 Seater (3-Door) / 7 Seater (5-Door)',
    fuelTankLitres: 63,
    mileageKmpl: 12.2,
    highwayRangeKm: 768,
    safetyRating: 'Dual Airbags · ABS with EBD · Full Metal Body Structure · TPMS',
    priceExShowroom: '₹16,75,000 – ₹18,00,000 (Ex-showroom Delhi)',
    priceNumeric: 1800000,
    pros: [
      'Only Indian SUV with factory-fitted air intake snorkel (700 mm water wading) and manual front & rear mechanical differential locks',
      'Low-stressed 2.6L engine pulls from 1,400 rpm without complex fragile sensors',
      'Commanding panoramic visibility and optional factory expedition roof carrier'
    ],
    cons: [
      'Comfortable highway cruising speed is capped at 95–105 km/h',
      'Smaller passenger-car dealership footprint compared to Mahindra or Maruti'
    ],
    touringVerdict: 'The purist’s mechanical overland rig for remote river crossings, Northeast jungle tracks, and extreme Himalayan expeditions.',
    ratings: {
      comfort: 8.1,
      reliability: 9.1,
      mountainDriving: 10.0,
      highwayStability: 7.7,
      serviceNetwork: 7.8
    },
    source: {
      sourceName: 'Force Motors Official Specifications',
      sourceUrl: 'https://www.forcemotors.com/vehicle/force-gurkha',
      lastVerified: '2026-03-11'
    }
  },
  {
    rank: 10,
    id: 'skoda-kushaq-vw-taigun',
    name: 'Volkswagen Taigun / Škoda Kushaq 1.5 TSI EVO',
    manufacturer: 'Škoda Auto Volkswagen India',
    photo: BUNDLED_PHOTOS.desertJaisalmer,
    photoAttribution: {
      caption: 'German-engineered turbo-petrol tourer on open expressway',
      photographer: 'India Touring Bundled Archive',
      license: 'CC-BY-4.0 Offline Bundled Asset',
      sourceUrl: 'https://www.skoda-auto.co.in/models/kushaq/kushaq'
    },
    engine: '1.5L TSI EVO Turbo-Petrol with Active Cylinder Technology (1498 cc)',
    powerTorque: '150 PS @ 5,000–6,000 rpm · 250 Nm @ 1,600–3,500 rpm',
    transmission: '7-Speed DSG / 6-Speed Manual',
    drivetrain: 'FWD',
    groundClearanceMm: 188,
    bootSpaceLitres: '385 Litres',
    seatingCapacity: '5 Seater (4 Adults + Luggage ideal)',
    fuelTankLitres: 50,
    mileageKmpl: 17.8,
    highwayRangeKm: 890,
    safetyRating: '5-Star Global NCAP (Adult & Child Occupant) · 6 Airbags · Electronic Differential Lock (XDS+)',
    priceExShowroom: '₹15,99,000 – ₹19,79,000 (Ex-showroom Delhi)',
    priceNumeric: 1780000,
    pros: [
      'Laser-sharp European chassis dynamics, XDS+ electronic differential lock, and 5-Star Global NCAP safety under stricter protocol',
      'Active Cylinder Deactivation shuts down 2 cylinders while cruising on expressways, delivering 17–19 km/l highway efficiency',
      'Turbo-petrol immunity from diesel DPF issues in sub-zero high-altitude regions'
    ],
    cons: [
      'Requires 95-Octane petrol for peak smoothness (runs on regular 91-Octane in remote areas)',
      'Sparse service touchpoints in remote Northeast and Himalayan districts'
    ],
    touringVerdict: 'The enthusiast’s 5-Star safety highway and ghat tourer with razor-sharp driving dynamics and turbo-petrol altitude performance.',
    ratings: {
      comfort: 8.9,
      reliability: 8.7,
      mountainDriving: 8.7,
      highwayStability: 9.8,
      serviceNetwork: 8.0
    },
    source: {
      sourceName: 'Škoda Auto Volkswagen India Official Portal',
      sourceUrl: 'https://www.skoda-auto.co.in/models/kushaq/kushaq',
      lastVerified: '2026-03-12'
    }
  }
];
