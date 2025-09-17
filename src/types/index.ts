export interface Player {
  id: string;
  name: string;
  team: string;
  position: 'GKP' | 'DEF' | 'MID' | 'FWD';
  price: number;
  points: number;
  form: number;
  ownedBy: number;
  photo: string;
  stats: {
    goals: number;
    assists: number;
    cleanSheets: number;
    saves: number;
    yellowCards: number;
    redCards: number;
    minutesPlayed: number;
  };
}

export interface Squad {
  goalkeepers: Player[];
  defenders: Player[];
  midfielders: Player[];
  forwards: Player[];
}

export interface Team {
  id: string;
  name: string;
  manager: string;
  budget: number;
  squad: Squad;
  starting11: Player[];
  captain: Player | null;
  viceCaptain: Player | null;
  chips: {
    benchBoost: boolean;
    tripleCaptain: boolean;
    freeHit: boolean;
    wildcard: boolean;
  };
  transfers: {
    free: number;
    made: number;
  };
}

export interface League {
  id: string;
  name: string;
  code: string;
  teams: Team[];
  type: 'public' | 'private';
}