import React from 'react';
import { Trophy, Users, ArrowRightLeft, BarChart3, Menu } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Users },
    { id: 'my-team', label: 'My Team', icon: Users },
    { id: 'fixtures', label: 'Fixtures', icon: Trophy },
    { id: 'statistics', label: 'Statistics', icon: BarChart3 }
  ];

  return (
    <header className="bg-[#37003c] text-white">
      {/* Top Bar */}
      <div className="bg-[#00ff87] text-[#37003c] py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm font-semibold">
            <div className="flex items-center space-x-6">
              <span>Gameweek 15 Deadline: Sat 14 Dec 11:30</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>Next: GW16</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#00ff87] rounded-lg flex items-center justify-center">
                <Trophy className="w-7 h-7 text-[#37003c]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Ethio Fantasy</h1>
                <p className="text-gray-300 text-sm">Ethiopian Premier League</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-8">
            <div className="text-right">
              <p className="text-gray-300 text-sm">Team value</p>
              <p className="text-xl font-bold">£97.5m</p>
            </div>
            <div className="text-right">
              <p className="text-gray-300 text-sm">In the bank</p>
              <p className="text-xl font-bold">£2.5m</p>
            </div>
            <div className="text-right">
              <p className="text-gray-300 text-sm">Free transfers</p>
              <p className="text-xl font-bold">1</p>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="border-t border-[#4a1458]">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center space-x-2 py-4 px-6 border-b-2 transition-all duration-200 font-medium ${
                  activeTab === tab.id
                    ? 'border-[#00ff87] text-[#00ff87] bg-[#4a1458]'
                    : 'border-transparent text-gray-300 hover:text-white hover:bg-[#4a1458]'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};