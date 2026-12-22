import React from 'react';
import { Layers, ShieldCheck, CheckCircle2, Zap, Utensils, Truck, DollarSign, Compass } from 'lucide-react';

export const SwiggyEcosystemV2: React.FC = () => {
  const ecosystemTiles = [
    {
      title: 'Restaurant Supply & Partner Kitchens',
      badge: 'Used in this prototype',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      description: 'Integrates local campus canteens and top student-rated restaurants with bulk order drop capabilities.',
      icon: Utensils,
    },
    {
      title: 'Hyperlocal Delivery & Route Consolidation',
      badge: 'Used in this prototype',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      description: 'Replaces 30 individual rider trips with 1 bulk campus transit to quad pickup points.',
      icon: Truck,
    },
    {
      title: 'Swiggy One Membership Integration',
      badge: 'Concept for production',
      badgeColor: 'bg-amber-100 text-amber-800',
      description: 'Extends zero pickup fees and exclusive student discounts for members joining scheduled meal drops.',
      icon: Zap,
    },
    {
      title: 'Swiggy Money & Student Wallet',
      badge: 'Used in this prototype',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      description: 'One-tap split payments and reward points redemption directly from the student wallet.',
      icon: DollarSign,
    },
    {
      title: 'Swiggy Dineout & Squad Table',
      badge: 'Used in this prototype',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      description: 'Expands group dining out concepts for hostel squads with bill discounts near college campuses.',
      icon: Layers,
    },
    {
      title: 'Swiggy MCP (Model Context Protocol)',
      badge: 'Concept for production',
      badgeColor: 'bg-amber-100 text-amber-800',
      description: 'AI-assisted menu discovery, group cart synchronization, and live pickup tracking agents.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-8 p-4 sm:p-6 bg-gradient-to-b from-[#FFF9F4] to-white rounded-3xl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <Layers className="w-4 h-4 text-orange-300" />
            <span>Swiggy Ecosystem Architecture Mapping</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Swiggy Ecosystem Integration</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            No new product category is required. Campus Meal Drops seamlessly connects to Swiggy&apos;s existing food, delivery, Dineout, and MCP ecosystem.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[220px]">
          <span className="text-xs text-orange-200 uppercase font-bold tracking-wider">Ecosystem Status</span>
          <div className="text-base font-black text-white mt-1">100% Native Integration</div>
          <p className="text-[11px] text-orange-100 mt-0.5">Zero Unrelated Categories</p>
        </div>
      </div>

      {/* Tiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ecosystemTiles.map((tile, idx) => {
          const Icon = tile.icon;
          return (
            <div key={idx} className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${tile.badgeColor}`}>
                    {tile.badge}
                  </span>
                </div>

                <h3 className="text-base font-black text-gray-900">{tile.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{tile.description}</p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center gap-1.5 text-xs font-bold text-orange-600">
                <CheckCircle2 className="w-4 h-4" />
                <span>Integrated in Swiggy Architecture</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Summary Banner */}
      <div className="bg-orange-50 border border-orange-200 rounded-3xl p-6 text-center space-y-2">
        <h4 className="font-bold text-orange-950 text-base">Designed for Swiggy Food for Thought Challenge 2.0</h4>
        <p className="text-xs text-gray-700 max-w-2xl mx-auto leading-relaxed">
          By utilizing existing restaurant onboarding, delivery logistics, and wallet infrastructure, Campus Meal Drops unlocks high-density student markets with minimal marginal operating cost.
        </p>
      </div>

    </div>
  );
};
