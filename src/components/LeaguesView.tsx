import React, { useState } from 'react';
import { Trophy, Users, Crown, Medal, Award, Plus, Search } from 'lucide-react';

interface LeagueTeam {
  id: string;
  name: string;
  manager: string;
  points: number;
  position: number;
}

export const LeaguesView: React.FC = () => {
  const [activeLeague, setActiveLeague] = useState('overall');

  const leagues = {
    overall: {
      name: 'Overall',
      teams: [
        { id: '1', name: 'St. George Lions', manager: 'Abebe Kebede', points: 1247, position: 1 },
        { id: '2', name: 'Ethiopian Coffee Eagles', manager: 'Tesfaye Alemu', points: 1198, position: 2 },
        { id: '3', name: 'Hawassa City Warriors', manager: 'Solomon Tadesse', points: 1156, position: 3 },
        { id: '4', name: 'Victory Squad', manager: 'You', points: 1134, position: 4 },
        { id: '5', name: 'Bahir Dar Kenema', manager: 'Mulugeta Worku', points: 1089, position: 5 },
        { id: '6', name: 'Dire Dawa City', manager: 'Abebe Tsegaye', points: 1067, position: 6 },
        { id: '7', name: 'Sidama Coffee', manager: 'Getachew Mengistu', points: 1045, position: 7 },
        { id: '8', name: 'Fasil Kenema', manager: 'Asrat Haile', points: 1023, position: 8 }
      ]
    },
    friends: {
      name: 'Friends League',
      teams: [
        { id: '1', name: 'Victory Squad', manager: 'You', points: 1134, position: 1 },
        { id: '2', name: 'Addis Ababa United', manager: 'Dawit Bekele', points: 1098, position: 2 },
        { id: '3', name: 'Mekelle 70 Enderta', manager: 'Yohannes Tadesse', points: 1076, position: 3 },
        { id: '4', name: 'Wolaita Dicha', manager: 'Shimelis Bekele', points: 1054, position: 4 },
        { id: '5', name: 'Jimma Aba Jifar', manager: 'Minase Tesfaye', points: 1032, position: 5 }
      ]
    }
  };

  const getPositionIcon = (position: number) => {
    switch(position) {
      case 1: return <Crown className="w-5 h-5 text-[#00ff87]" />;
      case 2: return <Medal className="w-5 h-5 text-gray-300" />;
      case 3: return <Award className="w-5 h-5 text-orange-400" />;
      default: return <div className="w-5 h-5 flex items-center justify-center text-sm font-bold text-gray-400">{position}</div>;
    }
  };

  const getPositionColor = (position: number, isYou: boolean) => {
    if (isYou) return 'bg-[#4a1458] border-[#00ff87]';
    if (position <= 3) return 'bg-[#4a1458] border-[#5a1968]';
    return 'bg-[#4a1458] border-[#5a1968]';
  };

  return (
    <div className="min-h-screen bg-[#04f5ff] bg-opacity-5">
      <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6 mb-6">
        <h2 className="text-2xl font-bold text-white mb-6">Leagues</h2>
        
        {/* League Tabs */}
        <div className="border-b border-[#4a1458] mb-6">
          <nav className="flex space-x-8">
            {Object.entries(leagues).map(([key, league]) => (
              <button
                key={key}
                onClick={() => setActiveLeague(key)}
                className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeLeague === key
                    ? 'border-[#00ff87] text-[#00ff87]'
                    : 'border-transparent text-gray-300 hover:text-white hover:border-[#5a1968]'
                }`}
              >
                {league.name}
              </button>
            ))}
          </nav>
        </div>

        {/* League Table */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm font-medium text-gray-400 px-4 py-2">
            <div className="flex items-center space-x-4">
              <span className="w-8">Rank</span>
              <span className="flex-1">Team</span>
            </div>
            <span>GW15</span>
            <span>TOT</span>
          </div>
          
          {leagues[activeLeague as keyof typeof leagues].teams.map((team) => {
            const isYou = team.manager === 'You';
            return (
              <div
                key={team.id}
                className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 hover:bg-[#4a1458] ${
                  getPositionColor(team.position, isYou)
                }`}
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex items-center justify-center w-8">
                    {getPositionIcon(team.position)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className={`font-semibold ${isYou ? 'text-[#00ff87]' : 'text-white'}`}>
                        {team.name}
                      </h4>
                      {isYou && (
                        <span className="bg-[#00ff87] text-[#37003c] px-2 py-1 rounded-full text-xs font-bold">
                          You
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400">{team.manager}</p>
                  </div>
                </div>
                <div className="text-right mr-8">
                  <div className="text-white font-semibold">67</div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${isYou ? 'text-[#00ff87]' : 'text-white'}`}>
                    {team.points.toLocaleString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create/Join League */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
          <div className="flex items-center mb-4">
            <Plus className="w-8 h-8 mr-3 text-[#00ff87]" />
            <h3 className="text-xl font-bold text-white">Create and join new leagues</h3>
          </div>
          <p className="mb-6 text-gray-300">
            Create a league and invite your friends, family and colleagues to compete against you.
          </p>
          <button className="w-full bg-[#00ff87] text-[#37003c] py-3 rounded-lg font-bold hover:bg-[#00e67a] transition-colors">
            Create and join new leagues
          </button>
        </div>

        <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
          <div className="flex items-center mb-4">
            <Search className="w-8 h-8 mr-3 text-[#00ff87]" />
            <h3 className="text-xl font-bold text-white">Join public leagues</h3>
          </div>
          <p className="mb-6 text-gray-300">
            Join public leagues and compete against managers from around the world.
          </p>
          <button className="w-full bg-transparent border-2 border-[#00ff87] text-[#00ff87] py-3 rounded-lg font-bold hover:bg-[#00ff87] hover:text-[#37003c] transition-colors">
            Join public leagues
          </button>
        </div>
      </div>
    </div>
  );
};