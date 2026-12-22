import React, { useState } from 'react';
import { MapPin, Layers, Clock, Navigation, Flame, Compass, Utensils, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CAMPUS_MAP_DATA, MapPickupPoint, MapRestaurant, DineoutSpot } from '../../data/campusMapV2';

type CampusMapV2Props = {
  activeOrderContext?: { mealTitle: string; orderId: string; slot: string; pickupPoint: string } | null;
  onViewTicket?: () => void;
};

export const CampusMapV2: React.FC<CampusMapV2Props> = ({ activeOrderContext, onViewTicket }) => {
  const [showPickupPins, setShowPickupPins] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showRestaurants, setShowRestaurants] = useState(true);
  const [showDineout, setShowDineout] = useState(true);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<'Breakfast' | 'Lunch' | 'Evening' | 'Late Night'>('Lunch');
  const [selectedHostel, setSelectedHostel] = useState('Hostel Vindhyachal (A & B)');
  const [selectedPin, setSelectedPin] = useState<{ type: 'pickup' | 'restaurant' | 'dineout'; data: any } | null>(null);

  const activeHostelObj = CAMPUS_MAP_DATA.hostelBlocks.find((h) => h.name === selectedHostel) || CAMPUS_MAP_DATA.hostelBlocks[0];
  const defaultPickup = CAMPUS_MAP_DATA.pickupPoints[0];

  return (
    <div className="space-y-6 p-4 sm:p-6 bg-gradient-to-b from-[#FFF9F4] to-white rounded-3xl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <Compass className="w-4 h-4 text-orange-300" />
            <span>Interactive Campus Logistics &amp; Heatmap Map</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Campus Delivery &amp; Pickup Map</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            Explore pickup points, live order demand heatmaps, nearby partner restaurants, and Dineout hangout spots across your college.
          </p>
        </div>

        {/* Active Order Context Pill */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-left min-w-[260px]">
          <span className="text-[10px] text-orange-300 uppercase font-bold tracking-wider block">Active Order Context</span>
          {activeOrderContext ? (
            <div className="mt-1 space-y-1">
              <p className="font-bold text-white text-xs truncate">{activeOrderContext.mealTitle}</p>
              <p className="text-[11px] text-orange-100">Pickup: {activeOrderContext.pickupPoint}</p>
              {onViewTicket && (
                <button
                  type="button"
                  onClick={onViewTicket}
                  className="mt-1 bg-orange-600 hover:bg-orange-500 text-white font-bold px-3 py-1.5 rounded-xl text-[11px] transition-colors"
                >
                  Show Pickup Ticket →
                </button>
              )}
            </div>
          ) : (
            <p className="text-xs text-orange-200 mt-1">No active pickup yet. Join a meal drop to see your campus pickup details.</p>
          )}
        </div>
      </div>

      {/* Layer Controls & "I'm At" Selector */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-white p-4 sm:p-6 rounded-3xl shadow-sm border border-orange-100 items-center">
        
        <div className="md:col-span-6 space-y-2">
          <label className="block text-xs font-bold text-gray-700">📍 "I'm currently located at:"</label>
          <select
            value={selectedHostel}
            onChange={(e) => setSelectedHostel(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-900 focus:outline-none focus:border-orange-500 bg-orange-50/40"
          >
            {CAMPUS_MAP_DATA.hostelBlocks.map((h) => (
              <option key={h.id} value={h.name}>{h.name}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-6 flex flex-wrap items-center gap-2 justify-start md:justify-end">
          <span className="text-xs font-bold text-gray-600 mr-2">Layer Toggles:</span>
          <button
            type="button"
            onClick={() => setShowPickupPins(!showPickupPins)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${showPickupPins ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            Pickup Points
          </button>
          <button
            type="button"
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${showHeatmap ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            Demand Heatmap
          </button>
          <button
            type="button"
            onClick={() => setShowRestaurants(!showRestaurants)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${showRestaurants ? 'bg-emerald-700 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            Restaurants
          </button>
          <button
            type="button"
            onClick={() => setShowDineout(!showDineout)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${showDineout ? 'bg-purple-700 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            Dineout Spots
          </button>
        </div>
      </div>

      {/* Time-of-Day Slider for Heatmap */}
      {showHeatmap && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-amber-900">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Demand Heatmap Time Window: <strong>{selectedTimeSlot}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            {(['Breakfast', 'Lunch', 'Evening', 'Late Night'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTimeSlot(t)}
                className={`px-3 py-1.5 rounded-xl transition-all ${selectedTimeSlot === t ? 'bg-amber-700 text-white shadow-xs' : 'bg-white text-amber-900 hover:bg-amber-100'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Illustrated SVG Map Canvas & Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* SVG Campus Map Container */}
        <div className="lg:col-span-8 bg-gradient-to-br from-emerald-900 via-emerald-950 to-zinc-950 rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden min-h-[460px] flex items-center justify-center border-4 border-emerald-800/50">
          
          <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 opacity-25 pointer-events-none">
            <path d="M0 20 Q 50 10, 100 30 T 100 80 Q 50 90, 0 70 Z" fill="#064e3b" />
            <path d="M20 0 Q 30 50, 10 100" stroke="#10b981" strokeWidth="0.5" fill="none" strokeDasharray="2 2" />
            <path d="M70 0 Q 60 50, 90 100" stroke="#10b981" strokeWidth="0.5" fill="none" strokeDasharray="2 2" />
          </svg>

          {/* SVG Map Graphics & Interactive Pins */}
          <div className="relative w-full aspect-[4/3] max-w-2xl mx-auto">
            
            {/* Landmarks / Blocks Background Labels */}
            {CAMPUS_MAP_DATA.landmarks.map((l) => (
              <div
                key={l.id}
                style={{ left: `${l.x}%`, top: `${l.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-xs border border-white/20 text-white text-[10px] font-bold px-2 py-1 rounded-lg pointer-events-none whitespace-nowrap"
              >
                {l.name}
              </div>
            ))}

            {/* Hostel User Location Marker */}
            <div
              style={{ left: `${activeHostelObj.x}%`, top: `${activeHostelObj.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center pointer-events-none"
            >
              <span className="bg-orange-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg whitespace-nowrap animate-pulse">
                📍 You are here ({selectedHostel})
              </span>
              <div className="w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-lg mt-0.5" />
            </div>

            {/* Heatmap Glow Circles */}
            {showHeatmap && (CAMPUS_MAP_DATA.heatmapZones[selectedTimeSlot] || []).map((zone, idx) => (
              <div
                key={idx}
                style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: 'translate(-50%, -50%)', opacity: zone.intensity }}
                className="absolute w-36 h-36 bg-amber-500/40 rounded-full blur-2xl pointer-events-none animate-pulse"
              />
            ))}

            {/* Pickup Point Pins */}
            {showPickupPins && CAMPUS_MAP_DATA.pickupPoints.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPin({ type: 'pickup', data: p })}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none"
              >
                <div className="w-9 h-9 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center shadow-xl border-2 border-white transition-transform group-hover:scale-110">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="absolute left-1/2 -translate-x-1/2 top-10 bg-black/80 text-orange-300 text-[10px] font-bold px-2 py-0.5 rounded shadow whitespace-nowrap">
                  {p.name}
                </span>
              </button>
            ))}

            {/* Restaurant Pins */}
            {showRestaurants && CAMPUS_MAP_DATA.restaurants.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedPin({ type: 'restaurant', data: r })}
                style={{ left: `${r.x}%`, top: `${r.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg border-2 border-white transition-transform group-hover:scale-110">
                  <Utensils className="w-4 h-4" />
                </div>
                <span className="absolute left-1/2 -translate-x-1/2 top-9 bg-black/80 text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded shadow whitespace-nowrap">
                  {r.name}
                </span>
              </button>
            ))}

            {/* Dineout Pins */}
            {showDineout && CAMPUS_MAP_DATA.dineoutSpots.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedPin({ type: 'dineout', data: d })}
                style={{ left: `${d.x}%`, top: `${d.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none"
              >
                <div className="w-8 h-8 rounded-xl bg-purple-700 hover:bg-purple-600 text-white flex items-center justify-center shadow-lg border-2 border-white transition-transform group-hover:scale-110">
                  🥂
                </div>
                <span className="absolute left-1/2 -translate-x-1/2 top-9 bg-black/80 text-purple-300 text-[10px] font-bold px-1.5 py-0.5 rounded shadow whitespace-nowrap">
                  {d.name}
                </span>
              </button>
            ))}

          </div>
        </div>

        {/* Side Panel: Selected Pin Details & Best Pickup Recommendation */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Best Pickup Recommendation Box */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-3">
            <div className="flex items-center gap-2 text-orange-600 font-black text-sm">
              <Navigation className="w-4 h-4" />
              <span>Recommended Pickup Point</span>
            </div>
            <div>
              <h3 className="font-extrabold text-gray-900 text-base">{defaultPickup.name}</h3>
              <p className="text-xs text-gray-600 mt-0.5">Only {defaultPickup.walkingTimeMinutes} mins walking time from {selectedHostel}. Crowd level: <strong className="text-emerald-700">{defaultPickup.crowdLevel}</strong>.</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-2xl text-xs text-orange-950 font-medium">
              ⚡ Rule-based routing calculates nearest distance and lowest crowd congestion automatically.
            </div>
          </div>

          {/* Selected Pin Bottom Sheet / Card */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-4">
            <h3 className="font-bold text-gray-900 text-sm border-b pb-2 flex items-center justify-between">
              <span>Pin Detail Card</span>
              {selectedPin && <span className="text-xs text-orange-600 capitalize font-bold">{selectedPin.type}</span>}
            </h3>

            {selectedPin ? (
              <div className="space-y-3 text-xs text-gray-700">
                <h4 className="font-extrabold text-gray-900 text-base">{selectedPin.data.name}</h4>
                {selectedPin.type === 'pickup' && (
                  <>
                    <p><strong>Scheduled Slot:</strong> {selectedPin.data.slot}</p>
                    <p><strong>Crowd Level:</strong> {selectedPin.data.crowdLevel}</p>
                    <p><strong>Walking Distance:</strong> {selectedPin.data.walkingTimeMinutes} mins from your hostel</p>
                    <p><strong>Active Drops:</strong> {selectedPin.data.activeDropsCount} group drops scheduled</p>
                  </>
                )}
                {selectedPin.type === 'restaurant' && (
                  <>
                    <p><strong>Cuisine:</strong> {selectedPin.data.cuisine}</p>
                    <p><strong>Distance:</strong> {selectedPin.data.distanceKm} km from campus boundary</p>
                    <p><strong>Drops Today:</strong> {selectedPin.data.dropsToday} active meal drops</p>
                    <p><strong>Rating:</strong> ⭐ {selectedPin.data.rating} / 5.0</p>
                  </>
                )}
                {selectedPin.type === 'dineout' && (
                  <>
                    <p><strong>Vibe:</strong> {selectedPin.data.vibe}</p>
                    <p><strong>Avg Cost for Two:</strong> ₹{selectedPin.data.avgCostForTwo}</p>
                  </>
                )}
              </div>
            ) : (
              <p className="text-xs text-gray-500 italic py-4 text-center">Tap any map pin to inspect crowd levels, walking ETAs, and drop details.</p>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
