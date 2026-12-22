import React, { useState, useEffect } from 'react';
import { MapPin, Search, CheckCircle2, ThumbsUp, Building2, Users, Utensils, Award, Plus, Sparkles } from 'lucide-react';
import { INITIAL_CAMPUSES_V2, CampusHubItem } from '../../data/campusesV2';

type CampusHubV2Props = {
  selectedCampusId: string;
  onSelectLiveCampus: (campusName: string, city: string) => void;
};

export const CampusHubV2: React.FC<CampusHubV2Props> = ({ selectedCampusId, onSelectLiveCampus }) => {
  const [campuses, setCampuses] = useState<CampusHubItem[]>(() => {
    try {
      const stored = localStorage.getItem('cmd_v2_campuses');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_CAMPUSES_V2;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [votedCampusIds, setVotedCampusIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('cmd_v2_votes');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  const [showRequestModal, setShowRequestModal] = useState(false);
  const [reqCollegeName, setReqCollegeName] = useState('');
  const [reqCityName, setReqCityName] = useState('');
  const [reqSuccess, setReqSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('cmd_v2_campuses', JSON.stringify(campuses));
  }, [campuses]);

  useEffect(() => {
    localStorage.setItem('cmd_v2_votes', JSON.stringify(votedCampusIds));
  }, [votedCampusIds]);

  const handleVote = (id: string) => {
    if (votedCampusIds.includes(id)) return;
    const updated = campuses.map((c) => {
      if (c.id === id) {
        const newVotes = c.votes + 1;
        const newStatus = newVotes >= 300 && c.status === 'Vote to Unlock' ? ('Coming Soon' as const) : c.status;
        return { ...c, votes: newVotes, status: newStatus };
      }
      return c;
    });
    setCampuses(updated);
    setVotedCampusIds([...votedCampusIds, id]);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqCollegeName.trim() || !reqCityName.trim()) return;
    const newId = 'req-' + Date.now();
    const newCampus: CampusHubItem = {
      id: newId,
      name: reqCollegeName.trim(),
      city: reqCityName.trim(),
      status: 'Vote to Unlock',
      studentCount: 5000,
      partnerRestaurants: 6,
      activeDropsToday: 0,
      pickupPointsCount: 2,
      avgSavings: 45,
      votes: 1,
      whyItWorks: 'Student requested college waiting for threshold votes to launch Swiggy group drops.',
    };
    setCampuses([newCampus, ...campuses]);
    setReqSuccess(true);
    setTimeout(() => {
      setShowRequestModal(false);
      setReqSuccess(false);
      setReqCollegeName('');
      setReqCityName('');
    }, 2200);
  };

  const cities = ['All', 'New Delhi', 'Bengaluru', 'Pilani, Rajasthan', 'Mumbai', 'Vellore, Tamil Nadu'];

  const filtered = campuses.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = selectedCity === 'All' || c.city.includes(selectedCity);
    return matchesSearch && matchesCity;
  });

  return (
    <div className="space-y-8 p-4 sm:p-6 bg-gradient-to-b from-[#FFF9F4] to-white rounded-3xl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <Building2 className="w-4 h-4 text-orange-300" />
            <span>Swiggy Campus Hub &amp; Expansion Portal</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Discover &amp; Unlock Your Campus</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            Explore live pilot colleges, vote to unlock your campus, or request group meal drop coordination for your college.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRequestModal(true)}
          className="min-h-[44px] bg-orange-600 hover:bg-orange-500 text-white font-bold px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 text-sm transition-all active:scale-95 whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Request My College</span>
        </button>
      </div>

      {/* Search & City Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-orange-100">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search campus or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setSelectedCity(city)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCity === city
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-50'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Campus Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((campus) => {
          const isCurrentLive = campus.id === selectedCampusId;
          const hasVoted = votedCampusIds.includes(campus.id);
          const voteProgress = Math.min(100, Math.round((campus.votes / 300) * 100));

          return (
            <div
              key={campus.id}
              className={`bg-white rounded-3xl p-6 shadow-md border transition-all flex flex-col justify-between space-y-4 ${
                isCurrentLive ? 'border-orange-500 ring-2 ring-orange-500/20 bg-orange-50/20' : 'border-orange-100 hover:border-orange-300'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                    campus.status === 'Live Pilot' ? 'bg-emerald-100 text-emerald-800' :
                    campus.status === 'Coming Soon' ? 'bg-amber-100 text-amber-800' : 'bg-purple-100 text-purple-800'
                  }`}>
                    {campus.status}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    {campus.city}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-gray-900">{campus.name}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{campus.whyItWorks}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 text-xs">
                  <div className="bg-orange-50/60 p-2.5 rounded-xl">
                    <span className="text-gray-500 block">Student Community</span>
                    <strong className="text-gray-900 font-extrabold">{campus.studentCount.toLocaleString()}</strong>
                  </div>
                  <div className="bg-emerald-50/60 p-2.5 rounded-xl">
                    <span className="text-gray-500 block">Avg Student Saving</span>
                    <strong className="text-emerald-700 font-extrabold">₹{campus.avgSavings}/drop</strong>
                  </div>
                </div>

                <div className="text-xs text-gray-600 space-y-1 pt-1">
                  <div className="flex justify-between">
                    <span>Partner Restaurants within 3km:</span>
                    <span className="font-bold text-gray-900">{campus.partnerRestaurants}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Active Drops Today:</span>
                    <span className="font-bold text-orange-600">{campus.activeDropsToday} Drops</span>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-3 border-t border-gray-100">
                {campus.status === 'Live Pilot' ? (
                  <button
                    type="button"
                    onClick={() => onSelectLiveCampus(campus.name, campus.city)}
                    className={`w-full min-h-[44px] py-2.5 rounded-xl font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 ${
                      isCurrentLive
                        ? 'bg-emerald-700 text-white'
                        : 'bg-orange-600 hover:bg-orange-500 text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCurrentLive ? 'Active Campus Selected' : 'Switch to This Campus'}</span>
                  </button>
                ) : (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-gray-600">
                      <span>Unlock Threshold (300 Votes)</span>
                      <span className="text-orange-600 font-bold">{campus.votes} Votes</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-orange-600 h-full rounded-full transition-all duration-300" style={{ width: `${voteProgress}%` }} />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVote(campus.id)}
                      disabled={hasVoted}
                      className={`w-full min-h-[44px] py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                        hasVoted
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
                          : 'bg-orange-100 hover:bg-orange-200 text-orange-900'
                      }`}
                    >
                      <ThumbsUp className="w-4 h-4 text-orange-700" />
                      <span>{hasVoted ? 'Voted to Unlock! (Thanks)' : 'Vote to Unlock Campus'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Request College Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-orange-100 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Request Your College</h3>
                <p className="text-xs text-gray-500">Add your college to the Swiggy campus waiting list.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowRequestModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 font-bold"
              >
                ✕
              </button>
            </div>

            {reqSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-emerald-900 text-base">College Request Recorded!</h4>
                <p className="text-xs text-emerald-700">Your college has been added to our expansion vote radar. No personal data was collected.</p>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">College / University Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. BITS Pilani Hyderabad Campus"
                    value={reqCollegeName}
                    onChange={(e) => setReqCollegeName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">City / State</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hyderabad, Telangana"
                    value={reqCityName}
                    onChange={(e) => setReqCityName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[44px] bg-orange-600 hover:bg-orange-500 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors"
                >
                  Submit Campus Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
