import React, { useState, useEffect } from 'react';
import { Users, Utensils, Share2, Check, Sparkles, MapPin, ThumbsUp } from 'lucide-react';
import { SQUAD_SPOTS_V2, SquadSpot } from '../../data/squadTableV2';

export const SquadTableV2: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<number>(6);
  const [selectedBudget, setSelectedBudget] = useState<number>(600);
  const [votedSpotId, setVotedSpotId] = useState<string | null>(null);
  const [yesVotes, setYesVotes] = useState<Record<string, number>>({ 'sq-1': 4, 'sq-2': 2, 'sq-3': 3 });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleVoteYes = (id: string) => {
    if (votedSpotId === id) return;
    setYesVotes({ ...yesVotes, [id]: (yesVotes[id] || 0) + 1 });
    setVotedSpotId(id);
  };

  const handleCopySummary = (spot: SquadSpot) => {
    const text = `Hey squad! Let's dine out at ${spot.name} (${spot.cuisine}) near campus. Group size: ${selectedSize} students, Budget: ~₹${selectedBudget} per head. Vote yes on our Swiggy Squad Table poll!`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => undefined);
    }
    setCopiedId(spot.id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  const filtered = SQUAD_SPOTS_V2.filter((s) => s.avgCostPerHead <= selectedBudget + 100);

  return (
    <div className="space-y-8 p-4 sm:p-6 bg-gradient-to-b from-[#FFF9F4] to-white rounded-3xl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <Users className="w-4 h-4 text-orange-300" />
            <span>Swiggy Dineout &amp; Squad Dining Concept</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Squad Table &amp; Dineout Planner</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            Planning a sit-down meal with your hostel squad? Pick group size and budget to discover nearby restaurants with instant WhatsApp/chat poll summaries.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center min-w-[200px]">
          <span className="text-xs text-orange-200 uppercase font-bold tracking-wider">Dineout Perk</span>
          <div className="text-xl sm:text-2xl font-black text-white mt-1">Up to 20% Off Bill</div>
          <p className="text-[11px] text-orange-100 mt-1">Via Swiggy Dineout Pay</p>
        </div>
      </div>

      {/* Filter Bar: Group Size & Budget */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-orange-100 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-xs font-bold text-gray-700">👥 Select Squad Size: <strong className="text-orange-600 text-sm">{selectedSize} Students</strong></label>
          <div className="flex items-center gap-2">
            {[2, 4, 6, 10, 15, 20].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`flex-1 min-h-[44px] py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedSize === sz ? 'bg-orange-600 text-white shadow-xs' : 'bg-gray-100 text-gray-700 hover:bg-orange-50'
                }`}
              >
                {sz}p
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-gray-700">💰 Max Budget per Head: <strong className="text-orange-600 text-sm">₹{selectedBudget}</strong></label>
          <input
            type="range"
            min="300"
            max="1200"
            step="50"
            value={selectedBudget}
            onChange={(e) => setSelectedBudget(Number(e.target.value))}
            className="w-full accent-orange-600 cursor-pointer mt-3"
          />
        </div>
      </div>

      {/* Squad Spots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filtered.map((spot) => {
          const votesCount = yesVotes[spot.id] || 0;
          const isCopied = copiedId === spot.id;

          return (
            <div key={spot.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-orange-100 flex flex-col justify-between">
              
              <div className="relative h-48">
                <img src={spot.image} alt={spot.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                  ⭐ {spot.rating} / 5.0
                </div>
                <div className="absolute top-3 right-3 bg-orange-600 text-white text-[11px] font-black px-3 py-1 rounded-full shadow-md">
                  ₹{spot.avgCostPerHead} / head
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-orange-600 font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{spot.distanceKm} km from campus</span>
                  </div>
                  <h3 className="text-lg font-black text-gray-900">{spot.name}</h3>
                  <p className="text-xs text-gray-600">{spot.cuisine} • <span className="text-purple-700 font-semibold">{spot.vibe}</span></p>
                  
                  <div className="bg-orange-50/60 p-2.5 rounded-xl text-xs text-orange-900 font-medium">
                    ✨ <strong>Speciality:</strong> {spot.sampleSpeciality}
                  </div>
                  <span className="inline-block bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {spot.groupFriendlyTag}
                  </span>
                </div>

                {/* Poll & Propose Footer */}
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 font-semibold">Squad Poll Votes:</span>
                    <span className="font-black text-orange-700 bg-orange-100 px-2.5 py-0.5 rounded-full">{votesCount} Said Yes 👍</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleVoteYes(spot.id)}
                      className="min-h-[44px] bg-orange-100 hover:bg-orange-200 text-orange-900 font-bold py-2 rounded-xl text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Vote Yes</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopySummary(spot)}
                      className={`min-h-[44px] py-2 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1 shadow-sm ${
                        isCopied ? 'bg-emerald-700 text-white' : 'bg-orange-600 hover:bg-orange-500 text-white'
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied to Chat!' : 'Propose to Squad'}</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
