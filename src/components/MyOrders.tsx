import React, { useState } from 'react';
import { ShoppingBag, QrCode, ArrowRight } from 'lucide-react';
import { Order, MealDrop } from '../types';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';

type MyOrdersProps = {
  orders: Order[];
  mealDrops: MealDrop[];
  onSelectTrack: (order: Order, drop: MealDrop) => void;
  onViewTicket: (order: Order) => void;
  onExploreMore: () => void;
};

export const MyOrders: React.FC<MyOrdersProps> = ({
  orders,
  mealDrops,
  onSelectTrack,
  onViewTicket,
  onExploreMore,
}) => {
  const [activeTab, setActiveTab] = useState<'Active' | 'Upcoming' | 'Completed' | 'Cancelled'>('Active');

  const filteredOrders = orders.filter((order) => {
    if (activeTab === 'Active' || activeTab === 'Upcoming')
      return order.status === 'Active' || order.status === 'Target Reached';
    if (activeTab === 'Completed')
      return order.status === 'Completed' || order.status === 'Ready for Pickup';
    return order.status === 'Cancelled';
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">My Orders & Meal Drops</h1>
          <p className="text-sm text-gray-600 mt-1">
            Track your group orders, view pickup tickets, and collect your meals.
          </p>
        </div>

        <button
          onClick={onExploreMore}
          className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-5 py-3 min-h-[44px] rounded-xl text-sm shadow-md transition-colors flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
        >
          <span>Explore More Drops</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2 overflow-x-auto scrollbar-none">
        {(['Active', 'Upcoming', 'Completed', 'Cancelled'] as const).map((tab) => {
          const isSelected = activeTab === tab;
          const count = orders.filter((o) => {
            if (tab === 'Active') return o.status === 'Active';
            if (tab === 'Upcoming') return o.status === 'Target Reached';
            if (tab === 'Completed') return o.status === 'Completed' || o.status === 'Ready for Pickup';
            return o.status === 'Cancelled';
          }).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap flex items-center gap-2 ${
                isSelected
                  ? 'bg-orange-700 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-900'
              }`}
            >
              <span>{tab} Drops</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-xs tabular-nums ${
                  isSelected ? 'bg-orange-800 text-white' : 'bg-gray-200 text-gray-800'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const relatedDrop = mealDrops.find((d) => d.id === order.dropId) || mealDrops[0];
            return (
              <article
                key={order.id}
                className="bg-white rounded-3xl p-4 sm:p-6 shadow-md border border-orange-100 hover:border-orange-300 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
              >
                <div className="flex items-start gap-4 flex-1 min-w-0 w-full">
                  <FoodImage
                    src={relatedDrop.image}
                    alt={relatedDrop.imageAlt || order.mealTitle}
                    category={relatedDrop.imageCategory}
                    titleHint={order.mealTitle}
                    containerClassName="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shrink-0 shadow-xs"
                  />

                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-orange-100 text-orange-900 font-bold text-xs px-2.5 py-0.5 rounded-full tabular-nums">
                        {order.id}
                      </span>
                      <span className="text-xs text-gray-500">· {order.date}</span>
                      <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-2.5 py-0.5 rounded-full tabular-nums">
                        Saved ₹{order.savings}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <DietDot dietType={relatedDrop.dietType} showLabel={false} />
                      <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-snug">
                        {order.mealTitle}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600">
                      Restaurant: <strong className="text-gray-800">{order.restaurantName}</strong>
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-gray-700 pt-0.5">
                      <span>
                        Pickup: <strong>{order.pickupPoint}</strong>
                      </span>
                      <span>
                        Slot: <strong>{order.pickupSlot}</strong>
                      </span>
                      <span className="tabular-nums">
                        Qty: <strong>{order.quantity}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end pt-4 md:pt-0 border-t md:border-t-0 border-gray-100 shrink-0">
                  <div className="text-left md:text-right mr-2 tabular-nums">
                    <span className="text-xs text-gray-500 block">Paid</span>
                    <p className="text-lg font-black text-gray-900">₹{order.totalPaid}</p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => onViewTicket(order)}
                      className="bg-gray-100 hover:bg-orange-50 text-gray-900 font-bold px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm flex items-center gap-1.5 transition-colors border border-gray-200 whitespace-nowrap"
                    >
                      <QrCode className="w-4 h-4 text-orange-700 shrink-0" />
                      <span>View Ticket</span>
                    </button>

                    <button
                      onClick={() => onSelectTrack(order, relatedDrop)}
                      className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-4 sm:px-5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm shadow-sm flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>Track Group</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-10 sm:p-12 text-center space-y-4 border border-orange-100 shadow-sm max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No {activeTab.toLowerCase()} orders</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            You don't have any orders in this tab right now. Explore available campus meal drops and join your peers!
          </p>
          <button
            onClick={onExploreMore}
            className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-6 py-3 min-h-[44px] rounded-xl text-sm shadow-sm"
          >
            Explore Meal Drops
          </button>
        </div>
      )}
    </div>
  );
};
