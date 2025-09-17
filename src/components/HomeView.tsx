import React from 'react';
import { TrendingUp, Trophy, Users, ArrowRightLeft, Clock, Star } from 'lucide-react';

export const HomeView: React.FC = () => {
  const gameweekStats = {
    currentGameweek: 15,
    pointsThisWeek: 67,
    weeklyRank: 1250000,
    overallRank: 890000,
    transfersMade: 1,
    freeTransfers: 1,
    deadline: 'Sat 14 Dec 11:30'
  };

  const recentFixtures = [
    { home: 'St. George', away: 'Ethiopian Coffee', time: '15:00' },
    { home: 'Hawassa City', away: 'Bahir Dar Kenema', time: '17:00' },
    { home: 'Dire Dawa City', away: 'Sidama Coffee', time: '19:00' }
  ];

  return (
    <div className="min-h-screen bg-[#04f5ff] bg-opacity-5">
      {/* Gameweek Status */}
      <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Gameweek {gameweekStats.currentGameweek}</h2>
          <div className="flex items-center space-x-2 text-[#00ff87]">
            <Clock className="w-5 h-5" />
            <span className="font-semibold">In Progress</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968] text-center">
            <p className="text-3xl font-bold text-[#00ff87]">{gameweekStats.pointsThisWeek}</p>
            <p className="text-gray-300 text-sm">Points</p>
          </div>
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968] text-center">
            <p className="text-3xl font-bold text-white">{(gameweekStats.weeklyRank / 1000000).toFixed(1)}M</p>
            <p className="text-gray-300 text-sm">GW Rank</p>
          </div>
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968] text-center">
            <p className="text-3xl font-bold text-white">{(gameweekStats.overallRank / 1000000).toFixed(1)}M</p>
            <p className="text-gray-300 text-sm">Overall Rank</p>
          </div>
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968] text-center">
            <p className="text-3xl font-bold text-white">{gameweekStats.freeTransfers}</p>
            <p className="text-gray-300 text-sm">Free Transfers</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-[#00ff87]" />
            Recent Activity
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-[#4a1458] rounded-lg">
              <div className="flex items-center space-x-3">
                <ArrowRightLeft className="w-4 h-4 text-[#00ff87]" />
                <span className="text-white">Transfer made</span>
              </div>
              <span className="text-gray-400 text-sm">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#4a1458] rounded-lg">
              <div className="flex items-center space-x-3">
                <Star className="w-4 h-4 text-[#00ff87]" />
                <span className="text-white">Captain changed</span>
              </div>
              <span className="text-gray-400 text-sm">1 day ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#4a1458] rounded-lg">
              <div className="flex items-center space-x-3">
                <Trophy className="w-4 h-4 text-[#00ff87]" />
                <span className="text-white">Gameweek 14 completed</span>
              </div>
              <span className="text-gray-400 text-sm">3 days ago</span>
            </div>
          </div>
        </div>

        {/* Today's Fixtures */}
        <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <Trophy className="w-5 h-5 mr-2 text-[#00ff87]" />
            Today's Fixtures
          </h3>

          <div className="space-y-3">
            {recentFixtures.map((fixture, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-[#4a1458] rounded-lg">
                <div className="flex items-center space-x-4">
                  <span className="text-white font-semibold">{fixture.home}</span>
                  <span className="text-gray-400">vs</span>
                  <span className="text-white font-semibold">{fixture.away}</span>
                </div>
                <span className="text-[#00ff87] font-bold">{fixture.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="bg-[#00ff87] text-[#37003c] py-4 rounded-lg font-bold hover:bg-[#00e67a] transition-colors">
          Make Transfers
        </button>
        <button className="bg-[#04f5ff] text-[#37003c] py-4 rounded-lg font-bold hover:bg-[#04e5ef] transition-colors">
          View My Team
        </button>
        <button className="bg-[#37003c] border-2 border-[#00ff87] text-[#00ff87] py-4 rounded-lg font-bold hover:bg-[#00ff87] hover:text-[#37003c] transition-colors">
          League Table
        </button>
      </div>
    </div>
  );
};