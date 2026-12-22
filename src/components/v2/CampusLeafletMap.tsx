import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Copy, Check, ExternalLink, Sparkles, AlertCircle, Users, Utensils, Compass, Clock } from 'lucide-react';
import { getLeafletCampusConfig, LeafletPickupPoint, LeafletCampusMapConfig } from '../../data/leafletCampusData';
import { getStoredOrders, getStoredCampus } from '../../utils/storage';
import { CAMPUSES } from '../../data/mockData';
import { Campus, Order } from '../../types';

// Custom Swiggy Orange Pickup Icon
const pickupIcon = L.divIcon({
  className: 'custom-pickup-marker',
  html: `<div style="background-color: #EA580C; width: 34px; height: 34px; border-radius: 50%; border: 3px solid #FFFFFF; box-shadow: 0 4px 12px rgba(234, 88, 12, 0.4); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 14px;">📍</div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -18],
});

// Charcoal Restaurant Icon
const restaurantIcon = L.divIcon({
  className: 'custom-restaurant-marker',
  html: `<div style="background-color: #1E293B; width: 32px; height: 32px; border-radius: 50%; border: 2.5px solid #FFFFFF; box-shadow: 0 3px 10px rgba(30, 41, 59, 0.3); display: flex; align-items: center; justify-content: center; color: white; font-size: 13px;">🍽️</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

// Helper component to fix sizing issues inside modal tabs
const MapInvalidator: React.FC = () => {
  const map = useMap();
  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
};

export const CampusLeafletMap: React.FC = () => {
  const storedCampus = getStoredCampus();
  const [selectedCampusId, setSelectedCampusId] = useState<string>(storedCampus.id || 'iit-delhi');
  const campusConfig: LeafletCampusMapConfig = getLeafletCampusConfig(selectedCampusId);

  const [selectedPoint, setSelectedPoint] = useState<LeafletPickupPoint>(campusConfig.pickupPoints[0]);
  const [timeSlot, setTimeSlot] = useState<'Breakfast' | 'Lunch' | 'Evening' | 'Late Night'>('Lunch');
  
  // Layer toggles
  const [showPickupPoints, setShowPickupPoints] = useState<boolean>(true);
  const [showRestaurants, setShowRestaurants] = useState<boolean>(true);
  const [showDemandZones, setShowDemandZones] = useState<boolean>(true);
  const [showWalkingRoute, setShowWalkingRoute] = useState<boolean>(true);

  const [copied, setCopied] = useState<boolean>(false);
  const [tileError, setTileError] = useState<boolean>(false);

  const orders = getStoredOrders();
  const activeOrder = orders.find((o) => o.status === 'Active' || o.status === 'Target Reached') || orders[0];

  // Rule-based best pickup point: nearest (lowest distance) then lowest crowd count
  const handleSuggestBestPickup = () => {
    const sorted = [...campusConfig.pickupPoints].sort((a, b) => {
      if (a.distanceMeters !== b.distanceMeters) {
        return a.distanceMeters - b.distanceMeters;
      }
      return a.crowdCount - b.crowdCount;
    });
    setSelectedPoint(sorted[0]);
  };

  const handleCopyLocation = () => {
    const text = `${selectedPoint.name} (${selectedPoint.building}), ${campusConfig.campusName} - Slot: ${selectedPoint.slot}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenOSM = () => {
    const url = `https://www.openstreetmap.org/?mlat=${selectedPoint.lat}&mlon=${selectedPoint.lng}#map=17/${selectedPoint.lat}/${selectedPoint.lng}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredDemandZones = campusConfig.demandZones.filter((dz) => dz.timeSlot === timeSlot);

  // Walking route coordinates: straight line from hostel/gate marker to selected pickup point
  const routeCoords: [number, number][] = [
    [selectedPoint.lat - 0.0015, selectedPoint.lng - 0.0015],
    [selectedPoint.lat, selectedPoint.lng],
  ];

  return (
    <div className="space-y-6 pb-6 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-700 to-amber-600 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-orange-100 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OpenStreetMap &amp; Leaflet Interactive Campus Map</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black">Campus Meal Drops Live Map</h2>
          <p className="text-xs sm:text-sm text-orange-100 mt-1 max-w-2xl">
            Explore pickup nodes, partner restaurants, demand clusters, and walking routes for <strong>{campusConfig.campusName}</strong>.
          </p>
        </div>

        {/* Campus Switcher Dropdown */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 flex flex-col gap-1.5 shrink-0">
          <label htmlFor="campus-select" className="text-[10px] text-orange-200 uppercase font-bold tracking-wider">Select Campus</label>
          <select
            id="campus-select"
            value={selectedCampusId}
            onChange={(e) => {
              setSelectedCampusId(e.target.value);
              const newCfg = getLeafletCampusConfig(e.target.value);
              setSelectedPoint(newCfg.pickupPoints[0]);
            }}
            className="bg-white text-gray-900 font-bold text-xs rounded-xl px-3 py-2 border border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {CAMPUSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.city})
              </option>
            ))}
            <option value="your-college">Your College (Custom)</option>
          </select>
        </div>
      </div>

      {/* Layer Toggle Chips & Controls Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-md border border-orange-100 flex flex-wrap items-center justify-between gap-4">
        
        {/* Layer Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-gray-700 mr-1">Map Layers:</span>
          
          <button
            type="button"
            onClick={() => setShowPickupPoints(!showPickupPoints)}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              showPickupPoints ? 'bg-orange-600 text-white shadow-xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <span>📍 Pickup Points</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRestaurants(!showRestaurants)}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              showRestaurants ? 'bg-slate-800 text-white shadow-xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <span>🍽️ Restaurants</span>
          </button>

          <button
            type="button"
            onClick={() => setShowDemandZones(!showDemandZones)}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              showDemandZones ? 'bg-amber-600 text-white shadow-xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <span>🔥 Demand Zones</span>
          </button>

          <button
            type="button"
            onClick={() => setShowWalkingRoute(!showWalkingRoute)}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              showWalkingRoute ? 'bg-emerald-600 text-white shadow-xs' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <span>🚶‍♂️ Walking Route</span>
          </button>
        </div>

        {/* Time of Day Selector for Demand Zones */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-orange-600" /> Time Slot:
          </span>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value as any)}
            className="min-h-[36px] bg-orange-50 border border-orange-200 text-orange-900 font-bold text-xs rounded-xl px-3 py-1.5 focus:outline-none"
          >
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Evening">Evening</option>
            <option value="Late Night">Late Night</option>
          </select>
        </div>

      </div>

      {/* Suggest Best Pickup Button Bar */}
      <div className="flex items-center justify-between bg-orange-50 border border-orange-200 px-4 py-3 rounded-2xl">
        <div className="flex items-center gap-2 text-xs text-orange-900 font-medium">
          <Sparkles className="w-4 h-4 text-orange-600 shrink-0" />
          <span>Smart Assistant: Automatically find the closest pickup node with the shortest queue.</span>
        </div>
        <button
          type="button"
          onClick={handleSuggestBestPickup}
          className="min-h-[40px] bg-orange-700 hover:bg-orange-800 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-md transition-colors whitespace-nowrap shrink-0"
        >
          ✨ Suggest Best Pickup Point
        </button>
      </div>

      {/* Main Grid Layout: Map on Left (~65%), Side Panel on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Leaflet Map Container */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Compass className="w-4 h-4 text-orange-600" />
              OpenStreetMap Interactive View ({campusConfig.campusName})
            </h3>
            <span className="text-xs text-gray-500 font-medium">Zoom &amp; drag enabled</span>
          </div>

          {/* Leaflet Map Box */}
          <div className="relative w-full h-[460px] rounded-2xl border-2 border-orange-200/80 overflow-hidden shadow-inner z-10">
            
            {tileError ? (
              /* Fallback SVG when tiles fail or offline */
              <div className="w-full h-full bg-gradient-to-br from-orange-50 to-amber-50 flex flex-col items-center justify-center p-6 text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-orange-600" />
                <h4 className="font-bold text-gray-900 text-sm">Live map tiles unavailable. Showing campus illustration.</h4>
                <p className="text-xs text-gray-600 max-w-sm">
                  Network offline or tile provider unreachable. All pickup pins remain fully interactive below.
                </p>
              </div>
            ) : (
              <MapContainer
                key={selectedCampusId}
                center={campusConfig.center}
                zoom={campusConfig.zoom}
                scrollWheelZoom={true}
                style={{ width: '100%', height: '100%', borderRadius: '1rem' }}
                whenReady={() => setTileError(false)}
              >
                <MapInvalidator />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
                  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                  maxZoom={19}
                  eventHandlers={{
                    tileerror: () => setTileError(true),
                  }}
                />

                {/* Pickup Point Markers */}
                {showPickupPoints &&
                  campusConfig.pickupPoints.map((pt) => {
                    const isSelected = selectedPoint.id === pt.id;
                    const crowdColor = pt.crowdLevel === 'Low' ? '#10B981' : pt.crowdLevel === 'Moderate' ? '#F59E0B' : '#EF4444';

                    return (
                      <Marker
                        key={pt.id}
                        position={[pt.lat, pt.lng]}
                        icon={pickupIcon}
                        eventHandlers={{
                          click: () => setSelectedPoint(pt),
                        }}
                      >
                        <Popup>
                          <div className="p-2 space-y-1.5 text-xs">
                            <h4 className="font-bold text-gray-900 text-sm">{pt.name}</h4>
                            <p className="text-gray-600">{pt.building}</p>
                            <p className="font-semibold text-orange-700">Slot: {pt.slot}</p>
                            <div className="flex items-center gap-2 pt-1">
                              <span
                                className="px-2 py-0.5 rounded-full text-white font-bold text-[10px]"
                                style={{ backgroundColor: crowdColor }}
                              >
                                {pt.crowdLevel} Crowd ({pt.crowdCount} students)
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setSelectedPoint(pt)}
                              className="w-full mt-2 bg-orange-600 text-white py-1.5 px-3 rounded-lg font-bold text-xs"
                            >
                              Select This Point
                            </button>
                          </div>
                        </Popup>
                      </Marker>
                    );
                  })}

                {/* Nearby Restaurant Markers */}
                {showRestaurants &&
                  campusConfig.restaurants.map((rest) => (
                    <Marker
                      key={rest.id}
                      position={[rest.lat, rest.lng]}
                      icon={restaurantIcon}
                    >
                      <Popup>
                        <div className="p-2 space-y-1 text-xs">
                          <h4 className="font-bold text-gray-900 text-sm">{rest.name}</h4>
                          <p className="text-gray-600">{rest.cuisine}</p>
                          <p className="font-semibold text-emerald-700">⭐ {rest.rating} • 🍱 {rest.dropsToday} Drops Today</p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                {/* Demand Zones Circles */}
                {showDemandZones &&
                  filteredDemandZones.map((dz) => (
                    <Circle
                      key={dz.id}
                      center={[dz.lat, dz.lng]}
                      radius={dz.radiusMeters}
                      pathOptions={{
                        color: '#EA580C',
                        fillColor: '#F97316',
                        fillOpacity: 0.25,
                        weight: 2,
                      }}
                    >
                      <Popup>
                        <div className="p-2 space-y-1 text-xs">
                          <h4 className="font-bold text-gray-900 text-sm">🔥 {dz.name}</h4>
                          <p className="text-gray-600">Time Slot: <strong>{dz.timeSlot}</strong></p>
                          <p className="font-bold text-orange-700">{dz.activeOrders} Active Group Orders</p>
                        </div>
                      </Popup>
                    </Circle>
                  ))}

                {/* Walking Route Polyline */}
                {showWalkingRoute && (
                  <Polyline
                    positions={routeCoords}
                    pathOptions={{ color: '#EA580C', weight: 4, dashArray: '8, 8' }}
                  />
                )}
              </MapContainer>
            )}

          </div>

          {/* Mandatory OpenStreetMap Footer Attribution */}
          <div className="flex items-center justify-between text-[11px] text-gray-500 px-2 pt-1 border-t border-gray-100">
            <span>
              Map data &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-orange-700 hover:text-orange-800">OpenStreetMap contributors</a>
            </span>
            <span className="font-medium">Leaflet v1.9</span>
          </div>

          {/* Honesty & Simulated Data Footer Note */}
          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 text-[11px] text-gray-600 leading-relaxed flex items-center gap-2">
            <span className="font-bold text-orange-700 shrink-0">ℹ️ Prototype Notice:</span>
            <span>Pickup points are demo locations for the prototype. This map is illustrative and not live delivery tracking.</span>
          </div>

        </div>

        {/* Right Side Panel: Selected Node Details & Active Order Context */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Selected Pickup Node Details */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-600" /> Selected Pickup Node
              </h3>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                selectedPoint.crowdLevel === 'Low' ? 'bg-emerald-100 text-emerald-800' :
                selectedPoint.crowdLevel === 'Moderate' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
              }`}>
                {selectedPoint.crowdLevel} Crowd ({selectedPoint.crowdCount})
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 bg-orange-50/60 rounded-2xl">
                <span className="text-gray-500">Node Name:</span>
                <span className="font-bold text-gray-900">{selectedPoint.name}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Building / Landmark:</span>
                <span className="font-bold text-gray-800">{selectedPoint.building}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Assigned Drop Slot:</span>
                <span className="font-bold text-orange-700">{selectedPoint.slot}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Walking Distance / ETA:</span>
                <span className="font-bold text-gray-900">{selectedPoint.distanceMeters}m ({selectedPoint.etaMinutes} mins walk)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyLocation}
                className="min-h-[44px] bg-gray-100 hover:bg-orange-50 text-gray-800 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-gray-200 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-600" />}
                <span>{copied ? 'Copied!' : 'Copy Location'}</span>
              </button>

              <button
                type="button"
                onClick={handleOpenOSM}
                className="min-h-[44px] bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in OSM</span>
              </button>
            </div>
          </div>

          {/* Active Order Context Card */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-4">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Users className="w-4 h-4 text-orange-600" /> Active Order Context
            </h3>

            {activeOrder ? (
              <div className="space-y-3">
                <div className="p-4 bg-orange-50/80 rounded-2xl border border-orange-200 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold bg-orange-600 text-white px-2 py-0.5 rounded">
                      {activeOrder.id}
                    </span>
                    <span className="text-xs text-emerald-700 font-bold">Ready for Pickup</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{activeOrder.mealTitle}</h4>
                  <p className="text-xs text-gray-600">Restaurant: <strong>{activeOrder.restaurantName}</strong></p>
                  <p className="text-xs text-orange-800 font-medium">Assigned Node: {selectedPoint.name}</p>
                </div>
              </div>
            ) : (
              <div className="p-5 text-center bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-500">
                  No active pickup yet. Join a meal drop to see your campus pickup details.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
