import React, { useState } from 'react';
import { TrendingUp, Truck, Leaf, DollarSign, Users, Sliders, ShieldCheck } from 'lucide-react';

export const FulfilmentSimulator: React.FC = () => {
  const [studentCount, setStudentCount] = useState<number>(25);
  const [deliveryCostPerTrip, setDeliveryCostPerTrip] = useState<number>(40);
  const [ordersPerTripIndividual, setOrdersPerTripIndividual] = useState<number>(1);
  const [avgMealPrice, setAvgMealPrice] = useState<number>(150);
  const [groupDiscountPercent, setGroupDiscountPercent] = useState<number>(30);

  // Math calculations
  const individualTrips = studentCount;
  const dropTrips = 1;
  const tripsSaved = individualTrips - dropTrips;
  const individualDeliverySpent = individualTrips * (deliveryCostPerTrip / ordersPerTripIndividual);
  const dropDeliverySpent = dropTrips * (deliveryCostPerTrip / Math.max(1, Math.round(studentCount * 0.8)));
  const totalDeliveryCostSaved = Math.max(0, individualDeliverySpent - dropDeliverySpent);
  const foodDiscountTotal = studentCount * avgMealPrice * (groupDiscountPercent / 100);
  const totalStudentSavings = totalDeliveryCostSaved + foodDiscountTotal;
  const avgSavingsPerStudent = Math.round(totalStudentSavings / studentCount);
  const co2AvoidedKg = Math.round(tripsSaved * 0.35 * 10) / 10;
  const packagingSavedPlasticGrams = studentCount * 12;

  return (
    <div className="space-y-8 p-4 sm:p-6 bg-gradient-to-b from-[#FFF9F4] to-white rounded-3xl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <Truck className="w-4 h-4 text-orange-300" />
            <span>Hyperlocal Logistics Efficiency Simulator</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Delivery Efficiency &amp; Trips Saved Simulator</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            Visualize how consolidating student orders into scheduled campus drops slashes delivery trips, cuts CO₂ emissions, and maximizes student savings.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center min-w-[200px]">
          <span className="text-xs text-orange-200 uppercase font-bold tracking-wider">Trips Saved Today</span>
          <div className="text-3xl sm:text-4xl font-black text-emerald-400 mt-1">-{tripsSaved} Trips</div>
          <p className="text-[11px] text-orange-100 mt-1">97.6% Route Efficiency</p>
        </div>
      </div>

      {/* Main Grid: Controls & Side-by-Side Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Drawer / Controls */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 shadow-xl border border-orange-100 space-y-6">
          <div className="flex items-center gap-2 font-bold text-gray-900 text-base border-b pb-3">
            <Sliders className="w-5 h-5 text-orange-600" />
            <span>Simulation Parameters</span>
          </div>

          <div className="space-y-5 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between font-bold text-gray-800">
                <span>Number of Students in Drop:</span>
                <span className="text-orange-600 text-sm tabular-nums">{studentCount} Students</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={studentCount}
                onChange={(e) => setStudentCount(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-bold text-gray-800">
                <span>Base Delivery Cost per Trip (₹):</span>
                <span className="text-orange-600 text-sm tabular-nums">₹{deliveryCostPerTrip}</span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                step="5"
                value={deliveryCostPerTrip}
                onChange={(e) => setDeliveryCostPerTrip(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-bold text-gray-800">
                <span>Average Meal Price (₹):</span>
                <span className="text-orange-600 text-sm tabular-nums">₹{avgMealPrice}</span>
              </div>
              <input
                type="range"
                min="100"
                max="300"
                step="10"
                value={avgMealPrice}
                onChange={(e) => setAvgMealPrice(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-bold text-gray-800">
                <span>Group Discount Percentage (%):</span>
                <span className="text-orange-600 text-sm tabular-nums">{groupDiscountPercent}%</span>
              </div>
              <input
                type="range"
                min="15"
                max="45"
                step="5"
                value={groupDiscountPercent}
                onChange={(e) => setGroupDiscountPercent(Number(e.target.value))}
                className="w-full accent-orange-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-orange-50 p-4 rounded-2xl text-[11px] text-orange-950 space-y-1.5 border border-orange-200">
            <p className="font-bold">Model Assumptions:</p>
            <p>Individual orders require 1 delivery rider trip per student. Campus meal drops consolidate up to 50 student meals into 1 bulk transit to a campus pickup quad.</p>
          </div>
        </div>

        {/* Right Panel: Side-by-Side Comparison & Live Impact Metrics */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Individual Orders Card */}
            <div className="bg-white rounded-3xl p-6 shadow-md border border-red-100 space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
                  Traditional: Individual Orders
                </span>
                <span className="text-xl font-black text-red-600">{individualTrips} Trips</span>
              </div>
              <p className="text-xs text-gray-600">
                {studentCount} separate delivery riders navigating campus gates, parking, and hostel stairs individually.
              </p>
              <div className="space-y-2 pt-2 border-t text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Total Delivery Surcharges:</span>
                  <span className="font-bold text-red-600">₹{Math.round(individualDeliverySpent)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Student Bulk Discounts:</span>
                  <span className="font-bold text-gray-400">₹0 (Full Price)</span>
                </div>
              </div>
            </div>

            {/* Campus Meal Drop Card */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-6 shadow-md border-2 border-orange-500/40 space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase shadow-sm">
                  Swiggy Campus Meal Drop
                </span>
                <span className="text-xl font-black text-orange-700">1 Bulk Trip</span>
              </div>
              <p className="text-xs text-gray-700 font-medium">
                1 consolidated bulk transit to the campus quad with volunteer distribution, slashing congestion and fees.
              </p>
              <div className="space-y-2 pt-2 border-t border-orange-200 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Consolidated Delivery Cost:</span>
                  <span className="font-bold text-emerald-700">₹{Math.round(dropDeliverySpent)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Student Savings:</span>
                  <span className="font-bold text-emerald-700">₹{Math.round(totalStudentSavings)} (Avg ₹{avgSavingsPerStudent}/student)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Aggregate Impact Counters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-1 text-center">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mx-auto mb-2">
                <DollarSign className="w-5 h-5" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Total Student Savings</span>
              <h3 className="text-2xl font-black text-emerald-700 tabular-nums">₹{Math.round(totalStudentSavings).toLocaleString()}</h3>
              <p className="text-[11px] text-gray-500">Avg ₹{avgSavingsPerStudent} saved per drop</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-1 text-center">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mx-auto mb-2">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Estimated CO₂ Avoided</span>
              <h3 className="text-2xl font-black text-emerald-700 tabular-nums">{co2AvoidedKg} kg</h3>
              <p className="text-[11px] text-gray-500">Lower campus carbon footprint</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-1 text-center">
              <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold mx-auto mb-2">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-xs text-gray-500 font-medium">Packaging Plastic Saved</span>
              <h3 className="text-2xl font-black text-gray-900 tabular-nums">{packagingSavedPlasticGrams} g</h3>
              <p className="text-[11px] text-gray-500">Bulk containers vs single packs</p>
            </div>
          </div>

          {/* Legal Disclaimer */}
          <div className="bg-gray-50 rounded-2xl p-4 text-[11px] text-gray-500 text-center border">
            Simulated prototype data. Actual savings depend on restaurant discounts, delivery economics, and Swiggy operating costs.
          </div>

        </div>

      </div>

    </div>
  );
};
