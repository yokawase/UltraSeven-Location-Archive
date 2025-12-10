import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { LocationData } from '../types';

interface MapAreaProps {
  locations: LocationData[];
  selectedLocation: LocationData | null;
  onSelectLocation: (loc: LocationData) => void;
}

export const MapArea: React.FC<MapAreaProps> = ({ locations, selectedLocation, onSelectLocation }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: number]: L.Marker }>({});

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: false
    }).setView([35.6895, 139.6917], 9);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    
    mapInstanceRef.current = map;
  }, []);

  // Update Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove old markers
    Object.values(markersRef.current).forEach((marker: L.Marker) => marker.remove());
    markersRef.current = {};

    // Add new markers
    locations.forEach(loc => {
      if (loc.type === 'none') return;

      const iconColor =
        loc.type === 'urban' ? '#38bdf8' : // Sky 400
        loc.type === 'nature' ? '#4ade80' : // Green 400
        loc.type === 'base' ? '#f472b6' : // Pink 400
        loc.type === 'port' ? '#a78bfa' : // Violet 400
        '#fbbf24'; // Amber 400

      const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="
          background-color: ${iconColor};
          width: 14px; height: 14px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 0 10px ${iconColor};
          transition: all 0.2s ease;
        "></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });

      const marker = L.marker([loc.lat, loc.lng], { icon: customIcon })
        .addTo(map);

      // Tooltip
      marker.bindTooltip(`第${loc.ep}話 ${loc.title}`, {
        direction: 'top',
        offset: [0, -10],
        className: 'bg-slate-800 text-white border-slate-700 px-2 py-1 rounded shadow-lg border text-xs'
      });

      // Click Event
      marker.on('click', () => {
        onSelectLocation(loc);
        map.flyTo([loc.lat, loc.lng], 14, { duration: 1.2 });
      });

      markersRef.current[loc.id] = marker;
    });
  }, [locations, onSelectLocation]);

  // Handle Selection Change (FlyTo)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (map && selectedLocation && selectedLocation.type !== 'none') {
      map.flyTo([selectedLocation.lat, selectedLocation.lng], 14, { duration: 1.2 });
      
      const marker = markersRef.current[selectedLocation.id];
      if (marker) {
        marker.openTooltip();
      }
    }
  }, [selectedLocation]);

  return <div ref={mapContainerRef} id="map-container" className="w-full h-full z-0" />;
};