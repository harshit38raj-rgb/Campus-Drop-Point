import React, { useState } from 'react';
import { Users, Clock, MapPin, ArrowRight, ShieldCheck, MessageSquare, Send, CreditCard, CheckCircle2 } from 'lucide-react';
import { Order, MealDrop } from '../types';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';
import { getProgressPercent } from '../utils/mealHelpers';

type GroupOrderTrackerProps = {
  activeOrder: Order;
  drop: MealDrop;
  onViewTicket: () => void;
};

type ChatMessage = {
  id: string;
  sender: string;
  text: string;
  time: string;
};

export const GroupOrderTracker: React.FC<GroupOrderTrackerProps> = ({
  activeOrder,
  drop,
  onViewTicket,
}) => {
  const progressPercent = getProgressPercent(drop.currentParticipants, drop.targetParticipants);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'Aarav (Hostel Block A)', text: 'Just joined this drop! Let us get the 30 participants target unlocked fast.', time: '12:15 PM' },
    { id: '2', sender: 'Priya (Library Quad)', text: 'Awesome, splitting the delivery fee makes this super cheap.', time: '12:18 PM' },
  ]);
  const [inputText, setInputText] = useState('');
  const [splitPaid, setSplitPaid] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'You (Hostel Resident)',
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMsg]);
    setInputText('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <FoodImage
          src={drop.image}
          alt={drop.imageAlt || activeOrder.mealTitle}
          category={drop.imageCategory}
          titleHint={activeOrder.mealTitle}
          containerClassName="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-white/30 shadow-lg shrink-0"
        />
        <div className="space-y-2 flex-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs">
            <Clock className="w-4 h-4 shrink-0" />
            <span>Live Group Order Tracker &amp; Squad Chat</span>
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black leading-snug">{activeOrder.mealTitle}</h1>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/95">
            <span>
              Restaurant: <strong>{activeOrder.restaurantName}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Order ID: <strong>{activeOrder.id}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Stages tracker */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <h3 className="text-lg font-bold text-gray-900">Group Order Status &amp; Live Chat</h3>
              <DietDot dietType={drop.dietType} />
            </div>
            <p className="text-sm text-gray-600">Real-time synchronization across campus participants</p>
          </div>
          <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3.5 py-1.5 rounded-full">
            Active Group Drop
          </span>
        </div>

        {/* 4 Stages Visual */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 space-y-2">
            <div className="w-8 h-8 rounded-full bg-orange-700 text-white flex items-center justify-center font-bold text-xs">
              ✓
            </div>
            <h4 className="font-bold text-gray-900 text-sm">1. Drop Open</h4>
            <p className="text-xs sm:text-sm text-gray-700">Students joining across hostels & classes.</p>
          </div>

          <div
            className={`rounded-2xl p-4 space-y-2 border ${
              drop.currentParticipants >= drop.targetParticipants
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-orange-500/10 border-orange-300 ring-2 ring-orange-500/25'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                drop.currentParticipants >= drop.targetParticipants
                  ? 'bg-emerald-700 text-white'
                  : 'bg-amber-600 text-white'
              }`}
            >
              {drop.currentParticipants >= drop.targetParticipants ? '✓' : '2'}
            </div>
            <h4 className="font-bold text-gray-900 text-sm">2. Target Reached</h4>
            <p className="text-xs sm:text-sm text-gray-700 tabular-nums">
              {drop.currentParticipants}/{drop.targetParticipants} students joined.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2 opacity-85">
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <h4 className="font-bold text-gray-900 text-sm">3. Preparing</h4>
            <p className="text-xs sm:text-sm text-gray-600">Restaurant kitchen preparing bulk order.</p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2 opacity-85">
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-xs">
              4
            </div>
            <h4 className="font-bold text-gray-900 text-sm">4. Ready for Pickup</h4>
            <p className="text-xs sm:text-sm text-gray-600">Arrives at {drop.pickupPoint}.</p>
          </div>
        </div>

        {/* Group Progress Bar */}
        <div className="bg-orange-50/60 rounded-2xl p-5 sm:p-6 border border-orange-100 space-y-4">
          <div className="flex flex-wrap justify-between gap-2 text-sm font-bold text-gray-900 tabular-nums">
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-orange-700 shrink-0" />
              Campus Participation: {drop.currentParticipants} Students
            </span>
            <span className="text-orange-800">Target: {drop.targetParticipants} Students</span>
          </div>

          <div className="w-full bg-orange-200/70 h-3 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-600 to-amber-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <p className="text-sm text-center text-orange-950 font-semibold bg-orange-100/70 py-2.5 px-4 rounded-xl">
            You're saving more when your campus orders together!
          </p>
        </div>

        {/* Live Squad Chat & Instant UPI Split Payment Integration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Live Squad Chat */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-orange-600" /> Live Hostel Squad Chat
              </h4>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                {drop.currentParticipants} Online
              </span>
            </div>

            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {messages.map((m) => (
                <div key={m.id} className="bg-white p-3 rounded-2xl border border-gray-200 space-y-1 shadow-xs">
                  <div className="flex justify-between items-center text-[10px] text-gray-500">
                    <span className="font-bold text-orange-900">{m.sender}</span>
                    <span className="tabular-nums">{m.time}</span>
                  </div>
                  <p className="text-xs text-gray-800 leading-relaxed">{m.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-gray-200">
              <input
                type="text"
                aria-label="Type message to squad"
                placeholder="Type message to squad..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="bg-orange-600 hover:bg-orange-700 text-white p-2.5 rounded-xl transition-colors shadow-sm shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right: Instant UPI Split Payment Simulator */}
          <div className="bg-orange-50/70 rounded-2xl p-5 border border-orange-200 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-orange-200 pb-2">
                <h4 className="font-bold text-orange-950 text-sm flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-orange-600" /> Instant UPI Split Payment
                </h4>
                <span className="text-xs font-bold text-orange-700">Google Pay / PhonePe</span>
              </div>
              <p className="text-xs text-gray-600">
                Split delivery &amp; order cost evenly with your hostel table participants.
              </p>
              <div className="space-y-2 text-xs text-gray-800 tabular-nums bg-white p-3.5 rounded-xl border border-orange-100">
                <div className="flex justify-between">
                  <span>Total Drop Price:</span>
                  <span className="font-bold">₹{drop.dropPrice * activeOrder.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shared Delivery Split (4 peers):</span>
                  <span className="font-bold text-orange-700">₹12 / person</span>
                </div>
              </div>
            </div>

            {splitPaid ? (
              <div className="bg-emerald-100 border border-emerald-300 p-3 rounded-xl text-xs font-bold text-emerald-900 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>UPI Split Settled Successfully!</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSplitPaid(true)}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl text-xs shadow-md transition-colors"
              >
                ⚡ Split &amp; Pay via UPI (₹{drop.dropPrice * activeOrder.quantity})
              </button>
            )}
          </div>

        </div>

        {/* Savings Summary & Pickup Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 space-y-3">
            <h4 className="font-bold text-emerald-950 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" /> Savings Summary
            </h4>
            <div className="space-y-1.5 text-sm text-emerald-900 tabular-nums">
              <div className="flex justify-between">
                <span>Individual Regular Cost:</span>
                <span className="line-through">₹{drop.originalPrice * activeOrder.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span>Group Drop Cost:</span>
                <span className="font-bold">₹{drop.dropPrice * activeOrder.quantity}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-emerald-200 font-bold text-base">
                <span>Total Saved:</span>
                <span className="text-emerald-800">₹{activeOrder.savings}</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 space-y-4 flex flex-col justify-between">
            <div className="space-y-1.5">
              <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-700" /> Campus Pickup Point
              </h4>
              <p className="text-sm text-gray-800 font-semibold">{drop.pickupPoint}</p>
              <p className="text-sm text-gray-600">
                Scheduled Slot: <strong>{drop.pickupSlot}</strong>
              </p>
            </div>

            <button
              onClick={onViewTicket}
              className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 min-h-[48px] rounded-xl text-sm shadow-md flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
            >
              <span>View QR Pickup Ticket</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
