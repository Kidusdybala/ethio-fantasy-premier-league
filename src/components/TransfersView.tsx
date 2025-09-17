import React, { useState } from 'react';
import { Player } from '../types';
import { PlayerCard } from './PlayerCard';
import { ArrowRightLeft, Filter, Search, AlertCircle } from 'lucide-react';
import { mockPlayers } from '../data/mockPlayers';

interface TransfersViewProps {
  squad: {
    goalkeepers: Player[];
    defenders: Player[];
    midfielders: Player[];
    forwards: Player[];
  };
  budget: number;
  freeTransfers: number;
}

export const TransfersView: React.FC<TransfersViewProps> = ({
  squad,
  budget,
  freeTransfers
}) => {
  const [selectedPlayerOut, setSelectedPlayerOut] = useState<Player | null>(null);
  const [selectedPlayerIn, setSelectedPlayerIn] = useState<Player | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<string>('points');

  const allPlayers = [...squad.goalkeepers, ...squad.defenders, ...squad.midfielders, ...squad.forwards];
  const availablePlayers = mockPlayers.filter(player => 
    !allPlayers.some(squadPlayer => squadPlayer.id === player.id)
  );

  const filteredAvailablePlayers = availablePlayers
    .filter(player => {
      const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           player.team.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPosition = positionFilter === 'ALL' || player.position === positionFilter;
      const matchesSelectedPosition = !selectedPlayerOut || player.position === selectedPlayerOut.position;
      
      return matchesSearch && matchesPosition && matchesSelectedPosition;
    })
    .sort((a, b) => {
      switch(sortBy) {
        case 'price': return b.price - a.price;
        case 'points': return b.points - a.points;
        case 'form': return b.form - a.form;
        case 'owned': return b.ownedBy - a.ownedBy;
        default: return b.points - a.points;
      }
    });

  const transferCost = selectedPlayerIn && selectedPlayerOut 
    ? Math.max(0, selectedPlayerIn.price - selectedPlayerOut.price) 
    : 0;
  
  const canAffordTransfer = budget + (selectedPlayerOut?.price || 0) >= (selectedPlayerIn?.price || 0);

  const handleConfirmTransfer = () => {
    if (selectedPlayerIn && selectedPlayerOut && canAffordTransfer) {
      alert(`Transfer confirmed: ${selectedPlayerOut.name} → ${selectedPlayerIn.name}`);
      setSelectedPlayerOut(null);
      setSelectedPlayerIn(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#04f5ff] bg-opacity-5">
      {/* Transfer Summary */}
      <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6 mb-6">
        <h2 className="text-2xl font-bold text-white mb-6">Transfers</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968]">
            <p className="text-gray-300 text-sm">Free transfers</p>
            <p className="text-2xl font-bold text-[#00ff87]">{freeTransfers}</p>
          </div>
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968]">
            <p className="text-gray-300 text-sm">Cost</p>
            <p className="text-2xl font-bold text-white">
              {freeTransfers > 0 ? '£0.0m' : '£4.0m'}
            </p>
          </div>
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968]">
            <p className="text-gray-300 text-sm">Money ITB</p>
            <p className="text-2xl font-bold text-white">£{budget.toFixed(1)}m</p>
          </div>
          <div className="bg-[#4a1458] p-4 rounded-lg border border-[#5a1968]">
            <p className="text-gray-300 text-sm">Team value</p>
            <p className="text-2xl font-bold text-white">£97.5m</p>
          </div>
        </div>

        {/* Transfer Selection */}
        {(selectedPlayerOut || selectedPlayerIn) && (
          <div className="bg-[#4a1458] p-6 rounded-lg mb-6 border border-[#5a1968]">
            <div className="flex items-center justify-between">
              <div className="text-center">
                <p className="text-gray-300 text-sm mb-2">Transfer out</p>
                {selectedPlayerOut ? (
                  <PlayerCard
                    player={selectedPlayerOut}
                    isSelected={true}
                    isCaptain={false}
                    isViceCaptain={false}
                    onCaptainClick={() => {}}
                    onViceCaptainClick={() => {}}
                  />
                ) : (
                  <div className="w-28 h-36 border-2 border-dashed border-gray-500 rounded-lg flex items-center justify-center">
                    <p className="text-gray-400 text-sm">Select player</p>
                  </div>
                )}
              </div>
              
              <ArrowRightLeft className="w-8 h-8 text-[#00ff87]" />
              
              <div className="text-center">
                <p className="text-gray-300 text-sm mb-2">Transfer in</p>
                {selectedPlayerIn ? (
                  <PlayerCard
                    player={selectedPlayerIn}
                    isSelected={true}
                    isCaptain={false}
                    isViceCaptain={false}
                    onCaptainClick={() => {}}
                    onViceCaptainClick={() => {}}
                  />
                ) : (
                  <div className="w-28 h-36 border-2 border-dashed border-gray-500 rounded-lg flex items-center justify-center">
                    <p className="text-gray-400 text-sm">Select player</p>
                  </div>
                )}
              </div>
            </div>
            
            {selectedPlayerOut && selectedPlayerIn && (
              <div className="mt-6 text-center">
                <div className="flex justify-center items-center space-x-4 mb-4">
                  <span className="text-white text-lg">Cost: £{transferCost.toFixed(1)}m</span>
                  {!canAffordTransfer && (
                    <div className="flex items-center text-red-400">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      <span className="text-sm">Insufficient funds</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleConfirmTransfer}
                  disabled={!canAffordTransfer}
                  className={`px-8 py-3 rounded-lg font-bold transition-colors ${
                    canAffordTransfer
                      ? 'bg-[#00ff87] text-[#37003c] hover:bg-[#00e67a]'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Make Transfer
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Squad */}
        <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
          <h3 className="text-xl font-bold text-white mb-4">Your squad</h3>
          
          <div className="space-y-4">
            {['GKP', 'DEF', 'MID', 'FWD'].map(position => {
              let players: Player[] = [];
              switch(position) {
                case 'GKP': players = squad.goalkeepers; break;
                case 'DEF': players = squad.defenders; break;
                case 'MID': players = squad.midfielders; break;
                case 'FWD': players = squad.forwards; break;
              }
              
              return (
                <div key={position}>
                  <h4 className="font-semibold text-[#00ff87] mb-2 text-sm">{position}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {players.map(player => (
                      <div 
                        key={player.id}
                        className={`cursor-pointer transition-all ${selectedPlayerOut?.id === player.id ? 'ring-2 ring-red-400' : ''}`}
                        onClick={() => setSelectedPlayerOut(player)}
                      >
                        <PlayerCard
                          player={player}
                          isSelected={selectedPlayerOut?.id === player.id}
                          isCaptain={false}
                          isViceCaptain={false}
                          onCaptainClick={() => {}}
                          onViceCaptainClick={() => {}}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Available Players */}
        <div className="bg-[#37003c] rounded-lg shadow-lg border border-[#4a1458] p-6">
          <h3 className="text-xl font-bold text-white mb-4">List View</h3>
          
          {/* Filters */}
          <div className="space-y-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search players..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#4a1458] border border-[#5a1968] rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-[#00ff87] focus:border-transparent"
              />
            </div>
            
            <div className="flex space-x-2">
              <select
                value={positionFilter}
                onChange={(e) => setPositionFilter(e.target.value)}
                className="px-3 py-2 bg-[#4a1458] border border-[#5a1968] rounded-lg text-white focus:ring-2 focus:ring-[#00ff87]"
              >
                <option value="ALL">All positions</option>
                <option value="GKP">Goalkeepers</option>
                <option value="DEF">Defenders</option>
                <option value="MID">Midfielders</option>
                <option value="FWD">Forwards</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-[#4a1458] border border-[#5a1968] rounded-lg text-white focus:ring-2 focus:ring-[#00ff87]"
              >
                <option value="points">Total points</option>
                <option value="price">Price</option>
                <option value="form">Form</option>
                <option value="owned">% owned</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
            {filteredAvailablePlayers.map(player => (
              <div 
                key={player.id}
                className={`cursor-pointer transition-all ${selectedPlayerIn?.id === player.id ? 'ring-2 ring-[#00ff87]' : ''}`}
                onClick={() => setSelectedPlayerIn(player)}
              >
                <PlayerCard
                  player={player}
                  isSelected={selectedPlayerIn?.id === player.id}
                  isCaptain={false}
                  isViceCaptain={false}
                  onCaptainClick={() => {}}
                  onViceCaptainClick={() => {}}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};