import React, { useState, useEffect } from 'react';
import { Calendar, Users, Flame, Plus, CheckCircle2, Bell, Clock, MapPin } from 'lucide-react';
import { INITIAL_OCCASIONS_V2, OccasionDrop } from '../../data/occasionsV2';

export const OccasionDropsV2: React.FC = () => {
  const [occasions, setOccasions] = useState<OccasionDrop[]>(() => {
    try {
      const stored = localStorage.getItem('cmd_v2_occasions');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_OCCASIONS_V2;
  });

  const [remindedIds, setRemindedIds] = useState<string[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<OccasionDrop['category']>('Exam Night');
  const [newTime, setNewTime] = useState('Tomorrow, 10:00 PM');
  const [newTarget, setNewTarget] = useState(30);
  const [newMenu, setNewMenu] = useState('Pizza & Cold Drinks Combo');
  const [newPoint, setNewPoint] = useState('Hostel Vindhyachal Lobby');
  const [newRestaurant, setNewRestaurant] = useState('Slice Society');
  const [newPrice, setNewPrice] = useState(129);
  const [newDesc, setNewDesc] = useState('');

  useEffect(() => {
    localStorage.setItem('cmd_v2_occasions', JSON.stringify(occasions));
  }, [occasions]);

  const toggleReminder = (id: string) => {
    if (remindedIds.includes(id)) {
      setRemindedIds(remindedIds.filter((i) => i !== id));
    } else {
      setRemindedIds([...remindedIds, id]);
    }
  };

  const handleCreateOccasion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMenu.trim()) return;
    const created: OccasionDrop = {
      id: 'occ-' + Date.now(),
      title: newTitle.trim(),
      category: newCategory,
      dateOrTime: newTime,
      targetSize: Number(newTarget),
      joinedCount: 1,
      sampleMenu: newMenu.trim(),
      pickupPoint: newPoint,
      restaurantName: newRestaurant,
      pricePerHead: Number(newPrice),
      description: newDesc.trim() || 'Custom student occasion community drop.',
      isUserCreated: true,
    };
    setOccasions([created, ...occasions]);
    setShowCreateModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 bg-gradient-to-b from-[#FFF9F4] to-white rounded-3xl">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 to-orange-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-full text-xs font-semibold text-orange-200">
            <Calendar className="w-4 h-4 text-orange-300" />
            <span>Campus Occasions &amp; Community Drops</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Hostel &amp; Campus Occasion Drops</h1>
          <p className="text-orange-100/90 text-sm max-w-xl leading-relaxed">
            Coordinate group food drops for exam nights, annual fests, match screenings, and hostel birthdays with synchronized campus delivery.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="min-h-[44px] bg-orange-600 hover:bg-orange-500 text-white font-bold px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 text-sm transition-all active:scale-95 whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Start an Occasion Drop</span>
        </button>
      </div>

      {/* Occasions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {occasions.map((occ) => {
          const isReminded = remindedIds.includes(occ.id);
          const progressPct = Math.min(100, Math.round((occ.joinedCount / occ.targetSize) * 100));

          return (
            <div key={occ.id} className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-orange-100 text-orange-800 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    🎉 {occ.category}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-orange-600" />
                    {occ.dateOrTime}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-black text-gray-900">{occ.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{occ.description}</p>
                </div>

                <div className="bg-orange-50/50 rounded-2xl p-3.5 space-y-1.5 text-xs text-gray-800 border border-orange-100">
                  <p className="font-bold text-orange-950">Sample Menu: <span className="font-normal text-gray-700">{occ.sampleMenu}</span></p>
                  <p className="font-bold text-orange-950">Restaurant: <span className="font-normal text-gray-700">{occ.restaurantName}</span></p>
                  <p className="font-bold text-orange-950">Pickup: <span className="font-normal text-gray-700">{occ.pickupPoint}</span></p>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs font-bold text-gray-700">
                    <span>{occ.joinedCount} Students Joined</span>
                    <span className="text-orange-600">Target: {occ.targetSize}</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-orange-600 h-full rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-gray-400 line-through">₹{Math.round(occ.pricePerHead * 1.4)}</span>
                  <div className="text-lg font-black text-orange-700">₹{occ.pricePerHead} <span className="text-[11px] font-normal text-gray-500">/ head</span></div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleReminder(occ.id)}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm active:scale-95 ${
                    isReminded
                      ? 'bg-emerald-700 text-white'
                      : 'bg-orange-600 hover:bg-orange-500 text-white'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  <span>{isReminded ? 'Reminder Set ✓' : 'Remind Me'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Occasion Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-orange-100 space-y-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Start an Occasion Drop</h3>
                <p className="text-xs text-gray-500">Create a synchronized group food drop for your campus event.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateOccasion} className="space-y-4 pt-2 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Occasion Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hostel Wing Midnight Maggie & Burger Drop"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  >
                    <option value="Exam Night">Exam Night</option>
                    <option value="Fest Day">Fest Day</option>
                    <option value="Match Day">Match Day</option>
                    <option value="Hostel Birthday">Hostel Birthday</option>
                    <option value="Club Meeting">Club Meeting</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Date &amp; Time</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Saturday, 9:00 PM"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Target Participants</label>
                  <input
                    type="number"
                    min="10"
                    max="100"
                    value={newTarget}
                    onChange={(e) => setNewTarget(Number(e.target.value))}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Price per Head (₹)</label>
                  <input
                    type="number"
                    min="49"
                    max="999"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Sample Menu / Items</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Burgers + Fries + Cold Drinks"
                  value={newMenu}
                  onChange={(e) => setNewMenu(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Restaurant Partner</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Burger Barn"
                    value={newRestaurant}
                    onChange={(e) => setNewRestaurant(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Pickup Point</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hostel Vindhyachal Lobby"
                    value={newPoint}
                    onChange={(e) => setNewPoint(e.target.value)}
                    className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Short note about the occasion..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] bg-orange-600 hover:bg-orange-500 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors"
              >
                Publish Occasion Drop
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
