import React, { useEffect, useMemo, useState } from 'react';
import { Player } from '../types';
import { PlayerCard } from './PlayerCard';
import { Star, Shield, List, Grid3X3 } from 'lucide-react';

interface SquadViewProps {
  squad: {
    goalkeepers: Player[];
    defenders: Player[];
    midfielders: Player[];
    forwards: Player[];
  };
  starting11: Player[];
  captain: Player | null;
  viceCaptain: Player | null;
  onCaptainChange: (player: Player) => void;
  onViceCaptainChange: (player: Player) => void;
}

export const SquadView: React.FC<SquadViewProps> = ({
  squad,
  starting11,
  captain,
  viceCaptain,
  onCaptainChange,
  onViceCaptainChange,
}) => {
  const [viewMode, setViewMode] = useState<'pitch' | 'list'>('pitch');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentStarting11, setCurrentStarting11] = useState<Player[]>(starting11);

  // Keep local state in sync if parent changes starting11
  useEffect(() => {
    setCurrentStarting11(starting11);
    setSelectedId(null);
  }, [starting11]);

  const isInStarting11 = (player: Player) => currentStarting11.some((p) => p.id === player.id);

  const benchPlayers = useMemo(() => {
    const all = [
      ...squad.goalkeepers,
      ...squad.defenders,
      ...squad.midfielders,
      ...squad.forwards,
    ];
    return all.filter((p) => !isInStarting11(p));
  }, [squad, currentStarting11]);

  const getById = (id: string | null): Player | null => {
    if (!id) return null;
    return (
      currentStarting11.find((p) => p.id === id) ||
      benchPlayers.find((p) => p.id === id) ||
      null
    );
  };

  const samePosition = (a: Player, b: Player) => a.position === b.position;

  const swapPlayers = (a: Player, b: Player) => {
    const aIn = isInStarting11(a);
    const bIn = isInStarting11(b);

    if (!samePosition(a, b)) return;

    if (aIn && bIn) {
      // Swap two players on the pitch (same position)
      setCurrentStarting11((cur) =>
        cur.map((p) => (p.id === a.id ? b : p.id === b.id ? a : p))
      );
    } else if (aIn && !bIn) {
      // Move bench player b into a's place on pitch
      setCurrentStarting11((cur) => cur.map((p) => (p.id === a.id ? b : p)));
    } else if (!aIn && bIn) {
      // Move bench player a into b's place on pitch
      setCurrentStarting11((cur) => cur.map((p) => (p.id === b.id ? a : p)));
    }
  };

  const handlePlayerClick = (player: Player) => {
    if (!selectedId) {
      setSelectedId(player.id);
      return;
    }
    if (selectedId === player.id) {
      setSelectedId(null);
      return;
    }

    const selected = getById(selectedId);
    if (!selected) {
      setSelectedId(player.id);
      return;
    }

    if (samePosition(selected, player)) {
      swapPlayers(selected, player);
      setSelectedId(null);
    } else {
      // Only same-position swaps allowed (simplified, like FPL without formation change)
      setSelectedId(player.id);
    }
  };

  const formation = useMemo(() => {
    const def = currentStarting11.filter((p) => p.position === 'DEF').length;
    const mid = currentStarting11.filter((p) => p.position === 'MID').length;
    const fwd = currentStarting11.filter((p) => p.position === 'FWD').length;
    return `Formation: ${def}-${mid}-${fwd}`;
  }, [currentStarting11]);

  const renderFormation = () => {
    const starting11Players = {
      goalkeeper: currentStarting11.filter((p) => p.position === 'GKP')[0],
      defenders: currentStarting11.filter((p) => p.position === 'DEF'),
      midfielders: currentStarting11.filter((p) => p.position === 'MID'),
      forwards: currentStarting11.filter((p) => p.position === 'FWD'),
    };

    const selected = getById(selectedId);

    return (
      <div className="bg-fpl-surface rounded-lg p-4 mb-6 relative overflow-hidden shadow-lg" style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Top bar: formation and helper text */}
        <div className="flex items-center justify-between mb-3 text-white text-sm">
          <span className="opacity-90">{formation}</span>
          <span className="text-fpl-accent">Tap a player, then tap another of the same position to swap</span>
        </div>

        {/* Pitch */}
        <div className="relative bg-gradient-to-b from-fpl-pitch-top to-fpl-pitch-bottom rounded border-2 border-white shadow-inner" style={{ height: '520px' }}>
          {/* Pitch lines */}
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-white rounded-full" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-white" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-16 border-2 border-white border-t-0" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 border-2 border-white border-b-0" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-8 border-2 border-white border-t-0" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-8 border-2 border-white border-b-0" />
            {/* Penalty spots */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full" />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full" />
          </div>

          {/* Forwards */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 flex space-x-6">
            {starting11Players.forwards.map((player) => (
              <div key={player.id} className="relative">
                <PlayerCard
                  player={player}
                  variant="pitch"
                  isSelected={selected?.id === player.id}
                  isCaptain={captain?.id === player.id}
                  isViceCaptain={viceCaptain?.id === player.id}
                  onCaptainClick={() => onCaptainChange(player)}
                  onViceCaptainClick={() => onViceCaptainChange(player)}
                  onClick={() => handlePlayerClick(player)}
                  highlight={
                    selected != null &&
                    ((selected.id === player.id) || (selected.position === player.position && selected.id !== player.id))
                  }
                />
              </div>
            ))}
          </div>

          {/* Midfielders */}
          <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex space-x-6">
            {starting11Players.midfielders.map((player) => (
              <div key={player.id} className="relative">
                <PlayerCard
                  player={player}
                  variant="pitch"
                  isSelected={selected?.id === player.id}
                  isCaptain={captain?.id === player.id}
                  isViceCaptain={viceCaptain?.id === player.id}
                  onCaptainClick={() => onCaptainChange(player)}
                  onViceCaptainClick={() => onViceCaptainChange(player)}
                  onClick={() => handlePlayerClick(player)}
                  highlight={
                    selected != null &&
                    ((selected.id === player.id) || (selected.position === player.position && selected.id !== player.id))
                  }
                />
              </div>
            ))}
          </div>

          {/* Defenders */}
          <div className="absolute bottom-44 left-1/2 -translate-x-1/2 flex space-x-6">
            {starting11Players.defenders.map((player) => (
              <div key={player.id} className="relative">
                <PlayerCard
                  player={player}
                  variant="pitch"
                  isSelected={selected?.id === player.id}
                  isCaptain={captain?.id === player.id}
                  isViceCaptain={viceCaptain?.id === player.id}
                  onCaptainClick={() => onCaptainChange(player)}
                  onViceCaptainClick={() => onViceCaptainChange(player)}
                  onClick={() => handlePlayerClick(player)}
                  highlight={
                    selected != null &&
                    ((selected.id === player.id) || (selected.position === player.position && selected.id !== player.id))
                  }
                />
              </div>
            ))}
          </div>

          {/* Goalkeeper */}
          {starting11Players.goalkeeper && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
              <PlayerCard
                player={starting11Players.goalkeeper}
                variant="pitch"
                isSelected={selected?.id === starting11Players.goalkeeper.id}
                isCaptain={captain?.id === starting11Players.goalkeeper.id}
                isViceCaptain={viceCaptain?.id === starting11Players.goalkeeper.id}
                onCaptainClick={() => onCaptainChange(starting11Players.goalkeeper!)}
                onViceCaptainClick={() => onViceCaptainChange(starting11Players.goalkeeper!)}
                onClick={() => handlePlayerClick(starting11Players.goalkeeper!)}
                highlight={
                  selected != null &&
                  ((selected.id === starting11Players.goalkeeper!.id) || (selected.position === 'GKP' && selected.id !== starting11Players.goalkeeper!.id))
                }
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderBench = () => {
    const selected = getById(selectedId);

    return (
      <div className="fpl-card p-8 mt-6 shadow-lg">
        <h3 className="text-white text-lg font-bold mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2 text-fpl-accent" />
          Substitutes
        </h3>
        <div className="flex flex-row gap-6 justify-center">
          {benchPlayers.slice(0, 4).map((player, index) => (
            <div key={player.id} className="relative">
              <div className="absolute -top-2 -left-2 bg-fpl-accent text-fpl-accent-contrast rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold z-10">
                {index + 1}
              </div>
              <PlayerCard
                player={player}
                isSelected={selected?.id === player.id}
                isCaptain={false}
                isViceCaptain={false}
                onCaptainClick={() => {}}
                onViceCaptainClick={() => {}}
                onClick={() => handlePlayerClick(player)}
                highlight={selected != null && selected.position === player.position}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderListView = () => {
    return (
      <div className="fpl-card p-6">
        <h3 className="text-xl font-bold text-white mb-4">Squad List</h3>
        <div className="space-y-2">
          {/* Starting 11 */}
          <div className="mb-6">
            <h4 className="text-fpl-accent font-semibold mb-3">Starting 11</h4>
            {currentStarting11.map((player) => {
              const isCaptain = captain?.id === player.id;
              const isViceCaptain = viceCaptain?.id === player.id;

              return (
                <div key={player.id} className="flex items-center justify-between p-3 bg-fpl-surface rounded-lg border border-fpl-border hover:brightness-110 transition-colors">
                  <div className="flex items-center space-x-3">
                    <img
                      src={player.photo}
                      alt={player.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-gray-600"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-white">{player.name}</span>
                        {isCaptain && <Star className="w-4 h-4 text-fpl-accent fill-current" />}
                        {isViceCaptain && <div className="w-4 h-4 border border-fpl-accent rounded" />}
                      </div>
                      <p className="text-sm text-gray-400">{player.team} • {player.position}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-white">{player.points}</span>
                    <div className="text-sm text-gray-400">£{player.price}m</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bench */}
          <div>
            <h4 className="text-fpl-accent font-semibold mb-3">Bench</h4>
            {benchPlayers.map((player, index) => (
              <div key={player.id} className="flex items-center justify-between p-3 bg-fpl-surface rounded-lg border border-fpl-border hover:brightness-110 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-fpl-accent text-fpl-accent-contrast rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <img
                    src={player.photo}
                    alt={player.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-gray-600"
                  />
                  <div>
                    <span className="font-semibold text-white">{player.name}</span>
                    <p className="text-sm text-gray-400">{player.team} • {player.position}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-white">{player.points}</span>
                  <div className="text-sm text-gray-400">£{player.price}m</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <div className="fpl-card p-8 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">My Team</h2>
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center text-gray-300">
              <Star className="w-4 h-4 text-fpl-accent mr-1 fill-current" />
              <span>Captain</span>
            </div>
            <div className="flex items-center text-gray-300">
              <div className="w-4 h-4 border-2 border-fpl-accent rounded mr-1" />
              <span>Vice Captain</span>
            </div>
          </div>
        </div>

        {/* View Mode Tabs */}
        <div className="border-b border-fpl-border mb-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setViewMode('pitch')}
              className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                viewMode === 'pitch'
                  ? 'border-fpl-accent text-fpl-accent'
                  : 'border-transparent text-gray-300 hover:text-white hover:border-fpl-border'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
              <span>Pitch View</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center space-x-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                viewMode === 'list'
                  ? 'border-fpl-accent text-fpl-accent'
                  : 'border-transparent text-gray-300 hover:text-white hover:border-fpl-border'
              }`}
            >
              <List className="w-4 h-4" />
              <span>List View</span>
            </button>
          </nav>
        </div>

        {viewMode === 'pitch' ? (
          <>
            {renderFormation()}
            {renderBench()}
          </>
        ) : (
          renderListView()
        )}

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-6">
          <button className="fpl-btn-primary px-8 py-3">Auto Pick</button>
          <button className="fpl-btn-outline px-8 py-3">Reset</button>
        </div>
      </div>
    </div>
  );
};
