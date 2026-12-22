import React, { useState } from 'react';
import { MapPin, Copy, Check, Sparkles, Users, Clock, ShieldCheck } from 'lucide-react';
import { Campus } from '../../types';

type DropPointOption = {
  name: string;
  building: string;
  slot: string;
  distanceMeters: number;
  etaMinutes: number;
  crowdLevel: 'Low' | 'Moderate' | 'High';
  crowdCount: number;
  isBestPick?: boolean;
};

type CampusDropPointSelectorV2Props = {
  selectedCampus: Campus;
  currentPickupPoint: string;
  onSelectPickupPoint: (pointName: string, slot: string) => void;
};

export const CampusDropPointSelectorV2: React.FC<CampusDropPointSelectorV2Props> = ({
  selectedCampus,
  currentPickupPoint,
  onSelectPickupPoint,
}) => {
  const [copied, setCopied] = useState(false);

  // Generate rich drop points for the selected campus
  const points: DropPointOption[] = [
    {
      name: selectedCampus.pickupPoints[0] || 'Main College Cafeteria',
      building: 'Main Central Dining Hall & Kiosk',
      slot: '1:15 PM - 1:30 PM',
      distanceMeters: 180,
      etaMinutes: 2,
      crowdLevel: 'Low',
      crowdCount: 8,
      isBestPick: true,
    },
    {
      name: selectedCampus.pickupPoints[1] || 'Hostel Block A Entrance',
      building: 'Residential Quad Archway',
      slot: '1:15 PM - 1:30 PM',
      distanceMeters: 320,
      etaMinutes: 4,
      crowdLevel: 'Moderate',
      crowdCount: 18,
    },
    {
      name: selectedCampus.pickupPoints[2] || 'Central Library Steps',
      building: 'Academic Plaza Staircase',
      slot: '1:30 PM - 1:45 PM',
      distanceMeters: 290,
      etaMinutes: 4,
      crowdLevel: 'High',
      crowdCount: 32,
    },
  ];

  const activePoint = points.find((p) => p.name === currentPickupPoint) || points[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(`${activePoint.name} (${activePoint.building}), ${selectedCampus.name} - Slot: ${activePoint.slot}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#FFF9F4] rounded-2xl p-4 border border-orange-200/80 shadow-xs space-y-3.5">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-gray-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-orange-600 shrink-0" />
          <span>Campus Pickup Point &amp; Logistics</span>
        </h4>
        <span className="text-[10px] text-gray-500">Pickup points are demo locations for the prototype.</span>
      </div>

      {/* Selectable Chips / Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {points.map((pt) => {
          const isSelected = pt.name === activePoint.name;
          const crowdColor =
            pt.crowdLevel === 'Low'
              ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
              : pt.crowdLevel === 'Moderate'
              ? 'text-amber-800 bg-amber-50 border-amber-200'
              : 'text-red-700 bg-red-50 border-red-200';

          return (
            <button
              key={pt.name}
              type="button"
              onClick={() => onSelectPickupPoint(pt.name, pt.slot)}
              className={`p-3 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                isSelected
                  ? 'border-orange-600 bg-white shadow-sm ring-2 ring-orange-500/20'
                  : 'border-gray-200 bg-white/60 hover:bg-white hover:border-orange-300'
              }`}
            >
              {pt.isBestPick && (
                <span className="absolute -top-2.5 right-3 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Best Pick
                </span>
              )}

              <div>
                <p className="font-bold text-gray-900 text-xs truncate">{pt.name}</p>
                <p className="text-[11px] text-gray-500 truncate mt-0.5">{pt.building}</p>
              </div>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100 text-[11px]">
                <span className="text-gray-600 font-medium">
                  🚶‍♂️ {pt.distanceMeters}m ({pt.etaMinutes}m)
                </span>
                <span className={`px-2 py-0.5 rounded-md font-bold border ${crowdColor}`}>
                  {pt.crowdLevel === 'Low' ? '🟢 Low' : pt.crowdLevel === 'Moderate' ? '🟡 Moderate' : '🔴 High'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Pickup Card & Instructions */}
      <div className="bg-white rounded-xl p-3 border border-orange-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="space-y-1 text-xs">
          <p className="font-bold text-gray-900">
            Selected Node: <span className="text-orange-700">{activePoint.name}</span>
          </p>
          <p className="text-gray-600 leading-tight">
            Pickup Instructions: Arrive within slot <strong>{activePoint.slot}</strong>. Show your QR ticket to the Swiggy campus volunteer.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[38px] bg-gray-100 hover:bg-orange-50 text-gray-800 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border border-gray-200 transition-colors shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-gray-600" />}
          <span>{copied ? 'Copied Location!' : 'Copy Pickup Point'}</span>
        </button>
      </div>
    </div>
  );
};
