import React from 'react';
import { TrendingUp, Users, Utensils, ShieldCheck, CheckCircle2, Rocket, Award } from 'lucide-react';

export const BusinessImpact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 pb-24">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
          Swiggy Student Innovation Challenge Proposal
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">How Campus Meal Drops Benefits Everyone</h1>
        <p className="text-gray-600 text-sm sm:text-base">
          A sustainable ecosystem aligning student affordability, restaurant demand predictability, and Swiggy logistics efficiency.
        </p>
      </div>

      {/* Three Stakeholder Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 space-y-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">STUDENTS</h3>
          <ul className="space-y-2.5 text-xs text-gray-600 leading-relaxed">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Significantly lower meal costs through group consolidation.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Affordable group deals without paying heavy individual delivery fees.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Convenient on-campus pickup points right at hostel gates.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Gamified rewards and transparent pricing with zero hidden charges.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 space-y-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
            <Utensils className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">RESTAURANTS</h3>
          <ul className="space-y-2.5 text-xs text-gray-600 leading-relaxed">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>More predictable batch demand during off-peak hours.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Consolidated bulk orders reducing packaging & dispatch friction.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Direct access to high-volume college student customer cohorts.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Better kitchen preparation planning and optimized inventory.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 space-y-4 hover:border-orange-300 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">SWIGGY</h3>
          <ul className="space-y-2.5 text-xs text-gray-600 leading-relaxed">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>New student customer acquisition at scale.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Higher order volume concentrated in dense college clusters.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Significantly better delivery unit economics through consolidated drops.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Stronger user retention via habit, rewards, and Swiggy One integration.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Simulated Metrics Dashboard */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Simulated Business Impact Metrics</h3>
            <p className="text-xs text-gray-500">Projected metrics based on 4-week prototype validation</p>
          </div>
          <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full">
            Prototype Data
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Campus Students Reached</span>
            <h4 className="text-2xl font-black text-gray-900">5,400+</h4>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Participating Restaurants</span>
            <h4 className="text-2xl font-black text-gray-900">32</h4>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Meal Drops Completed</span>
            <h4 className="text-2xl font-black text-gray-900">280+</h4>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Average Student Savings</span>
            <h4 className="text-2xl font-black text-emerald-700">18.5%</h4>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Repeat Participation Rate</span>
            <h4 className="text-2xl font-black text-gray-900">42%</h4>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Average Order Value</span>
            <h4 className="text-2xl font-black text-gray-900">₹135</h4>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Delivery Cost Reduction</span>
            <h4 className="text-2xl font-black text-emerald-700">65%</h4>
          </div>
          <div className="p-4 rounded-2xl bg-orange-50/50 space-y-1">
            <span className="text-xs text-gray-500">Average Orders per Drop</span>
            <h4 className="text-2xl font-black text-gray-900">26.4</h4>
          </div>
        </div>
      </div>

      {/* Pilot & Scale Strategy */}
      <div className="bg-orange-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 px-3 py-1 rounded-full text-orange-300 text-xs font-semibold">
            <Rocket className="w-4 h-4 text-orange-400" />
            <span>Rollout Strategy</span>
          </div>
          <h2 className="text-3xl font-extrabold">Pilot & Scale Execution Plan</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
            <span className="bg-orange-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">Phase 1 (Month 1)</span>
            <h3 className="font-bold text-lg text-white">Single Campus Pilot</h3>
            <p className="text-xs text-orange-100/90 leading-relaxed">
              Launch a 4-week pilot at 1 college (e.g. IIT Delhi) with 10 partner restaurants and 500 active student users to validate unit economics.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
            <span className="bg-orange-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">Phase 2 (Month 2-3)</span>
            <h3 className="font-bold text-lg text-white">Multi-Campus Expansion</h3>
            <p className="text-xs text-orange-100/90 leading-relaxed">
              Expand to 3 major university clusters across Delhi and Bengaluru for 8 weeks, refining pickup logistics and peak hour time slots.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">
            <span className="bg-orange-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">Phase 3 (Month 4+)</span>
            <h3 className="font-bold text-lg text-white">National Scale</h3>
            <p className="text-xs text-orange-100/90 leading-relaxed">
              Scale to 10+ top campuses nationwide powered by a student campus ambassador program and automated Swiggy app integration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm">Success Criteria</h4>
            <p className="text-xs text-orange-100/80 leading-relaxed">
              Drop fill rate above 60%, repeat participation above 35%, delivery cost per order reduction by 50%+, and average student savings above 15%.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm">Risks & Mitigations</h4>
            <p className="text-xs text-orange-100/80 leading-relaxed">
              <strong>Risk:</strong> Low fill rate or pickup congestion.<br />
              <strong>Mitigation:</strong> Enforce minimum group size thresholds, timed 15-minute pickup slots, restaurant scorecards, and automated push reminders.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
