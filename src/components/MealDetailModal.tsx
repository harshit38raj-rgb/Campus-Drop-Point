import React, { useState } from 'react';
import { Star, Clock, Users, MapPin, ShieldCheck, CheckCircle2, Sparkles, Minus, Plus, AlertTriangle } from 'lucide-react';
import { MealDrop, Order, UserProfile } from '../types';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';
import { calculateOrderBreakdown, getProgressPercent } from '../utils/mealHelpers';
import { CampusDropPointSelectorV2 } from './v2/CampusDropPointSelectorV2';
import { getStoredCampus } from '../utils/storage';

type MealDetailModalProps = {
  drop: MealDrop;
  onClose: () => void;
  onJoinDrop: (newOrder: Order, updatedDrop: MealDrop, updatedProfile: UserProfile) => void;
  userProfile: UserProfile;
};

export const MealDetailModal: React.FC<MealDetailModalProps> = ({
  drop,
  onClose,
  onJoinDrop,
  userProfile,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'swiggy_money' | 'upi'>('swiggy_money');
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const selectedCampus = getStoredCampus();
  const [selectedPickupPoint, setSelectedPickupPoint] = useState(drop.pickupPoint);
  const [selectedPickupSlot, setSelectedPickupSlot] = useState(drop.pickupSlot);

  const breakdown = calculateOrderBreakdown(drop, quantity);
  const progressPercent = getProgressPercent(drop.currentParticipants, drop.targetParticipants);

  const handleConfirmOrder = () => {
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: orderId,
      dropId: drop.id,
      mealTitle: drop.title,
      restaurantName: drop.restaurantName,
      quantity: breakdown.quantity,
      totalPaid: breakdown.finalTotal,
      originalTotal: drop.originalPrice * breakdown.quantity,
      savings: breakdown.totalSavings,
      date: 'Just now',
      status: 'Active',
      pickupPoint: selectedPickupPoint,
      pickupSlot: selectedPickupSlot,
      rewardPointsEarned: breakdown.rewardPointsEarned,
      qrCode: `CMD-QR-${orderId}-SECURE-VERIFIED`,
    };

    const nextParticipants = drop.currentParticipants + breakdown.quantity;
    const updatedDrop: MealDrop = {
      ...drop,
      currentParticipants: nextParticipants,
      status: nextParticipants >= drop.targetParticipants ? 'Target Reached' : drop.status,
    };

    const updatedProfile: UserProfile = {
      ...userProfile,
      rewardPoints: userProfile.rewardPoints + breakdown.rewardPointsEarned,
      dropsCompleted: userProfile.dropsCompleted + 1,
      totalSaved: userProfile.totalSaved + breakdown.totalSavings,
    };

    setCreatedOrder(newOrder);
    setIsSuccess(true);
    onJoinDrop(newOrder, updatedDrop, updatedProfile);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="meal-modal-title"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-orange-100 my-6">
        {isSuccess && createdOrder ? (
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="inline-block bg-emerald-50 text-emerald-800 font-bold text-xs px-3 py-1 rounded-full">
                Demo Order Confirmed Successfully!
              </span>
              <h2 id="meal-modal-title" className="text-2xl font-black text-gray-900">
                You've Joined the Meal Drop!
              </h2>
              <p className="text-sm text-gray-700 max-w-md mx-auto leading-relaxed">
                Your order is secured. Group progress has been updated instantly. Collect your meal at{' '}
                <strong>{drop.pickupPoint}</strong> during slot <strong>{drop.pickupSlot}</strong>.
              </p>
            </div>

            <div className="bg-orange-50/70 rounded-2xl p-4 text-left border border-orange-200 space-y-2.5 text-sm">
              <div className="flex justify-between gap-2 font-semibold">
                <span className="text-gray-600">Order ID:</span>
                <span className="text-orange-900 tabular-nums">{createdOrder.id}</span>
              </div>
              <div className="flex justify-between gap-2 font-semibold">
                <span className="text-gray-600 shrink-0">Meal:</span>
                <span className="text-gray-900 text-right">{createdOrder.mealTitle}</span>
              </div>
              <div className="flex justify-between gap-2 font-semibold">
                <span className="text-gray-600">Total Paid (Demo):</span>
                <span className="text-emerald-800 font-bold tabular-nums">
                  ₹{createdOrder.totalPaid} (Saved ₹{createdOrder.savings})
                </span>
              </div>
              <div className="flex justify-between gap-2 font-semibold">
                <span className="text-gray-600">Reward Points Earned:</span>
                <span className="text-orange-700 font-bold tabular-nums">+{createdOrder.rewardPointsEarned} pts</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3.5 min-h-[48px] rounded-2xl shadow-lg transition-colors text-sm"
            >
              View My Orders & Pickup Ticket
            </button>
          </div>
        ) : (
          <div>
            {/* Header Image */}
            <div className="relative aspect-[16/9] max-h-64 w-full overflow-hidden bg-orange-100">
              <FoodImage
                src={drop.image}
                alt={drop.imageAlt || drop.title}
                category={drop.imageCategory}
                titleHint={drop.title}
                loading="eager"
                containerClassName="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

              <button
                onClick={onClose}
                aria-label="Close meal details"
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center font-bold transition-colors"
              >
                ✕
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-orange-700 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    {drop.category}
                  </span>
                  <span className="bg-emerald-700 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    Save {drop.savingsPercent}%
                  </span>
                </div>
                <h2 id="meal-modal-title" className="text-lg sm:text-2xl font-black leading-snug">
                  {drop.title}
                </h2>
                <p className="text-xs sm:text-sm text-orange-100 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                  <strong>{drop.restaurantName}</strong> ({drop.restaurantRating} ★ hygiene verified)
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5 max-h-[58vh] overflow-y-auto">
              {/* Description & Ingredients */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <DietDot dietType={drop.dietType} />
                  <span className="text-xs font-semibold text-gray-600">Slot: {drop.pickupSlot}</span>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed">{drop.description}</p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {drop.ingredients.map((ing, i) => (
                    <span key={i} className="text-xs font-medium bg-gray-100 text-gray-800 px-2.5 py-1 rounded-lg">
                      {ing}
                    </span>
                  ))}
                </div>

                {drop.allergens && drop.allergens.length > 0 && (
                  <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-center gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>
                      <strong>Allergen note:</strong> {drop.allergens.join(', ')}
                    </span>
                  </p>
                )}
              </div>

              {/* Group Progress Status Box */}
              <div className="bg-orange-50/80 rounded-2xl p-4 border border-orange-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm tabular-nums">
                  <span className="font-bold text-gray-900 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-orange-700 shrink-0" />
                    {drop.currentParticipants} students have joined
                  </span>
                  <span className="text-orange-800 font-bold">Target: {drop.targetParticipants} students</span>
                </div>

                <div className="w-full bg-orange-200/70 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-orange-600 to-amber-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-gray-700 pt-0.5">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-orange-700 shrink-0" />
                    Closes in <strong>{drop.closingTimeMinutes} minutes</strong>
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                    <MapPin className="w-4 h-4 shrink-0" /> {selectedPickupPoint}
                  </span>
                </div>
              </div>

              {/* Campus Drop Point Selector V2 */}
              <CampusDropPointSelectorV2
                selectedCampus={selectedCampus}
                currentPickupPoint={selectedPickupPoint}
                onSelectPickupPoint={(ptName, slot) => {
                  setSelectedPickupPoint(ptName);
                  setSelectedPickupSlot(slot);
                }}
              />

              {/* Quantity Selector */}
              <div className="flex items-center justify-between gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-200">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Select Quantity</h4>
                  <p className="text-xs text-gray-600">Order multiple meals for study groups</p>
                </div>
                <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-gray-200 shadow-xs">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-orange-100 text-gray-800 flex items-center justify-center font-bold transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-gray-900 text-base w-7 text-center tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-orange-100 text-gray-800 flex items-center justify-center font-bold transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Transparent Price Breakdown */}
              <div className="bg-white rounded-2xl p-4 border border-gray-200 space-y-2.5 text-sm tabular-nums">
                <h4 className="font-bold text-gray-900 text-sm mb-1">Transparent Price Breakdown</h4>
                <div className="flex justify-between text-gray-700">
                  <span>
                    Meal Price ({breakdown.quantity}× ₹{drop.dropPrice})
                  </span>
                  <span className="font-medium text-gray-900">₹{breakdown.totalMealPrice}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Platform Fee</span>
                  <span className="font-medium text-gray-900">₹{breakdown.platformFee}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Taxes (5% GST)</span>
                  <span className="font-medium text-gray-900">₹{breakdown.taxes}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Campus Delivery / Pickup Fee</span>
                  <span className="font-bold text-emerald-700">FREE (Group Drop)</span>
                </div>
                <div className="pt-2 border-t border-gray-100 flex justify-between font-bold text-base">
                  <span className="text-gray-900">Total Demo Payable</span>
                  <span className="text-orange-700">₹{breakdown.finalTotal}</span>
                </div>
                <div className="bg-emerald-50 text-emerald-900 p-3 rounded-xl font-semibold flex items-center justify-between text-sm">
                  <span>Total Student Savings</span>
                  <span className="font-black text-emerald-800">₹{breakdown.totalSavings} saved!</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <h4 className="font-bold text-gray-900 text-sm">Simulated Payment Method</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod('swiggy_money')}
                    className={`p-3.5 min-h-[52px] rounded-2xl border text-left transition-colors ${
                      paymentMethod === 'swiggy_money'
                        ? 'border-orange-600 bg-orange-50 text-orange-950 font-bold'
                        : 'border-gray-200 text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    <p className="text-sm">Swiggy Money</p>
                    <p className="text-xs text-gray-600 font-normal">Balance: ₹1,250 available</p>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3.5 min-h-[52px] rounded-2xl border text-left transition-colors ${
                      paymentMethod === 'upi'
                        ? 'border-orange-600 bg-orange-50 text-orange-950 font-bold'
                        : 'border-gray-200 text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    <p className="text-sm">Campus UPI / GPay</p>
                    <p className="text-xs text-gray-600 font-normal">Instant Simulated Pay</p>
                  </button>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
                  <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong>Full Refund Guarantee:</strong> If this group drop fails to meet the minimum group size by closing time, your demo payment is refunded instantly.
                  </div>
                </div>

                <p className="text-xs text-center text-gray-500">
                  Demo checkout. No real card or bank information is collected.
                </p>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="p-4 sm:px-6 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-4">
              <div className="tabular-nums">
                <span className="text-xs text-gray-600">Total Payable</span>
                <p className="text-xl font-black text-gray-900">₹{breakdown.finalTotal}</p>
              </div>

              <button
                onClick={handleConfirmOrder}
                className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-6 sm:px-8 py-3.5 min-h-[48px] rounded-2xl shadow-lg flex items-center gap-2 text-sm transition-transform active:scale-[0.98] whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Confirm Order & Join Drop</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
