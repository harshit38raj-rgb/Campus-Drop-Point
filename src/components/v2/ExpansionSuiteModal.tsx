import React, { useState } from 'react';
import { Building2, Compass, Truck, Calendar, Users, BarChart3, Layers, MapPin, X, Sparkles, ChevronRight } from 'lucide-react';
import { CampusHubV2 } from './CampusHubV2';
import { CampusMapV2 } from './CampusMapV2';
import { FulfilmentSimulator } from './FulfilmentSimulator';
import { OccasionDropsV2 } from './OccasionDropsV2';
import { SquadTableV2 } from './SquadTableV2';
import { RestaurantForecastV2 } from './RestaurantForecastV2';
import { SwiggyEcosystemV2 } from './SwiggyEcosystemV2';
import { CampusGoogleMapV2 } from './CampusGoogleMapV2';
import { CampusLeafletMap } from './CampusLeafletMap';
import { Campus } from '../../types';
import { ChaiCupBadge } from '../ChaiMicroInteractions';

type ExpansionSuiteModalProps = {
  isOpen: boolean;
  onClose: () => void;
  selectedCampus: Campus;
  setSelectedCampus: (campus: Campus) => void;
};

export const ExpansionSuiteModal: React.FC<ExpansionSuiteModalProps> = ({
  isOpen,
  onClose,
  selectedCampus,
  setSelectedCampus,
}) => {
  const [activeTab, setActiveTab] = useState<string>('hub');
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  if (!isOpen) return null;

  const tabs = [
    { id: 'hub', label: '1. Campus Hub', icon: Building2, cluster: 'Discover' },
    { id: 'map', label: '2. Campus Map', icon: Compass, cluster: 'Discover' },
    { id: 'simulator', label: '3. Trips Simulator', icon: Truck, cluster: 'Fulfil' },
    { id: 'occasions', label: '4. Occasion Drops', icon: Calendar, cluster: 'Order' },
    { id: 'squad', label: '5. Squad Table', icon: Users, cluster: 'Order' },
    { id: 'forecast', label: '6. Restaurant Forecast', icon: BarChart3, cluster: 'Fulfil' },
    { id: 'ecosystem', label: '7. Ecosystem Mapping', icon: Layers, cluster: 'Engage' },
    { id: 'google-map', label: '8. Google Maps', icon: MapPin, cluster: 'Discover' },
    { id: 'leaflet-map', label: '9. Leaflet Map', icon: Compass, cluster: 'Discover' },
  ];

  const handleSelectLiveCampus = (name: string, city: string) => {
    setSelectedCampus({
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      city,
      pickupPoints: ['Main Gate Kiosk', 'Hostel Vindhyachal Lobby', 'Central Plaza'],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Swiggy Challenge Expansion Suite"
    >
      <div className="bg-[#FFF9F4] rounded-3xl max-w-7xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-orange-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative">
        
        {/* Modal Header Bar */}
        <div className="bg-orange-950 text-white px-6 py-4 flex items-center justify-between shrink-0 border-b border-orange-900">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-orange-600 text-white flex items-center justify-center font-bold shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black tracking-tight">Swiggy Challenge Expansion Suite (9 Features)</h2>
              <p className="text-xs text-orange-200">Additive prototype enhancements with chai-themed micro-interactions</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close expansion suite"
            className="min-w-[40px] min-h-[40px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Horizontal Feature Tabs with Chai Hover Effects */}
        <div className="bg-white px-4 py-3 border-b border-orange-100 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-none">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                onMouseEnter={() => setHoveredTab(t.id)}
                onMouseLeave={() => setHoveredTab(null)}
                className={`min-h-[44px] px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 relative chai-card-hover ${
                  isActive
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30 ring-2 ring-orange-400'
                    : 'bg-orange-50/60 text-gray-700 hover:bg-orange-100 border border-orange-200'
                }`}
              >
                {hoveredTab === t.id && <ChaiCupBadge isHovered={true} />}
                <Icon className="w-4 h-4 shrink-0" />
                <span>{t.label}</span>
                <span className="text-[10px] opacity-70 bg-black/10 px-2 py-0.5 rounded-full">{t.cluster}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeTab === 'hub' && (
            <CampusHubV2
              selectedCampusId={selectedCampus.id}
              onSelectLiveCampus={handleSelectLiveCampus}
            />
          )}
          {activeTab === 'map' && (
            <CampusMapV2 />
          )}
          {activeTab === 'simulator' && (
            <FulfilmentSimulator />
          )}
          {activeTab === 'occasions' && (
            <OccasionDropsV2 />
          )}
          {activeTab === 'squad' && (
            <SquadTableV2 />
          )}
          {activeTab === 'forecast' && (
            <RestaurantForecastV2 />
          )}
          {activeTab === 'ecosystem' && (
            <SwiggyEcosystemV2 />
          )}
          {activeTab === 'google-map' && (
            <CampusGoogleMapV2 />
          )}
          {activeTab === 'leaflet-map' && (
            <CampusLeafletMap />
          )}
        </div>

        {/* Modal Footer with Chai Slide Button */}
        <div className="bg-white px-6 py-4 border-t border-orange-100 flex items-center justify-between text-xs text-gray-500 shrink-0">
          <span>Swiggy Student Innovation Challenge Prototype • 9 Expansion Features</span>
          <button
            type="button"
            onClick={onClose}
            className="group min-h-[40px] bg-gray-900 hover:bg-orange-600 text-white font-bold px-5 py-2 rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-md"
          >
            <span>Close Suite</span>
            <span className="inline-flex items-center transition-transform group-hover:translate-x-1">
              <ChevronRight className="w-4 h-4" />
            </span>
            <svg className="w-3.5 h-3.5 text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 8h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6V8zm2 10h12v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-1zM20 9h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2V9z" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
};
