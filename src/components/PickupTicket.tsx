import React, { useState } from 'react';
import { QrCode, MapPin, Clock, ArrowLeft, ShieldCheck, CheckCircle2, Sparkles, Smartphone } from 'lucide-react';
import { Order, Campus, MealDrop } from '../types';
import { SharedBowlLogo } from './SharedBowlLogo';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';

type PickupTicketProps = {
  order: Order;
  selectedCampus: Campus;
  drop?: MealDrop;
  onBack: () => void;
  onViewMap: () => void;
};

export const PickupTicket: React.FC<PickupTicketProps> = ({
  order,
  selectedCampus,
  drop,
  onBack,
  onViewMap,
}) => {
  const [lockerUnlocked, setLockerUnlocked] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setLockerUnlocked(true);
    }, 1200);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-6 pb-24 animate-in fade-in duration-200">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-bold text-orange-800 hover:text-orange-900 bg-orange-50 px-4 py-2.5 min-h-[44px] rounded-xl border border-orange-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Orders</span>
      </button>

      {/* Ticket Card */}
      <div className="bg-white rounded-3xl shadow-2xl border border-orange-100 overflow-hidden relative">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-6 text-center space-y-3 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex justify-center">
            <div className="bg-white/15 backdrop-blur-xs px-3 py-1 rounded-full">
              <SharedBowlLogo size="sm" variant="short" />
            </div>
          </div>

          {drop && (
            <div className="flex justify-center pt-1">
              <FoodImage
                src={drop.image}
                alt={drop.imageAlt || order.mealTitle}
                category={drop.imageCategory}
                titleHint={order.mealTitle}
                containerClassName="w-24 h-24 rounded-2xl border-2 border-white/40 shadow-md"
              />
            </div>
          )}

          <div className="space-y-1">
            <h2 className="text-xl font-black leading-snug">{order.mealTitle}</h2>
            <div className="flex items-center justify-center gap-2 text-sm text-white/95">
              <span>Restaurant: {order.restaurantName}</span>
            </div>
          </div>
        </div>

        {/* QR Code Simulation Area & Smart Locker Feature */}
        <div className="p-6 sm:p-8 text-center space-y-5 bg-orange-50/40 border-b border-orange-100">
          <div className="w-48 h-48 bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-4 mx-auto flex flex-col items-center justify-center relative">
            <QrCode className="w-36 h-36 text-gray-900" />
            <span className="absolute bg-orange-700 text-white text-xs font-bold px-2.5 py-0.5 rounded uppercase">
              Secure QR
            </span>
          </div>

          <div>
            <p className="text-xs text-gray-600">Unique Order ID</p>
            <p className="text-lg font-black text-gray-900 tracking-wider font-mono tabular-nums">{order.id}</p>
          </div>

          {/* Smart Locker QR Scanner Simulation */}
          <div className="bg-white p-4 rounded-2xl border border-orange-200 shadow-sm space-y-3">
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-orange-900">
              <Smartphone className="w-4 h-4 text-orange-600" />
              <span>Smart Campus Gate Locker Integration</span>
            </div>

            {lockerUnlocked ? (
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs font-bold text-emerald-800 flex items-center justify-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Locker #4 Unlocked Successfully! Enjoy your meal 🍜</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSimulateScan}
                disabled={isScanning}
                className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isScanning ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-amber-200" />
                    <span>Scanning at Campus Smart Gate...</span>
                  </>
                ) : (
                  <>
                    <QrCode className="w-4 h-4" />
                    <span>Simulate Smart Locker Scan</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Details & Pickup Instructions */}
        <div className="p-5 sm:p-6 space-y-4 text-sm">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 space-y-3 shadow-xs">
            {drop && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-600">Dietary Type:</span>
                <DietDot dietType={drop.dietType} />
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-600">Campus College:</span>
              <span className="font-bold text-gray-900 text-right">{selectedCampus.name}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-600">Pickup Location:</span>
              <span className="font-bold text-orange-800 flex items-center gap-1 text-right">
                <MapPin className="w-3.5 h-3.5 text-orange-700 shrink-0" />
                {order.pickupPoint}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-600">Scheduled Slot:</span>
              <span className="font-bold text-gray-900 flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-orange-700 shrink-0" />
                {order.pickupSlot}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-gray-600">Quantity:</span>
              <span className="font-bold text-gray-900 tabular-nums">{order.quantity} Meal(s)</span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100 tabular-nums">
              <span className="text-gray-600">Demo Amount Paid:</span>
              <span className="font-bold text-emerald-800">
                ₹{order.totalPaid} (Saved ₹{order.savings})
              </span>
            </div>
          </div>

          {/* Instructions box */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 space-y-3 text-orange-950">
            <div className="flex items-center gap-1.5 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-orange-700 shrink-0" />
              <span>Collection Instructions</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              Your food is prepared in bulk and delivered directly to the campus pickup point or smart delivery locker. Show this QR ticket or use the gate scanner to collect your meal instantly.
            </p>

            <button
              onClick={onViewMap}
              className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 min-h-[48px] rounded-xl text-sm shadow-md flex items-center justify-center gap-2 transition-colors mt-2"
            >
              <span>View on Campus Pickup Map</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500">
            Simulated pickup ticket for student innovation challenge prototype. No real scanning required.
          </p>
        </div>
      </div>
    </div>
  );
};
