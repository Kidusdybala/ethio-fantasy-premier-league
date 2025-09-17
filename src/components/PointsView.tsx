import React from 'react';
import { Player } from '../types';
import { TrendingUp, Target, Award, Clock, Star } from 'lucide-react';

interface PointsViewProps {
  squad: {
    goalkeepers: Player[];
    defenders: Player[];
    midfielders: Player[];
    forwards: Player[];
  };
  captain: Player | null;
  viceCaptain: Player | null;
}

export const PointsView: React.FC<PointsViewProps> = ({ squad, captain, viceCaptain }) => {
  const allPlayers = [...squad.goalkeepers, ...squad.defenders, ...squad.midfielders, ...squad.forwards];
  const totalPoints = allPlayers.reduce((sum, player) => sum + player.points, 0);
  const averagePoints = Math.round(totalPoints / allPlayers.length);

  const gameweekStats = {
    currentGameweek: 15,
    pointsThisWeek: 67,
    weeklyRank: 1250000,
    overallRank: 890000,
    benchPoints: 12,
    captainPoints: captain ? captain.points * 2 : 0,
    chipUsed: null
  };

  const recentGameweeks = [
    { gameweek: 14, points: 72, rank: 1100000 },
    { gameweek: 13, points: 58, rank: 1350000 },
    { gameweek: 12, points: 84, rank: 650000 },
    { gameweek: 11, points: 61, rank: 1200000 },
    { gameweek: 10, points: 76, rank: 800000 }
  ];

  const topScorers = allPlayers
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-[#04f5ff] bg-opacity-5">
      {/* Gameweek Summary */}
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
            <p className="text-3xl font-bold text-white">{gameweekStats.benchPoints}</p>
            <p className="text-gray-300 text-sm">Bench Points</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Squad Points */}
        <div className="lg:col-span-2 bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
          <h3 className="text-xl font-bold text-white mb-4">Points</h3>
          
          <div className="space-y-2">
            {allPlayers.map((player) => {
              const isCaptain = captain?.id === player.id;
              const isViceCaptain = viceCaptain?.id === player.id;
              const displayPoints = isCaptain ? player.points * 2 : player.points;
              
              return (
                <div key={player.id} className="flex items-center justify-between p-3 bg-[#4a1458] rounded-lg border border-[#5a1968] hover:bg-[#5a1968] transition-colors">
                  <div className="flex items-center space-x-3">
                    <img
                      src={player.photo}
                      alt={player.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-gray-600"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-white">{player.name}</span>
                        {isCaptain && (
                          <Star className="w-4 h-4 text-[#00ff87] fill-current" />
                        )}
                        {isViceCaptain && (
                          <div className="w-4 h-4 border border-[#00ff87] rounded"></div>
                        )}
                      </div>
                      <p className="text-sm text-gray-400">{player.team} • {player.position}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-white">{displayPoints}</span>
                      {isCaptain && (
                        <span className="text-sm text-gray-400">({player.points} x2)</span>
                      )}
                    </div>
                    <div className="flex items-center text-sm text-gray-400">
                      <Target className="w-3 h-3 mr-1" />
                      <span>{player.stats.goals}G {player.stats.assists}A</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats & History */}
        <div className="space-y-6">
          {/* Season Stats */}
          <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
            <h3 className="text-xl font-bold text-white mb-4">Season</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Total points</span>
                <span className="font-bold text-lg text-white">{totalPoints.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Overall rank</span>
                <span className="font-bold text-lg text-white">890,000</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Highest GW</span>
                <span className="font-bold text-lg text-white">84</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Average</span>
                <span className="font-bold text-lg text-white">{averagePoints}</span>
              </div>
            </div>
          </div>

          {/* Recent Gameweeks */}
          <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-[#00ff87]" />
              History
            </h3>
            
            <div className="space-y-2">
              {recentGameweeks.map((gw) => (
                <div key={gw.gameweek} className="flex items-center justify-between py-2 border-b border-[#4a1458] last:border-b-0">
                  <span className="text-sm text-gray-300">GW {gw.gameweek}</span>
                  <div className="text-right">
                    <div className="font-semibold text-white">{gw.points}</div>
                    <div className="text-xs text-gray-400">
                      {(gw.rank / 1000000).toFixed(1)}M
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};