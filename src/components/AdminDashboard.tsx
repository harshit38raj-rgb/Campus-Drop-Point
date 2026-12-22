import React, { useState } from 'react';
import { ShieldCheck, Users, ShoppingBag, TrendingUp, Compass, Plus, Trash2, Edit2, CheckCircle2, X } from 'lucide-react';
import { MealDrop, OrganizerStats } from '../types';
import { ORGANIZER_MOCK_STATS } from '../data/mockData';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';
import { getProgressPercent } from '../utils/mealHelpers';

type AdminDashboardProps = {
  mealDrops: MealDrop[];
  onDeleteDrop: (id: string) => void;
  onNavigateCreate: () => void;
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  mealDrops,
  onDeleteDrop,
  onNavigateCreate,
}) => {
  const [stats] = useState<OrganizerStats>(ORGANIZER_MOCK_STATS);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleEditNotice = (title: string) => {
    setFeedback(`Settings for "${title}" are up to date.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <ShieldCheck className="w-4 h-4 text-orange-300" />
            <span>Campus Organizer &amp; Admin Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Operations &amp; Analytics Dashboard</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            Monitor campus participation, manage meal drop fill rates, adjust pickup logistics, and oversee group order fulfillment.
          </p>
        </div>

        <button
          onClick={onNavigateCreate}
          className="min-h-[44px] bg-orange-700 hover:bg-orange-600 active:scale-[0.98] text-white font-bold px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 text-sm transition-all whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Meal Drop</span>
        </button>
      </div>

      {/* Inline Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-sm font-medium shadow-xs"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
            className="min-w-[36px] min-h-[36px] rounded-xl hover:bg-emerald-100 flex items-center justify-center text-emerald-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-600 font-semibold block">Total Participants</span>
          <h3 className="text-2xl font-black text-gray-900 tabular-nums">{stats.totalParticipants}</h3>
          <p className="text-xs text-emerald-700 font-semibold">+18% this week</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
            <Compass className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-600 font-semibold block">Active Meal Drops</span>
          <h3 className="text-2xl font-black text-gray-900 tabular-nums">{mealDrops.length}</h3>
          <p className="text-xs text-orange-700 font-semibold">Across 4 campuses</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-600 font-semibold block">Total Orders Fulfilled</span>
          <h3 className="text-2xl font-black text-gray-900 tabular-nums">{stats.totalOrders}</h3>
          <p className="text-xs text-emerald-700 font-semibold">88.5% drop fill rate</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
          <span className="text-xs text-gray-600 font-semibold block">Student Savings Delivered</span>
          <h3 className="text-2xl font-black text-emerald-700 tabular-nums">₹{stats.totalSavingsDelivered.toLocaleString()}</h3>
          <p className="text-xs text-gray-600">Avg ₹45 saved per order</p>
        </div>
      </div>

      {/* Active Drops Management Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Active Meal Drops Management</h2>
            <p className="text-sm text-gray-600">Review participants, update targets, or close drops manually.</p>
          </div>
          <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3.5 py-1.5 rounded-full self-start sm:self-auto whitespace-nowrap">
            {mealDrops.length} Active Drops
          </span>
        </div>

        {mealDrops.length === 0 ? (
          <div className="text-center py-12 px-4 bg-orange-50/40 rounded-2xl border border-dashed border-orange-200 space-y-3">
            <p className="text-sm font-semibold text-gray-800">No active meal drops right now.</p>
            <p className="text-sm text-gray-600">Create a new drop to open group ordering for your campus.</p>
            <button
              type="button"
              onClick={onNavigateCreate}
              className="min-h-[44px] bg-orange-700 hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Create Meal Drop</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-xs font-bold text-gray-600 uppercase tracking-wider">
                  <th className="py-3 px-4">Meal Title</th>
                  <th className="py-3 px-4">Restaurant</th>
                  <th className="py-3 px-4">Price (Drop / Orig)</th>
                  <th className="py-3 px-4">Participants</th>
                  <th className="py-3 px-4">Pickup Point</th>
                  <th className="py-3 px-4 text-right">Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {mealDrops.map((drop) => {
                  const progressPct = getProgressPercent(drop.currentParticipants, drop.targetParticipants);
                  return (
                    <tr key={drop.id} className="hover:bg-orange-50/40 transition-colors">
                      <td className="py-4 px-4 min-w-[260px]">
                        <div className="flex items-center gap-3">
                          <FoodImage
                            src={drop.image}
                            alt={drop.imageAlt || drop.title}
                            category={drop.imageCategory}
                            titleHint={drop.title}
                            containerClassName="w-12 h-12 rounded-xl border border-orange-100 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <DietDot dietType={drop.dietType} showLabel={false} />
                              <span className="font-bold text-gray-900 truncate block max-w-[220px]">
                                {drop.title}
                              </span>
                            </div>
                            <span className="text-xs text-gray-600 block mt-0.5">{drop.category} • {drop.pickupSlot}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-700 text-sm whitespace-nowrap">{drop.restaurantName}</td>
                      <td className="py-4 px-4 whitespace-nowrap tabular-nums">
                        <span className="font-extrabold text-orange-700">₹{drop.dropPrice}</span>
                        <span className="text-xs text-gray-500 line-through ml-1.5">₹{drop.originalPrice}</span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-900 tabular-nums">
                            {drop.currentParticipants}/{drop.targetParticipants}
                          </span>
                          <div className="w-16 bg-gray-200 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-orange-600 h-full rounded-full transition-all duration-300"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs text-gray-700 whitespace-nowrap">{drop.pickupPoint}</td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditNotice(drop.title)}
                            title="Edit Drop"
                            aria-label={`Edit ${drop.title}`}
                            className="min-w-[40px] min-h-[40px] rounded-xl bg-gray-100 hover:bg-orange-100 active:scale-95 text-gray-700 transition-all inline-flex items-center justify-center"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteDrop(drop.id)}
                            title="Close / Delete Drop"
                            aria-label={`Delete ${drop.title}`}
                            className="min-w-[40px] min-h-[40px] rounded-xl bg-red-50 hover:bg-red-100 active:scale-95 text-red-700 transition-all inline-flex items-center justify-center"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
