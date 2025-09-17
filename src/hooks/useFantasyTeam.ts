import { useState } from 'react';
import { Player, Squad, Team } from '../types';
import { mockPlayers } from '../data/mockPlayers';

export const useFantasyTeam = () => {
  // Initialize with a sample squad
  const initialSquad: Squad = {
    goalkeepers: mockPlayers.filter(p => p.position === 'GKP').slice(0, 2),
    defenders: mockPlayers.filter(p => p.position === 'DEF').slice(0, 5),
    midfielders: mockPlayers.filter(p => p.position === 'MID').slice(0, 5),
    forwards: mockPlayers.filter(p => p.position === 'FWD').slice(0, 3)
  };

  const initialStarting11 = [
    ...initialSquad.goalkeepers.slice(0, 1),
    ...initialSquad.defenders.slice(0, 4),
    ...initialSquad.midfielders.slice(0, 4),
    ...initialSquad.forwards.slice(0, 2)
  ];

  const [team, setTeam] = useState<Team>({
    id: 'user-team',
    name: 'Victory Squad',
    manager: 'You',
    budget: 2.5,
    squad: initialSquad,
    starting11: initialStarting11,
    captain: initialStarting11.find(p => p.position === 'FWD') || null,
    viceCaptain: initialStarting11.find(p => p.position === 'MID') || null,
    chips: {
      benchBoost: true,
      tripleCaptain: true,
      freeHit: true,
      wildcard: true
    },
    transfers: {
      free: 1,
      made: 0
    }
  });

  const setCaptain = (player: Player) => {
    setTeam(prev => ({
      ...prev,
      captain: player,
      viceCaptain: prev.viceCaptain?.id === player.id ? null : prev.viceCaptain
    }));
  };

  const setViceCaptain = (player: Player) => {
    setTeam(prev => ({
      ...prev,
      viceCaptain: player,
      captain: prev.captain?.id === player.id ? null : prev.captain
    }));
  };

  const addPlayer = (player: Player) => {
    // Implementation for adding a player to the squad
    // This would include position validation, budget checks, etc.
  };

  const removePlayer = (playerId: string) => {
    // Implementation for removing a player from the squad
  };

  return {
    team,
    setCaptain,
    setViceCaptain,
    addPlayer,
    removePlayer
  };
};