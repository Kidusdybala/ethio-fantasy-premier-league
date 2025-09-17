import React, { useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

export const FixturesView: React.FC = () => {
  const [selectedGameweek, setSelectedGameweek] = useState(15);

  const fixtures = [
    {
      id: 1,
      homeTeam: 'St. George',
      awayTeam: 'Ethiopian Coffee',
      date: '2024-12-14',
      time: '15:00',
      venue: 'Addis Ababa Stadium',
      difficulty: { home: 3, away: 2 }
    },
    {
      id: 2,
      homeTeam: 'Hawassa City',
      awayTeam: 'Bahir Dar Kenema',
      date: '2024-12-14',
      time: '17:00',
      venue: 'Hawassa International Stadium',
      difficulty: { home: 2, away: 4 }
    },
    {
      id: 3,
      homeTeam: 'Dire Dawa City',
      awayTeam: 'Sidama Coffee',
      date: '2024-12-15',
      time: '15:00',
      venue: 'Dire Dawa Stadium',
      difficulty: { home: 3, away: 3 }
    },
    {
      id: 4,
      homeTeam: 'Fasil Kenema',
      awayTeam: 'Mekelle 70 Enderta',
      date: '2024-12-15',
      time: '17:00',
      venue: 'Gondar Stadium',
      difficulty: { home: 2, away: 3 }
    }
  ];

  const getDifficultyColor = (difficulty: number) => {
    switch(difficulty) {
      case 1: return 'bg-green-500';
      case 2: return 'bg-green-400';
      case 3: return 'bg-yellow-400';
      case 4: return 'bg-orange-400';
      case 5: return 'bg-red-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#04f5ff] bg-opacity-5">
      <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Fixtures</h2>
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-[#00ff87]" />
            <select
              value={selectedGameweek}
              onChange={(e) => setSelectedGameweek(Number(e.target.value))}
              className="bg-[#4a1458] border border-[#5a1968] rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-[#00ff87]"
            >
              <option value={14}>Gameweek 14</option>
              <option value={15}>Gameweek 15</option>
              <option value={16}>Gameweek 16</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {fixtures.map((fixture) => (
            <div key={fixture.id} className="bg-[#4a1458] rounded-lg p-6 border border-[#5a1968]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <Clock className="w-5 h-5 text-[#00ff87]" />
                  <span className="text-white font-semibold">{fixture.time}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-300">{fixture.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400 text-sm">{fixture.venue}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="text-right flex-1">
                    <h4 className="text-white font-bold text-lg">{fixture.homeTeam}</h4>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${getDifficultyColor(fixture.difficulty.home)}`}>
                    {fixture.difficulty.home}
                  </div>
                  <span className="text-white font-bold text-xl">vs</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${getDifficultyColor(fixture.difficulty.away)}`}>
                    {fixture.difficulty.away}
                  </div>
                  <div className="text-left flex-1">
                    <h4 className="text-white font-bold text-lg">{fixture.awayTeam}</h4>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>Difficulty ratings</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span>Easy</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Hard</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fixture Difficulty Legend */}
      <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
        <h3 className="text-xl font-bold text-white mb-4">Fixture Difficulty</h3>
        <div className="grid grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((level) => (
            <div key={level} className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-2 ${getDifficultyColor(level)}`}>
                {level}
              </div>
              <p className="text-gray-300 text-sm">
                {level === 1 && 'Very Easy'}
                {level === 2 && 'Easy'}
                {level === 3 && 'Medium'}
                {level === 4 && 'Hard'}
                {level === 5 && 'Very Hard'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};