import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Compass, ExternalLink, QrCode, AlertCircle, Sparkles } from 'lucide-react';
import { getCampusMapConfig } from '../../data/googleMapsData';
import { getStoredOrders, getStoredCampus } from '../../utils/storage';
import { Order, Campus } from '../../types';

export const CampusGoogleMapV2: React.FC = () => {
  const [selectedCampus, setSelectedCampus] = useState<Campus>(getStoredCampus());
  const mapConfig = getCampusMapConfig(selectedCampus.id);

  const [selectedPointIndex, setSelectedPointIndex] = useState<number>(0);
  const [mapMode, setMapMode] = useState<'place' | 'search' | 'directions'>('place');
  const [copied, setCopied] = useState<boolean>(false);
  const [showDirectionsText, setShowDirectionsText] = useState<boolean>(false);

  const orders = getStoredOrders();
  const activeOrder = orders.find((o) => o.status === 'Active' || o.status === 'Target Reached') || orders[0];

  // API Key from environment
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const hasKey = apiKey.trim().length > 0;

  const currentPickup = mapConfig.pickupPoints[selectedPointIndex] || mapConfig.pickupPoints[0];

  // Construct Google Maps Embed URL
  const getEmbedUrl = () => {
    const encodedKey = apiKey ? `&key=${encodeURIComponent(apiKey)}` : '';
    if (mapMode === 'search') {
      return `https://www.google.com/maps/embed/v1/search?q=${encodeURIComponent(mapConfig.searchQuery)}${encodedKey}`;
    }
    if (mapMode === 'directions') {
      return `https://www.google.com/maps/embed/v1/directions?origin=${encodeURIComponent(mapConfig.campusName + ' Main Gate')}&destination=${encodeURIComponent(currentPickup.name + ', ' + mapConfig.campusName)}${encodedKey}`;
    }
    // Default 'place' mode
    return `https://www.google.com/maps/embed/v1/place?q=${encodeURIComponent(currentPickup.name + ', ' + mapConfig.campusName)}${encodedKey}`;
  };

  const handleCopyLocation = () => {
    const textToCopy = `${currentPickup.name} (${currentPickup.building}), ${mapConfig.campusName} - Slot: 1:15 PM`;
    navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openInGoogleMaps = () => {
    const query = encodeURIComponent(`${currentPickup.name}, ${mapConfig.campusName}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="space-y-6 pb-6 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-700 to-amber-600 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-orange-100 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Google Maps Platform Embed Integration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black">Campus Navigation &amp; Pickup Locator</h2>
          <p className="text-xs sm:text-sm text-orange-100 mt-1 max-w-2xl">
            Live interactive Google Maps Embed API integration for <strong>{selectedCampus.name}</strong> group meal drop locations.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 text-right shrink-0">
          <p className="text-[10px] text-orange-200 uppercase font-bold tracking-wider">Active Campus</p>
          <p className="text-base font-black text-white">{mapConfig.campusName}</p>
          <p className="text-[11px] text-orange-100">{mapConfig.pickupPoints.length} Designated Nodes</p>
        </div>
      </div>

      {/* Missing Key Notice (If VITE_GOOGLE_MAPS_API_KEY is not set) */}
      {!hasKey && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-900 text-xs shadow-xs">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-amber-950">Google Maps API Key Not Detected in Environment</p>
            <p className="text-amber-900 leading-relaxed">
              To enable live Google Maps Embed tiles, add your key as <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono font-bold">VITE_GOOGLE_MAPS_API_KEY</code> in your <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono font-bold">.env</code> file. Showing high-fidelity interactive SVG campus fallback map and directions below.
            </p>
          </div>
        </div>
      )}

      {/* Controls Bar: Mode & Pickup Selectors */}
      <div className="bg-white rounded-2xl p-4 shadow-md border border-orange-100 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Map Mode Buttons */}
        <div className="flex items-center gap-1 bg-orange-50/80 p-1.5 rounded-xl border border-orange-200/60 w-full md:w-auto overflow-x-auto">
          <button
            type="button"
            onClick={() => setMapMode('place')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              mapMode === 'place'
                ? 'bg-orange-700 text-white shadow-sm'
                : 'text-gray-700 hover:text-orange-800'
            }`}
          >
            📍 Place Mode
          </button>
          <button
            type="button"
            onClick={() => setMapMode('search')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              mapMode === 'search'
                ? 'bg-orange-700 text-white shadow-sm'
                : 'text-gray-700 hover:text-orange-800'
            }`}
          >
            🔍 Nearby Restaurants
          </button>
          <button
            type="button"
            onClick={() => setMapMode('directions')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
              mapMode === 'directions'
                ? 'bg-orange-700 text-white shadow-sm'
                : 'text-gray-700 hover:text-orange-800'
            }`}
          >
            🚶‍♂️ Walking Directions
          </button>
        </div>

        {/* Pickup Point Quick Select */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-bold text-gray-700 whitespace-nowrap">Pickup Node:</span>
          <select
            value={selectedPointIndex}
            onChange={(e) => setSelectedPointIndex(Number(e.target.value))}
            className="min-h-[40px] bg-white border border-gray-300 rounded-xl px-3 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500 w-full md:w-64"
            aria-label="Select pickup node"
          >
            {mapConfig.pickupPoints.map((pt, idx) => (
              <option key={pt.name} value={idx}>
                {pt.name} ({pt.walkingDistance} • {pt.etaMinutes}m walk)
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Main Grid: Map & Details Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Google Maps Embed Iframe or Illustrated SVG Fallback */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-4">
          
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Compass className="w-4 h-4 text-orange-600" />
              {hasKey ? 'Google Maps Embed Interactive View' : 'Illustrated Campus Blueprint (Interactive Fallback)'}
            </h3>
            <span className="text-xs text-gray-400 font-medium">
              {hasKey ? 'Embed API v1 active' : 'SVG Vector Fallback Active'}
            </span>
          </div>

          {/* Map Container */}
          <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-orange-50 to-amber-50/50 rounded-2xl border-2 border-orange-200/80 overflow-hidden shadow-inner flex items-center justify-center">
            
            {hasKey ? (
              <iframe
                title={`Google Maps - ${currentPickup.name}`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={getEmbedUrl()}
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-xl"
              />
            ) : (
              /* Illustrated SVG Campus Map Fallback */
              <div className="relative w-full h-full flex items-center justify-center p-4">
                <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-md">
                  {/* Campus Roads */}
                  <path d="M 40 100 Q 200 120 360 140" stroke="#E2E8F0" strokeWidth="14" fill="none" strokeLinecap="round" />
                  <path d="M 100 30 Q 180 150 120 270" stroke="#E2E8F0" strokeWidth="10" fill="none" strokeLinecap="round" />
                  <path d="M 240 40 Q 260 160 300 270" stroke="#E2E8F0" strokeWidth="10" fill="none" strokeLinecap="round" />

                  {/* Walking Path Dotted Line */}
                  <path
                    d="M 120 230 Q 180 180 220 120"
                    stroke="#EA580C"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                    fill="none"
                    className="animate-pulse"
                  />

                  {/* Nodes / Buildings */}
                  {mapConfig.pickupPoints.map((pt, idx) => {
                    const isSelected = selectedPointIndex === idx;
                    const cx = 80 + idx * 75;
                    const cy = 90 + (idx % 2) * 80;

                    return (
                      <g
                        key={pt.name}
                        transform={`translate(${cx}, ${cy})`}
                        onClick={() => setSelectedPointIndex(idx)}
                        className="cursor-pointer group"
                      >
                        <rect
                          x="-32"
                          y="-20"
                          width="64"
                          height="40"
                          rx="8"
                          fill={isSelected ? '#EA580C' : '#FFFFFF'}
                          stroke={isSelected ? '#9A3412' : '#CBD5E1'}
                          strokeWidth="2.5"
                          className="shadow-md group-hover:scale-105 transition-transform"
                        />
                        <text
                          x="0"
                          y="4"
                          textAnchor="middle"
                          fill={isSelected ? '#FFFFFF' : '#1E293B'}
                          fontSize="9"
                          fontWeight="bold"
                          className="pointer-events-none"
                        >
                          {pt.name.split(' ')[0]}
                        </text>

                        {isSelected && (
                          <g transform="translate(0, -32)" className="animate-bounce">
                            <circle cx="0" cy="0" r="11" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
                            <path d="M -3 2 L 0 6 L 3 2" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* SVG Overlay Badge */}
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs rounded-xl p-2.5 shadow-sm border border-orange-200 text-[10px] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-orange-800">
                    <span className="w-3 h-3 rounded-full bg-orange-600 inline-block"></span>
                    <span>Selected: {currentPickup.name}</span>
                  </div>
                  <p className="text-gray-500">Click any campus building node to switch destination</p>
                </div>
              </div>
            )}

          </div>

          {/* Honesty & Simulated Data Notice */}
          <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 text-[11px] text-gray-600 leading-relaxed flex items-center gap-2">
            <span className="font-bold text-orange-700 shrink-0">ℹ️ Prototype Notice:</span>
            <span>Pickup points are demo locations for the prototype. Map is for illustration, not live delivery tracking.</span>
          </div>

        </div>

        {/* Right: Selected Pickup Details & Active Order Context */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Pickup Details Card */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-5">
            <h3 className="font-bold text-gray-900 text-base border-b border-gray-100 pb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-600" /> Pickup Node Logistics
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 bg-orange-50/50 rounded-2xl border border-orange-100">
                <span className="text-gray-500">Node Name:</span>
                <span className="font-bold text-gray-900">{currentPickup.name}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Building / Landmark:</span>
                <span className="font-bold text-gray-800">{currentPickup.building}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Walking Distance / ETA:</span>
                <span className="font-bold text-orange-700">{currentPickup.walkingDistance} ({currentPickup.etaMinutes} mins walk)</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Assigned Drop Slot:</span>
                <span className="font-bold text-gray-900">1:15 PM - 1:30 PM</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyLocation}
                className="min-h-[44px] bg-gray-100 hover:bg-orange-50 text-gray-800 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 border border-gray-200 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-600" />}
                <span>{copied ? 'Copied Location!' : 'Copy Location'}</span>
              </button>

              <button
                type="button"
                onClick={openInGoogleMaps}
                className="min-h-[44px] bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in Maps</span>
              </button>
            </div>
          </div>

          {/* Active Order Context Card */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-4">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <QrCode className="w-4 h-4 text-orange-600" /> Active Order &amp; Ticket Status
            </h3>

            {activeOrder ? (
              <div className="space-y-3">
                <div className="p-4 bg-orange-50/80 rounded-2xl border border-orange-200 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold bg-orange-600 text-white px-2.5 py-0.5 rounded-full">
                      {activeOrder.id}
                    </span>
                    <span className="text-xs text-emerald-700 font-bold">Ready for Pickup</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{activeOrder.mealTitle}</h4>
                  <p className="text-xs text-gray-600">Restaurant: <strong>{activeOrder.restaurantName}</strong></p>
                  <p className="text-xs text-orange-800 font-medium">Pickup Node: {currentPickup.name}</p>
                </div>
              </div>
            ) : (
              <div className="p-5 text-center bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-500">No active meal orders currently. Join a group drop to generate a pickup ticket.</p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
