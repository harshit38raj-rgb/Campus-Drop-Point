import React, { useState } from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { SharedBowlLogo } from './SharedBowlLogo';
import { JudgeModeModal } from './JudgeModeModal';
import { ExpansionSuiteModal } from './v2/ExpansionSuiteModal';
import { Campus } from '../types';

type FooterProps = {
  selectedCampus: Campus;
  setSelectedCampus: (campus: Campus) => void;
};

export const Footer: React.FC<FooterProps> = ({ selectedCampus, setSelectedCampus }) => {
  const [showJudgeMode, setShowJudgeMode] = useState(false);
  const [showExpansionSuite, setShowExpansionSuite] = useState(false);

  return (
    <>
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-4 md:col-span-2">
            <SharedBowlLogo size="lg" variant="full" inverted />
            <p className="text-xs leading-relaxed max-w-sm text-gray-300">
              A campus-focused group food ordering platform for Indian college students. Built as a prototype concept for the Swiggy student innovation challenge.
            </p>
            <div className="flex items-center gap-2 text-xs text-orange-300 font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Independent Student Prototype • All Data Demo Simulated</span>
            </div>

            {/* Additive Entry Points for Swiggy Food for Thought 2.0 */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowJudgeMode(true)}
                className="min-h-[44px] bg-orange-700 hover:bg-orange-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg transition-colors flex items-center gap-2 border border-orange-500/30"
              >
                <span>👨‍⚖️ Judge Mode (5-Slide Business Case &amp; MCP)</span>
              </button>

              <button
                type="button"
                onClick={() => setShowExpansionSuite(true)}
                className="min-h-[44px] bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-lg transition-colors flex items-center gap-2 border border-amber-500/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>🚀 Swiggy Challenge Expansion Suite (7 New Features)</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><a href="#home" className="hover:text-orange-400 transition-colors">Home &amp; Vision</a></li>
              <li><a href="#explore" className="hover:text-orange-400 transition-colors">Explore Meal Drops</a></li>
              <li><a href="#rewards" className="hover:text-orange-400 transition-colors">Student Rewards &amp; Leaderboard</a></li>
              <li><a href="#impact" className="hover:text-orange-400 transition-colors">Business Impact &amp; Strategy</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Disclaimer</h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              This is an independent student prototype. Swiggy has not officially launched, endorsed, or partnered with this product. All restaurants, prices, users, and metrics are fictional demo data.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 text-center text-xs text-gray-400">
          <p>© 2026 Campus Meal Drops • Swiggy Student Innovation Challenge Prototype. All rights reserved.</p>
        </div>
      </footer>

      {/* Additive Modals */}
      <JudgeModeModal
        isOpen={showJudgeMode}
        onClose={() => setShowJudgeMode(false)}
      />

      <ExpansionSuiteModal
        isOpen={showExpansionSuite}
        onClose={() => setShowExpansionSuite(false)}
        selectedCampus={selectedCampus}
        setSelectedCampus={setSelectedCampus}
      />
    </>
  );
};
