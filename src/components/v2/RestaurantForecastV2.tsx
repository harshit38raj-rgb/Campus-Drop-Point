import React, { useState } from 'react';
import { TrendingUp, Clock, CheckCircle2, ShieldCheck, Utensils, BarChart3 } from 'lucide-react';
import { RESTAURANT_FORECASTS_V2, RestaurantForecastItem } from '../../data/forecastV2';

export const RestaurantForecastV2: React.FC = () => {
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string>(RESTAURANT_FORECASTS_V2[0].restaurantId);

  const forecast = RESTAURANT_FORECASTS_V2.find((r) => r.restaurantId === selectedRestaurantId) || RESTAURANT_FORECASTS_V2[0];

  const maxOrders = Math.max(...forecast.hourlyDemand.map((h) => h.orders));

  return (
    <div className="space-y-8 p-4 sm:p-6 bg-gradient-to-b from-[#FFF9F4] to-white rounded-3xl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <BarChart3 className="w-4 h-4 text-orange-300" />
            <span>Restaurant Partner Analytics &amp; Demand Forecast</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Restaurant Partner Demand Forecast</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            Support the business case with real-time restaurant demand predictions, hourly slot distributions, and prep readiness checklists.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center min-w-[200px]">
          <span className="text-xs text-orange-200 uppercase font-bold tracking-wider">Expected Bulk Volume</span>
          <div className="text-3xl sm:text-4xl font-black text-white mt-1">{forecast.expectedOrdersDrop} Orders</div>
          <p className="text-[11px] text-orange-100 mt-1">Single Batch Handover</p>
        </div>
      </div>

      {/* Restaurant Selector Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none bg-white p-4 rounded-2xl shadow-sm border border-orange-100">
        <span className="text-xs font-bold text-gray-600 whitespace-nowrap">Select Partner Kitchen:</span>
        {RESTAURANT_FORECASTS_V2.map((r) => (
          <button
            key={r.restaurantId}
            type="button"
            onClick={() => setSelectedRestaurantId(r.restaurantId)}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedRestaurantId === r.restaurantId
                ? 'bg-orange-600 text-white shadow-xs'
                : 'bg-gray-100 text-gray-700 hover:bg-orange-50'
            }`}
          >
            {r.restaurantName}
          </button>
        ))}
      </div>

      {/* Main Grid: Forecast Bar Chart & Prep Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Hourly Demand Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Hourly Demand Distribution</h3>
              <p className="text-xs text-gray-500">Peak window: <strong className="text-orange-600">{forecast.peakWindow}</strong></p>
            </div>
            <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full">
              Prep Starts: {forecast.prepStartTime}
            </span>
          </div>

          {/* SVG / Flex Bar Chart */}
          <div className="space-y-4 pt-4">
            {forecast.hourlyDemand.map((slot, idx) => {
              const heightPct = Math.round((slot.orders / maxOrders) * 100);
              const isPeak = slot.hour.includes('Peak');

              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-gray-700">
                    <span>{slot.hour}</span>
                    <span className={isPeak ? 'text-orange-600 font-black' : 'text-gray-900'}>{slot.orders} Orders</span>
                  </div>
                  <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${isPeak ? 'bg-orange-600' : 'bg-emerald-600'}`}
                      style={{ width: `${Math.max(8, heightPct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-orange-50/70 p-4 rounded-2xl border border-orange-200 text-xs text-orange-950 space-y-2">
            <h4 className="font-bold flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              <span>Key Business Benefits for {forecast.restaurantName}:</span>
            </h4>
            <ul className="space-y-1 text-gray-700">
              {forecast.businessBenefits.map((ben, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-orange-600 font-bold">•</span>
                  <span>{ben}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Prep Readiness Checklist */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Kitchen Prep Readiness</h3>
              <p className="text-xs text-gray-500">Pre-batch staging checklist</p>
            </div>
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>

          <div className="space-y-3">
            {forecast.prepReadinessChecklist.map((item, idx) => (
              <div key={idx} className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <span className="text-xs font-semibold text-emerald-950 leading-relaxed">{item.task}</span>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 text-[11px] text-gray-500 text-center border">
            Rule-based demand modeling based on campus lecture schedules and hostel dinner peak hours.
          </div>
        </div>

      </div>

    </div>
  );
};
