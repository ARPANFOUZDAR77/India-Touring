import { EncyclopediaDestination, IndianLocationNode } from '../types/touring';
import { BUNDLED_PHOTOS } from './vehiclesData';

export const ALL_INDIA_LOCATIONS: IndianLocationNode[] = [
  // EAST
  { id: 'bankura', name: 'Bankura', district: 'Bankura', state: 'West Bengal', region: 'East', lat: 23.2324, lng: 87.0715, altitudeMeters: 78, nearestRailStation: 'Bankura Junction (BQA)', nearestAirport: 'Kazi Nazrul Islam Airport, Andal (RDP - 55 km) / Kolkata (CCU - 175 km)', fuelAvailable: true, medicalFacility: 'Bankura Sammilani Medical College & Hospital', majorHighways: ['NH 14', 'SH 2', 'NH 19 (via Durgapur 48 km)'] },
  { id: 'purulia', name: 'Purulia & Ayodhya Hills', district: 'Purulia', state: 'West Bengal', region: 'East', lat: 23.3322, lng: 86.3616, altitudeMeters: 240, nearestRailStation: 'Purulia Junction (PRR)', nearestAirport: 'Ranchi (IXR - 125 km) / Andal (RDP)', fuelAvailable: true, medicalFacility: 'Deben Mahato Government Medical College, Purulia', majorHighways: ['NH 18', 'NH 314'] },
  { id: 'kolkata', name: 'Kolkata', district: 'Kolkata', state: 'West Bengal', region: 'East', lat: 22.5726, lng: 88.3639, altitudeMeters: 9, nearestRailStation: 'Howrah Junction (HWH) / Sealdah (SDAH)', nearestAirport: 'Netaji Subhas Chandra Bose Intl Airport (CCU)', fuelAvailable: true, medicalFacility: 'SSKM Hospital & Apollo Multispecialty Kolkata', majorHighways: ['NH 19 (Grand Trunk Road / AH1)', 'NH 16', 'NH 12'] },
  { id: 'darjeeling', name: 'Darjeeling', district: 'Darjeeling', state: 'West Bengal', region: 'East', lat: 27.0410, lng: 88.2663, altitudeMeters: 2042, nearestRailStation: 'New Jalpaiguri (NJP - 73 km)', nearestAirport: 'Bagdogra International Airport (IXB - 70 km)', fuelAvailable: true, medicalFacility: 'Darjeeling District Hospital', majorHighways: ['NH 110 (Hill Cart Road)', 'Rohini Road'] },
  { id: 'dooars', name: 'Dooars (Lataguri / Jaldapara)', district: 'Jalpaiguri & Alipurduar', state: 'West Bengal', region: 'East', lat: 26.7160, lng: 88.7695, altitudeMeters: 95, nearestRailStation: 'New Mal Junction (NMZ) / Hasimara', nearestAirport: 'Bagdogra Airport (IXB - 85 km)', fuelAvailable: true, medicalFacility: 'Jalpaiguri Government Medical College', majorHighways: ['NH 17', 'NH 717'] },
  { id: 'puri', name: 'Puri', district: 'Puri', state: 'Odisha', region: 'East', lat: 19.8135, lng: 85.8312, altitudeMeters: 6, nearestRailStation: 'Puri Railway Station (PURI)', nearestAirport: 'Biju Patnaik International Airport, Bhubaneswar (BBI - 60 km)', fuelAvailable: true, medicalFacility: 'District Headquarters Hospital, Puri', majorHighways: ['NH 316', 'Puri–Konark Marine Drive'] },
  { id: 'konark', name: 'Konark', district: 'Puri', state: 'Odisha', region: 'East', lat: 19.8876, lng: 86.0945, altitudeMeters: 8, nearestRailStation: 'Puri Railway Station (35 km)', nearestAirport: 'Bhubaneswar Airport (BBI - 64 km)', fuelAvailable: true, medicalFacility: 'CHC Konark / Puri DHH', majorHighways: ['NH 316A (Konark Marine Drive)'] },
  { id: 'chilika', name: 'Chilika Lake (Satapada / Barkul)', district: 'Puri & Khordha', state: 'Odisha', region: 'East', lat: 19.6800, lng: 85.4300, altitudeMeters: 4, nearestRailStation: 'Balugaon Railway Station (BALU)', nearestAirport: 'Bhubaneswar Airport (BBI - 105 km)', fuelAvailable: true, medicalFacility: 'CHC Balugaon / AIIMS Bhubaneswar', majorHighways: ['NH 16', 'NH 316'] },
  { id: 'zuluk', name: 'Zuluk & Old Silk Route', district: 'Pakyong', state: 'Sikkim', region: 'East', lat: 27.2519, lng: 88.7811, altitudeMeters: 2865, nearestRailStation: 'New Jalpaiguri (NJP - 145 km)', nearestAirport: 'Pakyong (PYG) / Bagdogra (IXB - 150 km)', fuelAvailable: false, medicalFacility: 'Army MI Room Zuluk / Rongli PHC (Fuel at Rongli)', majorHighways: ['NH 717B (Old Silk Route 32-Hairpin Loop)'] },
  { id: 'sikkim', name: 'Gangtok & North Sikkim (Lachung/Yumthang)', district: 'Gangtok & Mangan', state: 'Sikkim', region: 'East', lat: 27.3314, lng: 88.6138, altitudeMeters: 1650, nearestRailStation: 'New Jalpaiguri (NJP - 120 km)', nearestAirport: 'Bagdogra (IXB - 124 km) / Pakyong (PYG)', fuelAvailable: true, medicalFacility: 'STNM Multispecialty Hospital, Gangtok', majorHighways: ['NH 10', 'NH 310A'] },

  // NORTH
  { id: 'leh', name: 'Leh, Ladakh', district: 'Leh', state: 'Ladakh (UT)', region: 'North', lat: 34.1526, lng: 77.5771, altitudeMeters: 3500, nearestRailStation: 'Jammu Tawi (JAT - 700 km) / Chandigarh (CDG)', nearestAirport: 'Kushok Bakula Rimpochee Airport, Leh (IXL)', fuelAvailable: true, medicalFacility: 'Sonam Norboo Memorial (SNM) District Hospital, Leh', majorHighways: ['NH 1 (Srinagar–Leh)', 'NH 3 (Manali–Leh)'] },
  { id: 'srinagar', name: 'Srinagar, Kashmir', district: 'Srinagar', state: 'Jammu & Kashmir (UT)', region: 'North', lat: 34.0837, lng: 74.7973, altitudeMeters: 1585, nearestRailStation: 'Srinagar (SINA) / Jammu Tawi (JAT)', nearestAirport: 'Sheikh ul-Alam Intl Airport, Srinagar (SXR)', fuelAvailable: true, medicalFacility: 'SKIMS Soura & SMHS Hospital Srinagar', majorHighways: ['NH 44', 'NH 1'] },
  { id: 'zanskar', name: 'Zanskar Valley (Padum)', district: 'Kargil', state: 'Ladakh (UT)', region: 'North', lat: 33.4665, lng: 76.8768, altitudeMeters: 3657, nearestRailStation: 'Jammu Tawi (JAT)', nearestAirport: 'Leh Airport (IXL)', fuelAvailable: true, medicalFacility: 'Community Health Centre (CHC) Padum', majorHighways: ['NH 301 (Kargil–Padum)', 'Nimmu–Padum–Darcha (NPD) BRO Road'] },
  { id: 'gurez', name: 'Gurez Valley (Dawar)', district: 'Bandipora', state: 'Jammu & Kashmir (UT)', region: 'North', lat: 34.6333, lng: 74.8333, altitudeMeters: 2400, nearestRailStation: 'Srinagar / Sopore', nearestAirport: 'Srinagar Airport (SXR - 125 km)', fuelAvailable: true, medicalFacility: 'Sub-District Hospital Dawar, Gurez', majorHighways: ['Bandipora–Gurez Road via Razdan Pass (11,672 ft)'] },
  { id: 'spiti', name: 'Spiti Valley (Kaza)', district: 'Lahaul & Spiti', state: 'Himachal Pradesh', region: 'North', lat: 32.2276, lng: 78.0719, altitudeMeters: 3800, nearestRailStation: 'Shimla (SML) / Chandigarh (CDG)', nearestAirport: 'Bhuntar Airport, Kullu (KUU) / Chandigarh (IXC)', fuelAvailable: true, medicalFacility: 'Community Health Centre (CHC) Kaza', majorHighways: ['NH 505 (Sumdo–Kaza–Gramphu)'] },
  { id: 'kinnaur', name: 'Kinnaur (Kalpa & Sangla)', district: 'Kinnaur', state: 'Himachal Pradesh', region: 'North', lat: 31.5372, lng: 78.2518, altitudeMeters: 2960, nearestRailStation: 'Kalka (KLK) / Shimla', nearestAirport: 'Shimla (SLV) / Chandigarh (IXC)', fuelAvailable: true, medicalFacility: 'Regional Hospital Reckong Peo', majorHighways: ['NH 5 (Hindustan–Tibet Highway)'] },
  { id: 'manali', name: 'Manali', district: 'Kullu', state: 'Himachal Pradesh', region: 'North', lat: 32.2432, lng: 77.1892, altitudeMeters: 2050, nearestRailStation: 'Chandigarh Junction (CDG - 300 km)', nearestAirport: 'Bhuntar Airport, Kullu (KUU - 50 km)', fuelAvailable: true, medicalFacility: 'Lady Willingdon Hospital & Mission Hospital Manali', majorHighways: ['NH 3 (Chandigarh–Manali–Leh Highway)'] },
  { id: 'delhi', name: 'New Delhi', district: 'New Delhi', state: 'Delhi (NCT)', region: 'North', lat: 28.6139, lng: 77.2090, altitudeMeters: 216, nearestRailStation: 'New Delhi Railway Station (NDLS)', nearestAirport: 'Indira Gandhi International Airport (DEL)', fuelAvailable: true, medicalFacility: 'AIIMS New Delhi', majorHighways: ['NH 44', 'NH 48', 'NH 9', 'NH 19', 'Yamuna Expressway'] },
  { id: 'chandigarh', name: 'Chandigarh', district: 'Chandigarh', state: 'Chandigarh (UT)', region: 'North', lat: 30.7333, lng: 76.7794, altitudeMeters: 321, nearestRailStation: 'Chandigarh Junction (CDG)', nearestAirport: 'Shaheed Bhagat Singh Intl Airport (IXC)', fuelAvailable: true, medicalFacility: 'PGIMER Chandigarh', majorHighways: ['NH 44', 'NH 5', 'NH 152D'] },
  { id: 'shimla', name: 'Shimla', district: 'Shimla', state: 'Himachal Pradesh', region: 'North', lat: 31.1048, lng: 77.1734, altitudeMeters: 2276, nearestRailStation: 'Shimla (SML) / Kalka (KLK)', nearestAirport: 'Jubbarhatti Airport, Shimla (SLV)', fuelAvailable: true, medicalFacility: 'IGMC Hospital Shimla', majorHighways: ['NH 5'] },
  { id: 'jammu', name: 'Jammu', district: 'Jammu', state: 'Jammu & Kashmir (UT)', region: 'North', lat: 32.7266, lng: 74.8570, altitudeMeters: 327, nearestRailStation: 'Jammu Tawi (JAT)', nearestAirport: 'Jammu Civil Enclave Airport (IXJ)', fuelAvailable: true, medicalFacility: 'Government Medical College (GMC) Jammu', majorHighways: ['NH 44', 'NH 144A'] },

  // WEST
  { id: 'jaisalmer', name: 'Jaisalmer & Longewala', district: 'Jaisalmer', state: 'Rajasthan', region: 'West', lat: 26.9157, lng: 70.9083, altitudeMeters: 225, nearestRailStation: 'Jaisalmer Railway Station (JSM)', nearestAirport: 'Jaisalmer Airport (JSA) / Jodhpur (JDH)', fuelAvailable: true, medicalFacility: 'Sri Jawahir Government Hospital, Jaisalmer', majorHighways: ['NH 11', 'NH 68', 'Bharatmala Border Road'] },
  { id: 'jodhpur', name: 'Jodhpur', district: 'Jodhpur', state: 'Rajasthan', region: 'West', lat: 26.2389, lng: 73.0243, altitudeMeters: 231, nearestRailStation: 'Jodhpur Junction (JU)', nearestAirport: 'Jodhpur Airport (JDH)', fuelAvailable: true, medicalFacility: 'AIIMS Jodhpur & MDM Hospital', majorHighways: ['NH 62', 'NH 25', 'NH 125'] },
  { id: 'rann-of-kutch', name: 'Rann of Kutch (Dhordo & Dholavira)', district: 'Kutch', state: 'Gujarat', region: 'West', lat: 23.8167, lng: 69.5167, altitudeMeters: 15, nearestRailStation: 'Bhuj Railway Station (BHUJ - 85 km)', nearestAirport: 'Bhuj Airport (BHJ - 85 km)', fuelAvailable: true, medicalFacility: 'GK General Hospital, Bhuj (Fuel at Bhuj/Khavda)', majorHighways: ['NH 341', 'Road to Heaven (Khavda–Dholavira Core Corridor)'] },
  { id: 'gir', name: 'Gir National Park (Sasan Gir)', district: 'Junagadh & Gir Somnath', state: 'Gujarat', region: 'West', lat: 21.1667, lng: 70.5980, altitudeMeters: 140, nearestRailStation: 'Junagadh Junction (JND) / Veraval (VRL)', nearestAirport: 'Keshod Airport (IXK - 55 km) / Rajkot (HSR)', fuelAvailable: true, medicalFacility: 'GMERS Medical College Hospital, Junagadh', majorHighways: ['NH 51', 'NH 27'] },
  { id: 'konkan-coast', name: 'Konkan Coast (Alibaug–Ratnagiri–Malvan)', district: 'Ratnagiri & Sindhudurg', state: 'Maharashtra', region: 'West', lat: 16.9902, lng: 73.3120, altitudeMeters: 15, nearestRailStation: 'Ratnagiri (RN) / Kudal (KUDL) on Konkan Railway', nearestAirport: 'Chipi Sindhudurg Airport (SDW) / Goa Mopa (GOX)', fuelAvailable: true, medicalFacility: 'District Civil Hospital, Ratnagiri', majorHighways: ['NH 66 (Mumbai–Goa Highway)', 'MSH 4 (Coastal Sagari Marg)'] },
  { id: 'goa', name: 'Goa (Panaji & South Goa)', district: 'North & South Goa', state: 'Goa', region: 'West', lat: 15.4909, lng: 73.8278, altitudeMeters: 10, nearestRailStation: 'Madgaon Junction (MAO) / Thivim (THVM)', nearestAirport: 'Manohar Intl Airport Mopa (GOX) / Dabolim (GOI)', fuelAvailable: true, medicalFacility: 'Goa Medical College (GMC) Bambolim', majorHighways: ['NH 66', 'NH 748'] },
  { id: 'mumbai', name: 'Mumbai', district: 'Mumbai', state: 'Maharashtra', region: 'West', lat: 19.0760, lng: 72.8777, altitudeMeters: 14, nearestRailStation: 'CSMT / Mumbai Central (MMCT)', nearestAirport: 'Chhatrapati Shivaji Maharaj Intl Airport (BOM)', fuelAvailable: true, medicalFacility: 'KEM Hospital & Lilavati Hospital Mumbai', majorHighways: ['NH 48', 'NH 66', 'Mumbai–Nagpur Samruddhi Mahamarg'] },

  // SOUTH
  { id: 'munnar', name: 'Munnar, Kerala', district: 'Idukki', state: 'Kerala', region: 'South', lat: 10.0889, lng: 77.0595, altitudeMeters: 1532, nearestRailStation: 'Aluva (AWY - 108 km) / Ernakulam Junction (ERS)', nearestAirport: 'Cochin International Airport (COK - 107 km)', fuelAvailable: true, medicalFacility: 'Tata General Hospital, Munnar', majorHighways: ['NH 85 (Kochi–Munnar–Tondi Highway)'] },
  { id: 'wayanad', name: 'Wayanad (Kalpetta)', district: 'Wayanad', state: 'Kerala', region: 'South', lat: 11.6103, lng: 76.0828, altitudeMeters: 780, nearestRailStation: 'Kozhikode (CLT - 72 km)', nearestAirport: 'Calicut International Airport (CCJ - 85 km)', fuelAvailable: true, medicalFacility: 'Government Medical College Wayanad & Aster Wayanad', majorHighways: ['NH 766 (Thamarassery Ghat Road)'] },
  { id: 'ooty', name: 'Ooty (Udhagamandalam)', district: 'Nilgiris', state: 'Tamil Nadu', region: 'South', lat: 11.4102, lng: 76.6950, altitudeMeters: 2240, nearestRailStation: 'Mettupalayam (MTP) / Udagamandalam (UAM)', nearestAirport: 'Coimbatore International Airport (CJB - 88 km)', fuelAvailable: true, medicalFacility: 'Government Medical College Hospital, Ooty', majorHighways: ['NH 181 (36-Hairpin Masinagudi / Coonoor Ghat)'] },
  { id: 'kodaikanal', name: 'Kodaikanal', district: 'Dindigul', state: 'Tamil Nadu', region: 'South', lat: 10.2381, lng: 77.4892, altitudeMeters: 2133, nearestRailStation: 'Kodai Road (KQN - 80 km)', nearestAirport: 'Madurai Airport (IXM - 120 km)', fuelAvailable: true, medicalFacility: 'Government Hospital Kodaikanal & Van Allen Hospital', majorHighways: ['SH 156 (Batlagundu–Kodaikanal Ghat Road)'] },
  { id: 'coorg', name: 'Coorg (Madikeri)', district: 'Kodagu', state: 'Karnataka', region: 'South', lat: 12.4244, lng: 75.7382, altitudeMeters: 1150, nearestRailStation: 'Mysuru Junction (MYS - 117 km)', nearestAirport: 'Kannur (CNN - 90 km) / Mangaluru (IXE - 140 km)', fuelAvailable: true, medicalFacility: 'Kodagu Institute of Medical Sciences, Madikeri', majorHighways: ['NH 275 (Bengaluru–Mysuru–Mangaluru Highway)'] },
  { id: 'hampi', name: 'Hampi', district: 'Vijayanagara', state: 'Karnataka', region: 'South', lat: 15.3350, lng: 76.4600, altitudeMeters: 467, nearestRailStation: 'Hosapete Junction (HPT - 13 km)', nearestAirport: 'Jindal Vijaynagar Airport (VDY - 38 km) / Hubballi (HBX)', fuelAvailable: true, medicalFacility: '100-Bed Government Hospital, Hosapete', majorHighways: ['NH 50', 'NH 67'] },
  { id: 'gokarna', name: 'Gokarna', district: 'Uttara Kannada', state: 'Karnataka', region: 'South', lat: 14.5479, lng: 74.3188, altitudeMeters: 10, nearestRailStation: 'Gokarna Road (GOK - 10 km)', nearestAirport: 'Goa Dabolim Airport (GOI - 145 km)', fuelAvailable: true, medicalFacility: 'Primary Health Centre Gokarna & Kumta Taluk Hospital', majorHighways: ['NH 66'] },
  { id: 'rameswaram', name: 'Rameswaram & Dhanushkodi', district: 'Ramanathapuram', state: 'Tamil Nadu', region: 'South', lat: 9.2876, lng: 79.3129, altitudeMeters: 10, nearestRailStation: 'Rameswaram (RMM) / Mandapam', nearestAirport: 'Madurai Airport (IXM - 175 km)', fuelAvailable: true, medicalFacility: 'Government Hospital Rameswaram', majorHighways: ['NH 87 (Pamban Bridge to Dhanushkodi Last Road of India)'] },
  { id: 'kanyakumari', name: 'Kanyakumari', district: 'Kanyakumari', state: 'Tamil Nadu', region: 'South', lat: 8.0883, lng: 77.5385, altitudeMeters: 30, nearestRailStation: 'Kanniyakumari Railway Station (CAPE)', nearestAirport: 'Thiruvananthapuram Intl Airport (TRV - 90 km)', fuelAvailable: true, medicalFacility: 'Kanyakumari Govt Medical College Hospital, Asaripallam', majorHighways: ['NH 44 (Southern Terminus of Srinagar–Kanyakumari Highway)', 'NH 66'] },
  { id: 'bengaluru', name: 'Bengaluru', district: 'Bengaluru Urban', state: 'Karnataka', region: 'South', lat: 12.9716, lng: 77.5946, altitudeMeters: 920, nearestRailStation: 'KSR Bengaluru City Junction (SBC)', nearestAirport: 'Kempegowda International Airport (BLR)', fuelAvailable: true, medicalFacility: 'Victoria Hospital & Manipal Hospital Bengaluru', majorHighways: ['NH 44', 'NH 48', 'NH 75', 'NH 275'] },

  // NORTHEAST
  { id: 'tawang', name: 'Tawang & Bum La', district: 'Tawang', state: 'Arunachal Pradesh', region: 'Northeast', lat: 27.5861, lng: 91.8594, altitudeMeters: 3048, nearestRailStation: 'Rangapara North (RPAN) / Guwahati (GHY - 445 km)', nearestAirport: 'Tezpur (TEZ - 320 km) / Guwahati (GAU - 450 km)', fuelAvailable: true, medicalFacility: 'Khandro Drowa Sangmo District Hospital, Tawang', majorHighways: ['NH 13 (Trans-Arunachal Highway via Sela Tunnel / Sela Pass 13,700 ft)'] },
  { id: 'meghalaya', name: 'Cherrapunji (Sohra) & Dawki, Meghalaya', district: 'East Khasi Hills', state: 'Meghalaya', region: 'Northeast', lat: 25.2702, lng: 91.7323, altitudeMeters: 1484, nearestRailStation: 'Guwahati Railway Station (GHY - 150 km)', nearestAirport: 'Shillong (SHL) / Guwahati Intl Airport (GAU - 165 km)', fuelAvailable: true, medicalFacility: 'NEIGRIHMS Shillong & CHC Sohra', majorHighways: ['NH 6', 'NH 206 (Shillong–Dawki Road)'] },
  { id: 'assam', name: 'Kaziranga & Majuli, Assam', district: 'Golaghat & Majuli', state: 'Assam', region: 'Northeast', lat: 26.5775, lng: 93.1711, altitudeMeters: 85, nearestRailStation: 'Furkating Junction (FKG) / Jorhat (JTTN)', nearestAirport: 'Jorhat Airport (JRH) / Guwahati (GAU)', fuelAvailable: true, medicalFacility: 'Jorhat Medical College & Hospital', majorHighways: ['NH 715 (Old NH 37)'] },
  { id: 'nagaland', name: 'Kohima & Dzukou Valley, Nagaland', district: 'Kohima', state: 'Nagaland', region: 'Northeast', lat: 25.6751, lng: 94.1086, altitudeMeters: 1444, nearestRailStation: 'Dimapur Railway Station (DMV - 74 km)', nearestAirport: 'Dimapur Airport (DMU - 70 km)', fuelAvailable: true, medicalFacility: 'Naga Hospital Authority Kohima (NHAK)', majorHighways: ['NH 29', 'NH 2'] },
  { id: 'mizoram', name: 'Aizawl & Champhai, Mizoram', district: 'Aizawl', state: 'Mizoram', region: 'Northeast', lat: 23.7271, lng: 92.7176, altitudeMeters: 1132, nearestRailStation: 'Bairabi (BHRB) / Silchar (SCL - 172 km)', nearestAirport: 'Lengpui Airport, Aizawl (AJL)', fuelAvailable: true, medicalFacility: 'Civil Hospital Aizawl & ZMC Falkawn', majorHighways: ['NH 306', 'NH 6'] },
  { id: 'manipur', name: 'Imphal & Loktak Lake, Manipur', district: 'Imphal West & Bishnupur', state: 'Manipur', region: 'Northeast', lat: 24.8170, lng: 93.9368, altitudeMeters: 786, nearestRailStation: 'Khongsang / Dimapur (DMV)', nearestAirport: 'Bir Tikendrajit Intl Airport, Imphal (IMF)', fuelAvailable: true, medicalFacility: 'RIMS & JNIMS Hospital, Imphal', majorHighways: ['NH 2', 'NH 37'] },
  { id: 'tripura', name: 'Agartala & Unakoti, Tripura', district: 'West Tripura & Unakoti', state: 'Tripura', region: 'Northeast', lat: 23.8315, lng: 91.2868, altitudeMeters: 13, nearestRailStation: 'Agartala Railway Station (AGTL)', nearestAirport: 'Maharaja Bir Bikram Airport, Agartala (IXA)', fuelAvailable: true, medicalFacility: 'AGMC & GBP Hospital, Agartala', majorHighways: ['NH 8'] },

  // CENTRAL
  { id: 'pachmarhi', name: 'Pachmarhi, Satpura Range', district: 'Narmadapuram', state: 'Madhya Pradesh', region: 'Central', lat: 22.4675, lng: 78.4346, altitudeMeters: 1067, nearestRailStation: 'Pipariya Railway Station (PPI - 52 km)', nearestAirport: 'Raja Bhoj Airport, Bhopal (BHO - 210 km)', fuelAvailable: true, medicalFacility: 'Civil Hospital Pachmarhi & Military Hospital', majorHighways: ['MP SH 19', 'NH 46'] },
  { id: 'khajuraho', name: 'Khajuraho', district: 'Chhatarpur', state: 'Madhya Pradesh', region: 'Central', lat: 24.8318, lng: 79.9199, altitudeMeters: 282, nearestRailStation: 'Khajuraho Railway Station (KURJ)', nearestAirport: 'Khajuraho Airport (HJR)', fuelAvailable: true, medicalFacility: 'CHC Khajuraho & District Hospital Chhatarpur', majorHighways: ['NH 39 (Jhansi–Khajuraho 4-Lane Expressway)'] },
  { id: 'kanha-bandhavgarh', name: 'Kanha & Bandhavgarh Tiger Circuit', district: 'Mandla & Umaria', state: 'Madhya Pradesh', region: 'Central', lat: 22.3345, lng: 80.6115, altitudeMeters: 600, nearestRailStation: 'Jabalpur Junction (JBP) / Umaria (UMR)', nearestAirport: 'Jabalpur Airport (JLR - 160 km)', fuelAvailable: true, medicalFacility: 'Netaji Subhash Chandra Bose Medical College, Jabalpur', majorHighways: ['NH 30', 'NH 43'] },
  { id: 'bastar', name: 'Bastar (Chitrakote & Tirathgarh), Chhattisgarh', district: 'Bastar', state: 'Chhattisgarh', region: 'Central', lat: 19.0748, lng: 82.0086, altitudeMeters: 552, nearestRailStation: 'Jagdalpur Railway Station (JDB)', nearestAirport: 'Maa Danteshwari Airport, Jagdalpur (JGB) / Raipur (RPR)', fuelAvailable: true, medicalFacility: 'Late Baliram Kashyap Memorial Govt Medical College, Jagdalpur', majorHighways: ['NH 30 (Raipur–Jagdalpur Highway)'] },

  // NEPAL CROSS-BORDER OVERLAND HUBS
  { id: 'kathmandu-nepal', name: 'Kathmandu Valley (Kathmandu, Patan & Bhaktapur)', district: 'Bagmati Province', state: 'Nepal (Cross-Border)', region: 'North', lat: 27.7172, lng: 85.3240, altitudeMeters: 1400, nearestRailStation: 'Raxaul Junction (Bihar - 135 km) / Gorakhpur (UP)', nearestAirport: 'Tribhuvan International Airport, Kathmandu (KTM)', fuelAvailable: true, medicalFacility: 'Tribhuvan University Teaching Hospital & CIWEC Clinic Kathmandu', majorHighways: ['Tribhuvan Highway (H02)', 'Prithvi Highway (H04)', 'BP Koirala Sindhuli Highway (H06)'] },
  { id: 'pokhara-nepal', name: 'Pokhara & Phewa Lake (Annapurna Gateway)', district: 'Gandaki Province', state: 'Nepal (Cross-Border)', region: 'North', lat: 28.2096, lng: 83.9856, altitudeMeters: 822, nearestRailStation: 'Nautanwa / Gorakhpur Junction (via Sunauli Border - 185 km)', nearestAirport: 'Pokhara International Airport (PKR)', fuelAvailable: true, medicalFacility: 'Manipal Teaching Hospital & Western Regional Hospital, Pokhara', majorHighways: ['Siddhartha Highway (H10 from Sunauli)', 'Prithvi Highway (H04 from Kathmandu)'] },
  { id: 'muktinath-mustang-nepal', name: 'Muktinath & Lower Mustang (Jomsom & Kagbeni)', district: 'Mustang (Gandaki)', state: 'Nepal (Cross-Border)', region: 'North', lat: 28.8167, lng: 83.8667, altitudeMeters: 3800, nearestRailStation: 'Gorakhpur Junction (via Sunauli & Pokhara - 355 km)', nearestAirport: 'Jomsom Airport (JMO) / Pokhara (PKR)', fuelAvailable: true, medicalFacility: 'Mustang District Hospital, Jomsom', majorHighways: ['Beni–Jomsom–Korala Kali Gandaki Corridor (NH 48 Nepal)'] },
  { id: 'lumbini-chitwan-nepal', name: 'Lumbini & Chitwan National Park (Sauraha)', district: 'Lumbini & Bagmati', state: 'Nepal (Cross-Border)', region: 'North', lat: 27.4833, lng: 83.2767, altitudeMeters: 150, nearestRailStation: 'Nautanwa (Sunauli Border - 25 km) / Raxaul (Birgunj Border)', nearestAirport: 'Gautam Buddha International Airport, Bhairahawa (BWA) / Bharatpur (BHR)', fuelAvailable: true, medicalFacility: 'Universal College of Medical Sciences Bhairahawa & CMC Bharatpur', majorHighways: ['Mahendra East–West Highway (H01)', 'Narayangadh–Mugling Highway'] },
  { id: 'ilam-eastern-nepal', name: 'Ilam Tea Gardens & Koshi Corridor (via Kakarbhitta)', district: 'Koshi Province', state: 'Nepal (Cross-Border)', region: 'East', lat: 26.9094, lng: 87.9282, altitudeMeters: 1208, nearestRailStation: 'New Jalpaiguri (NJP) / Naxalbari (Panitanki Border - 32 km)', nearestAirport: 'Bhadrapur (BDP) / Bagdogra (IXB - 38 km)', fuelAvailable: true, medicalFacility: 'Ilam District Hospital & B&C Medical College Birtamod', majorHighways: ['Mahendra East–West Highway (H01 from Kakarbhitta)', 'Mechi Highway (H07)'] }
];

export const DESTINATION_ENCYCLOPEDIA: EncyclopediaDestination[] = [
  {
    id: 'ladakh-enc',
    name: 'Ladakh (Leh, Nubra, Pangong, Hanle & Tso Moriri)',
    state: 'Ladakh (Union Territory)',
    region: 'North',
    isAdventureHub: true,
    altitudeMeters: 3500,
    lat: 34.1526,
    lng: 77.5771,
    photo: BUNDLED_PHOTOS.heroLadakh,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'India’s crown jewel of high-altitude overland expeditions. Spanning the Karakoram, Ladakh, and Zanskar mountain ranges between 10,500 ft and 19,024 ft (Umling La), Ladakh offers surreal cold-desert landscapes, ancient Tibetan Buddhist monasteries, and the world’s highest motorable passes maintained by BRO Project Himank and Vijayak.',
    bestSeason: 'Mid-May to mid-October for overland road entry (Manali–Leh and Srinagar–Leh). Winter flights operate year-round.',
    howToReach: 'By Road via NH 1 (Srinagar–Kargil–Leh, 434 km) or NH 3 (Manali–Atal Tunnel–Sarchu–Leh, 428 km). Direct year-round flights connect Delhi, Mumbai, Chandigarh, and Jammu to Leh (IXL).',
    roadRoutes: ['NH 1: Srinagar → Sonamarg → Zoji La → Kargil → Lamayuru → Leh (434 km)', 'NH 3: Manali → Atal Tunnel → Jispa → Baralacha La → Sarchu → Tanglang La → Leh (428 km)', 'NPD Road: Manali → Shinku La → Padum → Wanla → Lamayuru → Leh (445 km)'],
    transportation: {
      nearestAirport: 'Kushok Bakula Rimpochee Airport, Leh (IXL)',
      nearestRailway: 'Jammu Tawi (JAT - 700 km) or Chandigarh Junction (CDG - 740 km)',
      busConnectivity: 'HRTC and JKSRTC seasonal buses from Delhi ISBT, Manali, and Srinagar to Leh during summer.'
    },
    placesToCover: ['Leh Palace & Shanti Stupa', 'Khardung La (17,582 ft) & Nubra Valley (Diskit, Hunder, Turtuk)', 'Pangong Tso (14,270 ft) via Chang La', 'Hanle Dark Sky Reserve & Umling La (19,024 ft)', 'Tso Moriri (Korzok) & Puga Geothermal Valley', 'Lamayuru Moonland & Sangam Confluence'],
    accommodation: 'Homestays, boutique Ladakhi hotels in Leh/Hunder, and eco-camps at Jispa, Sarchu, Pangong, and Hanle (₹1,200 – ₹6,500/night).',
    foodSpecialties: 'Thukpa, Skyu, Chhurpi soup, Momos, Butter Tea (Gur-Gur Chai), and Apricot jam.',
    localTransport: 'Leh Taxi Union SUVs, rented Royal Enfield motorcycles in Leh (note: outside-registered private vehicles are allowed everywhere, while non-Leh rental bikes face local union restrictions beyond Leh town).',
    estimatedDailyExpenseInr: '₹2,800 – ₹5,500 per person/day (including fuel, homestay, and permits)',
    safetyAndTips: [
      'Mandatory 48-hour acclimatization in Leh (11,500 ft) if flying in, or gradual ascent via Srinagar (NH 1) before sleeping above 13,500 ft.',
      'Tank up at Tandi (Manali side) or Karu (Leh side) and carry 5–10L extra fuel for the Hanle–Tso Moriri internal circuit.',
      'Only Postpaid BSNL, Airtel, and Jio connections work inside Ladakh UT; prepaid SIMs from outside J&K/Ladakh do not receive signal.'
    ],
    permitsRequired: 'Ladakh Environment Development Fee / Inner Line Permit (ILP) for Indian nationals visiting Nubra, Turtuk, Pangong, Hanle, and Tso Moriri via official Leh District portal (lahdclehpermit.in).',
    source: {
      sourceName: 'UT Administration of Ladakh & District Leh Official Portal',
      sourceUrl: 'https://leh.nic.in/',
      lastVerified: '2026-03-16'
    }
  },
  {
    id: 'kashmir-gurez-enc',
    name: 'Kashmir & Gurez Valley (Srinagar, Sonamarg, Pahalgam, Dawar)',
    state: 'Jammu & Kashmir (Union Territory)',
    region: 'North',
    isHiddenGem: true,
    altitudeMeters: 1585,
    lat: 34.0837,
    lng: 74.7973,
    photo: BUNDLED_PHOTOS.heroLadakh,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'From the houseboats of Dal Lake and alpine meadows of Sonamarg to the log-cabin villages of Gurez Valley along the Kishanganga River beneath Habba Khatoon peak, Kashmir offers some of the finest mountain touring tarmac and pristine alpine valleys in the Himalaya.',
    bestSeason: 'April to November for road trips and Gurez Valley (Razdan Pass closes in peak winter snow); December to February for Gulmarg winter snow.',
    howToReach: 'NH 44 from Jammu via Chenani-Nashri and Banihal Qazigund Tunnels offers all-weather 4-lane connectivity to Srinagar (250 km, 5–6 hrs).',
    roadRoutes: ['NH 44: Jammu → Udhampur → Ramban → Banihal Tunnel → Srinagar (250 km)', 'Srinagar → Bandipora → Razdan Pass (11,672 ft) → Dawar, Gurez Valley (125 km)'],
    transportation: {
      nearestAirport: 'Sheikh ul-Alam International Airport, Srinagar (SXR)',
      nearestRailway: 'Srinagar (SINA) on USBRL Kashmir Rail Link & Jammu Tawi (JAT)',
      busConnectivity: 'JKSRTC deluxe and standard buses from Jammu and Delhi.'
    },
    placesToCover: ['Dal Lake & Mughal Gardens, Srinagar', 'Dawar & Habba Khatoon Peak (Gurez Valley)', 'Tulail Valley (Chakwali)', 'Sonamarg & Thajiwas Glacier', 'Gulmarg Gondola & Betaab Valley (Pahalgam)', 'Sinthan Top (12,500 ft)'],
    accommodation: 'Heritage Dal Lake houseboats, JKTDC tourist bungalows in Dawar (Gurez), and alpine resorts in Pahalgam/Sonamarg.',
    foodSpecialties: 'Kashmiri Wazwan, Rogan Josh, Gushtaba, Nadru Yakhni, Noon Chai, and Saffron Kahwa with Sheermal.',
    localTransport: 'JKSRTC buses, shared Sumo taxis from Bandipora to Gurez, and private touring vehicles.',
    estimatedDailyExpenseInr: '₹2,500 – ₹5,000 per day',
    safetyAndTips: [
      'Carry original Aadhaar/Passport for routine army checkposts at Tragbal and Razdan Pass en route to Gurez.',
      'Fill fuel to capacity in Bandipora before climbing Razdan Pass into Gurez.',
      'Postpaid mobile SIM cards are required across Jammu & Kashmir UT.'
    ],
    permitsRequired: 'Valid Government Photo ID registered at army checkposts for Gurez & Tulail (Online Gurez registration via Bandipora District portal recommended).',
    source: {
      sourceName: 'Jammu & Kashmir Tourism Department & Bandipora District Administration',
      sourceUrl: 'https://tourism.jk.gov.in/',
      lastVerified: '2026-03-14'
    }
  },
  {
    id: 'zanskar-enc',
    name: 'Zanskar Valley (Padum, Phugtal, Shinku La & Pensi La)',
    state: 'Ladakh (Union Territory)',
    region: 'North',
    isHiddenGem: true,
    isAdventureHub: true,
    altitudeMeters: 3657,
    lat: 33.4665,
    lng: 76.8768,
    photo: BUNDLED_PHOTOS.suvZanskar,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Once accessible only via Kargil on a two-day gravel track, Zanskar now sits at the heart of the newly connected Nimmu–Padum–Darcha (NPD) trans-Himalayan corridor, featuring the colossal Drang-Drung Glacier, Gonbo Rangjon monolith, and cliffside Phugtal Monastery.',
    bestSeason: 'June to mid-October',
    howToReach: 'From Kargil via NH 301 across Pensi La (230 km), or from Manali/Jispa via Shinku La (16,580 ft) past Gonbo Rangjon to Padum (140 km from Jispa).',
    roadRoutes: ['Kargil → Sankoo → Parkachik → Rangdum → Pensi La (14,436 ft) → Padum (230 km)', 'Darcha → Shinku La (16,580 ft) → Gonbo Rangjon → Purney → Padum (108 km)', 'Padum → Zangla → Lingshed → Sengge La → Wanla → Lamayuru (215 km)'],
    transportation: {
      nearestAirport: 'Kushok Bakula Rimpochee Airport, Leh (IXL)',
      nearestRailway: 'Jammu Tawi (JAT) / Chandigarh (CDG)',
      busConnectivity: 'Seasonal JKSRTC bus between Kargil and Padum.'
    },
    placesToCover: ['Drang-Drung Glacier Viewpoint (Pensi La)', 'Gonbo Rangjon Sacred Mountain', 'Phugtal Monastery (2.5 hr trek from Purney)', 'Karsha & Stongdey Monasteries', 'Zangla Palace & Nun-Kun Massif views'],
    accommodation: 'Family homestays in Padum, Purney, and Rangdum; camping near Gonbo Rangjon.',
    foodSpecialties: 'Barley Tsampa, Ladakhi Thukpa, butter tea, and dal-rice at Padum dhabas.',
    localTransport: 'High-clearance 4x4 SUVs or adventure motorcycles; local Kargil/Padum taxi union vehicles.',
    estimatedDailyExpenseInr: '₹2,400 – ₹4,200 per day',
    safetyAndTips: [
      'Cross glacial water streams (nullahs) between Purney and Shinku La before 11:00 AM when snowmelt volume is low.',
      'Fuel station operates in Padum (IndianOil), but always carry 5–10L reserve when traversing the Wanla–Sengge La or Shinku La routes.'
    ],
    permitsRequired: 'Routine police registration at Rangdum, Purney, and Padum checkposts with Government Photo ID.',
    source: {
      sourceName: 'Kargil District Administration & BRO Project Yojak',
      sourceUrl: 'https://kargil.nic.in/',
      lastVerified: '2026-03-15'
    }
  },
  {
    id: 'spiti-kinnaur-enc',
    name: 'Spiti & Kinnaur Circuit (Shimla, Kalpa, Tabo, Kaza, Chandratal)',
    state: 'Himachal Pradesh',
    region: 'North',
    isAdventureHub: true,
    altitudeMeters: 3800,
    lat: 32.2276,
    lng: 78.0719,
    photo: BUNDLED_PHOTOS.motorcycleSpiti,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'The famous Hindustan–Tibet Highway (NH 5) and Spiti Loop (NH 505) take travellers through the rock-cut cliff tunnels of Kinnaur, apple orchards of Kalpa and Sangla, 1,000-year-old Tabo Monastery, and the high-altitude villages of Kibber, Komic, and Hikkim before crossing Kunzum La (15,060 ft) to Manali.',
    bestSeason: 'Late May to mid-October for the full Shimla–Kaza–Manali circuit (Kunzum La open). Shimla to Kaza via Kinnaur stays open almost year-round except during heavy winter snowfalls.',
    howToReach: 'Start from Shimla/Narkanda via Rampur, Reckong Peo, Pooh, and Nako into Kaza (420 km from Shimla) for proper gradual acclimatization, then exit via Kunzum La and Atal Tunnel to Manali (185 km).',
    roadRoutes: ['NH 5 + NH 505: Shimla → Narkanda → Kalpa → Nako → Tabo → Kaza (420 km)', 'NH 505: Kaza → Losar → Kunzum La (15,060 ft) → Batal → Gramphu → Atal Tunnel → Manali (185 km)'],
    transportation: {
      nearestAirport: 'Chandigarh Airport (IXC) or Shimla Airport (SLV)',
      nearestRailway: 'Kalka Railway Station (KLK) / Chandigarh Junction (CDG)',
      busConnectivity: 'HRTC daily buses run on the Shimla–Reckong Peo–Kaza and seasonal Manali–Kaza routes.'
    },
    placesToCover: ['Chitkul (Last Village on Indo-Tibet Border Road) & Kalpa Kinnaur Kailash View', 'Nako Lake & Gue Monastery', 'Tabo Monastery (996 AD) & Dhankar Gompa', 'Key Monastery, Kibber & Chicham Bridge', 'Hikkim (World’s Highest Post Office), Komic & Langza Buddha Statue', 'Chandratal Lake (14,100 ft)'],
    accommodation: 'HPTDC Hotels in Kalpa/Kaza, traditional mud-walled Spitian homestays in Langza/Komic, and seasonal camps near Chandratal (Jamaica Camp site).',
    foodSpecialties: 'Siddu, Thukpa, Sea Buckthorn tea, Tibetan Thenthuk, and Kinnauri apples/almonds.',
    localTransport: 'HRTC mountain buses, private adventure motorcycles, high-clearance SUVs.',
    estimatedDailyExpenseInr: '₹2,200 – ₹4,500 per day',
    safetyAndTips: [
      'Always enter Spiti via Shimla–Kinnaur (2 days gradual ascent) rather than rushing directly from Manali to Kaza/Chandratal in 1 day.',
      'IndianOil in Kaza is the highest reliable fuel pump; top up at Reckong Peo, Spillow, Kaza, and Tandi.'
    ],
    permitsRequired: 'No Inner Line Permit required for Indian citizens (carry Aadhaar/Voter ID for Sumdo ITBP registration). Foreign nationals require a Protected Area Permit (PAP) from Reckong Peo or Shimla.',
    source: {
      sourceName: 'Lahaul & Spiti District Administration, Himachal Pradesh',
      sourceUrl: 'https://hplahaulspiti.nic.in/',
      lastVerified: '2026-03-14'
    }
  },
  {
    id: 'tawang-arunachal-enc',
    name: 'Tawang, Sela Pass & Bum La Corridor',
    state: 'Arunachal Pradesh',
    region: 'Northeast',
    isAdventureHub: true,
    altitudeMeters: 3048,
    lat: 27.5861,
    lng: 91.8594,
    photo: BUNDLED_PHOTOS.northeastTawang,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Rising from the Brahmaputra plains of Assam into the Eastern Himalayas, the Guwahati–Bomdila–Dirang–Tawang expedition climbs past misty pine forests, frozen alpine lakes at Sela Pass (13,700 ft) and the newly commissioned all-weather Sela Tunnel to India’s largest Buddhist monastery in Tawang.',
    bestSeason: 'October to May (October–November for crystal clear views; March–April for rhododendron blooms). Avoid July–August peak monsoon landslides.',
    howToReach: 'From Guwahati or Tezpur via Bhalukpong or Kalaktang–Shergaon into Dirang, crossing Sela Pass / Sela Tunnel and Jaswant Garh to Tawang (445 km from Guwahati).',
    roadRoutes: ['Guwahati → Tezpur → Bhalukpong → Bomdila → Dirang → Sela Pass/Tunnel → Tawang (445 km)', 'Guwahati → Udalguri → Bhairabkunda → Kalaktang → Shergaon → Rupa → Dirang → Tawang (435 km)'],
    transportation: {
      nearestAirport: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati (GAU) / Tezpur (TEZ)',
      nearestRailway: 'Guwahati (GHY) or Rangapara North (RPAN)',
      busConnectivity: 'APSTS buses and shared Sumo services from Guwahati and Tezpur to Tawang.'
    },
    placesToCover: ['Tawang Monastery (Galden Namgey Lhatse)', 'Sela Pass (13,700 ft) & Sela Lake', 'Bum La Pass (15,200 ft Indo-China border) & Sangetsar (Madhuri) Lake', 'Jaswant Garh War Memorial & Nuranang (Jang) Falls', 'Sangti Valley & Dirang Dzong', 'Chumi Gyatse (108 Holy Waterfalls, Tsechu)'],
    accommodation: 'Monpa homestays in Dirang/Sangti Valley, circuit houses, and boutique hotels in Tawang.',
    foodSpecialties: 'Zan (millet porridge with yak cheese), Gyapa Khazi, Monpa Thukpa, and local kiwi wine.',
    localTransport: 'Touring motorcycles, SUVs, and local Tawang union taxis (required for Bum La Pass visit in winter snow).',
    estimatedDailyExpenseInr: '₹2,500 – ₹4,800 per day',
    safetyAndTips: [
      'Spend at least one night at Dirang (4,900 ft) before climbing to Sela Pass (13,700 ft) and Tawang (10,000 ft).',
      'Dense afternoon fog blankets Bomdila and Sela Pass after 2:30 PM; always start mountain stages by 6:30 AM.'
    ],
    permitsRequired: 'Mandatory Arunachal Pradesh e-ILP (Inner Line Permit) via arunachalilp.com plus local DC/Brigade permit in Tawang for Bum La Pass.',
    source: {
      sourceName: 'Arunachal Pradesh Tourism & e-ILP Official Portal',
      sourceUrl: 'https://eilp.arunachal.gov.in/',
      lastVerified: '2026-03-15'
    }
  },
  {
    id: 'rajasthan-jaisalmer-enc',
    name: 'Rajasthan Desert Circuit (Jodhpur, Jaisalmer, Longewala & Tanot)',
    state: 'Rajasthan',
    region: 'West',
    isAdventureHub: true,
    altitudeMeters: 225,
    lat: 26.9157,
    lng: 70.9083,
    photo: BUNDLED_PHOTOS.desertJaisalmer,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Billiard-table-smooth Bharatmala border highways slice through the golden Thar Desert dunes connecting the Blue City of Jodhpur and the living sandstone citadel of Jaisalmer with historic 1971 battlegrounds at Longewala, Tanot Mata, and the sweeping desert ridges towards Munabao.',
    bestSeason: 'October to early March (daytime 22–28°C, crisp desert nights 7–12°C). Avoid May–June extreme 48°C heat.',
    howToReach: 'Connected via NH 11, NH 62, and NH 68 from Jaipur, Delhi, and Ahmedabad.',
    roadRoutes: ['Jodhpur → Pokhran → Jaisalmer → Ramgarh → Tanot → Longewala → Sam Sand Dunes (510 km loop)', 'Delhi → Jaipur → Ajmer → Jodhpur → Jaisalmer (850 km)'],
    transportation: {
      nearestAirport: 'Jodhpur Airport (JDH) & Jaisalmer Civil Enclave (JSA)',
      nearestRailway: 'Jaisalmer (JSM) & Jodhpur Junction (JU)',
      busConnectivity: 'RSRTC Volvo and sleeper buses from Jaipur, Delhi, and Ahmedabad.'
    },
    placesToCover: ['Mehrangarh Fort & Jaswant Thada (Jodhpur)', 'Jaisalmer Living Golden Fort & Patwon Ki Haveli', 'Sam & Khuri Sand Dunes', 'Longewala 1971 War Memorial & Tanot Mata Temple', 'Bharatmala Tanot–Longewala Desert Highway & Kuldhara Abandoned Village'],
    accommodation: 'Heritage havelis inside Jaisalmer/Jodhpur, RTDC hotels, and desert camps at Sam and Khuri.',
    foodSpecialties: 'Dal Baati Churma, Ker Sangri, Laal Maas, Pyaz Kachori, and Bajra Roti with Lehsun Chutney.',
    localTransport: 'Any touring motorcycle or car/SUV performs brilliantly on the smooth tarmac highways; 4x4 required only for off-tarmac dune trails.',
    estimatedDailyExpenseInr: '₹2,200 – ₹5,000 per day',
    safetyAndTips: [
      'Watch for sudden stray cattle, camels, and sand driftsblown across the Longewala–Sam road during windy afternoons.',
      'Fuel up in Jaisalmer town before heading out on the 260 km Tanot–Longewala–Sam border loop.'
    ],
    permitsRequired: 'No special permit required for Indian tourists on the main Tanot–Longewala circuit (carry original Government Photo ID for BSF checkposts; border entry beyond Tanot pillar requires BSF pass).',
    source: {
      sourceName: 'Rajasthan Tourism Department (RTDC) Official Portal',
      sourceUrl: 'https://www.tourism.rajasthan.gov.in/',
      lastVerified: '2026-03-12'
    }
  },
  {
    id: 'rann-of-kutch-enc',
    name: 'Rann of Kutch & Dholavira (Road to Heaven)',
    state: 'Gujarat',
    region: 'West',
    isHiddenGem: true,
    altitudeMeters: 15,
    lat: 23.8167,
    lng: 69.5167,
    photo: BUNDLED_PHOTOS.desertJaisalmer,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Home to the surreal 30-kilometre causeway cutting straight across the shimmering white salt flats between Khavda and Dholavira—popularly known as the "Road to Heaven"—alongside the 4,500-year-old UNESCO Harappan metropolis of Dholavira and Kalo Dungar.',
    bestSeason: 'November to February (when the salt flats dry into a gleaming white crust).',
    howToReach: 'Reach Bhuj via Ahmedabad (NH 47 / NH 27, 335 km), then ride north via Khavda across the white Rann causeway to Dholavira (135 km).',
    roadRoutes: ['Bhuj → Bhirandiyara → Dhordo (White Rann) → Kalo Dungar → Khavda → Road to Heaven → Dholavira → Rapar (310 km)'],
    transportation: {
      nearestAirport: 'Bhuj Airport (BHJ) / Ahmedabad (AMD)',
      nearestRailway: 'Bhuj Railway Station (BHUJ)',
      busConnectivity: 'GSRTC buses connect Ahmedabad, Rajkot, and Bhuj.'
    },
    placesToCover: ['Dhordo White Rann Salt Flats', 'Khavda–Dholavira "Road to Heaven" Causeway', 'Dholavira UNESCO Harappan Archaeological Site & Fossil Park', 'Kalo Dungar (Black Hill Highest Point in Kutch)', 'Nirona Craft Village (Rogan Art) & Mandvi Beach'],
    accommodation: 'Kutchi Bhunga mud cottages in Hodka/Dhordo, Tourism Corporation Toran Resort at Dholavira, and hotels in Bhuj.',
    foodSpecialties: 'Kutchi Dabeli, Bajra Rotla with Gud and White Butter, Kathiyawadi Sev Tameta, and Chaas.',
    localTransport: 'Personal motorcycle or car is essential for exploring the Khavda–Dholavira loop.',
    estimatedDailyExpenseInr: '₹2,300 – ₹4,800 per day',
    safetyAndTips: [
      'Never drive your vehicle off the tarred road onto the wet salt crust of the Rann—vehicles sink into deep sub-surface brine clay.',
      'Fill fuel at Bhuj and top up at Khavda or Rapar.'
    ],
    permitsRequired: 'White Rann Permit required for Dhordo salt flat entry (obtainable online at rannpermit.gujarat.gov.in or at the Bhirandiyara checkpoint).',
    source: {
      sourceName: 'Gujarat Tourism & Kutch District Administration',
      sourceUrl: 'https://www.gujarattourism.com/',
      lastVerified: '2026-03-14'
    }
  },
  {
    id: 'konkan-goa-gokarna-enc',
    name: 'Konkan Coast, Goa & Gokarna Coastal Odyssey',
    state: 'Maharashtra, Goa & Karnataka',
    region: 'West',
    altitudeMeters: 15,
    lat: 16.9902,
    lng: 73.3120,
    photo: BUNDLED_PHOTOS.coastalKonkan,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Riding the Maharashtra State Highway 4 (Sagari Mahamarg) and NH 66 along the Arabian Sea from Alibaug through Harihareshwar, Ganpatipule, Tarkarli, Goa, and down to the cliffside beaches of Gokarna and Maravanthe is India’s quintessential coastal touring experience.',
    bestSeason: 'October to February for sunny beach weather; late June to September for lush emerald monsoon greenery along the Western Ghats.',
    howToReach: 'Start from Mumbai/Panvel down NH 66 or the coastal ferry route via Mandwa, Dighi, Dabhol, and Jaigad.',
    roadRoutes: ['Coastal MSH 4 + NH 66: Mumbai → Alibaug → Murud → Harihareshwar → Guhagar → Ganpatipule → Ratnagiri → Tarkarli → Goa → Karwar → Gokarna (720 km)'],
    transportation: {
      nearestAirport: 'Mumbai (BOM), Goa Mopa (GOX), Goa Dabolim (GOI), Mangaluru (IXE)',
      nearestRailway: 'Konkan Railway stations at Ratnagiri (RN), Kudal, Madgaon (MAO), and Gokarna Road (GOK)',
      busConnectivity: 'MSRTC, Kadamba (KTCL), and KSRTC buses along NH 66.'
    },
    placesToCover: ['Murud-Janjira Sea Fort', 'Ganpatipule Temple & Aare-Ware Coastal Cliff Road', 'Vijaydurg & Sindhudurg Sea Forts', 'Tarkarli Backwaters & Vengurla', 'Old Goa Churches, Fontainhas & Cabo de Rama', 'Om Beach, Kudle Beach & Yana Caves (Gokarna)'],
    accommodation: 'MTDC beach resorts, Konkani coastal homestays, heritage Portuguese villas in Goa, and cliffside cafes in Gokarna.',
    foodSpecialties: 'Malvani Fish Thali, Solkadhi, Bombil Fry, Goan Fish Curry Rice, Bebinca, and Alphonso mangoes (in spring).',
    localTransport: 'Motorcycles and cars using Ro-Ro car/bike ferries across Konkan river estuaries (Agardanda–Dighi, Dabhol–Dhopave).',
    estimatedDailyExpenseInr: '₹2,000 – ₹4,500 per day',
    safetyAndTips: [
      'Check car/motorcycle Ro-Ro jetty timings (Dighi, Dabhol, Tavsal) as last boats typically depart by 5:30 PM.',
      'Ongoing NH 66 concrete expansion sections between Mangaon and Chiplun require extra caution after dark.'
    ],
    permitsRequired: 'None (Standard vehicle documents including valid PUC required at Maharashtra–Goa–Karnataka state border checkposts).',
    source: {
      sourceName: 'Maharashtra Tourism (MTDC) & Goa Tourism Official Portals',
      sourceUrl: 'https://www.mtdc.co/',
      lastVerified: '2026-03-14'
    }
  },
  {
    id: 'kerala-nilgiris-enc',
    name: 'Western Ghats Tea & Spice Circuit (Ooty, Wayanad, Munnar & Kodaikanal)',
    state: 'Kerala & Tamil Nadu',
    region: 'South',
    altitudeMeters: 1850,
    lat: 10.0889,
    lng: 77.0595,
    photo: BUNDLED_PHOTOS.coastalKonkan,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Winding through 36 hairpin bends of the Nilgiri hills into Ooty, across the wildlife forests of Wayanad and Bandipur, and up to the rolling emerald tea estates of Munnar and Kodaikanal, this southern mountain loop offers pristine tarmac, misty shola forests, and year-round rideability.',
    bestSeason: 'September to March (post-monsoon waterfalls and crisp 10–22°C hill weather).',
    howToReach: 'Accessible from Bengaluru (275 km to Ooty via Mysuru) or Kochi (130 km to Munnar via NH 85).',
    roadRoutes: ['Bengaluru → Mysuru → Bandipur → Masinagudi (36 Hairpins) → Ooty → Coonoor → Munnar → Kodaikanal (760 km)'],
    transportation: {
      nearestAirport: 'Coimbatore (CJB), Cochin (COK), Madurai (IXM), and Calicut (CCJ)',
      nearestRailway: 'Coimbatore Junction (CBE), Ernakulam (ERS), and Nilgiri Mountain Railway (Mettupalayam–Ooty)',
      busConnectivity: 'KSRTC (Kerala), TNSTC, and Karnataka SRTC hill buses.'
    },
    placesToCover: ['Nilgiri Mountain Railway, Doddabetta Peak & Avalanche Lake (Ooty)', 'Chembra Peak & Banasura Sagar Dam (Wayanad)', 'Top Station, Kolukkumalai Tea Estate & Gap Road (Munnar)', 'Coaker’s Walk, Pillar Rocks & Mannavanur Lake (Kodaikanal)'],
    accommodation: 'Colonial tea-planter bungalows, KTDC & TTDC resorts, and spice plantation homestays.',
    foodSpecialties: 'Kerala Appam with Stew, Malabar Parotta, Karimeen Pollichathu, Sadya, and Nilgiri handmade chocolates & Varkey.',
    localTransport: 'Touring motorcycles and cars (Note: 4x4 Jeep mandatory for the rugged private trail up to Kolukkumalai Sunrise Point).',
    estimatedDailyExpenseInr: '₹2,200 – ₹4,800 per day',
    safetyAndTips: [
      'Bandipur and Mudumalai Tiger Reserve forest highways enforce a strict night traffic ban from 9:00 PM to 6:00 AM.',
      'Only uphill traffic is permitted on the steep 36-hairpin Kalhatti (Masinagudi) ghat road to Ooty for non-local vehicles; descend via Gudalur or Coonoor.'
    ],
    permitsRequired: 'Mandatory Tamil Nadu e-Pass registration (epass.tnega.org) for vehicles entering Ooty (Nilgiris) and Kodaikanal.',
    source: {
      sourceName: 'Kerala Tourism & Tamil Nadu Tourism Official Portals',
      sourceUrl: 'https://www.keralatourism.org/',
      lastVerified: '2026-03-15'
    }
  },
  {
    id: 'bankura-purulia-bengal-enc',
    name: 'Rarh Bengal Circuit (Bankura, Bishnupur, Mukutmanipur & Purulia Ayodhya Hills)',
    state: 'West Bengal',
    region: 'East',
    isHiddenGem: true,
    altitudeMeters: 240,
    lat: 23.2324,
    lng: 87.0715,
    photo: BUNDLED_PHOTOS.northeastTawang,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'The red-laterite terrain of Rarh Bengal blends 17th-century Malla dynasty terracotta temples in Bishnupur, the 11-kilometre earthen dam reservoir of Mukutmanipur, Susunia Hill, and the forest switchbacks of Ayodhya Hills, Bamni Falls, and Marble Lake in Purulia.',
    bestSeason: 'October to March (especially late February–March when fiery orange Palash blossoms blanket Bankura and Purulia).',
    howToReach: 'Reach Bankura/Bishnupur from Kolkata via NH 19 (Durgapur Expressway) and Arambagh/Durgapur (175–210 km, 4 hrs), or connect west directly to NH 19 at Durgapur/Asansol for cross-India expeditions to Ladakh or Northeast.',
    roadRoutes: ['Kolkata → Dankuni → Arambagh → Bishnupur → Bankura → Mukutmanipur → Jhilimili → Ayodhya Hills (Purulia) (360 km)', 'Bankura → Durgapur (NH 19) → Varanasi → Agra → Delhi → Manali → Leh (Trans-India Corridor)'],
    transportation: {
      nearestAirport: 'Kazi Nazrul Islam Airport, Andal-Durgapur (RDP - 55 km) & Kolkata (CCU - 175 km)',
      nearestRailway: 'Bankura Junction (BQA), Bishnupur (VSU), and Purulia Junction (PRR)',
      busConnectivity: 'SBSTC and WBTC regular AC and Express buses from Kolkata Esplanade/Karunamoyee.'
    },
    placesToCover: ['Rasmancha, Jor Bangla & Madanmohan Terracotta Temples (Bishnupur)', 'Panchmura Terracotta Craft Village & Baluchari Silk Weavers', 'Mukutmanipur Kangsabati Reservoir & Musafirana Viewpoint', 'Susunia Hill & Biharinath Hill (Bankura)', 'Ayodhya Hills, Upper & Lower PPSP Dam, Marble Lake & Chhau Mask Village Charida (Purulia)'],
    accommodation: 'WBTDCL Tourist Lodges in Bishnupur, Mukutmanipur, and Purulia, plus forest resorts in Jhilimili and Ayodhya Hills.',
    foodSpecialties: 'Bishnupur Posto Bora (poppy-seed fritters), Mecha Sandesh, Motichur Ladoo, and traditional Bengali Thali.',
    localTransport: 'Ideal for motorcycles, cars, and weekend road trips from across Eastern India.',
    estimatedDailyExpenseInr: '₹1,500 – ₹3,200 per day',
    safetyAndTips: [
      'Avoid driving through deep elephant corridor forest roads in Jhilimili/Simlipal border and Dalma range late at night.',
      'Smooth 2-lane state highways with plentiful IndianOil/BPCL fuel stations at Bankura, Khatra, and Baghmundi.'
    ],
    permitsRequired: 'None.',
    source: {
      sourceName: 'Bankura District Official Portal & West Bengal Tourism (WBTDCL)',
      sourceUrl: 'https://bankura.gov.in/',
      lastVerified: '2026-03-16'
    }
  },
  {
    id: 'meghalaya-cherrapunji-dawki-enc',
    name: 'Meghalaya Abode of Clouds (Shillong, Cherrapunji, Mawlynnong & Dawki)',
    state: 'Meghalaya',
    region: 'Northeast',
    isHiddenGem: true,
    altitudeMeters: 1484,
    lat: 25.2702,
    lng: 91.7323,
    photo: BUNDLED_PHOTOS.northeastTawang,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Sweeping plateau highways lead to dramatic limestone canyons, Nohkalikai and Wei Sawdong waterfalls, ancient Ficus elastica Living Root Bridges in Nongriat, and the crystal-clear emerald waters of the Umngot River at Dawki/Shnongpdeng.',
    bestSeason: 'October to April for crystal-clear river waters at Dawki and caving; June to September to witness thundering waterfalls in Sohra.',
    howToReach: '100 km 4-lane highway climb from Guwahati (NH 6) to Shillong (2.5–3 hrs), followed by scenic state highways to Sohra (54 km) and Dawki (82 km).',
    roadRoutes: ['Guwahati → Umiam Lake → Shillong → Laitlum Canyons → Cherrapunji (Sohra) → Mawlynnong → Dawki → Jowai (Krang Suri) → Shillong (390 km loop)'],
    transportation: {
      nearestAirport: 'Guwahati International Airport (GAU - 115 km to Shillong) & Shillong Airport (SHL)',
      nearestRailway: 'Guwahati Railway Station (GHY - 100 km)',
      busConnectivity: 'MTC and ASTC buses and shared taxis from Guwahati Paltan Bazaar/Khanapara.'
    },
    placesToCover: ['Double-Decker Living Root Bridge (Nongriat 3,500-step trek)', 'Nohkalikai Falls, Seven Sisters Falls & Arwah Caves (Sohra)', 'Shnongpdeng & Dawki Umngot Crystal River', 'Mawlynnong Village & Laitlum Grand Canyon', 'Krang Suri Falls & Mawphanlur'],
    accommodation: 'Khasi cottages in Sohra, riverside camps at Shnongpdeng (Dawki), and heritage guesthouses in Shillong.',
    foodSpecialties: 'Jadoh (Khasi red rice dish), Dohkhlieh, Tungrymbai, and Sohra orange honey.',
    localTransport: 'Excellent blacktop touring highways suitable for all motorcycles and cars.',
    estimatedDailyExpenseInr: '₹2,200 – ₹4,500 per day',
    safetyAndTips: [
      'Dense cloud cover reduces visibility to under 15 meters on the Shillong–Sohra ridge road in the evening; use yellow fog lights.',
      'Umngot River at Dawki is crystal clear only from November to March/April; during monsoon it turns muddy brown.'
    ],
    permitsRequired: 'Meghalaya Tourism App / Tourist Entry registration encouraged; no restricted ILP delay for domestic tourists.',
    source: {
      sourceName: 'Meghalaya Tourism Department Official Portal',
      sourceUrl: 'https://www.meghalayatourism.in/',
      lastVerified: '2026-03-14'
    }
  },
  {
    id: 'madhya-pradesh-satpura-enc',
    name: 'Heart of India Circuit (Pachmarhi, Khajuraho, Kanha & Bandhavgarh)',
    state: 'Madhya Pradesh & Chhattisgarh',
    region: 'Central',
    altitudeMeters: 1067,
    lat: 22.4675,
    lng: 78.4346,
    photo: BUNDLED_PHOTOS.suvZanskar,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Central India combines the sandstone UNESCO temples of Khajuraho, dense sal forests and high-density tiger habitats of Bandhavgarh and Kanha, the Queen of Satpura hill station at Pachmarhi, and the horseshoe cataract of Chitrakote Falls in Bastar.',
    bestSeason: 'October to March for pleasant road weather and national parks (Parks close for core-zone safaris from July 1 to September 30).',
    howToReach: 'Connected by NH 44 (North–South Corridor), NH 46, and NH 30 across Bhopal, Jabalpur, Jhansi, and Raipur.',
    roadRoutes: ['Jhansi → Khajuraho → Panna → Bandhavgarh → Jabalpur (Bhedaghat) → Kanha → Pachmarhi → Bhopal (1,120 km)'],
    transportation: {
      nearestAirport: 'Bhopal (BHO), Jabalpur (JLR), Khajuraho (HJR), and Raipur (RPR)',
      nearestRailway: 'Jabalpur (JBP), Pipariya (PPI for Pachmarhi), and Khajuraho (KURJ)',
      busConnectivity: 'Chartered Bus and intercity sleeper services across MP and Chhattisgarh.'
    },
    placesToCover: ['Khajuraho Western Group of Temples (UNESCO)', 'Bandhavgarh & Kanha Tiger Reserves', 'Dhuandhar Falls & Marble Rocks at Bhedaghat (Jabalpur)', 'Bee Falls, Dhoopgarh Sunset Point & Pandav Caves (Pachmarhi)', 'Chitrakote Waterfalls & Kanger Valley Caves (Bastar)'],
    accommodation: 'MPTDC (MP Tourism) resorts at every single hub, jungle lodges, and Bastar eco-resorts.',
    foodSpecialties: 'Indori Poha-Jalebi, Bhutte Ka Kees, Dal Bafla, and Mahua heritage cuisine.',
    localTransport: 'Well-paved NH 30 and NH 46 highways ideal for all touring motorcycles and family cars.',
    estimatedDailyExpenseInr: '₹2,000 – ₹4,500 per day (excluding core tiger safari gypsy permits)',
    safetyAndTips: [
      'Book core-zone Tiger Safari permits on forest.mponline.gov.in at least 60–90 days in advance.',
      'Private vehicles can drive right up to Pachmarhi town, while forest-registered Gypsy 4x4s are required for Bee Falls and Dhoopgarh core forest checkpoints.'
    ],
    permitsRequired: 'Satpura Tiger Reserve entry ticket at Matkuli checkpoint for Pachmarhi core points.',
    source: {
      sourceName: 'Madhya Pradesh Tourism Board Official Portal',
      sourceUrl: 'https://www.mptourism.com/',
      lastVerified: '2026-03-13'
    }
  },
  {
    id: 'nepal-golden-triangle-enc',
    name: 'Nepal Overland Golden Triangle (Kathmandu, Pokhara, Lumbini & Chitwan)',
    state: 'Nepal (Cross-Border from UP, Bihar, West Bengal & Uttarakhand)',
    region: 'North',
    isAdventureHub: true,
    altitudeMeters: 1400,
    lat: 27.7172,
    lng: 85.3240,
    photo: BUNDLED_PHOTOS.northeastTawang,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Nepal is the #1 international cross-border road trip for Indian motorcyclists and car/SUV tourers—requiring no visa for Indian citizens and no expensive Carnet de Passage for Indian-registered vehicles. Simply obtain a daily Bhansar (Customs Permit) and Yatayat (Route Permit) at the border to ride from the UNESCO temples of Kathmandu Valley to the Annapurna lakefront of Pokhara and rhino jungles of Chitwan.',
    bestSeason: 'October to December (crystal-clear Annapurna & Machhapuchhre peak views) and February to May. Avoid peak July–August monsoon landslides on the Mugling–Narayangadh and Siddhartha highways.',
    howToReach: 'Drive across Sunauli–Bhairahawa (UP), Raxaul–Birgunj (Bihar), Panitanki–Kakarbhitta (West Bengal), or Banbasa–Mahendranagar (Uttarakhand) with your Indian vehicle RC, DL, and Voter ID/Passport.',
    roadRoutes: [
      'Sunauli Border (UP) → Bhairahawa → Lumbini → Palpa Tansen → Syangja → Pokhara → Mugling → Kathmandu (485 km)',
      'Panitanki/Kakarbhitta Border (West Bengal) → Itahari → Koshi Barrage → Bardibas → BP Sindhuli Highway → Dhulikhel → Kathmandu (610 km)',
      'Raxaul/Birgunj Border (Bihar) → Hetauda → Bharatpur (Chitwan) → Mugling → Kathmandu (275 km)'
    ],
    transportation: {
      nearestAirport: 'Tribhuvan Intl Airport, Kathmandu (KTM), Pokhara Intl Airport (PKR) & Bhairahawa (BWA)',
      nearestRailway: 'Gorakhpur / Nautanwa (for Sunauli), Raxaul (for Birgunj), New Jalpaiguri (for Kakarbhitta)',
      busConnectivity: 'India–Nepal Maitri Bus Service from Delhi, Varanasi, Gorakhpur, Patna, and Siliguri to Kathmandu and Pokhara.'
    },
    placesToCover: [
      'Pashupatinath Temple, Boudhanath Stupa & Swayambhu (Kathmandu)',
      'Patan & Bhaktapur Durbar Squares + Nagarkot Sunrise Ridge',
      'Phewa Lake Lakeside, World Peace Pagoda & Sarangkot Annapurna Viewpoint (Pokhara)',
      'Maya Devi Temple (Birthplace of Lord Buddha at Lumbini)',
      'Chitwan National Park (Sauraha One-Horned Rhino & Rapti River Canoe Safari)'
    ],
    accommodation: 'Rider-friendly hotels with gated parking in Pokhara Lakeside, Thamel/Lazimpat (Kathmandu), and jungle lodges in Sauraha (Chitwan) (₹1,500 – ₹5,000 INR/night).',
    foodSpecialties: 'Authentic Thakali Thali (Dal-Bhat-Tarkari with Timur Chutney), Newari Samay Baji, Jhol Momos, Sel Roti, and Ilam Tea.',
    localTransport: 'Indian private motorcycles and cars/SUVs with valid Bhansar & Yatayat permits.',
    estimatedDailyExpenseInr: '₹2,500 – ₹4,800 INR per day (including Bhansar permit, fuel & hotel)',
    safetyAndTips: [
      'Carry Original Passport or Election Commission Voter ID (Aadhaar alone is frequently rejected at Nepal Immigration/Bhansar counters).',
      'If your bike or car RC is registered in a parent’s, friend’s, or company’s name, carry a notarized NOC / Authorization Affidavit on ₹100 stamp paper.',
      'Never overstay your paid Bhansar days; get your Bhansar receipt stamped on exit when returning to India.'
    ],
    permitsRequired: '1. Nepal Customs Bhansar Permit (NPR 200/day + 13% VAT for Bikes; NPR 600/day + 13% VAT for Cars/SUVs) · 2. Yatayat Road Route Permit at border Transport Office.',
    source: {
      sourceName: 'Department of Customs Nepal, Nepal Tourism Board & Embassy of India Kathmandu',
      sourceUrl: 'https://ntb.gov.np/',
      lastVerified: '2026-03-16'
    }
  },
  {
    id: 'nepal-mustang-muktinath-enc',
    name: 'Lower Mustang & Muktinath (3,800m) Kali Gandaki Gorge Expedition',
    state: 'Mustang District, Gandaki Province, Nepal',
    region: 'North',
    isHiddenGem: true,
    isAdventureHub: true,
    altitudeMeters: 3800,
    lat: 28.8167,
    lng: 83.8667,
    photo: BUNDLED_PHOTOS.motorcycleSpiti,
    photoCredit: 'India Touring Bundled Archive (CC-BY-4.0)',
    introduction: 'Ascending north from Pokhara and Beni through the world’s deepest gorge—the Kali Gandaki Canyon flanked by 8,000-metre giants Annapurna I (8,091m) and Dhaulagiri (8,167m)—this iconic off-road Himalayan trail leads past Rupse Waterfall, apple-brandy villages of Marpha, windy Jomsom, and medieval Kagbeni to the sacred temple of Muktinath at 3,800m (12,467 ft).',
    bestSeason: 'Mid-September to November and March to May.',
    howToReach: 'Enter Nepal via Sunauli–Bhairahawa (or Kakarbhitta/Raxaul), ride to Pokhara, obtain your ACAP permit at Nepal Tourism Board Damside, and climb via Kushma, Beni, Tatopani, Ghasa, Lete, Marpha, and Jomsom to Muktinath (170 km north of Pokhara).',
    roadRoutes: ['Pokhara → Naudanda → Kushma (Suspension Bridges) → Beni → Tatopani (Hot Springs) → Rupse Waterfall → Lete → Marpha → Jomsom → Kagbeni → Muktinath (170 km)'],
    transportation: {
      nearestAirport: 'Jomsom Airport (JMO) & Pokhara International Airport (PKR)',
      nearestRailway: 'Gorakhpur Junction (UP, India - 355 km via Sunauli)',
      busConnectivity: 'Local 4x4 buses and off-road Scorpio jeeps from Pokhara Hari Chowk and Beni to Jomsom/Muktinath.'
    },
    placesToCover: [
      'Kushma Highest Bungee & Kali Gandaki Suspension Bridges',
      'Tatopani Natural Riverside Hot Springs & Rupse Waterfall',
      'Dhumba Emerald Alpine Lake & Marpha White-Washed Apple Village',
      'Jomsom Windy Valley & Kagbeni (Gateway to Forbidden Kingdom of Upper Mustang)',
      'Muktinath Temple (108 Water Spouts & Eternal Flame at 12,467 ft)'
    ],
    accommodation: 'Stone-built Thakali mountain lodges with bukhari wood-stoves in Tatopani, Lete, Marpha, Jomsom, Kagbeni, and Ranipauwa (Muktinath).',
    foodSpecialties: 'Mustang Thakali Khana Set, Marpha Apple Pie, Dried Apple Chips, Buckwheat Roti, and Yak Cheese.',
    localTransport: 'Adventure motorcycles (190mm+ ground clearance) or 4x4 / high-clearance SUVs required between Beni and Lete.',
    estimatedDailyExpenseInr: '₹2,800 – ₹5,200 INR per day',
    safetyAndTips: [
      'Fierce katabatic valley winds howl through the Kali Gandaki gorge between Jomsom and Kagbeni after 11:30 AM—always ride the Jomsom–Muktinath stretch in the early morning.',
      'Obtain the ACAP (Annapurna Conservation Area Project) permit in Pokhara BEFORE reaching the Beni checkpost to avoid double penalty charges.'
    ],
    permitsRequired: 'Bhansar + Yatayat Vehicle Permits + ACAP Permit (NPR 1,000 / ~₹625 INR per Indian national at NTB Office Pokhara; bring 2 passport photos and Voter ID/Passport).',
    source: {
      sourceName: 'Nepal Tourism Board (NTB) & National Trust for Nature Conservation (ACAP)',
      sourceUrl: 'https://ntb.gov.np/',
      lastVerified: '2026-03-16'
    }
  }
];

/**
 * ALL 36 INDIAN STATES & UNION TERRITORIES (28 States + 8 UTs)
 * Used exclusively for choosing the Starting State of any tour (no district names).
 */
export const INDIAN_STATES_FOR_START: IndianLocationNode[] = [
  // EAST
  { id: 'state-west-bengal', name: 'West Bengal', district: 'State Highway & NH Trunk Gateway', state: 'West Bengal', region: 'East', lat: 22.5726, lng: 88.3639, altitudeMeters: 9, nearestRailStation: 'Howrah (HWH) / Sealdah (SDAH) / New Jalpaiguri (NJP)', nearestAirport: 'Netaji Subhas Chandra Bose Intl Airport (CCU) / Bagdogra (IXB)', fuelAvailable: true, medicalFacility: 'SSKM Hospital & AIIMS Kalyani, West Bengal', majorHighways: ['NH 19 (Grand Trunk Road)', 'NH 16', 'NH 12', 'NH 10'] },
  { id: 'state-odisha', name: 'Odisha', district: 'State Highway & NH Trunk Gateway', state: 'Odisha', region: 'East', lat: 20.2961, lng: 85.8245, altitudeMeters: 45, nearestRailStation: 'Bhubaneswar (BBS) / Puri (PURI)', nearestAirport: 'Biju Patnaik International Airport, Bhubaneswar (BBI)', fuelAvailable: true, medicalFacility: 'AIIMS Bhubaneswar & SCB Medical College Cuttack', majorHighways: ['NH 16 (East Coast Corridor)', 'NH 55', 'NH 316'] },
  { id: 'state-bihar', name: 'Bihar', district: 'State Highway & NH Trunk Gateway', state: 'Bihar', region: 'East', lat: 25.5941, lng: 85.1376, altitudeMeters: 53, nearestRailStation: 'Patna Junction (PNBE) / Gaya Junction (GAYA)', nearestAirport: 'Jay Prakash Narayan International Airport, Patna (PAT)', fuelAvailable: true, medicalFacility: 'AIIMS Patna & PMCH Patna', majorHighways: ['NH 19 (GT Road)', 'NH 27 (East–West Corridor)', 'NH 22'] },
  { id: 'state-jharkhand', name: 'Jharkhand', district: 'State Highway & NH Trunk Gateway', state: 'Jharkhand', region: 'East', lat: 23.3441, lng: 85.3096, altitudeMeters: 651, nearestRailStation: 'Ranchi Junction (RNC) / Dhanbad Junction (DHN)', nearestAirport: 'Birsa Munda Airport, Ranchi (IXR)', fuelAvailable: true, medicalFacility: 'RIMS Ranchi & AIIMS Deoghar', majorHighways: ['NH 19', 'NH 20', 'NH 18'] },
  { id: 'state-sikkim', name: 'Sikkim', district: 'State Highway & NH Trunk Gateway', state: 'Sikkim', region: 'East', lat: 27.3314, lng: 88.6138, altitudeMeters: 1650, nearestRailStation: 'New Jalpaiguri (NJP) / Rangpo', nearestAirport: 'Pakyong Airport (PYG) / Bagdogra (IXB)', fuelAvailable: true, medicalFacility: 'STNM Multispecialty Hospital, Gangtok', majorHighways: ['NH 10', 'NH 310', 'NH 717A'] },
  { id: 'state-andaman-nicobar', name: 'Andaman & Nicobar Islands (UT)', district: 'Union Territory Gateway', state: 'Andaman & Nicobar Islands (UT)', region: 'East', lat: 11.6234, lng: 92.7265, altitudeMeters: 16, nearestRailStation: 'Sea/Air Gateway via Chennai & Kolkata', nearestAirport: 'Veer Savarkar International Airport, Port Blair (IXZ)', fuelAvailable: true, medicalFacility: 'G.B. Pant Hospital, Port Blair', majorHighways: ['NH 4 (Andaman Trunk Road)'] },

  // NORTH
  { id: 'state-delhi', name: 'Delhi (NCT)', district: 'National Capital Territory Gateway', state: 'Delhi (NCT)', region: 'North', lat: 28.6139, lng: 77.2090, altitudeMeters: 216, nearestRailStation: 'New Delhi Railway Station (NDLS) / Hazrat Nizamuddin (NZM)', nearestAirport: 'Indira Gandhi International Airport (DEL)', fuelAvailable: true, medicalFacility: 'AIIMS New Delhi & Safdarjung Hospital', majorHighways: ['NH 44', 'NH 48', 'NH 19', 'NH 9'] },
  { id: 'state-uttar-pradesh', name: 'Uttar Pradesh', district: 'State Highway & NH Trunk Gateway', state: 'Uttar Pradesh', region: 'North', lat: 26.8467, lng: 80.9462, altitudeMeters: 123, nearestRailStation: 'Lucknow Charbagh (LKO) / Varanasi (BSB) / Prayagraj', nearestAirport: 'Chaudhary Charan Singh Intl Airport, Lucknow (LKO) / Varanasi (VNS)', fuelAvailable: true, medicalFacility: 'SGPGI Lucknow & BHU Trauma Centre Varanasi', majorHighways: ['NH 19', 'NH 27', 'NH 44', 'Agra–Lucknow & Purvanchal Expressways'] },
  { id: 'state-punjab', name: 'Punjab', district: 'State Highway & NH Trunk Gateway', state: 'Punjab', region: 'North', lat: 30.9010, lng: 75.8573, altitudeMeters: 244, nearestRailStation: 'Amritsar Junction (ASR) / Ludhiana Junction (LDH)', nearestAirport: 'Sri Guru Ram Dass Jee Intl Airport, Amritsar (ATQ)', fuelAvailable: true, medicalFacility: 'AIIMS Bathinda & CMC Ludhiana', majorHighways: ['NH 44', 'NH 3', 'NH 54', 'NH 7'] },
  { id: 'state-haryana', name: 'Haryana', district: 'State Highway & NH Trunk Gateway', state: 'Haryana', region: 'North', lat: 29.0588, lng: 76.0856, altitudeMeters: 220, nearestRailStation: 'Ambala Cantt (UMB) / Gurugram (GGN)', nearestAirport: 'DEL Airport / Chandigarh Intl Airport (IXC)', fuelAvailable: true, medicalFacility: 'PGIMS Rohtak & Medanta Gurugram', majorHighways: ['NH 44', 'NH 48', 'NH 152D Trans-Haryana Expressway'] },
  { id: 'state-himachal-pradesh', name: 'Himachal Pradesh', district: 'State Highway & NH Trunk Gateway', state: 'Himachal Pradesh', region: 'North', lat: 31.1048, lng: 77.1734, altitudeMeters: 2276, nearestRailStation: 'Shimla (SML) / Kalka (KLK) / Pathankot', nearestAirport: 'Shimla (SLV) / Kullu-Manali Bhuntar (KUU) / Gaggal Kangra (DHM)', fuelAvailable: true, medicalFacility: 'IGMC Shimla & AIIMS Bilaspur', majorHighways: ['NH 3 (Manali–Leh)', 'NH 5 (Hindustan–Tibet)', 'NH 505 (Spiti)'] },
  { id: 'state-uttarakhand', name: 'Uttarakhand', district: 'State Highway & NH Trunk Gateway', state: 'Uttarakhand', region: 'North', lat: 30.3165, lng: 78.0322, altitudeMeters: 640, nearestRailStation: 'Dehradun (DDN) / Haridwar (HW) / Kathgodam (KGM)', nearestAirport: 'Jolly Grant Airport, Dehradun (DED) / Pantnagar (PGH)', fuelAvailable: true, medicalFacility: 'AIIMS Rishikesh & Doon Medical College', majorHighways: ['NH 7 (Char Dham All-Weather Highway)', 'NH 34', 'NH 109'] },
  { id: 'state-jammu-kashmir', name: 'Jammu & Kashmir (UT)', district: 'Union Territory Gateway', state: 'Jammu & Kashmir (UT)', region: 'North', lat: 34.0837, lng: 74.7973, altitudeMeters: 1585, nearestRailStation: 'Jammu Tawi (JAT) / Srinagar (SINA)', nearestAirport: 'Srinagar Intl Airport (SXR) / Jammu Airport (IXJ)', fuelAvailable: true, medicalFacility: 'SKIMS Srinagar & GMC Jammu', majorHighways: ['NH 44', 'NH 1 (Srinagar–Leh)', 'NH 244'] },
  { id: 'state-ladakh', name: 'Ladakh (UT)', district: 'Union Territory Gateway', state: 'Ladakh (UT)', region: 'North', lat: 34.1526, lng: 77.5771, altitudeMeters: 3500, nearestRailStation: 'Jammu Tawi (JAT) / Chandigarh (CDG)', nearestAirport: 'Kushok Bakula Rimpochee Airport, Leh (IXL)', fuelAvailable: true, medicalFacility: 'SNM District Hospital, Leh & District Hospital Kargil', majorHighways: ['NH 1 (Leh–Srinagar)', 'NH 3 (Leh–Manali)', 'NH 301 (Kargil–Zanskar)'] },
  { id: 'state-chandigarh', name: 'Chandigarh (UT)', district: 'Union Territory Gateway', state: 'Chandigarh (UT)', region: 'North', lat: 30.7333, lng: 76.7794, altitudeMeters: 321, nearestRailStation: 'Chandigarh Junction (CDG)', nearestAirport: 'Shaheed Bhagat Singh Intl Airport, Chandigarh (IXC)', fuelAvailable: true, medicalFacility: 'PGIMER Chandigarh', majorHighways: ['NH 5', 'NH 152', 'NH 205'] },

  // WEST
  { id: 'state-rajasthan', name: 'Rajasthan', district: 'State Highway & NH Trunk Gateway', state: 'Rajasthan', region: 'West', lat: 26.9124, lng: 75.7873, altitudeMeters: 431, nearestRailStation: 'Jaipur Junction (JP) / Jodhpur (JU) / Udaipur (UDZ)', nearestAirport: 'Jaipur International Airport (JAI) / Jodhpur (JDH) / Udaipur (UDR)', fuelAvailable: true, medicalFacility: 'SMS Hospital Jaipur & AIIMS Jodhpur', majorHighways: ['NH 48', 'NH 62', 'NH 11', 'NH 68 (Thar Desert Corridor)'] },
  { id: 'state-gujarat', name: 'Gujarat', district: 'State Highway & NH Trunk Gateway', state: 'Gujarat', region: 'West', lat: 23.0225, lng: 72.5714, altitudeMeters: 53, nearestRailStation: 'Ahmedabad Junction (ADI) / Vadodara (BRC) / Bhuj (BHUJ)', nearestAirport: 'Sardar Vallabhbhai Patel Intl Airport, Ahmedabad (AMD)', fuelAvailable: true, medicalFacility: 'Civil Hospital Ahmedabad & AIIMS Rajkot', majorHighways: ['NH 48', 'NH 27', 'NH 47', 'NH 341 (Kutch)'] },
  { id: 'state-maharashtra', name: 'Maharashtra', district: 'State Highway & NH Trunk Gateway', state: 'Maharashtra', region: 'West', lat: 19.0760, lng: 72.8777, altitudeMeters: 14, nearestRailStation: 'CSMT Mumbai / Pune Junction (PUNE) / Nagpur (NGP)', nearestAirport: 'Chhatrapati Shivaji Maharaj Intl Airport, Mumbai (BOM) / Pune (PNQ)', fuelAvailable: true, medicalFacility: 'KEM Hospital Mumbai, Sassoon Pune & AIIMS Nagpur', majorHighways: ['NH 48', 'NH 66 (Konkan)', 'NH 53', 'Samruddhi Mahamarg'] },
  { id: 'state-goa', name: 'Goa', district: 'State Highway & NH Trunk Gateway', state: 'Goa', region: 'West', lat: 15.4909, lng: 73.8278, altitudeMeters: 10, nearestRailStation: 'Madgaon Junction (MAO) / Thivim (THVM)', nearestAirport: 'Manohar Intl Airport Mopa (GOX) / Dabolim (GOI)', fuelAvailable: true, medicalFacility: 'Goa Medical College (GMC) Bambolim', majorHighways: ['NH 66', 'NH 748'] },
  { id: 'state-dnh-dd', name: 'Dadra & Nagar Haveli and Daman & Diu (UT)', district: 'Union Territory Gateway', state: 'Dadra & Nagar Haveli and Daman & Diu (UT)', region: 'West', lat: 20.3974, lng: 72.8328, altitudeMeters: 12, nearestRailStation: 'Vapi Railway Station (VAPI)', nearestAirport: 'Diu Airport (DIU) / Surat Airport (STV)', fuelAvailable: true, medicalFacility: 'NAMO Hospital Silvassa & Govt Hospital Daman', majorHighways: ['NH 48', 'NH 51 (Coastal Gujarat–Diu)'] },

  // SOUTH
  { id: 'state-karnataka', name: 'Karnataka', district: 'State Highway & NH Trunk Gateway', state: 'Karnataka', region: 'South', lat: 12.9716, lng: 77.5946, altitudeMeters: 920, nearestRailStation: 'KSR Bengaluru (SBC) / Mysuru (MYS) / Mangaluru (MAQ)', nearestAirport: 'Kempegowda International Airport, Bengaluru (BLR)', fuelAvailable: true, medicalFacility: 'Victoria Hospital & NIMHANS Bengaluru', majorHighways: ['NH 44', 'NH 48', 'NH 66', 'NH 75', 'NH 275'] },
  { id: 'state-tamil-nadu', name: 'Tamil Nadu', district: 'State Highway & NH Trunk Gateway', state: 'Tamil Nadu', region: 'South', lat: 13.0827, lng: 80.2707, altitudeMeters: 7, nearestRailStation: 'MGR Chennai Central (MAS) / Coimbatore (CBE) / Madurai (MDU)', nearestAirport: 'Chennai International Airport (MAA) / Coimbatore (CJB)', fuelAvailable: true, medicalFacility: 'Rajiv Gandhi Govt General Hospital Chennai & CMC Vellore', majorHighways: ['NH 44', 'NH 48', 'NH 32 (East Coast Road)', 'NH 87'] },
  { id: 'state-kerala', name: 'Kerala', district: 'State Highway & NH Trunk Gateway', state: 'Kerala', region: 'South', lat: 9.9312, lng: 76.2673, altitudeMeters: 15, nearestRailStation: 'Ernakulam Junction (ERS) / Thiruvananthapuram Central (TVC) / Kozhikode (CLT)', nearestAirport: 'Cochin Intl Airport (COK) / Thiruvananthapuram (TRV)', fuelAvailable: true, medicalFacility: 'Govt Medical College Thiruvananthapuram & Amrita Hospital Kochi', majorHighways: ['NH 66 (Coastal Kerala)', 'NH 85 (Kochi–Munnar)', 'NH 544'] },
  { id: 'state-telangana', name: 'Telangana', district: 'State Highway & NH Trunk Gateway', state: 'Telangana', region: 'South', lat: 17.3850, lng: 78.4867, altitudeMeters: 542, nearestRailStation: 'Secunderabad Junction (SC) / Hyderabad Deccan (HYB)', nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (HYD)', fuelAvailable: true, medicalFacility: 'NIMS Hyderabad & Osmania General Hospital', majorHighways: ['NH 44 (North–South Corridor)', 'NH 65', 'NH 163'] },
  { id: 'state-andhra-pradesh', name: 'Andhra Pradesh', district: 'State Highway & NH Trunk Gateway', state: 'Andhra Pradesh', region: 'South', lat: 16.5062, lng: 80.6480, altitudeMeters: 23, nearestRailStation: 'Vijayawada Junction (BZA) / Visakhapatnam (VSKP) / Tirupati (TPTY)', nearestAirport: 'Visakhapatnam Intl Airport (VTZ) / Vijayawada (VGA)', fuelAvailable: true, medicalFacility: 'AIIMS Mangalagiri & King George Hospital Visakhapatnam', majorHighways: ['NH 16 (Chennai–Kolkata Golden Quadrilateral)', 'NH 65', 'NH 40'] },
  { id: 'state-puducherry', name: 'Puducherry (UT)', district: 'Union Territory Gateway', state: 'Puducherry (UT)', region: 'South', lat: 11.9416, lng: 79.8083, altitudeMeters: 6, nearestRailStation: 'Puducherry Railway Station (PDY) / Villupuram (VM)', nearestAirport: 'Puducherry Airport (PNY) / Chennai Airport (MAA)', fuelAvailable: true, medicalFacility: 'JIPMER Puducherry', majorHighways: ['NH 32 (East Coast Road)', 'NH 332'] },
  { id: 'state-lakshadweep', name: 'Lakshadweep (UT)', district: 'Union Territory Gateway', state: 'Lakshadweep (UT)', region: 'South', lat: 10.5667, lng: 72.6417, altitudeMeters: 4, nearestRailStation: 'Ernakulam / Kochi Ship & Air Gateway', nearestAirport: 'Agatti Airport (AGX)', fuelAvailable: true, medicalFacility: 'Indira Gandhi Hospital, Kavaratti', majorHighways: ['Island Coastal Ring Roads & Kochi Marine Link'] },

  // NORTHEAST
  { id: 'state-assam', name: 'Assam', district: 'State Highway & NH Trunk Gateway', state: 'Assam', region: 'Northeast', lat: 26.1445, lng: 91.7362, altitudeMeters: 55, nearestRailStation: 'Guwahati (GHY) / Dibrugarh (DBRG)', nearestAirport: 'Lokpriya Gopinath Bordoloi Intl Airport, Guwahati (GAU)', fuelAvailable: true, medicalFacility: 'GMCH Guwahati & AIIMS Guwahati', majorHighways: ['NH 27 (East–West Corridor)', 'NH 715 (Kaziranga Corridor)', 'NH 15'] },
  { id: 'state-meghalaya', name: 'Meghalaya', district: 'State Highway & NH Trunk Gateway', state: 'Meghalaya', region: 'Northeast', lat: 25.5788, lng: 91.8933, altitudeMeters: 1496, nearestRailStation: 'Guwahati (GHY - 100 km) / Mendipathar', nearestAirport: 'Shillong Airport (SHL) / Guwahati (GAU)', fuelAvailable: true, medicalFacility: 'NEIGRIHMS Shillong', majorHighways: ['NH 6 (Guwahati–Shillong–Jowai)', 'NH 206 (Shillong–Dawki)'] },
  { id: 'state-arunachal-pradesh', name: 'Arunachal Pradesh', district: 'State Highway & NH Trunk Gateway', state: 'Arunachal Pradesh', region: 'Northeast', lat: 27.0844, lng: 93.6053, altitudeMeters: 440, nearestRailStation: 'Naharlagun (NHLN) / Murkongselek (MZS)', nearestAirport: 'Donyi Polo Airport, Itanagar (HGI) / Pasighat (IXT)', fuelAvailable: true, medicalFacility: 'TRIHMS Naharlagun & District Hospital Tawang', majorHighways: ['NH 13 (Trans-Arunachal Highway)', 'NH 415'] },
  { id: 'state-nagaland', name: 'Nagaland', district: 'State Highway & NH Trunk Gateway', state: 'Nagaland', region: 'Northeast', lat: 25.6751, lng: 94.1086, altitudeMeters: 1444, nearestRailStation: 'Dimapur (DMV)', nearestAirport: 'Dimapur Airport (DMU)', fuelAvailable: true, medicalFacility: 'Naga Hospital Authority Kohima (NHAK)', majorHighways: ['NH 29 (Dimapur–Kohima)', 'NH 2'] },
  { id: 'state-manipur', name: 'Manipur', district: 'State Highway & NH Trunk Gateway', state: 'Manipur', region: 'Northeast', lat: 24.8170, lng: 93.9368, altitudeMeters: 786, nearestRailStation: 'Khongsang / Jiribam / Dimapur', nearestAirport: 'Bir Tikendrajit International Airport, Imphal (IMF)', fuelAvailable: true, medicalFacility: 'RIMS & JNIMS Hospital, Imphal', majorHighways: ['NH 2 (Imphal–Kohima–Moreh)', 'NH 37 (Imphal–Jiribam)'] },
  { id: 'state-mizoram', name: 'Mizoram', district: 'State Highway & NH Trunk Gateway', state: 'Mizoram', region: 'Northeast', lat: 23.7271, lng: 92.7176, altitudeMeters: 1132, nearestRailStation: 'Bairabi (BHRB) / Silchar (SCL)', nearestAirport: 'Lengpui Airport, Aizawl (AJL)', fuelAvailable: true, medicalFacility: 'Zoram Medical College (ZMC) & Civil Hospital Aizawl', majorHighways: ['NH 306', 'NH 6 (Aizawl–Champhai)', 'NH 54'] },
  { id: 'state-tripura', name: 'Tripura', district: 'State Highway & NH Trunk Gateway', state: 'Tripura', region: 'Northeast', lat: 23.8315, lng: 91.2868, altitudeMeters: 13, nearestRailStation: 'Agartala Railway Station (AGTL)', nearestAirport: 'Maharaja Bir Bikram Airport, Agartala (IXA)', fuelAvailable: true, medicalFacility: 'AGMC & GBP Hospital, Agartala', majorHighways: ['NH 8 (Assam–Agartala–Sabroom Corridor)'] },

  // CENTRAL
  { id: 'state-madhya-pradesh', name: 'Madhya Pradesh', district: 'State Highway & NH Trunk Gateway', state: 'Madhya Pradesh', region: 'Central', lat: 23.2599, lng: 77.4126, altitudeMeters: 527, nearestRailStation: 'Bhopal Junction (BPL) / Rani Kamlapati (RKMP) / Jabalpur (JBP)', nearestAirport: 'Raja Bhoj Intl Airport, Bhopal (BHO) / Indore (IDR)', fuelAvailable: true, medicalFacility: 'AIIMS Bhopal & MY Hospital Indore', majorHighways: ['NH 44', 'NH 46', 'NH 52', 'NH 30'] },
  { id: 'state-chhattisgarh', name: 'Chhattisgarh', district: 'State Highway & NH Trunk Gateway', state: 'Chhattisgarh', region: 'Central', lat: 21.2514, lng: 81.6296, altitudeMeters: 298, nearestRailStation: 'Raipur Junction (R) / Bilaspur Junction (BSP)', nearestAirport: 'Swami Vivekananda Airport, Raipur (RPR)', fuelAvailable: true, medicalFacility: 'AIIMS Raipur & Pt. JNM Medical College', majorHighways: ['NH 53 (Mumbai–Kolkata Trunk)', 'NH 30 (Raipur–Jagdalpur)'] }
];

