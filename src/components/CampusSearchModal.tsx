import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, MapPin, Check, Loader2, Navigation, AlertCircle, ChevronRight } from 'lucide-react';
import { Campus } from '../types';
import { CAMPUSES, getCampusesByCity } from '../data/campuses';

// Custom Map FlyTo Controller Component
const MapFlyTo: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
    const timer = setTimeout(() => map.invalidateSize(), 150);
    return () => clearTimeout(timer);
  }, [center, zoom, map]);
  return null;
};

// Map Click Event Handler
const MapClickHandler: React.FC<{ onMapClick: (lat: number, lng: number) => void }> = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

// Custom Marker Icons
const campusIcon = L.divIcon({
  className: 'custom-campus-marker',
  html: `<div style="background-color: #EA580C; width: 36px; height: 36px; border-radius: 50%; border: 3px solid #FFFFFF; box-shadow: 0 4px 14px rgba(234, 88, 12, 0.45); display: flex; align-items: center; justify-content: center; color: white; font-size: 15px;">🏛️</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -20],
});

const customPinIcon = L.divIcon({
  className: 'custom-pin-marker',
  html: `<div style="background-color: #0B3C29; width: 36px; height: 36px; border-radius: 50%; border: 3px solid #FFFFFF; box-shadow: 0 4px 14px rgba(11, 60, 41, 0.5); display: flex; align-items: center; justify-content: center; color: white; font-size: 15px;">📍</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -20],
});

type NominatimResult = {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  type: string;
};

type CampusSearchModalProps = {
  isOpen: boolean;
  onClose: () => void;
  selectedCampus: Campus;
  onSelectCampus: (campus: Campus) => void;
};

export const CampusSearchModal: React.FC<CampusSearchModalProps> = ({
  isOpen,
  onClose,
  selectedCampus,
  onSelectCampus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<NominatimResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const [tileError, setTileError] = useState(false);

  // Active map center state
  const [mapCenter, setMapCenter] = useState<[number, number]>([selectedCampus.lat || 12.9348, selectedCampus.lng || 77.6056]);
  const [mapZoom, setMapZoom] = useState<number>(13);

  // Temporary selected campus or custom dropped pin
  const [pendingCampus, setPendingCampus] = useState<Campus>(selectedCampus);
  const [customPin, setCustomPin] = useState<{ lat: number; lng: number; name: string } | null>(null);
  const [hoveredChipId, setHoveredChipId] = useState<string | null>(null);

  const searchTimeoutRef = useRef<any>(null);
  const groupedCampuses = getCampusesByCity() as Record<string, Campus[]>;

  useEffect(() => {
    if (isOpen) {
      setPendingCampus(selectedCampus);
      setMapCenter([selectedCampus.lat || 12.9348, selectedCampus.lng || 77.6056]);
      setMapZoom(14);
      setSearchQuery('');
      setSuggestions([]);
      setNoResults(false);
    }
  }, [isOpen, selectedCampus]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      setIsLoading(false);
      setNoResults(false);
      return;
    }

    setIsLoading(true);
    setNoResults(false);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&q=${encodeURIComponent(
          searchQuery
        )}&limit=5`;
        const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
        const data: NominatimResult[] = await res.json();
        setSuggestions(data);
        setNoResults(data.length === 0);
      } catch (err) {
        console.error('Nominatim search error:', err);
        setNoResults(true);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery]);

  const handleMapClick = (lat: number, lng: number) => {
    const customName = `Custom Drop Point (${lat.toFixed(2)}, ${lng.toFixed(2)})`;
    setCustomPin({ lat, lng, name: customName });

    const newCustomCampus: Campus = {
      id: `custom-${Date.now()}`,
      name: customName,
      city: 'Custom Location',
      lat,
      lng,
      pickupPoints: ['Main Entrance Gate', 'Hostel Block Quad', 'Student Activity Center'],
    };
    setPendingCampus(newCustomCampus);
    setMapCenter([lat, lng]);
    setMapZoom(16);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Campus Drop Point Selector"
    >
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-orange-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 text-white p-5 sm:p-6 flex items-center justify-between shrink-0">
          <div>
            <span className="bg-white/20 text-emerald-100 text-xs font-bold px-3 py-1 rounded-full inline-block mb-1">
              📍 Swiggy Campus Drop Network (Chai-Enabled)
            </span>
            <h3 className="text-xl sm:text-2xl font-black">Select Your Campus Drop Point</h3>
            <p className="text-xs text-emerald-200 mt-0.5">
              Search by hostel, gate, college name or drop a custom pin on the live map.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close campus selector modal"
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white font-bold transition-colors shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Search Bar & Autocomplete */}
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                aria-label="Search campus, hostel, gate or landmark"
                placeholder="Search campus, hostel, gate or landmark in India..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[48px] bg-gray-50 border-2 border-orange-200 rounded-2xl pl-11 pr-10 py-3 text-sm font-medium text-gray-900 placeholder:text-gray-500 focus:bg-white focus:border-orange-500 focus:outline-none transition-colors"
              />
              {isLoading && (
                <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-600 animate-spin" />
              )}
            </div>

            {/* Suggestions Dropdown */}
            {(suggestions.length > 0 || noResults) && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 z-50 max-h-60 overflow-y-auto py-2">
                {noResults ? (
                  <div className="p-4 text-center text-xs text-gray-500">
                    No matching locations found. Try another search or select from chips below.
                  </div>
                ) : (
                  suggestions.map((item) => {
                    const lat = parseFloat(item.lat);
                    const lon = parseFloat(item.lon);
                    return (
                      <button
                        key={item.place_id}
                        type="button"
                        onClick={() => {
                          const searchedCampus: Campus = {
                            id: `search-${item.place_id}`,
                            name: item.display_name.split(',')[0],
                            city: item.display_name.split(',')[1] || 'India',
                            lat,
                            lng: lon,
                            pickupPoints: ['Main Gate Kiosk', 'Hostel Quad', 'Library Foyer'],
                          };
                          setPendingCampus(searchedCampus);
                          setMapCenter([lat, lon]);
                          setMapZoom(16);
                          setSearchQuery('');
                          setSuggestions([]);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-orange-50 text-xs text-gray-800 flex items-start gap-2.5 border-b border-gray-100 last:border-0 transition-colors"
                      >
                        <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-2 leading-relaxed">{item.display_name}</span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {/* Quick-Select Campus Chips with Chai-Themed Hover Tooltips & Freshly Poured Fill */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center justify-between">
              <span>Quick-Select Campuses by City</span>
              <span className="text-[11px] text-amber-700 font-bold">☕ Hover chips for chai break status</span>
            </h4>
            <div className="space-y-3">
              {Object.entries(groupedCampuses).map(([city, list]: [string, Campus[]]) => (
                <div key={city} className="space-y-1.5">
                  <span className="text-[11px] font-bold text-emerald-800">{city}</span>
                  <div className="flex flex-wrap gap-2">
                    {list.map((c: Campus) => {
                      const isSelected = pendingCampus.id === c.id;
                      const isHovered = hoveredChipId === c.id;
                      return (
                        <div key={c.id} className="relative">
                          <button
                            type="button"
                            onClick={() => {
                              setPendingCampus(c);
                              if (c.lat && c.lng) {
                                setMapCenter([c.lat, c.lng]);
                                setMapZoom(15);
                              }
                              setCustomPin(null);
                            }}
                            onMouseEnter={() => setHoveredChipId(c.id)}
                            onMouseLeave={() => setHoveredChipId(null)}
                            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                              isSelected
                                ? 'freshly-poured-chip bg-orange-600 text-white shadow-md shadow-orange-600/30 ring-2 ring-orange-400'
                                : 'bg-orange-50 hover:bg-orange-100 text-orange-900 border border-orange-200'
                            }`}
                          >
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>{c.name}</span>
                          </button>

                          {/* Chai Hover Tooltip for Chips */}
                          {isHovered && (
                            <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-gray-900 text-amber-100 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap z-40 pointer-events-none animate-in fade-in zoom-in-95">
                              ☕ Quiet right now, perfect for a chai break
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Leaflet Map */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-700">
              <span className="flex items-center gap-1">
                <Navigation className="w-3.5 h-3.5 text-orange-600" /> Interactive Campus &amp; Pin Drop Map
              </span>
              <span className="text-[11px] text-gray-500 font-normal">Click anywhere on map to drop a custom pin</span>
            </div>

            <div className="relative w-full h-[320px] rounded-2xl border-2 border-orange-200 overflow-hidden shadow-inner z-10">
              {tileError ? (
                <div className="w-full h-full bg-orange-50 flex flex-col items-center justify-center p-4 text-center space-y-2">
                  <AlertCircle className="w-8 h-8 text-orange-600" />
                  <p className="text-xs text-gray-700 font-bold">Map tiles offline. Selected campus: {pendingCampus.name}</p>
                </div>
              ) : (
                <MapContainer
                  center={mapCenter}
                  zoom={mapZoom}
                  scrollWheelZoom={true}
                  style={{ width: '100%', height: '100%' }}
                >
                  <MapFlyTo center={mapCenter} zoom={mapZoom} />
                  <MapClickHandler onMapClick={handleMapClick} />
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                    eventHandlers={{ tileerror: () => setTileError(true) }}
                  />

                  {/* All Campus Markers */}
                  {CAMPUSES.map((camp: Campus) => (
                    camp.lat && camp.lng ? (
                      <Marker
                        key={camp.id}
                        position={[camp.lat, camp.lng]}
                        icon={campusIcon}
                        eventHandlers={{
                          click: () => {
                            setPendingCampus(camp);
                            if (camp.lat && camp.lng) {
                              setMapCenter([camp.lat, camp.lng]);
                              setMapZoom(15);
                            }
                            setCustomPin(null);
                          },
                        }}
                      >
                        <Popup>
                          <div className="p-1 text-xs">
                            <strong>{camp.name}</strong>
                            <p className="text-gray-600">{camp.city}</p>
                          </div>
                        </Popup>
                      </Marker>
                    ) : null
                  ))}

                  {/* Custom Dropped Pin Marker */}
                  {customPin && (
                    <Marker position={[customPin.lat, customPin.lng]} icon={customPinIcon}>
                      <Popup>
                        <div className="p-1 text-xs font-bold text-orange-800">
                          {customPin.name}
                        </div>
                      </Popup>
                    </Marker>
                  )}
                </MapContainer>
              )}
            </div>
          </div>

          {/* Currently Selected Preview Box */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                📍
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-orange-800 tracking-wider">Selected Drop Point</span>
                <h4 className="font-extrabold text-gray-900 text-sm">{pendingCampus.name}</h4>
                <p className="text-xs text-gray-600">{pendingCampus.city} • {pendingCampus.pickupPoints.length} Pickup Nodes</p>
              </div>
            </div>
            <span className="bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-full flex items-center gap-1 shrink-0">
              <Check className="w-3.5 h-3.5" /> Ready
            </span>
          </div>

        </div>

        {/* Modal Footer with Chai Slide Button */}
        <div className="bg-gray-50 border-t border-gray-100 p-4 sm:p-5 flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 font-bold text-xs transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectCampus(pendingCampus);
              onClose();
            }}
            className="group min-h-[44px] px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-lg transition-transform active:scale-[0.98] flex items-center gap-1.5"
          >
            <span>Confirm Drop Point</span>
            <span className="inline-flex items-center transition-transform group-hover:translate-x-1">
              <ChevronRight className="w-4 h-4" />
            </span>
            <svg className="w-3.5 h-3.5 text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 8h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6V8zm2 10h12v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-1zM20 9h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2V9z" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
};
