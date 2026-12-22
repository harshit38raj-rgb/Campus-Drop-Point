import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, QrCode, ArrowLeft, Clock, Users, ShieldCheck, Compass, Info } from 'lucide-react';
import { INITIAL_CAMPUS_MAP, CampusBuilding } from '../data/campusMapData';
import { getStoredOrders, getStoredCampus } from '../utils/storage';
import { Order, Campus } from '../types';

type CampusPickupMapProps = {
  onBack: () => void;
  onViewTicket: (order: Order) => void;
};

export const CampusPickupMap: React.FC<CampusPickupMapProps> = ({ onBack, onViewTicket }) => {
  const [selectedBuilding, setSelectedBuilding] = useState<CampusBuilding | null>(INITIAL_CAMPUS_MAP.buildings[1]); // Default Cafeteria
  const [copied, setCopied] = useState(false);
  const [showDirections, setShowDirections] = useState(false);

  const orders = getStoredOrders();
  const activeOrder = orders.find((o) => o.status === 'Active' || o.status === 'Target Reached') || orders[0];
  const campus: Campus = getStoredCampus();

  const handleCopyLocation = () => {
    navigator.clipboard?.writeText(INITIAL_CAMPUS_MAP.pickupPointName);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-24 animate-in fade-in duration-200">
      
      {/* Back Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 bg-orange-50 px-3.5 py-2 rounded-xl border border-orange-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to App</span>
        </button>

        <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-emerald-800 text-xs font-bold">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Crowd Level: {INITIAL_CAMPUS_MAP.crowdLevel} (12 students waiting)</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="bg-white/25 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Interactive Campus Navigation
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-1">Campus Pickup Map • {campus.name}</h1>
          <p className="text-xs text-orange-100 mt-0.5">
            Designated collection node: <strong>{INITIAL_CAMPUS_MAP.pickupPointName}</strong>
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20 text-center flex items-center gap-4">
          <div>
            <p className="text-[10px] text-orange-200 uppercase font-bold">Walking Distance</p>
            <p className="text-xl font-black">{INITIAL_CAMPUS_MAP.distanceMeters}m</p>
          </div>
          <div className="border-l border-white/20 pl-4">
            <p className="text-[10px] text-orange-200 uppercase font-bold">Est. Walk Time</p>
            <p className="text-xl font-black">{INITIAL_CAMPUS_MAP.etaMinutes} mins</p>
          </div>
        </div>
      </div>

      {/* Split Layout: Map on left, Details on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Illustrated SVG Campus Map */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Compass className="w-4 h-4 text-orange-600" />
              Illustrated Campus Blueprint (Stylized Map)
            </h3>
            <span className="text-xs text-gray-400 font-medium">Click buildings to inspect</span>
          </div>

          {/* SVG Canvas */}
          <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-orange-50/60 to-amber-50/40 rounded-2xl border-2 border-orange-200/60 overflow-hidden shadow-inner flex items-center justify-center p-4">
            
            <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-md">
              {/* Roads / Pathways */}
              <path d="M 50 120 Q 200 120 350 150" stroke="#E2E8F0" strokeWidth="12" fill="none" strokeLinecap="round" />
              <path d="M 120 40 Q 180 150 100 260" stroke="#E2E8F0" strokeWidth="10" fill="none" strokeLinecap="round" />
              <path d="M 220 50 Q 250 170 300 270" stroke="#E2E8F0" strokeWidth="10" fill="none" strokeLinecap="round" />

              {/* Walking Route Line */}
              <path
                d={INITIAL_CAMPUS_MAP.walkingRouteCoords}
                stroke="#EA580C"
                strokeWidth="4"
                strokeDasharray="6 4"
                fill="none"
                className="animate-pulse"
              />

              {/* Buildings */}
              {INITIAL_CAMPUS_MAP.buildings.map((b) => {
                const isSelected = selectedBuilding?.id === b.id;
                const isCafeteria = b.type === 'facility' && b.name.includes('Cafeteria');

                return (
                  <g
                    key={b.id}
                    transform={`translate(${b.x * 3.6}, ${b.y * 2.5})`}
                    onClick={() => setSelectedBuilding(b)}
                    className="cursor-pointer group"
                  >
                    <rect
                      x="-24"
                      y="-16"
                      width="48"
                      height="32"
                      rx="6"
                      fill={isCafeteria ? '#EA580C' : isSelected ? '#F97316' : '#FFFFFF'}
                      stroke={isCafeteria || isSelected ? '#C2410C' : '#CBD5E1'}
                      strokeWidth="2"
                      className="shadow-sm group-hover:scale-105 transition-transform"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill={isCafeteria || isSelected ? '#FFFFFF' : '#334155'}
                      fontSize="9"
                      fontWeight="bold"
                      className="pointer-events-none"
                    >
                      {b.name.split(' ')[0]}
                    </text>

                    {/* Pickup Pin Marker */}
                    {isCafeteria && (
                      <g transform="translate(0, -28)" className="animate-bounce">
                        <circle cx="0" cy="0" r="10" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
                        <path d="M -3 2 L 0 6 L 3 2" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Legend Overlay */}
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs rounded-xl p-2.5 shadow-sm border border-gray-200 text-[10px] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-gray-700">
                <span className="w-3 h-3 rounded-full bg-orange-600 inline-block"></span>
                <span>Pickup Point (Cafeteria)</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-gray-700">
                <span className="w-3 h-0.5 bg-orange-600 inline-block"></span>
                <span>Walking Route (350m)</span>
              </div>
            </div>

          </div>

          {/* Selected Building Details Tooltip */}
          {selectedBuilding && (
            <div className="bg-orange-50/80 rounded-2xl p-4 border border-orange-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-orange-700 uppercase">Selected Location</span>
                <h4 className="font-bold text-gray-900 text-sm">{selectedBuilding.name}</h4>
                <p className="text-xs text-gray-600">{selectedBuilding.description}</p>
              </div>
              <span className="bg-orange-600 text-white text-xs px-3 py-1 rounded-xl font-semibold">
                {selectedBuilding.type.toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Right: Pickup Details & Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-5">
            <h3 className="font-bold text-gray-900 text-base border-b border-gray-100 pb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-600" /> Pickup Logistics & Instructions
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Designated Spot:</span>
                <span className="font-bold text-gray-900">{INITIAL_CAMPUS_MAP.pickupPointName}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Scheduled Slot:</span>
                <span className="font-bold text-orange-600">{INITIAL_CAMPUS_MAP.pickupSlot}</span>
              </div>
              <div className="flex justify-between p-3 bg-gray-50 rounded-2xl">
                <span className="text-gray-500">Walking Distance / ETA:</span>
                <span className="font-bold text-gray-900">{INITIAL_CAMPUS_MAP.distanceMeters}m ({INITIAL_CAMPUS_MAP.etaMinutes} mins walk)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleCopyLocation}
                className="bg-gray-100 hover:bg-orange-50 text-gray-800 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 border border-gray-200 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-600" />}
                <span>{copied ? 'Copied!' : 'Copy Location'}</span>
              </button>

              <button
                onClick={() => setShowDirections(!showDirections)}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </button>
            </div>

            {/* Simulated Directions Panel */}
            {showDirections && (
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 space-y-2 text-xs text-orange-900 animate-in fade-in duration-200">
                <p className="font-bold">🧭 Walking Directions from Hostel Vindhyachal:</p>
                <ol className="list-decimal list-inside space-y-1 text-gray-700">
                  <li>Exit Hostel Gate towards Central Quadrangle (120m).</li>
                  <li>Walk straight past the Central Library on your right (180m).</li>
                  <li>Arrive at the Main College Cafeteria side entrance where Swiggy volunteers are stationed.</li>
                </ol>
              </div>
            )}
          </div>

          {/* Active Order Card or Empty State */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-4">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <QrCode className="w-4 h-4 text-orange-600" /> Active Order Context
            </h3>

            {activeOrder ? (
              <div className="space-y-3">
                <div className="p-4 bg-orange-50/70 rounded-2xl border border-orange-200/60 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold bg-orange-600 text-white px-2 py-0.5 rounded">
                      {activeOrder.id}
                    </span>
                    <span className="text-xs text-emerald-700 font-bold">Ready for Pickup</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{activeOrder.mealTitle}</h4>
                  <p className="text-xs text-gray-600">Restaurant: <strong>{activeOrder.restaurantName}</strong></p>
                </div>

                <button
                  onClick={() => onViewTicket(activeOrder)}
                  className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-xl text-xs shadow-md flex items-center justify-center gap-2 transition-colors"
                >
                  <QrCode className="w-4 h-4 text-orange-400" />
                  <span>Show QR Pickup Ticket</span>
                </button>
              </div>
            ) : (
              <div className="p-6 text-center space-y-3 bg-gray-50 rounded-2xl">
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
