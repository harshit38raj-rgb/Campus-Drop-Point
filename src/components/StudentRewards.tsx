import React, { useState } from 'react';
import { Award, Users, Trophy, Zap, Crown, Share2, CheckCircle2, Check, Flame, Building2 } from 'lucide-react';
import { UserProfile } from '../types';
import { LEADERBOARD_USERS } from '../data/mockData';

type StudentRewardsProps = {
  userProfile: UserProfile;
};

type HostelLeagueItem = {
  rank: number;
  hostelName: string;
  campus: string;
  activeDrops: number;
  totalSaved: number;
};

const HOSTEL_SAVINGS_LEAGUE: HostelLeagueItem[] = [
  { rank: 1, hostelName: 'Vindhyachal Hostel', campus: 'IIT Delhi', activeDrops: 14, totalSaved: 18450 },
  { rank: 2, hostelName: 'Central Block Quad', campus: 'Christ University', activeDrops: 12, totalSaved: 14920 },
  { rank: 3, hostelName: 'Innovation Block A', campus: 'PW IOI Bengaluru', activeDrops: 10, totalSaved: 12800 },
  { rank: 4, hostelName: 'Hostel Block B', campus: 'PES University', activeDrops: 8, totalSaved: 9500 },
  { rank: 5, hostelName: 'Hostel Vindhyachal (You)', campus: 'IIT Delhi', activeDrops: 6, totalSaved: 7400 },
];

export const StudentRewards: React.FC<StudentRewardsProps> = ({ userProfile }) => {
  const [referralCopied, setReferralCopied] = useState(false);
  const [streakClaimed, setStreakClaimed] = useState(false);

  const handleCopyReferral = () => {
    const referralUrl = `${window.location.origin}?ref=${encodeURIComponent(userProfile.name.toLowerCase().replace(/\s+/g, '-'))}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(referralUrl).catch(() => undefined);
    }
    setReferralCopied(true);
    window.setTimeout(() => setReferralCopied(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 pb-24 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-700 to-amber-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs">
            <Award className="w-4 h-4" />
            <span>Gamified Rewards, Daily Streaks &amp; Hostel League</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Earn Points &amp; Unlock Perks ⚡</h1>
          <p className="text-orange-100 text-sm max-w-xl">
            Every meal drop completed earns you points, unlockable badges, daily streak bonuses, and higher standing on your college food leaderboard.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center min-w-[200px]">
          <span className="text-xs text-orange-200 uppercase font-bold tracking-wider">Your Reward Points</span>
          <div className="text-3xl sm:text-4xl font-black text-white mt-1">⚡ {userProfile.rewardPoints}</div>
          <p className="text-[11px] text-orange-100 mt-1">₹49 Equivalent Discount Available</p>
        </div>
      </div>

      {/* Daily Streak Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
            <Flame className="w-7 h-7 text-amber-200 animate-bounce" />
          </div>
          <div>
            <span className="text-[10px] bg-black/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
              Daily Order Streak
            </span>
            <h3 className="text-lg font-black mt-1">5-Day Meal Drop Streak Active!</h3>
            <p className="text-xs text-orange-100">Maintain your daily streak to claim +50 bonus points every week.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setStreakClaimed(true)}
          disabled={streakClaimed}
          className="min-h-[44px] bg-white hover:bg-orange-50 disabled:bg-emerald-700 disabled:text-white text-orange-950 font-black px-6 py-2.5 rounded-2xl shadow-md text-xs transition-transform active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          {streakClaimed ? '✓ Streak Bonus Claimed (+50 pts)' : 'Claim Daily +10 Streak Bonus ⚡'}
        </button>
      </div>

      {/* Badges & Rules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Badges Section */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Achievement Badges</h3>
              <p className="text-xs text-gray-500">Unlock campus milestones as you order together</p>
            </div>
            <Trophy className="w-6 h-6 text-orange-600" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {userProfile.badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
                  badge.unlocked
                    ? 'bg-orange-50/60 border-orange-200 shadow-xs'
                    : 'bg-gray-50 border-gray-200 opacity-70'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  badge.unlocked ? 'bg-orange-600 text-white shadow-md' : 'bg-gray-200 text-gray-500'
                }`}>
                  {badge.id === 'badge-1' ? <Award className="w-6 h-6" /> :
                   badge.id === 'badge-2' ? <Users className="w-6 h-6" /> :
                   badge.id === 'badge-3' ? <Crown className="w-6 h-6" /> : <Zap className="w-6 h-6" />}
                </div>

                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-900 text-sm">{badge.title}</h4>
                    {badge.unlocked ? (
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">Unlocked</span>
                    ) : (
                      <span className="text-[10px] bg-gray-200 text-gray-600 font-medium px-2 py-0.5 rounded-full">Locked</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600">{badge.description}</p>

                  {badge.progress && !badge.unlocked && (
                    <div className="space-y-1 pt-2">
                      <div className="flex justify-between text-[10px] text-gray-500">
                        <span>Progress</span>
                        <span>{badge.progress.current}/{badge.progress.total}</span>
                      </div>
                      <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-orange-500 h-full rounded-full"
                          style={{ width: `${(badge.progress.current / badge.progress.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reward Rules & Referral Card */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-orange-900 to-orange-950 text-white rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="font-bold text-base">How to Earn Points</h3>
            <ul className="space-y-3 text-xs text-orange-100/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span><strong>50 points</strong> for every completed campus meal drop.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span><strong>30 bonus points</strong> for inviting a hostel friend.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span><strong>100 points</strong> milestone bonus for completing 5 drops.</span>
              </li>
            </ul>

            <div className="pt-2 border-t border-white/10 space-y-2">
              <button
                type="button"
                onClick={handleCopyReferral}
                className={`w-full min-h-[44px] font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-md active:scale-[0.98] ${
                  referralCopied
                    ? 'bg-emerald-700 hover:bg-emerald-600 text-white'
                    : 'bg-orange-700 hover:bg-orange-600 text-white'
                }`}
              >
                {referralCopied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Referral Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>Invite Friend &amp; Earn 30 pts</span>
                  </>
                )}
              </button>
              {referralCopied && (
                <p role="status" className="text-xs text-emerald-200 text-center">
                  Share it with hostel friends to earn bonus points.
                </p>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Campus Leaderboard Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Campus Food Leaderboard 🏆</h3>
            <p className="text-xs text-gray-500">Top student food drop participants across IIT Delhi &amp; partner campuses</p>
          </div>
          <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full self-start sm:self-auto">
            Live Ranking
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-xs font-bold text-gray-500 uppercase">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Campus</th>
                <th className="py-3 px-4">Drops Joined</th>
                <th className="py-3 px-4">Badge</th>
                <th className="py-3 px-4 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {LEADERBOARD_USERS.map((user) => {
                const isYou = user.name.includes('(You)');
                const displayPoints = isYou ? userProfile.rewardPoints : user.points;
                const displayDrops = isYou ? Math.max(user.dropsJoined, userProfile.dropsCompleted) : user.dropsJoined;
                return (
                  <tr key={user.rank} className={`transition-colors ${isYou ? 'bg-orange-50 font-bold' : 'hover:bg-gray-50'}`}>
                    <td className="py-4 px-4">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                        user.rank === 1 ? 'bg-amber-400 text-gray-900 shadow-sm' :
                        user.rank === 2 ? 'bg-gray-300 text-gray-900' :
                        user.rank === 3 ? 'bg-amber-700 text-white' : 'bg-gray-100 text-gray-700'
                      }`}>
                        #{user.rank}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-900">{user.name}</td>
                    <td className="py-4 px-4 text-gray-700 text-xs">{user.campus}</td>
                    <td className="py-4 px-4 text-gray-800 tabular-nums">{displayDrops}</td>
                    <td className="py-4 px-4">
                      <span className="bg-orange-100 text-orange-900 text-xs font-semibold px-2.5 py-1 rounded-full">
                        {user.badge}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right font-black text-orange-700 tabular-nums">⚡ {displayPoints} pts</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Hostel Savings League Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-orange-600" /> Hostel Savings League Table
            </h3>
            <p className="text-xs text-gray-500">Total consolidated savings delivered per hostel block</p>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full self-start sm:self-auto">
            Hostel Competition
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-xs font-bold text-gray-500 uppercase">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Hostel / Block Name</th>
                <th className="py-3 px-4">Campus</th>
                <th className="py-3 px-4">Active Drops</th>
                <th className="py-3 px-4 text-right">Total Savings Delivered</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {HOSTEL_SAVINGS_LEAGUE.map((hostel) => (
                <tr key={hostel.rank} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                      hostel.rank === 1 ? 'bg-amber-400 text-gray-900' :
                      hostel.rank === 2 ? 'bg-gray-300 text-gray-900' :
                      hostel.rank === 3 ? 'bg-amber-700 text-white' : 'bg-gray-100 text-gray-700'
                    }`}>
                      #{hostel.rank}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-gray-900">{hostel.hostelName}</td>
                  <td className="py-4 px-4 text-xs text-gray-600">{hostel.campus}</td>
                  <td className="py-4 px-4 font-semibold text-orange-700 tabular-nums">{hostel.activeDrops} drops</td>
                  <td className="py-4 px-4 text-right font-black text-emerald-700 tabular-nums">₹{hostel.totalSaved.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
