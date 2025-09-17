import React, { useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { SquadView } from './components/SquadView';
import { FixturesView } from './components/FixturesView';
import { StatisticsView } from './components/StatisticsView';
import { useFantasyTeam } from './hooks/useFantasyTeam';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const { team, setCaptain, setViceCaptain } = useFantasyTeam();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView />;
      case 'my-team':
        return (
          <SquadView
            squad={team.squad}
            starting11={team.starting11}
            captain={team.captain}
            viceCaptain={team.viceCaptain}
            onCaptainChange={setCaptain}
            onViceCaptainChange={setViceCaptain}
          />
        );
      case 'fixtures':
        return <FixturesView />;
      case 'statistics':
        return (
          <StatisticsView
            squad={team.squad}
            captain={team.captain}
            viceCaptain={team.viceCaptain}
          />
        );
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#04f5ff] bg-opacity-5">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        {renderActiveView()}
      </main>
      
      {/* Chips Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#37003c] border-t border-[#4a1458] p-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-white">Chips:</span>
            <div className="flex space-x-2">
              {team.chips.benchBoost && (
                <button className="bg-[#00ff87] text-[#37003c] px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#00e67a] transition-colors">
                  Bench Boost
                </button>
              )}
              {team.chips.tripleCaptain && (
                <button className="bg-[#04f5ff] text-[#37003c] px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#04e5ef] transition-colors">
                  Triple Captain
                </button>
              )}
              {team.chips.freeHit && (
                <button className="bg-[#ff4081] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#f50057] transition-colors">
                  Free Hit
                </button>
              )}
              {team.chips.wildcard && (
                <button className="bg-[#e91e63] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#c2185b] transition-colors">
                  Wildcard
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;