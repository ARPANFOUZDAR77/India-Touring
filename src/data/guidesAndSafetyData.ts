import { EquipmentItem } from '../types/touring';

export const TOURING_EQUIPMENT_LIST: EquipmentItem[] = [
  // MOTORCYCLE (16 items)
  {
    id: 'eq-mc-helmet',
    name: 'Full-Face ECE 22.06 & ISI Dual-Certified Helmet with Pinlock Anti-Fog',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'High-impact polycarbonate or composite fiberglass full-face helmet with a Pinlock 70/120 anti-fog insert and D-ring retention strap.',
    whyUseful: 'Protects against head injury and prevents visor fogging in sub-zero mountain passes (Khardung La, Sela Pass) and heavy monsoon downpours.',
    whenNecessary: 'Every single ride from city commute to trans-Himalayan expedition.'
  },
  {
    id: 'eq-mc-jacket',
    name: 'All-Season Touring Riding Jacket (CE Level-2 Armor)',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: '600D–1000D Cordura abrasion-resistant jacket equipped with CE Level-2 shoulder, elbow, chest, and back protectors plus removable thermal/rain liners.',
    whyUseful: 'Provides impact/slide protection and prevents windburn fatigue across 40°C plains and 0°C mountain valleys.',
    whenNecessary: 'All highway and mountain touring rides.'
  },
  {
    id: 'eq-mc-pants',
    name: 'CE Level-2 Armored Riding Pants',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'Abrasion-resistant touring trousers with CE Level-2 knee and hip armor and accordion stretch panels.',
    whyUseful: 'Protects knees and hips from gravel rash and keeps lower body warm on freezing mountain mornings.',
    whenNecessary: 'Multi-day highway tours and off-road mountain expeditions.'
  },
  {
    id: 'eq-mc-gloves',
    name: 'Full-Gauntlet Leather/Waterproof Riding Gloves (2 Pairs)',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'One ventilated leather/mesh pair with palm sliders for warm highways, and one waterproof insulated pair for cold/wet passes.',
    whyUseful: 'Hands are the first point of contact in a fall and the fastest to lose dexterity in freezing glacial crosswinds.',
    whenNecessary: 'Mandatory on all rides; carry the insulated waterproof pair in Ladakh, Spiti, and Arunachal.'
  },
  {
    id: 'eq-mc-boots',
    name: 'Full-Height Waterproof Adventure Touring Riding Boots',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'Ankle-and-shin reinforced touring boots with waterproof breathable membrane and high-grip lug soles.',
    whyUseful: 'Prevents ankle crush injuries if the bike tips on uneven gravel and keeps feet dry when walking through Killing Sarai or Kargyak glacial water crossings.',
    whenNecessary: 'All long-distance and mountain motorcycle expeditions.'
  },
  {
    id: 'eq-mc-kneeguards',
    name: 'External Bionic / Dual-Pivot Knee & Shin Guards',
    category: 'Motorcycle',
    priority: 'Recommended',
    whatItIs: 'CE-certified articulated knee and shin protectors worn when riding in heavy denim on shorter day loops.',
    whyUseful: 'Backup lower-limb protection when full riding trousers are drying or during local sightseeing loops.',
    whenNecessary: 'When not wearing integrated CE Level-2 armored riding pants.'
  },
  {
    id: 'eq-mc-rainsuit',
    name: 'High-Visibility Two-Piece Seam-Sealed External Rain Suit',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: '10,000+ mm hydrostatic head waterproof outer shell jacket and pants with reflective stripes.',
    whyUseful: 'Internal rain liners inside mesh jackets soak through in Indian monsoon cloudbursts; an external rain suit also acts as an effective windbreaker at 17,000 ft.',
    whenNecessary: 'Year-round across Northeast, Western Ghats, and Himalayan tours.'
  },
  {
    id: 'eq-mc-thermals',
    name: 'Merino Wool / Fleece Base & Mid Thermal Layers',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'Moisture-wicking thermal base top and bottom (-10°C rated) paired with a packable fleece or down mid-layer.',
    whyUseful: 'Traps core body heat without restricting arm mobility inside a fitted riding jacket.',
    whenNecessary: 'High-altitude passes (Ladakh, Spiti, Sikkim, Tawang) and winter North/Rajasthan mornings.'
  },
  {
    id: 'eq-mc-balaclava',
    name: 'Moisture-Wicking & Windproof Neck Balaclava (2–3 Units)',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'Breathable Lycra balaclava for plains and a windstopper fleece neck gaiter/balaclava for high passes.',
    whyUseful: 'Keeps helmet padding sweat-free, blocks highway dust, and seals cold air from entering the collar.',
    whenNecessary: 'Every ride.'
  },
  {
    id: 'eq-mc-saddlebags',
    name: 'Waterproof Roll-Top Saddle Bags or Aluminum Panniers (50L–72L)',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: '100% waterproof PVC tarpaulin rackless saddlebags or hard aluminum panniers mounted on a steel saddle stay.',
    whyUseful: 'Keeps the center of gravity low on the motorcycle and relieves the rider’s spine from carrying a backpack.',
    whenNecessary: 'Any tour lasting more than 2 days.'
  },
  {
    id: 'eq-mc-tankbag',
    name: 'Magnetic or Quick-Lock Tank Bag (12L–22L)',
    category: 'Motorcycle',
    priority: 'Recommended',
    whatItIs: 'Compact front tank bag with rain cover for instant-access essentials.',
    whyUseful: 'Holds cameras, power banks, permits, hydration, visor wipes, and puncture kits without unpacking main luggage.',
    whenNecessary: 'Multi-day highway and expedition rides.'
  },
  {
    id: 'eq-mc-tailbag',
    name: 'Waterproof Tail Pack / Duffel Dry Bag (30L–50L)',
    category: 'Motorcycle',
    priority: 'Recommended',
    whatItIs: 'IPX6 waterproof roll-top tail bag strapped across the pillion seat (for solo riders) or rear luggage rack.',
    whyUseful: 'Provides sealed dust-proof and river-crossing-proof storage for sleeping bags, tents, and clothing.',
    whenNecessary: 'Solo long-distance tours and camping expeditions.'
  },
  {
    id: 'eq-mc-bungee',
    name: 'Flat Cam-Buckle Lashing Straps / Heavy-Duty Bungee Cords (4 Units)',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'High-tensile nylon cam-buckle Rok-style straps and steel-core bungee cords.',
    whyUseful: 'Secures fuel jerrycans, spare tyres, and dry bags firmly over broken washboard terrain.',
    whenNecessary: 'All luggage-loaded motorcycle journeys.'
  },
  {
    id: 'eq-mc-mobileholder',
    name: 'Vibration-Damped Metal Handlebar Mobile Holder',
    category: 'Motorcycle',
    priority: 'Recommended',
    whatItIs: 'CNC aluminum handlebar mount with an integrated elastomeric vibration dampener.',
    whyUseful: 'Allows quick glance navigation at highway junctions while protecting smartphone optical image stabilization (OIS) cameras from engine vibration.',
    whenNecessary: 'Navigation through unfamiliar city bypasses and mountain junctions.'
  },
  {
    id: 'eq-mc-usbcharger',
    name: 'Waterproof 12V Dual-Port USB-A / USB-C PD Handlebar Charger',
    category: 'Motorcycle',
    priority: 'Essential',
    whatItIs: 'Fused 12V-to-5V/9V weatherproof USB fast charger wired to the ignition circuit.',
    whyUseful: 'Sub-zero cold drains smartphone and action-camera batteries twice as fast; keeps navigation powered all day.',
    whenNecessary: 'All full-day touring stages.'
  },
  {
    id: 'eq-mc-actioncam',
    name: 'Helmet / Handlebar Action Camera with Extra Enduro Batteries',
    category: 'Motorcycle',
    priority: 'Optional',
    whatItIs: 'Weatherproof 4K stabilized action camera with cold-weather lithium batteries and 256GB microSD cards.',
    whyUseful: 'Documents breathtaking passes and serves as a crucial dashcam for traffic and insurance evidence.',
    whenNecessary: 'Optional for recording expedition memories and road incidents.'
  },

  // CAR / SUV (12 items)
  {
    id: 'eq-car-sparetyre',
    name: 'Full-Size Inflated Spare Tyre (Checked to +3 PSI over spec)',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Serviceable full-size wheel and tyre (ideally matching all-terrain or highway tread) stored in the boot/undercarriage.',
    whyUseful: 'Sharp shale rocks on Baralacha La or Kunzum La frequently slice tyre sidewalls beyond mushroom-plug repair.',
    whenNecessary: 'Mandatory before every road trip.'
  },
  {
    id: 'eq-car-jack',
    name: 'Hydraulic Bottle / Scissor Jack with Wooden Base Plank',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Rated 2-to-3-ton jack paired with a thick 12x12-inch hardwood board.',
    whyUseful: 'Prevents the jack from sinking into soft desert sand (Jaisalmer), slush (Zoji La), or gravel shoulders during a wheel change.',
    whenNecessary: 'Every car/SUV trip.'
  },
  {
    id: 'eq-car-spanner',
    name: 'L-Type Wheel Spanner & Telescopic High-Torque Lug Wrench',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Heavy-duty chrome-vanadium wheel nut wrench with extendable leverage handle.',
    whyUseful: 'Factory short wrenches often bend or fail to loosen wheel nuts over-torqued by pneumatic guns at city tyre shops.',
    whenNecessary: 'Every car/SUV trip.'
  },
  {
    id: 'eq-car-inflator',
    name: 'Heavy-Duty 12V Dual-Cylinder Portable Tyre Inflator',
    category: 'Car',
    priority: 'Essential',
    whatItIs: '150 PSI metal-cylinder air compressor powered directly from the vehicle battery clamps or 12V socket.',
    whyUseful: 'Essential for re-inflating tyres after puncture plugging or after airing down to 18 PSI for sand/snow traction.',
    whenNecessary: 'All motorcycle and car expeditions.'
  },
  {
    id: 'eq-car-puncturekit',
    name: 'Tubeless Tyre Mushroom-Plug & Heavy-Duty Strip Puncture Kit',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Metal T-handle reamer, insertion tool, vulcanizing cement, 20 butyl cords, valve-core tool, and pliers.',
    whyUseful: 'Fixes tread punctures in 10 minutes on the spot without removing the wheel in remote valleys.',
    whenNecessary: 'All tubeless motorcycle and car trips.'
  },
  {
    id: 'eq-car-jumpercables',
    name: 'Heavy-Duty 600-Amp Copper Jumper Cables (or Lithium Jump Starter)',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Thick-gauge 4-meter booster cables or a 12,000 mAh peak-current lithium jump pack.',
    whyUseful: 'Car batteries lose up to 40% cranking amperage overnight at -10°C in Pangong, Hanle, or Kaza.',
    whenNecessary: 'High-altitude and winter expeditions.'
  },
  {
    id: 'eq-car-towrope',
    name: '5-Ton Kinetic Recovery Strap / Braided Tow Rope with D-Shackles',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'High-strength polyester recovery strap (5,000 kg rating) with two forged steel bow shackles.',
    whyUseful: 'Allows a passing BRO truck or fellow SUV to pull your vehicle out of black ice, slush ruts, or desert sand.',
    whenNecessary: 'Mountain, desert, and monsoon road trips.'
  },
  {
    id: 'eq-car-torch',
    name: 'High-Lumen Rechargeable LED Flashlight & Magnetic Work Lamp',
    category: 'Car',
    priority: 'Essential',
    whatItIs: '1,000-lumen IP65 LED torch with magnetic base to stick onto the car bonnet/fender.',
    whyUseful: 'Provides hands-free illumination for night engine inspections or wheel changes.',
    whenNecessary: 'Every vehicle kit.'
  },
  {
    id: 'eq-car-triangle',
    name: 'Reflective High-Visibility Emergency Warning Triangle (2 Units)',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Foldable weighted red retro-reflective hazard triangles.',
    whyUseful: 'Placed 50 meters behind a stationary vehicle to alert fast-moving highway trucks in fog or darkness.',
    whenNecessary: 'Mandatory under Central Motor Vehicles Rules (CMVR) across India.'
  },
  {
    id: 'eq-car-firstaid',
    name: 'Comprehensive Trauma & Expedition First-Aid Kit',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Sterile gauze, crepe bandages, Povidone-Iodine, burn dressing, splints, pulse oximeter, and high-altitude meds.',
    whyUseful: 'Immediate stabilization during remote highway incidents before reaching a district hospital.',
    whenNecessary: 'Every expedition.'
  },
  {
    id: 'eq-car-powerbank',
    name: '20,000 mAh PD Fast-Charging Power Bank',
    category: 'Car',
    priority: 'Recommended',
    whatItIs: 'High-capacity lithium-polymer battery bank kept inside a warm cabin bag.',
    whyUseful: 'Backup power for phones, GPS units, and headlamps when camping or during power cuts in remote homestays.',
    whenNecessary: 'All multi-day trips.'
  },
  {
    id: 'eq-car-documents',
    name: 'Waterproof Folder with Original Vehicle Documents & Spare Key',
    category: 'Car',
    priority: 'Essential',
    whatItIs: 'Original RC, Comprehensive Insurance with Zero-Dep & RSA add-on, valid PUC certificate, Driving Licence, and spare immobilizer key carried by a co-passenger.',
    whyUseful: 'Remote border police/ITBP posts do not always have internet to verify DigiLocker; a spare key prevents being stranded 1,500 km from home.',
    whenNecessary: 'Mandatory on every trip.'
  },

  // CAMPING (7 items)
  {
    id: 'eq-camp-tent',
    name: '3-to-4 Season Wind-Resistant Geodesic / Dome Tent (3,000mm Fly)',
    category: 'Camping',
    priority: 'Optional',
    whatItIs: 'Aluminum-pole double-wall tent with full-coverage waterproof rainfly and snow skirts.',
    whyUseful: 'Withstands 50 km/h evening katabatic winds in Zanskar, Spiti, or desert dunes.',
    whenNecessary: 'Self-supported camping expeditions (Padum, Gonbo Rangjon, Chandratal).'
  },
  {
    id: 'eq-camp-sleepingbag',
    name: 'Sub-Zero Down or Hollow-Fiber Sleeping Bag (-10°C Comfort Rating)',
    category: 'Camping',
    priority: 'Recommended',
    whatItIs: 'Mummy-profile insulated sleeping bag with draft collar and compression sack.',
    whyUseful: 'Essential for camping and also serves as life-saving insulation if stranded overnight behind a landslide or roadblock at high altitude.',
    whenNecessary: 'Camping trips and trans-Himalayan expeditions.'
  },
  {
    id: 'eq-camp-mat',
    name: 'High R-Value Insulated Sleeping Mat (R-Value ≥ 3.5)',
    category: 'Camping',
    priority: 'Optional',
    whatItIs: 'Closed-cell EVA foam pad or insulated inflatable sleeping mat.',
    whyUseful: 'Frozen ground steals body heat 4x faster than cold air; a sleeping bag alone cannot insulate your back without an R-rated mat.',
    whenNecessary: 'Whenever sleeping in a tent.'
  },
  {
    id: 'eq-camp-headlamp',
    name: 'Rechargeable LED Headlamp with Red Night-Vision Mode',
    category: 'Camping',
    priority: 'Essential',
    whatItIs: '300+ lumen forehead-mounted lamp with adjustable strap.',
    whyUseful: 'Essential for pitching tents, finding gear in remote homestays during power outages (Hanle/Zanskar power often runs only 6 PM–10 PM), and roadside repairs.',
    whenNecessary: 'All mountain and rural tours.'
  },
  {
    id: 'eq-camp-waterbottle',
    name: 'Double-Wall Stainless Steel Insulated Thermos Flask (1 Litre) + 2L Hydration Bladder',
    category: 'Camping',
    priority: 'Essential',
    whatItIs: '24-hour vacuum insulated steel flask for hot water/ORS and a wearable hydration bladder.',
    whyUseful: 'Plain plastic bottles freeze solid on high passes; sipping warm water every 30 minutes is the #1 defense against altitude sickness.',
    whenNecessary: 'Every expedition.'
  },
  {
    id: 'eq-camp-purifier',
    name: '0.1-Micron Hollow-Fiber Water Filter Bottle or Chlorine Dioxide Tablets',
    category: 'Camping',
    priority: 'Recommended',
    whatItIs: 'Portable physical bacteria/protozoa filtration straw/bottle and emergency purification tablets.',
    whyUseful: 'Eliminates single-use plastic waste in fragile Himalayan ecosystems and safely filters stream or dhaba tap water.',
    whenNecessary: 'Remote mountain, Northeast, and camping circuits.'
  },
  {
    id: 'eq-camp-stove',
    name: 'Compact Butane/Multi-Fuel Camping Stove & Titanium Cookset (Where Legally Permitted)',
    category: 'Camping',
    priority: 'Optional',
    whatItIs: 'Wind-shielded portable camp stove with anodised aluminum pot.',
    whyUseful: 'Brews hot tea, soup, or ready-to-eat meals at remote passes far from dhabas. (Note: Open fires and cooking are strictly prohibited inside Reserve Forests, National Parks, and Pangong/Chandratal wetland shores).',
    whenNecessary: 'Self-supported overlanding in designated non-protected camping zones.'
  },

  // PERSONAL & DOCUMENTS (14 items)
  {
    id: 'eq-per-id',
    name: 'Original Government Photo ID (Aadhaar, Voter ID, Passport) + 10 Photocopies',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Original physical identity cards along with self-attested paper photocopies and passport-size photos.',
    whyUseful: 'Required at every army/ITBP TCP checkpost in Ladakh, Sikkim, Arunachal, Gurez, and Kutch.',
    whenNecessary: 'Mandatory on all trips.'
  },
  {
    id: 'eq-per-dl',
    name: 'Original Smart-Chip Driving Licence',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Valid LMV / MCWG physical Driving Licence.',
    whyUseful: 'Inspected at state borders and required for any local vehicle/motorcycle rental.',
    whenNecessary: 'Mandatory for all riders and drivers.'
  },
  {
    id: 'eq-per-rc',
    name: 'Original Vehicle Registration Certificate (RC) & Authorization Letter (if not in your name)',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Physical RC smart card; if riding a spouse/parent/friend’s vehicle, carry a notarized NOC/Authorization letter with their ID copy.',
    whyUseful: 'Ladakh and Sikkim police checkposts verify vehicle ownership against the rider’s ID to prevent commercial rental violations.',
    whenNecessary: 'Mandatory.'
  },
  {
    id: 'eq-per-insurance',
    name: 'Valid Motor Insurance Policy Copy with 24x7 Roadside Assistance (RSA) Number',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Printed copy of active motor insurance policy.',
    whyUseful: 'Required at traffic checkpoints and provides flatbed towing coverage on National Highways.',
    whenNecessary: 'Mandatory.'
  },
  {
    id: 'eq-per-puc',
    name: 'Valid Pollution Under Control (PUC) Certificate',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Up-to-date emission certificate printed with QR code.',
    whyUseful: 'Heavily checked at Delhi NCR, Himachal Pradesh, Goa, and Maharashtra borders (₹10,000 fine for expired PUC).',
    whenNecessary: 'Mandatory.'
  },
  {
    id: 'eq-per-cash',
    name: 'Emergency Cash Reserve (₹10,000–₹15,000 in ₹100 / ₹200 / ₹500 Notes)',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Physical currency stored in two separate waterproof pouches.',
    whyUseful: 'UPI fails completely when mobile towers go down in Zanskar, Spiti, Sarchu, Hanle, or during fiber cuts; remote fuel pumps accept only cash offline.',
    whenNecessary: 'Mandatory across all remote routes.'
  },
  {
    id: 'eq-per-cards',
    name: 'Debit / Credit Cards (Visa & RuPay) + Postpaid BSNL / Airtel / Jio SIM',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Two different bank cards and an active Postpaid SIM registered in your name.',
    whyUseful: 'Prepaid SIM cards from outside J&K/Ladakh are blocked by security regulations; only Postpaid SIMs connect in Srinagar, Kargil, and Leh.',
    whenNecessary: 'Mandatory for J&K, Ladakh, and Northeast travel.'
  },
  {
    id: 'eq-per-medicines',
    name: 'High-Altitude & Personal Prescription Medicine Kit (Pulse Oximeter, ORS, Diamox*)',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Finger Pulse Oximeter, 15 sachets of WHO-formula ORS, Paracetamol, anti-diarrheal, motion-sickness tablets, and Acetazolamide (Diamox - consult physician for sulfa allergy).',
    whyUseful: 'Monitors blood oxygen saturation (SpO2) daily at high altitude and prevents dehydration.',
    whenNecessary: 'Mandatory for all mountain expeditions.'
  },
  {
    id: 'eq-per-firstaid',
    name: 'Personal Blister, Lip Balm, Nasal Saline Spray & Antiseptic Pouch',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Saline nasal drops, petroleum jelly, Band-Aids, and antifungal dusting powder.',
    whyUseful: '10% humidity in Ladakh and Spiti causes painful cracked lips and dry nasal bleeding within 24 hours without saline and balm.',
    whenNecessary: 'Cold desert and long-distance rides.'
  },
  {
    id: 'eq-per-sunscreen',
    name: 'Broad-Spectrum SPF 50+ PA++++ Sunscreen Lotion',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'High-altitude UV-A/UV-B block sunscreen.',
    whyUseful: 'At 15,000 ft, thin atmosphere filters 40% less UV radiation, causing severe sunburn on nose and cheeks even in freezing temperatures.',
    whenNecessary: 'Mountain, desert, and coastal touring.'
  },
  {
    id: 'eq-per-sunglasses',
    name: 'UV400 Polarized Sunglasses (Category 3) for Snow & Glare Protection',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Wrap-around UV400 polarized eyewear.',
    whyUseful: 'Prevents acute photokeratitis (snow blindness) when crossing snow walls at Baralacha La, Zoji La, or white salt flats at Rann of Kutch.',
    whenNecessary: 'Daytime driving in mountains, salt flats, and desert highways.'
  },
  {
    id: 'eq-per-toiletries',
    name: 'Biodegradable Wet Wipes, Hand Sanitizer, Quick-Dry Microfiber Towel & Toilet Paper',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Compact hygiene kit in a zip-lock bag.',
    whyUseful: 'Running water in high-altitude toilets freezes solid overnight from October to May.',
    whenNecessary: 'All road trips.'
  },
  {
    id: 'eq-per-warmclothes',
    name: 'Packable Down Jacket (-10°C), Fleece Beanie, Woollen Socks (4 Pairs) & Windproof Gloves',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'High-warmth-to-weight off-the-bike evening clothing.',
    whyUseful: 'Once you step off the motorcycle or out of the car at Pangong Tso or Kaza after sunset, temperatures plummet by 15°C in an hour.',
    whenNecessary: 'All Himalayan and winter tours.'
  },
  {
    id: 'eq-per-powerbank',
    name: 'Personal Pocket Power Bank (10,000 mAh) & Multi-Pin Charging Cable',
    category: 'Personal',
    priority: 'Essential',
    whatItIs: 'Airline-compliant 10,000 mAh power bank kept inside an inner jacket pocket (body heat preserves battery charge).',
    whyUseful: 'Ensures your phone never dies during emergency calls or offline map checks.',
    whenNecessary: 'Every single day on tour.'
  }
];

export const LADAKH_ALTITUDE_PROFILE = [
  { stop: 'Manali', altitudeFt: 6726, altitudeM: 2050, kmFromManali: 0, oxygenPctOfSeaLevel: '78%', stayRecommendation: 'Basecamp Night 1 (Ideal staging)' },
  { stop: 'Atal Tunnel (North Portal)', altitudeFt: 10040, altitudeM: 3060, kmFromManali: 28, oxygenPctOfSeaLevel: '69%', stayRecommendation: 'Transit' },
  { stop: 'Keylong / Jispa', altitudeFt: 10500, altitudeM: 3200, kmFromManali: 92, oxygenPctOfSeaLevel: '68%', stayRecommendation: 'MANDATORY Night 2 Acclimatization Halt' },
  { stop: 'Baralacha La Pass', altitudeFt: 16040, altitudeM: 4890, kmFromManali: 165, oxygenPctOfSeaLevel: '55%', stayRecommendation: 'Max 15 min photo stop — DO NOT linger' },
  { stop: 'Sarchu Plains', altitudeFt: 14070, altitudeM: 4290, kmFromManali: 200, oxygenPctOfSeaLevel: '59%', stayRecommendation: 'AVOID sleeping here on first ascent (High AMS risk)' },
  { stop: 'Lachulung La & Pang', altitudeFt: 16616, altitudeM: 5065, kmFromManali: 255, oxygenPctOfSeaLevel: '53%', stayRecommendation: 'Lunch & Army Medical Aid Post if dizzy' },
  { stop: 'More Plains & Tanglang La', altitudeFt: 17480, altitudeM: 5328, kmFromManali: 318, oxygenPctOfSeaLevel: '51%', stayRecommendation: 'Highest pass on NH 3 — Descend promptly to Upshi' },
  { stop: 'Leh Town', altitudeFt: 11500, altitudeM: 3500, kmFromManali: 428, oxygenPctOfSeaLevel: '65%', stayRecommendation: 'Spend 2 Nights in Leh before Nubra/Pangong' },
  { stop: 'Khardung La Pass', altitudeFt: 17582, altitudeM: 5359, kmFromManali: 467, oxygenPctOfSeaLevel: '50%', stayRecommendation: 'Gateway to Nubra Valley (10,000 ft sleep altitude)' },
  { stop: 'Pangong Tso / Hanle / Tso Moriri', altitudeFt: 14270, altitudeM: 4350, kmFromManali: 580, oxygenPctOfSeaLevel: '58%', stayRecommendation: 'Visit ONLY after 3+ nights acclimatized at 10,000–11,500 ft' }
];

export const SEASONAL_TRAVEL_GUIDE = [
  {
    id: 'summer',
    season: 'Summer (April – June)',
    headline: 'Peak Himalayan Opening & High-Pass Snow Walls',
    suitableDestinations: ['Ladakh (Mid-May onward)', 'Kashmir & Gurez Valley', 'Spiti & Kinnaur', 'Sikkim & Darjeeling', 'Tawang', 'Munnar, Ooty & Kodaikanal'],
    roadAccessibility: 'Srinagar–Leh (NH 1) opens late April/early May; Manali–Leh (NH 3) and Kunzum La open mid-to-late May. Snow walls up to 20 ft line Baralacha La and Zoji La.',
    weatherRisks: 'Extreme 42–47°C heatwaves across North/Central plains transit (NH 19 / NH 44); afternoon snowmelt water crossings (nullahs) surge in Lahaul and Zanskar after 1:00 PM.',
    clothingRequirements: 'Ventilated mesh riding gear + cooling hydration vest for plains transit; full thermal liners and waterproof boots for Himalayan passes.',
    precautions: [
      'Complete plains highway rides between 4:30 AM and 11:30 AM; rest indoors during peak afternoon heat.',
      'Cross high-altitude glacial streams (Pagal Nullah, Killing Sarai, Kargyak) before 11:00 AM.'
    ],
    source: { sourceName: 'India Meteorological Department (IMD) & BRO', sourceUrl: 'https://mausam.imd.gov.in/', lastVerified: '2026-03-16' }
  },
  {
    id: 'monsoon',
    season: 'Monsoon (July – September)',
    headline: 'Trans-Himalayan Rain-Shadow Window & Lush Western Ghats',
    suitableDestinations: ['Ladakh & Zanskar (Rain-Shadow Desert)', 'Upper Spiti (Kaza)', 'Western Ghats (Lonavala, Coorg, Wayanad, Munnar for experienced riders)', 'Udaipur & Mount Abu'],
    roadAccessibility: 'Ladakh and Zanskar remain dry inside the trans-Himalayan rain-shadow, but the approach roads through Mandi–Manali (Kullu), Ramban (Jammu), and Kinnaur face frequent landslide blocks.',
    weatherRisks: 'Cloudbursts, shooting stones, and flash floods in Himachal, Uttarakhand, and Sikkim; moss-covered slippery tarmac in Konkan and Meghalaya.',
    clothingRequirements: '100% seam-sealed external two-piece rain suit, waterproof boots, Pinlock anti-fog visor, and dry bags for all electronics.',
    precautions: [
      'Check live Himachal Police / J&K Traffic Police advisories every morning before entering Mandi–Pandoh or Ramban gorges.',
      'Never ride or drive through submerged bridges or fast-flowing mountain causeways.'
    ],
    source: { sourceName: 'IMD & National Disaster Management Authority (NDMA)', sourceUrl: 'https://ndma.gov.in/', lastVerified: '2026-03-16' }
  },
  {
    id: 'autumn',
    season: 'Autumn (October – November)',
    headline: 'Golden Foliage, Crystal Skies & Peak All-India Touring Season',
    suitableDestinations: ['Arunachal Pradesh (Tawang)', 'Meghalaya (Dawki Crystal River)', 'Rajasthan (Jaisalmer & Jodhpur)', 'Madhya Pradesh Tiger Circuit', 'Hampi, Goa & Konkan', 'Late-Season Ladakh (Early October)'],
    roadAccessibility: '99% of Indian highways are dry, clean, and landslide-free. High Himalayan passes (Baralacha La, Kunzum La) begin closing after mid-October.',
    weatherRisks: 'Black ice forms on high passes (Khardung La, Chang La, Sela Pass) after 3:30 PM; sub-zero night temperatures in Ladakh/Spiti.',
    clothingRequirements: '3-layer touring setup for mountains; comfortable all-season jacket for Central, West, and South India.',
    precautions: [
      'In October Ladakh/Spiti, check that your diesel vehicle uses winter-grade fuel or anti-gel additive so fuel lines do not freeze overnight.',
      'Complete mountain driving stages by 3:30 PM before shaded corners freeze into black ice.'
    ],
    source: { sourceName: 'IMD & State Tourism Advisories', sourceUrl: 'https://mausam.imd.gov.in/', lastVerified: '2026-03-16' }
  },
  {
    id: 'winter',
    season: 'Winter (December – February)',
    headline: 'Desert Dunes, White Rann Salt Flats, Coastal Highways & Snow Expeditions',
    suitableDestinations: ['Rann of Kutch & Dholavira', 'Jaisalmer, Jodhpur & Udaipur', 'Konkan Coast, Goa & Gokarna', 'Kerala, Rameswaram & Kanyakumari', 'Bankura, Bishnupur & Purulia', 'Kaziranga & Meghalaya', 'Winter Spiti via Shimla (4x4 Only)'],
    roadAccessibility: 'Manali–Leh, Srinagar–Leh (Zoji La), and Kunzum La are closed. Western, Southern, Eastern, and Central India highways offer ideal 15–26°C daytime touring.',
    weatherRisks: 'Dense radiation fog across Indo-Gangetic plains (Punjab, Haryana, Delhi, UP, Bihar) reduces visibility to under 20 meters between 11:00 PM and 9:00 AM.',
    clothingRequirements: 'Warm thermal layers for North/Desert nights; light breathable touring gear for South and Coastal India.',
    precautions: [
      'Avoid pre-dawn highway departures on NH 19 and NH 44 during peak December–January fog; start after 8:30 AM once sun lifts visibility.',
      'For winter Spiti/Kinnaur, carry snow chains, a shovel, and prefer a 4WD/AWD petrol SUV.'
    ],
    source: { sourceName: 'IMD & MoRTH Highway Fog Advisory', sourceUrl: 'https://morth.nic.in/', lastVerified: '2026-03-16' }
  },
  {
    id: 'spring',
    season: 'Spring (February – March)',
    headline: 'Palash Blooms in Bengal, Rhododendrons in the East & Clear Ghats',
    suitableDestinations: ['Bankura & Purulia (Palash Blossom Season)', 'Sikkim & Darjeeling', 'Tawang & Meghalaya', 'Coorg, Wayanad & Ooty', 'Kanha, Bandhavgarh & Khajuraho', 'Rishikesh & Garhwal Foothills'],
    roadAccessibility: 'All plains, peninsula, and Eastern Himalayan highways up to 10,000 ft are open; BRO begins snow-cutting operations on Zoji La and Baralacha La.',
    weatherRisks: 'Occasional Western Disturbance spring snowfall above 9,000 ft in Himachal, Kashmir, and Tawang.',
    clothingRequirements: 'Light thermal liner for hills; standard ventilated touring gear for plains and plateaus.',
    precautions: [
      'Ideal window for cross-country East-to-West or North-to-South highway expeditions before April heat sets in.'
    ],
    source: { sourceName: 'India Meteorological Department (IMD)', sourceUrl: 'https://mausam.imd.gov.in/', lastVerified: '2026-03-16' }
  }
];

export const EMERGENCY_CONTACTS_DATA = [
  { service: 'National Emergency Response System (All-in-One)', number: '112', coverage: 'Pan-India (Police, Fire, Ambulance, Mountain Alert)', verifiedDate: '2026-03-16', source: 'Ministry of Home Affairs (112.gov.in)' },
  { service: 'NHAI 24x7 National Highway Helpline (Ambulance, Crane & Patrol)', number: '1033', coverage: 'All National Highways across India', verifiedDate: '2026-03-16', source: 'National Highways Authority of India (nhai.gov.in)' },
  { service: 'Police Control Room', number: '100 / 112', coverage: 'All States & Union Territories', verifiedDate: '2026-03-16', source: 'State Police Portals' },
  { service: 'National Ambulance & Medical Emergency Service', number: '108 / 102', coverage: 'Pan-India Emergency Medical Transport', verifiedDate: '2026-03-16', source: 'Ministry of Health & Family Welfare' },
  { service: 'Fire & Rescue Services', number: '101', coverage: 'Pan-India', verifiedDate: '2026-03-16', source: 'National Disaster Response' },
  { service: 'Tourist Helpline (Ministry of Tourism, Govt of India)', number: '1363 / 1800-11-1363', coverage: '24x7 Multi-lingual Tourist Support', verifiedDate: '2026-03-16', source: 'Ministry of Tourism (tourism.gov.in)' },
  { service: 'Indian Railways Passenger & Security Helpline (RailMadad)', number: '139', coverage: 'All Indian Railways Stations & Trains', verifiedDate: '2026-03-16', source: 'Indian Railways (indianrailways.gov.in)' },
  { service: 'Leh Ladakh District Police & Tourist Control Room', number: '01982-252018 / 112', coverage: 'Leh, Khardung La, Nubra, Pangong, Changthang', verifiedDate: '2026-03-16', source: 'District Leh Official Portal (leh.nic.in)' },
  { service: 'SNM District Hospital Leh (High-Altitude Medical Emergency)', number: '01982-252014', coverage: 'Leh Town, Ladakh UT', verifiedDate: '2026-03-16', source: 'UT Ladakh Health Department' },
  { service: 'Lahaul & Spiti District Disaster Management Control Room (Keylong)', number: '01900-202509 / 1077', coverage: 'Atal Tunnel, Jispa, Baralacha La, Kaza, Kunzum La', verifiedDate: '2026-03-16', source: 'Lahaul & Spiti District Portal (hplahaulspiti.nic.in)' },
  { service: 'Jammu & Kashmir Traffic Police Highway Control Room (NH 44 & Zoji La)', number: '1800-180-7094 / 0194-2450022', coverage: 'Jammu–Srinagar Highway & Srinagar–Sonamarg–Zoji La', verifiedDate: '2026-03-16', source: 'J&K Traffic Police Official Advisory' },
  { service: 'Bankura District Emergency & Police Control Room (West Bengal)', number: '03242-250310 / 1077', coverage: 'Bankura, Bishnupur, Mukutmanipur & NH 14', verifiedDate: '2026-03-16', source: 'Bankura District Administration (bankura.gov.in)' }
];

export const TRANSPORTATION_MODES_DATA = {
  motorcycle: {
    title: 'Motorcycle Touring System',
    subtitle: 'Long-distance two-wheel overland strategy across Indian highways and Himalayan passes',
    suitableVehicles: ['Royal Enfield Himalayan 450', 'KTM 390 Adventure', 'Suzuki V-Strom SX 250', 'Royal Enfield Super Meteor / Interceptor 650', 'Triumph Scrambler 400 X', 'Hero XPulse 200 4V Pro'],
    ridingDifficulty: 'Moderate on 4-lane NH corridors; High-to-Extreme on Zoji La, Baralacha La, Zanskar NPD, and Spiti Batal–Gramphu boulder tracks.',
    preparation: [
      'Replace brake pads if less than 50% life remains; clean and lube drive chain every 450 km.',
      'Carry spare clutch cable, accelerator cable, spare fuse set, chain master link, and spare front/rear inner tubes (for spoked tube-type rims).',
      'Mount luggage strictly with a low center of gravity using saddle stays—never carry a heavy backpack on your shoulders for more than 100 km.'
    ],
    warnings: [
      'Access-Controlled Expressways Note: Two-wheelers are prohibited or heavily tolled/restricted on certain expressways (such as Delhi–Mumbai NE4 sections, Samruddhi Mahamarg, and select UP expressways); always follow parallel NH 19 / NH 48 / NH 44 national highway alignments when riding motorcycles.',
      'Fuel Density Loss at 15,000+ ft: Modern fuel-injected BS6 motorcycles auto-compensate for thin air, whereas carburetted models lose 25–30% power above 13,000 ft.'
    ]
  },
  car: {
    title: 'Car & SUV Overland System',
    subtitle: '2WD vs AWD/4WD capability, ground clearance rules, and BS6 Diesel DPF altitude protocols',
    suitableVehicles: ['Mahindra Scorpio-N 4XPLOR', 'Toyota Innova Crysta / Hycross', 'Mahindra XUV700 AWD', 'Toyota Fortuner 4x4', 'Mahindra Thar ROXX 4x4', 'Maruti Grand Vitara AllGrip AWD'],
    drivetrainComparison: [
      { terrain: 'Golden Quadrilateral, Rajasthan, Konkan, Kerala, Srinagar–Leh (NH 1) in Summer', minClearance: '170 mm+', drivetrain: '2WD (FWD / RWD) is completely sufficient with careful driving over Zoji La.' },
      { terrain: 'Manali–Leh (NH 3), Spiti Full Loop (Kunzum–Batal), Tawang (Sela Pass)', minClearance: '185 mm+', drivetrain: 'High-Clearance 2WD (Summer) / AWD or 4WD strongly recommended for early-May or October snow.' },
      { terrain: 'Zanskar NPD Road (Shinku La–Padum–Wanla), Winter Spiti, Sand Dunes, Heavy Slush', minClearance: '205 mm+', drivetrain: 'AWD or 4WD with Low-Range Transfer Case (4L) and All-Terrain (A/T) tyres required.' }
    ],
    preparation: [
      'BS6 Phase-2 Diesel DPF High-Altitude Rule: Above 11,000 ft (Leh/Hanle/Kaza), thin oxygen causes soot buildup in Diesel Particulate Filters. Drive in manual/tiptronic mode keeping engine RPM between 2,200–2,800 rpm, avoid idling in cold mornings for more than 5 minutes, and carry an extra bottle of DEF (AdBlue).',
      'Inspect coolant freezing protection rating (-25°C ethylene glycol mix), battery health (>12.5V resting), and carry a 5-ton tow strap.'
    ]
  },
  bus: {
    title: 'State & Intercity Bus Network',
    subtitle: 'Verified government transport corporations and legendary mountain bus routes',
    routes: [
      { operator: 'HRTC (Himachal Road Transport Corporation)', corridor: 'Delhi ISBT Kashmere Gate → Manali → Keylong → Leh ("Leh–Delhi Ordinary Bus")', duration: '30–34 Hours (with overnight halt at Keylong)', fare: '₹1,740 – ₹1,850 (Verified HRTC Seasonal Tariff · Date-stamped March 2026)', booking: 'hrtchp.com', seasonal: 'Mid-June to Mid-September' },
      { operator: 'HRTC Mountain Service', corridor: 'Shimla ISBT Tutikandi → Reckong Peo → Kaza (Spiti)', duration: '18–20 Hours (Overnight halt at Reckong Peo)', fare: '₹950 – ₹1,150 (Date-stamped March 2026)', booking: 'hrtchp.com', seasonal: 'Year-round up to Peo; May–Nov to Kaza' },
      { operator: 'JKSRTC (J&K State Road Transport Corp)', corridor: 'Srinagar TRC → Sonamarg → Kargil → Leh', duration: '14–16 Hours (or 2-Day Deluxe Stopover at Kargil)', fare: '₹1,250 – ₹1,800 (Date-stamped March 2026)', booking: 'JKSRTC Counter Srinagar TRC', seasonal: 'Mid-May to November' },
      { operator: 'SBSTC / WBTC (West Bengal Transport)', corridor: 'Kolkata Esplanade / Karunamoyee → Durgapur → Bankura / Purulia', duration: '4.5–6 Hours', fare: '₹210 – ₹480 (Non-AC / AC Volvo · Date-stamped March 2026)', booking: 'sbstconline.co.in / wbtconline.in', seasonal: 'Daily Year-Round' },
      { operator: 'KSRTC (Karnataka) & MSRTC', corridor: 'Mumbai / Pune / Bengaluru → Goa / Gokarna / Ooty / Munnar (Airavat Club Class)', duration: '8–14 Hours', fare: '₹950 – ₹1,950 (Date-stamped March 2026)', booking: 'ksrtc.in / msrtc.maharashtra.gov.in', seasonal: 'Daily Year-Round' }
    ]
  },
  train: {
    title: 'Indian Railways Connectivity & Motorcycle Parcel System',
    subtitle: 'Verified rail links from Eastern, Western, and Southern India to Himalayan & Coastal gateways',
    connections: [
      { origin: 'Bankura (BQA) / Howrah (HWH) / Asansol (ASN)', destination: 'New Delhi (NDLS) / Chandigarh (CDG) / Jammu Tawi (JAT)', trains: '12311 Netaji Express (HWH–KLK via ASN), 12301 Howrah Rajdhani, 12331 Himgiri Express (HWH–JAT via ASN), 22857 Santragachi–Anand Vihar (via Bankura BQA)', duration: '17–34 Hours', classes: '1A, 2A, 3A, 3E, SL', booking: 'irctc.co.in (Date-stamped March 2026 — Verify live timetable online)' },
      { origin: 'New Delhi (NDLS)', destination: 'Kalka (KLK) / Chandigarh (CDG) / Amb Andaura (AADR for Himachal)', trains: '22447 Vande Bharat Express, 12005 Kalka Shatabdi', duration: '3–4.5 Hours', classes: 'EC, CC', booking: 'irctc.co.in' },
      { origin: 'New Delhi (NDLS)', destination: 'Jammu Tawi (JAT) & USBRL Kashmir Rail Link', trains: '22439 Vande Bharat Express, 12425 Jammu Rajdhani', duration: '6.5–9 Hours to Jammu', classes: 'EC, CC, 1A, 2A, 3A', booking: 'irctc.co.in' },
      { origin: 'Howrah (HWH) / Sealdah (SDAH)', destination: 'New Jalpaiguri (NJP for Darjeeling/Sikkim) & Guwahati (GHY for Meghalaya/Tawang)', trains: '22301 Vande Bharat Express (HWH–NJP), 12345 Saraighat Express (HWH–GHY)', duration: '7.5 Hours (NJP) / 17 Hours (Guwahati)', classes: 'EC, CC, 1A, 2A, 3A, SL', booking: 'irctc.co.in' },
      { origin: 'Mumbai CSMT / LTT', destination: 'Ratnagiri (RN) / Madgaon Goa (MAO) / Gokarna (GOK) / Ernakulam (ERS)', trains: '22229 Mumbai–Madgaon Vande Bharat, 10103 Mandovi Express, 12618 Mangala Lakshadweep', duration: '7.5–12 Hours (Konkan Railway)', classes: 'EC, CC, 2A, 3A, SL', booking: 'irctc.co.in' }
    ],
    parcelGuide: 'Indian Railways Motorcycle Parcel Rule: Book your motorcycle as Luggage (if travelling on the same train) or Parcel at the station Parcel Office (Howrah/Asansol/New Delhi/Guwahati) 24 hours prior. Drain every drop of petrol from the tank, remove mirrors, wrap carefully at the station packing counter, and carry original RC + Govt ID.'
  },
  flight: {
    title: 'Aviation Gateways & High-Altitude Fly-In Protocol',
    subtitle: 'Direct and connecting air corridors to expedition hubs across India',
    gateways: [
      { hub: 'Leh, Ladakh (IXL - Kushok Bakula Rimpochee Airport)', connections: 'Direct daily flights from New Delhi (DEL - 1 hr 25 min), Chandigarh (IXC), Jammu (IXJ), and Srinagar (SXR). Connecting 1-stop flights from Kolkata (CCU), Andal-Durgapur (RDP via DEL), Mumbai (BOM), and Bengaluru (BLR).', transfer: 'Pre-paid Leh Airport Taxi Counter to Leh Market/Changspa (4 km, ₹450–₹600)', criticalWarning: 'CRITICAL FLY-IN ACCLIMATIZATION RULE: Flying from sea level (Kolkata/Mumbai/Delhi) directly to Leh (11,500 ft) in 90 minutes gives your body zero gradual adjustment. You MUST enforce 48 hours of complete rest inside Leh town before ascending to Khardung La or Pangong.' },
      { hub: 'Srinagar, Kashmir (SXR)', connections: 'Direct flights from Delhi, Mumbai, Jammu, Chandigarh, and Amritsar; 1-stop from Kolkata/Bengaluru.', transfer: 'Airport Taxi to Dal Lake (12 km) or Sonamarg (92 km)', criticalWarning: 'Arrive at Srinagar Airport 3 hours before departure due to multi-stage security screening.' },
      { hub: 'Guwahati (GAU) & Bagdogra (IXB)', connections: 'Direct flights from Kolkata (CCU - 1 hr 10 min), Delhi, Bengaluru, Mumbai, and Chennai.', transfer: 'Pre-paid taxis and shared Volvos to Shillong (115 km), Gangtok (124 km), and Darjeeling (70 km).', criticalWarning: 'Ideal fly-and-ride hubs with reputable motorcycle and self-drive SUV rentals in Guwahati and Siliguri.' }
    ]
  },
  mixed: [
    {
      id: 'mix-train-mc',
      name: 'Combination 1: Train + Motorcycle (e.g., Bankura/Kolkata → Chandigarh/Jammu by Rail Parcel + Ride to Ladakh)',
      totalDaysSaved: 'Saves 5–6 days of hot Gangetic plains highway riding (3,200 km round-trip wear and tear)',
      steps: [
        'Step 1: Ride from Bankura to Asansol Junction (ASN - 52 km) or Howrah Junction (HWH) and book your motorcycle as Luggage/Parcel on 12311 Netaji Express (to Chandigarh/Kalka) or 12331 Himgiri Express (to Jammu Tawi).',
        'Step 2: Board the same train in 2A/3A sleeper and arrive refreshed at Chandigarh or Jammu Tawi in 28–32 hours.',
        'Step 3: Collect your motorcycle at the Parcel Gate, fill 15L fresh petrol at the station exit pump, re-attach mirrors, and begin the mountain climb via Manali (NH 3) or Srinagar (NH 1) to Leh.',
        'Step 4: Alternatively, travel by train to Delhi/Chandigarh/Manali and rent an authorized Himachal/Ladakh-registered Himalayan 450.'
      ]
    },
    {
      id: 'mix-flight-bus',
      name: 'Combination 2: Flight + HRTC/JKSRTC Mountain Bus (e.g., Fly to Delhi/Srinagar + Scenic Bus to Leh/Spiti)',
      totalDaysSaved: 'Budget-friendly overland acclimatization without owning a personal vehicle',
      steps: [
        'Step 1: Fly from Kolkata (CCU) / Andal (RDP) / Mumbai / Bengaluru to Srinagar (SXR) or Chandigarh (IXC).',
        'Step 2: Board the JKSRTC Srinagar–Kargil–Leh bus (with overnight halt in Kargil at 8,780 ft) or HRTC Manali–Keylong–Leh bus.',
        'Step 3: Enjoy gradual road acclimatization over 2 days, then rent a Leh-union motorcycle locally in Leh for Nubra, Pangong, and Hanle.'
      ]
    },
    {
      id: 'mix-train-car',
      name: 'Combination 3: Vande Bharat / Rajdhani Train + Self-Drive / Chauffeur SUV',
      totalDaysSaved: 'Ideal for families and senior citizens touring Kashmir, Spiti, Northeast, or Rajasthan',
      steps: [
        'Step 1: Take overnight Rajdhani or morning Vande Bharat Express to Chandigarh, Jammu Tawi, New Jalpaiguri, or Guwahati.',
        'Step 2: Pick up a verified self-drive 4x4 SUV or local expedition Innova/Scorpio with an experienced mountain driver.',
        'Step 3: Complete the mountain circuit comfortably and return via train from the exit gateway.'
      ]
    },
    {
      id: 'mix-bus-trek',
      name: 'Combination 4: Mountain Bus + High-Altitude Trekking (Zanskar Phugtal / Meghalaya Nongriat / Dzukou Valley)',
      totalDaysSaved: 'Reaches roadless monasteries and living root bridges beyond the highway terminus',
      steps: [
        'Step 1: Travel by road or state bus to the trailhead town (Purney in Zanskar, Tyrna in Cherrapunji, or Viswema in Nagaland).',
        'Step 2: Lock heavy highway luggage at the base homestay and carry a 25L daypack.',
        'Step 3: Trek on foot to Phugtal Cave Monastery (7 km trail), Nongriat Double-Decker Root Bridge (3,500 steps), or Dzukou Valley.'
      ]
    },
    {
      id: 'mix-flight-car',
      name: 'Combination 5: Direct Flight + Local Expedition SUV (Fly-In Ladakh / Arunachal / Rann of Kutch)',
      totalDaysSaved: 'Maximizes destination days for 7-to-9-day corporate leave windows',
      steps: [
        'Step 1: Fly early morning into Leh (IXL), Guwahati (GAU), or Bhuj (BHJ).',
        'Step 2: If in Leh, spend Day 1 and Day 2 resting and walking gently around Leh town (11,500 ft) for mandatory physiological acclimatization.',
        'Step 3: Embark on the Nubra–Turtuk–Pangong–Hanle circuit in a local Leh-registered SUV with oxygen cylinder onboard.'
      ]
    }
  ]
};
