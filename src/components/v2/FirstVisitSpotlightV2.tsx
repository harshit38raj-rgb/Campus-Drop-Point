import React, { useState, useEffect } from 'react';
import { Sparkles, X, ShieldCheck, ArrowRight, ExternalLink, Check, Layers } from 'lucide-react';
import { JudgeModeModal } from '../JudgeModeModal';
import { ExpansionSuiteModal } from './ExpansionSuiteModal';
import { Campus } from '../../types';

type FirstVisitSpotlightV2Props = {
  selectedCampus: Campus;
  setSelectedCampus: (campus: Campus) => void;
  activeTab: string;
};

export const FirstVisitSpotlightV2: React.FC<FirstVisitSpotlightV2Props> = ({
  selectedCampus,
  setSelectedCampus,
  activeTab,
}) => {
  const [showSpotlight, setShowSpotlight] = useState<boolean>(false);
  const [showFloatingPill, setShowFloatingPill] = useState<boolean>(false);
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const [dontShowAgain, setDontShowAgain] = useState<boolean>(false);

  const [showJudgeModal, setShowJudgeModal] = useState<boolean>(false);
  const [showExpansionModal, setShowExpansionModal] = useState<boolean>(false);

  // Check URL parameters and localStorage on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const spotlightParam = params.get('spotlight');

    if (spotlightParam === 'off') {
      setShowSpotlight(false);
      setShowFloatingPill(false);
      return;
    }

    if (spotlightParam === 'on') {
      const timer = setTimeout(() => {
        setShowSpotlight(true);
      }, 800);
      return () => clearTimeout(timer);
    }

    const seen = localStorage.getItem('cmd_v2_spotlight_seen');
    if (!seen) {
      const timer = setTimeout(() => {
        setShowSpotlight(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setShowFloatingPill(true);
    }
  }, []);

  const handleDismiss = () => {
    if (dontShowAgain) {
      localStorage.setItem('cmd_v2_spotlight_seen', 'true');
    }
    setShowSpotlight(false);
    setShowFloatingPill(true);
  };

  // Hide floating pill on checkout, confirmation, pickup ticket, or tracker
  const hiddenTabs = ['ticket', 'tracker', 'orders'];
  if (hiddenTabs.includes(activeTab)) {
    return null;
  }

  return (
    <>
      {/* First-Visit Spotlight Modal / Bottom Sheet */}
      {showSpotlight && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spotlight-title"
        >
          <div className="bg-[#FFF9F4] rounded-t-3xl sm:rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-orange-200 space-y-6 max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-orange-600 text-white flex items-center justify-center font-bold shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-orange-800 uppercase tracking-wider bg-orange-100 px-2.5 py-0.5 rounded-full">
                    New in this prototype
                  </span>
                  <h3 id="spotlight-title" className="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">
                    Explore Key Challenge Features
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Close spotlight"
                className="min-w-[40px] min-h-[40px] rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              Welcome to the Swiggy Food for Thought 2.0 prototype! Discover our 5-slide executive business case and the full 9-feature Swiggy Challenge Expansion Suite.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: Judge Mode */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold text-sm">
                    👨‍⚖️
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">Judge Mode</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    5-slide interactive business case, unit economics calculator, and Swiggy MCP simulation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowJudgeModal(true)}
                  className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <span>Open Judge Mode</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Card 2: Expansion Suite */}
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-orange-100 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm">
                    🚀
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">Challenge Expansion Suite</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    9 advanced features including Leaflet OpenStreetMap, live hubs, and fulfilment simulator.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowExpansionModal(true)}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <span>Open Expansion Suite</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* Checkbox & Continue */}
            <div className="space-y-4 pt-2 border-t border-orange-100">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-gray-700">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                  className="w-4 h-4 accent-orange-600 rounded"
                />
                <span>Don't show this spotlight again on future visits</span>
              </label>

              <button
                type="button"
                onClick={handleDismiss}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3.5 rounded-2xl shadow-md text-sm transition-colors"
              >
                Continue to the App
              </button>
            </div>

            {/* Footer disclosure */}
            <p className="text-[11px] text-center text-gray-500">
              Independent student prototype. Not an official Swiggy product. Simulated demo data.
            </p>

          </div>
        </div>
      )}

      {/* Floating Pill (pulsing twice then resting) */}
      {showFloatingPill && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40">
          <div className="relative">
            {/* Pulse ring (two cycles only) */}
            <span className="absolute -inset-0.5 rounded-full bg-orange-500 opacity-75 animate-ping duration-1000 [animation-iteration-count:2]" />

            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="relative min-h-[44px] bg-orange-700 hover:bg-orange-800 text-white font-bold px-4 py-2.5 rounded-full shadow-xl flex items-center gap-2 text-xs sm:text-sm border border-orange-500 transition-transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-orange-200 shrink-0" />
              <span>✨ New: Judge Mode &amp; Expansion Suite</span>
            </button>
          </div>

          {/* Compact Menu */}
          {showMenu && (
            <div className="absolute bottom-14 right-0 w-64 bg-white rounded-2xl shadow-2xl border border-orange-100 py-3 px-3 space-y-1.5 animate-in fade-in zoom-in-95 duration-180 z-50">
              <div className="flex items-center justify-between pb-2 mb-1 border-b border-gray-100 text-xs font-bold text-gray-900">
                <span>Prototype Features</span>
                <button
                  type="button"
                  onClick={() => setShowMenu(false)}
                  className="text-gray-400 hover:text-gray-700 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowJudgeModal(true);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-gray-800 hover:bg-orange-50 flex items-center justify-between transition-colors"
              >
                <span>👨‍⚖️ Judge Mode</span>
                <span className="text-[10px] text-orange-700 font-semibold">5 Slides</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowExpansionModal(true);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-gray-800 hover:bg-orange-50 flex items-center justify-between transition-colors"
              >
                <span>🚀 Expansion Suite</span>
                <span className="text-[10px] text-amber-700 font-semibold">9 Features</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Modals triggered from spotlight / pill */}
      <JudgeModeModal
        isOpen={showJudgeModal}
        onClose={() => setShowJudgeModal(false)}
      />

      <ExpansionSuiteModal
        isOpen={showExpansionModal}
        onClose={() => setShowExpansionModal(false)}
        selectedCampus={selectedCampus}
        setSelectedCampus={setSelectedCampus}
      />
    </>
  );
};
