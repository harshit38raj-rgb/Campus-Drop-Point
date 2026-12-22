import React, { useState, useEffect } from 'react';
import { Compass, ShoppingBag, Award, PlusCircle, ShieldCheck, MapPin, ChevronDown, RefreshCw, Utensils, User, Flame } from 'lucide-react';
import { Campus, UserProfile } from '../types';
import { SharedBowlLogo } from './SharedBowlLogo';
import { CampusSearchModal } from './CampusSearchModal';

type NavbarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCampus: Campus;
  setSelectedCampus: (campus: Campus) => void;
  userProfile: UserProfile;
  onResetDemo: () => void;
  campusModalTrigger?: number;
};

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedCampus,
  setSelectedCampus,
  userProfile,
  onResetDemo,
  campusModalTrigger = 0,
}) => {
  const [showCampusModal, setShowCampusModal] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    if (campusModalTrigger > 0) {
      setShowCampusModal(true);
    }
  }, [campusModalTrigger]);

  const navItems = [
    { id: 'home', label: 'Home', icon: Utensils },
    { id: 'explore', label: 'Meal Drops', icon: Compass },
    { id: 'orders', label: 'My Orders', icon: ShoppingBag },
    { id: 'rewards', label: 'Rewards', icon: Award },
    { id: 'creator', label: 'Create Drop', icon: PlusCircle },
    { id: 'impact', label: 'Campus Deals', icon: Flame },
    { id: 'admin', label: 'Organizer', icon: ShieldCheck },
  ];

  return (
    <>
      {/* Top Header: Logo + Profile Avatar ONLY (No duplicate location) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 xl:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2 text-left rounded-lg group shrink-0 focus:outline-none"
            >
              <SharedBowlLogo size="md" variant="full" />
            </button>
          </div>

          {/* Right Action Area: Reset Demo + Profile Avatar */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onResetDemo}
              title="Reset Demo Data"
              aria-label="Reset Demo Data"
              className="hidden sm:flex min-h-[40px] items-center justify-center gap-1.5 text-xs font-bold text-gray-700 hover:text-orange-700 bg-gray-100 hover:bg-orange-50 px-3 py-1.5 rounded-xl border border-gray-200 hover:border-orange-200 transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span>Reset Demo</span>
            </button>

            {/* Profile & Points Pill */}
            <div className="relative shrink-0">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                aria-label={`${userProfile.name}, ${userProfile.rewardPoints} reward points`}
                className="min-h-[42px] flex items-center gap-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-full py-1.5 px-3 text-left transition-colors whitespace-nowrap shrink-0"
              >
                <div className="w-7 h-7 rounded-full bg-orange-600 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">
                  {userProfile.name.charAt(0)}
                </div>
                <div className="hidden sm:block text-xs whitespace-nowrap">
                  <p className="font-bold text-gray-800 leading-none">{userProfile.name}</p>
                  <p className="text-[11px] bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent font-black mt-0.5 tabular-nums">
                    ⚡ {userProfile.rewardPoints} pts
                  </p>
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl shadow-2xl border border-orange-100 py-3 px-4 z-50 animate-in fade-in zoom-in-95 duration-180">
                  <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">
                      {userProfile.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{userProfile.name}</p>
                      <p className="text-xs text-gray-500">{userProfile.email}</p>
                    </div>
                  </div>

                  <div className="py-2 space-y-1.5 text-xs text-gray-700">
                    <div className="flex justify-between py-1.5 px-2.5 bg-orange-50/80 rounded-xl font-medium">
                      <span className="text-gray-600">Selected Campus:</span>
                      <span className="font-bold text-orange-900 truncate max-w-[130px]">{selectedCampus.name}</span>
                    </div>
                    <div className="flex justify-between py-1.5 px-2.5 bg-amber-50 rounded-xl font-medium">
                      <span className="text-gray-600">Reward Points:</span>
                      <span className="font-black text-amber-700">⚡ {userProfile.rewardPoints} pts</span>
                    </div>
                    <div className="flex justify-between py-1.5 px-2.5 bg-emerald-50 rounded-xl font-medium">
                      <span className="text-gray-600">Total Saved:</span>
                      <span className="font-black text-emerald-700">₹{userProfile.totalSaved}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex flex-col gap-1.5">
                    <button
                      onClick={() => {
                        setShowCampusModal(true);
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-gray-700 hover:bg-orange-50 rounded-xl flex items-center gap-2"
                    >
                      <MapPin className="w-4 h-4 text-orange-600" />
                      <span>Switch Campus / Drop Point</span>
                    </button>
                    <button
                      onClick={() => {
                        onResetDemo();
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Reset Demo Data</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Forest Green Gradient Banner with Campus Drop Point Selector & Points Chip & Nav Tabs */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-700 text-white pt-4 pb-6 px-4 sm:px-6 lg:px-8 rounded-b-3xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto space-y-4 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Campus Selector Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowCampusModal(true)}
                className="bg-white/15 hover:bg-white/25 border border-white/30 px-4 py-2.5 rounded-2xl flex items-center gap-2.5 backdrop-blur-md transition-all text-left shadow-md group"
              >
                <div className="w-8 h-8 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-200 tracking-wider block leading-none">
                    Campus Drop Point
                  </span>
                  <span className="font-black text-sm sm:text-base text-white truncate flex items-center gap-1.5 mt-0.5">
                    {selectedCampus.name}
                    <ChevronDown className="w-4 h-4 text-emerald-200 group-hover:translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            </div>

            {/* Gold/Amber Points Chip */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('rewards')}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2 text-xs sm:text-sm font-black transition-transform active:scale-[0.98] border border-amber-300/40"
              >
                <span className="text-base">⚡</span>
                <span className="tabular-nums">{userProfile.rewardPoints} Reward Points</span>
              </button>
            </div>
          </div>

          {/* Nav Tabs (Home, Meal Drops, Explore Food, Campus Deals, Rewards, etc.) with Icons */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 scrollbar-none">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`min-h-[44px] flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-orange-600 text-white shadow-lg shadow-orange-700/40 scale-105 ring-2 ring-orange-400'
                      : 'bg-white/10 hover:bg-white/20 text-emerald-100 backdrop-blur-md border border-white/15'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-emerald-200'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav aria-label="Mobile navigation" className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl pb-safe">
        <div className="grid grid-cols-5 h-16 items-center px-2">
          {[
            { id: 'home', label: 'Home', icon: Utensils },
            { id: 'explore', label: 'Meal Drops', icon: Compass },
            { id: 'orders', label: 'Orders', icon: ShoppingBag },
            { id: 'rewards', label: 'Rewards', icon: Award },
            { id: 'creator', label: 'Profile', icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
                  isActive ? 'text-orange-600 font-extrabold' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110 text-orange-600' : ''} transition-transform`} />
                <span className="text-[10px] mt-0.5 tracking-tight truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Advanced Map-Search Campus Selector Modal */}
      <CampusSearchModal
        isOpen={showCampusModal}
        onClose={() => setShowCampusModal(false)}
        selectedCampus={selectedCampus}
        onSelectCampus={(campus) => {
          setSelectedCampus(campus);
          setShowCampusModal(false);
        }}
      />
    </>
  );
};
