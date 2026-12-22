import React from 'react';
import { Compass, Sparkles, Users, TrendingUp, ShieldCheck, ArrowRight, CheckCircle2, Award, Clock } from 'lucide-react';
import { SURVEY_INSIGHTS, STUDENT_QUOTES } from '../data/mockData';

type LandingPageProps = {
  setActiveTab: (tab: string) => void;
  onOpenHowItWorks?: () => void;
};

export const LandingPage: React.FC<LandingPageProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-100/70 via-orange-50/40 to-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 rounded-b-3xl border-b border-orange-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Student Challenge Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-600/10 border border-orange-200 px-3.5 py-1.5 rounded-full text-orange-800 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-orange-600 animate-pulse" />
              <span>Swiggy Student Innovation Challenge Prototype</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
              Your Campus. <br />
              <span className="text-orange-600">Your Food.</span> Your Savings.
            </h1>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Join scheduled meal drops with fellow students. Enjoy your favourite restaurant meals at significantly better prices, without ordering alone or paying heavy delivery fees.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setActiveTab('explore')}
                className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5"
              >
                <Compass className="w-5 h-5" />
                <span>Explore Meal Drops</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('impact')}
                className="w-full sm:w-auto bg-white hover:bg-orange-50 text-gray-800 font-semibold px-7 py-4 rounded-2xl border border-orange-200 shadow-sm flex items-center justify-center gap-2 transition-all"
              >
                <TrendingUp className="w-4 h-4 text-orange-600" />
                <span>Why Swiggy & Impact</span>
              </button>
            </div>

            {/* Micro Trust points */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs text-gray-500 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>No Delivery Fee Surprises</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>On-Campus Pickup Points</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Swiggy Restaurant Network</span>
              </div>
            </div>

          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl blur-xl opacity-30 animate-pulse"></div>
              
              <div className="relative bg-white rounded-3xl p-6 shadow-2xl border border-orange-100 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Closing in 19m
                  </span>
                  <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full">
                    Save ₹60 (33% OFF)
                  </span>
                </div>

                <div className="relative h-48 rounded-2xl overflow-hidden shadow-inner">
                  <img
                    src="/assets/aistudio/image_668329bb.png"
                    alt="Spiced golden rice bowl topped with seared paneer cubes and red bell peppers"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                    <div>
                      <span className="text-xs text-white/95 bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded">Bowl Nation Express</span>
                      <h3 className="text-white font-bold text-base leading-snug">High-Protein Paneer Rice Bowl</h3>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span>22 Students Joined</span>
                    <span className="text-orange-600">Target: 30</span>
                  </div>
                  <div className="w-full bg-orange-100 h-3 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-orange-500 to-amber-500 h-full rounded-full w-[73%] transition-all duration-500"></div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-gray-400 line-through">₹179</span>
                    <p className="text-xl font-extrabold text-gray-900">₹119 <span className="text-xs font-normal text-gray-500">/ drop</span></p>
                  </div>
                  <button
                    onClick={() => setActiveTab('explore')}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-colors"
                  >
                    Join Drop Now
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Statistics Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative overflow-hidden">
          <div className="absolute top-2 right-4 text-[10px] bg-orange-50 text-orange-800 font-semibold px-2 py-0.5 rounded">
            Prototype demo metrics
          </div>

          <div className="space-y-1 p-4 rounded-2xl bg-orange-50/50">
            <div className="flex items-center justify-center text-orange-600 mb-2">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-gray-900">500+</h3>
            <p className="text-sm font-medium text-gray-600">Students Joined</p>
          </div>

          <div className="space-y-1 p-4 rounded-2xl bg-orange-50/50">
            <div className="flex items-center justify-center text-orange-600 mb-2">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-gray-900">25+</h3>
            <p className="text-sm font-medium text-gray-600">Meal Drops Completed</p>
          </div>

          <div className="space-y-1 p-4 rounded-2xl bg-orange-50/50">
            <div className="flex items-center justify-center text-emerald-600 mb-2">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-gray-900">Up to 20%</h3>
            <p className="text-sm font-medium text-gray-600">Potential Savings</p>
          </div>
        </div>
      </section>

      {/* Campus Validation & Survey Insights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Student Research & Validation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Why Students Need Meal Drops</h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Simulated prototype survey insight: We surveyed 120 students across 3 colleges to understand delivery friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SURVEY_INSIGHTS.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100 flex flex-col justify-between space-y-4 hover:border-orange-300 transition-colors">
              <div className="text-4xl font-black text-orange-600">{item.stat}</div>
              <p className="text-sm text-gray-700 font-medium leading-relaxed">{item.description}</p>
              <span className="text-[10px] text-gray-400 uppercase tracking-wider">Simulated survey data</span>
            </div>
          ))}
        </div>

        {/* Student Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {STUDENT_QUOTES.map((q, idx) => (
            <div key={idx} className="bg-gradient-to-br from-orange-500 to-amber-600 text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 text-white/10 font-black text-9xl select-none">“</div>
              <p className="text-base sm:text-lg font-medium leading-relaxed relative z-10">"{q.quote}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/20 relative z-10">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white">
                  {q.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{q.author}</h4>
                  <p className="text-xs text-orange-100">{q.college}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Swiggy Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-orange-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-3xl space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 px-3 py-1 rounded-full text-orange-300 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-orange-400" />
            <span>Swiggy Strategic Advantage</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Why Campus Meal Drops Makes Sense for Swiggy</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-orange-100/90 pt-2">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-white text-base">Network Utilization</h3>
              <p className="text-xs leading-relaxed">Uses Swiggy's existing restaurant supply and delivery partner network without needing new infrastructure.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-white text-base">Consolidated Fulfillment</h3>
              <p className="text-xs leading-relaxed">Consolidates 25+ student orders into fewer delivery trips to campus pickup points, lowering delivery cost per order.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-white text-base">High-Frequency Habit</h3>
              <p className="text-xs leading-relaxed">Engages high-frequency, price-sensitive college student cohorts who otherwise cook or skip meals.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-white text-base">Ecosystem Integration</h3>
              <p className="text-xs leading-relaxed">Connects naturally with Swiggy One memberships, Swiggy Money wallets, and campus ambassador marketing.</p>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab('impact')}
              className="bg-orange-600 hover:bg-orange-500 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg transition-colors flex items-center gap-2 text-sm"
            >
              <span>View Full Business Impact & Pilot Strategy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 py-10 bg-gradient-to-t from-orange-100/50 to-transparent rounded-3xl">
        <h2 className="text-3xl font-black text-gray-900">Ready to join your campus food drop?</h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm">
          Browse active meal drops across your campus, save money, and pick up your meal effortlessly.
        </p>
        <button
          onClick={() => setActiveTab('explore')}
          className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/25 inline-flex items-center gap-2.5 transition-all transform hover:-translate-y-0.5"
        >
          <Compass className="w-5 h-5" />
          <span>Explore All Meal Drops Now</span>
        </button>
      </section>

    </div>
  );
};
