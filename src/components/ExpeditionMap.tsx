import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { RouteOption } from '../types/touring';
import { ALL_INDIA_LOCATIONS } from '../data/destinationsData';
import {
  downloadOfflineRouteGpx,
  downloadOfflineRouteMapPng,
  downloadStandaloneOfflineMapHtml
} from '../utils/offlineMapExporter';
import { Download, Navigation, Compass, AlertTriangle, FileImage, Globe, MapPin } from 'lucide-react';

interface ExpeditionMapProps {
  activeRoute: RouteOption;
  isOnline: boolean;
  onSelectLocation?: (locationName: string) => void;
}

export const ExpeditionMap: React.FC<ExpeditionMapProps> = ({
  activeRoute,
  isOnline,
  onSelectLocation
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const [filterMarkerType, setFilterMarkerType] = useState<'all' | 'stops' | 'fuel-medical' | 'all-india'>('all');

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [23.5, 79.5],
        zoom: 5,
        scrollWheelZoom: false,
        preferCanvas: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 17,
        keepBuffer: 4
      }).addTo(map);

      layerGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    const containerEl = mapContainerRef.current;
    const resizeObserver = new ResizeObserver(() => {
      mapInstanceRef.current?.invalidateSize();
    });
    resizeObserver.observe(containerEl);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // Draw route polyline
    if (activeRoute.coordinates && activeRoute.coordinates.length >= 2) {
      const polyline = L.polyline(activeRoute.coordinates, {
        color: '#D77B36',
        weight: 4,
        opacity: 0.92
      }).addTo(group);

      // Add origin & destination markers
      activeRoute.coordinates.forEach((coord, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === activeRoute.coordinates.length - 1;
        const label = isFirst
          ? `START: ${activeRoute.originName}`
          : isLast
          ? `DESTINATION: ${activeRoute.destinationName}`
          : `Waypoint ${idx}`;

        const circle = L.circleMarker(coord, {
          radius: isFirst || isLast ? 8 : 6,
          fillColor: isFirst ? '#233D32' : isLast ? '#D77B36' : '#C8A77A',
          color: '#F5F3EE',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.95
        }).addTo(group);

        circle.bindPopup(
          `<div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 170px;">
            <strong style="color:#171B1E; font-size:13px;">${label}</strong>
            <div style="font-size:11px; color:#4b5563; margin-top:3px;">Lat ${coord[0].toFixed(4)}° N, Lng ${coord[1].toFixed(4)}° E</div>
          </div>`
        );
      });

      try {
        map.fitBounds(polyline.getBounds(), { padding: [36, 36] });
      } catch {
        // Ignore bounds error on identical points
      }
    }

    // Add Route Stop markers
    if (filterMarkerType === 'all' || filterMarkerType === 'stops') {
      activeRoute.stops.forEach((stop) => {
        const stopMarker = L.circleMarker([stop.lat, stop.lng], {
          radius: 7,
          fillColor: '#171B1E',
          color: '#C8A77A',
          weight: 2,
          fillOpacity: 0.95
        }).addTo(group);

        stopMarker.bindPopup(
          `<div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 200px;">
            <div style="font-size:11px; color:#D77B36; font-weight:600;">${stop.category} · ${stop.altitudeMeters}m Altitude</div>
            <strong style="color:#171B1E; font-size:13px;">${stop.name}</strong>
            <div style="font-size:11px; color:#374151; margin-top:4px;"><strong>Fuel:</strong> ${stop.fuelAvailability}</div>
            <div style="font-size:11px; color:#374151;"><strong>Medical:</strong> ${stop.medicalFacilities}</div>
          </div>`
        );
      });
    }

    // Add All-India Encyclopedia & Fuel/Medical Node markers
    if (filterMarkerType === 'all-india' || filterMarkerType === 'fuel-medical') {
      ALL_INDIA_LOCATIONS.forEach((loc) => {
        const marker = L.circleMarker([loc.lat, loc.lng], {
          radius: 5,
          fillColor: loc.fuelAvailable ? '#233D32' : '#991B1B',
          color: '#F5F3EE',
          weight: 1.5,
          fillOpacity: 0.85
        }).addTo(group);

        marker.bindPopup(
          `<div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 195px;">
            <strong style="color:#171B1E; font-size:13px;">${loc.name}, ${loc.state}</strong>
            <div style="font-size:11px; color:#4b5563;">Elevation: ${loc.altitudeMeters}m · ${loc.region} India</div>
            <div style="font-size:11px; color:#233D32; margin-top:3px;"><strong>Hospital:</strong> ${loc.medicalFacility}</div>
            <div style="font-size:11px; color:#374151;"><strong>Rail:</strong> ${loc.nearestRailStation}</div>
          </div>`
        );
        marker.on('click', () => {
          if (onSelectLocation) onSelectLocation(`${loc.name}, ${loc.state}`);
        });
      });
    }
  }, [activeRoute, filterMarkerType, onSelectLocation]);

  return (
    <div className="border border-[#171B1E]/15 bg-white rounded-xl overflow-hidden">
      {/* Top Map Toolbar with Direct Device Offline Map Download */}
      <div className="p-4 sm:p-5 bg-[#171B1E] text-[#F5F3EE] flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-[#C8A77A] flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#D77B36]" />
            <span>OpenStreetMap & Leaflet Interactive Expedition Cartography</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{activeRoute.distanceKm} km Corridor</span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold mt-0.5">{activeRoute.name}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Primary Direct Offline Map File Download Button */}
          <button
            type="button"
            onClick={() => downloadStandaloneOfflineMapHtml(activeRoute)}
            className="px-3.5 py-2 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            title="Download standalone interactive offline route map file directly to your phone or computer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Offline Map (.HTML)</span>
          </button>

          <button
            type="button"
            onClick={() => downloadOfflineRouteMapPng(activeRoute)}
            className="px-3 py-2 rounded-lg bg-[#233D32] hover:bg-[#2c4e40] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            title="Download high-resolution route map image (.PNG) to your device gallery"
          >
            <FileImage className="w-3.5 h-3.5 text-[#C8A77A]" />
            <span>Download Map Image (.PNG)</span>
          </button>

          <div className="flex flex-wrap items-center gap-1 bg-white/10 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setFilterMarkerType('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterMarkerType === 'all'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              Route & Stops
            </button>
            <button
              type="button"
              onClick={() => setFilterMarkerType('fuel-medical')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterMarkerType === 'fuel-medical'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              Fuel & Hospitals
            </button>
            <button
              type="button"
              onClick={() => setFilterMarkerType('all-india')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filterMarkerType === 'all-india'
                  ? 'bg-[#D77B36] text-white'
                  : 'text-[#F5F3EE]/80 hover:text-white'
              }`}
            >
              All 41 Hubs
            </button>
          </div>
        </div>
      </div>

      {/* Live Leaflet Map */}
      <div className="relative">
        <div
          ref={mapContainerRef}
          className="w-full h-[380px] sm:h-[440px] z-10 bg-[#E6E2D8]"
          aria-label="Interactive India Touring Route Map"
        />

        {!isOnline && (
          <div className="bg-[#233D32] text-[#F5F3EE] px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#C8A77A] shrink-0" />
              <span>
                Offline Mode Active: Click any of the Download Offline Map buttons below to save a standalone .HTML vector map, .PNG image, or .GPX GPS file directly to your device.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Direct Device File Download System & Offline GPS Coordinates Bar */}
      <div className="p-4 sm:p-5 bg-[#F5F3EE] border-t border-[#171B1E]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#171B1E] mb-1 flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-[#D77B36]" />
            <span>Download This Route Map Directly to Your Device (Use Outside the Website 100% Offline)</span>
          </div>
          <p className="text-xs text-[#171B1E]/75 mb-2">
            Save your route map as a real file on your phone or laptop—open it in your photo gallery, any browser without internet, or offline GPS apps (OsmAnd, Organic Maps, Maps.me, Google Earth).
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#171B1E]/75 font-mono-tabular">
            {activeRoute.coordinates.map((c, index) => (
              <span key={index}>
                WP{index + 1}: {c[0].toFixed(3)}°N, {c[1].toFixed(3)}°E
                {index < activeRoute.coordinates.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => downloadStandaloneOfflineMapHtml(activeRoute)}
            className="px-3.5 py-2 rounded-lg bg-[#D77B36] hover:bg-[#c06827] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Download Interactive Offline Map (.HTML)</span>
          </button>

          <button
            type="button"
            onClick={() => downloadOfflineRouteMapPng(activeRoute)}
            className="px-3.5 py-2 rounded-lg bg-[#171B1E] hover:bg-[#233D32] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <FileImage className="w-3.5 h-3.5 text-[#C8A77A]" />
            <span>Download Map Sheet (.PNG Image)</span>
          </button>

          <button
            type="button"
            onClick={() => downloadOfflineRouteGpx(activeRoute)}
            className="px-3.5 py-2 rounded-lg bg-white border border-[#171B1E]/25 hover:border-[#D77B36] text-[#171B1E] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5 text-[#233D32]" />
            <span>Download GPS Track (.GPX)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
