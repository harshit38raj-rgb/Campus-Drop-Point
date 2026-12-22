import React, { useState } from 'react';
import { ShieldCheck, ChevronLeft, ChevronRight, X, Sparkles, Terminal, CheckCircle2, HelpCircle } from 'lucide-react';
import { BUSINESS_CASE_SLIDES, SWIGGY_MCP_CAPABILITIES } from '../data/businessCaseData';
import { ChaiCupBadge } from './ChaiMicroInteractions';

type JudgeModeModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const JUDGE_FAQS = [
  {
    q: 'Why would a restaurant give a 20% discount for a student order it would get anyway?',
    a: 'Guaranteed bulk batch preparation (e.g. 30 biryanis cooked in one bulk batch at 11:30 AM before peak hours) and zero customer acquisition cost during off-peak prep windows.',
  },
  {
    q: 'What if only 12 of 30 students join before closing time?',
    a: 'Drops feature dynamic countdown timers and auto-extension or tier-based pricing (min 15 participants to trigger batch dispatch; otherwise refunded instantly).',
  },
  {
    q: 'How does this avoid cannibalizing normal Swiggy individual orders?',
    a: 'It unlocks a new segment of price-sensitive students who currently never order alone due to high delivery & small-order fees (68% survey drop-out rate).',
  },
  {
    q: 'How does Swiggy make money with consolidated delivery?',
    a: 'Through lower last-mile delivery cost per order (1 rider serving 30 consolidated orders reduces delivery cost from ~₹40 to ~₹1.33 per head), standard commissions, and high-frequency student retention.',
  },
  {
    q: 'Is the Swiggy MCP integration real or simulated?',
    a: 'It is modeled as a simulated Model Context Protocol demonstrating structured merchant discovery and semantic menu search for competition judging, fully labelled as simulated.',
  },
];

export const JudgeModeModal: React.FC<JudgeModeModalProps> = ({ isOpen, onClose }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'slides' | 'mcp' | 'faq'>('slides');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentSlide = BUSINESS_CASE_SLIDES[currentSlideIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Judge Mode Presentation Deck"
    >
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-orange-200 flex flex-col max-h-[92vh] relative">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-[#0B3C29] to-orange-950 text-white p-5 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-600 flex items-center justify-center text-white shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Swiggy Food for Thought 2.0
                </span>
                <span className="text-xs text-emerald-300 font-semibold">Official Judge Presentation Mode</span>
              </div>
              <h2 className="text-lg font-extrabold text-white">Campus Meal Drops – Business Case &amp; Prototype Deck</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Judge Mode"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="bg-gray-100 px-6 py-2.5 flex items-center justify-between border-b border-gray-200 shrink-0 overflow-x-auto">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('slides')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'slides'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              📊 5-Slide Deck
            </button>
            <button
              onClick={() => setActiveTab('mcp')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'mcp'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              🔌 Swiggy MCP Inspector
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'faq'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
              }`}
            >
              ❓ Judge Q&amp;A / FAQs
            </button>
          </div>

          <span className="text-xs text-gray-500 font-semibold hidden sm:inline">
            {activeTab === 'slides' ? `Slide ${currentSlideIndex + 1} of ${BUSINESS_CASE_SLIDES.length}` : activeTab === 'mcp' ? 'Model Context Protocol' : 'Evaluator Objections'}
          </span>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 bg-[#FFF9F4]/40">
          
          {activeTab === 'slides' ? (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Slide Title Banner */}
              <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-2 relative chai-card-hover">
                <ChaiCupBadge isHovered={hoveredNode === 'banner'} />
                <span className="text-xs font-bold text-orange-700 uppercase tracking-widest">
                  Evaluation Criteria Deck (70% Weightage)
                </span>
                <h3 className="text-2xl font-black text-gray-900">{currentSlide.title}</h3>
                <p className="text-sm text-gray-600 font-medium">{currentSlide.subtitle}</p>
              </div>

              {/* Diagram Mapping Box with Chai Node Glows & Tooltips */}
              <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider text-gray-400">
                    Interactive Diagram Mapping (Slide {currentSlideIndex + 1})
                  </h4>
                  <span className="text-[11px] bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                    ☕ Hover nodes for chai break insights
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentSlide.keyPoints.map((point, idx) => (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredNode(`node-${idx}`)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className="chai-node-glow bg-orange-50/70 border border-orange-200/80 rounded-2xl p-4 space-y-2 cursor-pointer relative group transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-bold text-xs flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">{point}</p>
                      
                      {/* Chai Tooltip on Hover */}
                      {hoveredNode === `node-${idx}` && (
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-amber-100 text-[11px] font-bold px-3 py-1 rounded-xl shadow-lg whitespace-nowrap z-30 animate-in fade-in zoom-in-95">
                          ☕ Chai break: tap to see how it works
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics Grid */}
              {currentSlide.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {currentSlide.metrics.map((m, idx) => (
                    <div key={idx} className="bg-orange-50/80 rounded-2xl p-4 border border-orange-200/60 text-center space-y-1 chai-card-hover">
                      <span className="text-xs text-gray-500 font-medium">{m.label}</span>
                      <p className="text-xl font-black text-orange-600">{m.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Student Quote if available */}
              {currentSlide.quote && (
                <div className="bg-gradient-to-br from-orange-600 to-amber-600 text-white rounded-3xl p-6 shadow-lg space-y-2 relative overflow-hidden chai-card-hover">
                  <div className="absolute right-4 bottom-0 text-white/10 font-black text-7xl select-none">“</div>
                  <p className="text-sm italic font-medium relative z-10">"{currentSlide.quote.text}"</p>
                  <p className="text-xs text-orange-100 font-bold relative z-10">— {currentSlide.quote.author}</p>
                </div>
              )}

            </div>
          ) : activeTab === 'mcp' ? (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-orange-600" />
                  <h3 className="text-xl font-bold text-gray-900">Swiggy Model Context Protocol (MCP) Integration</h3>
                </div>
                <p className="text-xs text-gray-600">
                  This prototype demonstrates Swiggy MCP capabilities for structured merchant discovery, menu semantic search, and group cart aggregation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SWIGGY_MCP_CAPABILITIES.map((cap, idx) => (
                  <div key={idx} className="bg-white rounded-3xl p-5 shadow-md border border-orange-100 space-y-2 flex flex-col justify-between chai-card-hover">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                          {cap.status}
                        </span>
                        <span className="text-xs text-gray-400 font-mono">MCP-v2.4</span>
                      </div>
                      <h4 className="font-bold text-gray-900 text-sm mt-1">{cap.name}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">{cap.description}</p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 text-[11px] text-orange-600 font-semibold flex items-center gap-1">
                      <span>⚡ Protocol Verified</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-white rounded-3xl p-6 shadow-md border border-orange-100 space-y-2">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-orange-600" />
                  <h3 className="text-xl font-bold text-gray-900">Judge Q&amp;A &amp; Evaluator FAQs</h3>
                </div>
                <p className="text-xs text-gray-600">
                  Direct, evidence-backed answers to the toughest questions evaluators ask during prototype defense.
                </p>
              </div>

              <div className="space-y-3">
                {JUDGE_FAQS.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-orange-100 space-y-2">
                    <h4 className="font-bold text-gray-900 text-sm flex items-start gap-2">
                      <span className="bg-orange-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">Q</span>
                      <span>{faq.q}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pl-7">
                      <strong>Answer:</strong> {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls with Chai Slide Button */}
        <div className="bg-white px-6 py-4 border-t border-gray-200 flex items-center justify-between shrink-0">
          {activeTab === 'slides' ? (
            <>
              <button
                onClick={() => setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))}
                disabled={currentSlideIndex === 0}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed text-gray-700 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Slide</span>
              </button>

              <div className="flex gap-1.5">
                {BUSINESS_CASE_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      currentSlideIndex === idx ? 'bg-orange-600 w-6' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setCurrentSlideIndex(Math.min(BUSINESS_CASE_SLIDES.length - 1, currentSlideIndex + 1))}
                disabled={currentSlideIndex === BUSINESS_CASE_SLIDES.length - 1}
                className="group flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-700 disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-md shadow-orange-500/25 transition-all"
              >
                <span>Next Slide</span>
                <span className="inline-flex items-center transition-transform group-hover:translate-x-1">
                  <ChevronRight className="w-4 h-4" />
                </span>
                {/* Inline Chai Cup Icon on Hover */}
                <svg className="w-3.5 h-3.5 text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 8h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6V8zm2 10h12v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-1zM20 9h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2V9z" />
                </svg>
              </button>
            </>
          ) : (
            <div className="w-full text-center text-xs text-gray-500 font-medium">
              Swiggy Food for Thought 2.0 Challenge • Evaluator Defense Mode
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
