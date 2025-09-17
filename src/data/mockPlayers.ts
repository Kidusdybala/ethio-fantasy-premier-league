import { Player } from '../types';

export const mockPlayers: Player[] = [
  // Goalkeepers
  {
    id: 'gk1',
    name: 'Amanuel Assefa',
    team: 'St. George',
    position: 'GKP',
    price: 5.5,
    points: 85,
    form: 4.2,
    ownedBy: 12.5,
    photo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 0, assists: 1, cleanSheets: 8, saves: 42, yellowCards: 2, redCards: 0, minutesPlayed: 1260 }
  },
  {
    id: 'gk2',
    name: 'Dawit Bekele',
    team: 'Ethiopian Coffee',
    position: 'GKP',
    price: 4.5,
    points: 72,
    form: 3.8,
    ownedBy: 8.3,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 0, assists: 0, cleanSheets: 6, saves: 38, yellowCards: 1, redCards: 0, minutesPlayed: 1140 }
  },
  {
    id: 'gk3',
    name: 'Yohannes Tadesse',
    team: 'Hawassa City',
    position: 'GKP',
    price: 4.0,
    points: 65,
    form: 3.5,
    ownedBy: 5.7,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 0, assists: 0, cleanSheets: 4, saves: 31, yellowCards: 3, redCards: 1, minutesPlayed: 1080 }
  },
  
  // Defenders
  {
    id: 'def1',
    name: 'Asrat Haile',
    team: 'St. George',
    position: 'DEF',
    price: 6.0,
    points: 95,
    form: 4.8,
    ownedBy: 25.4,
    photo: 'https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 3, assists: 5, cleanSheets: 8, saves: 0, yellowCards: 4, redCards: 0, minutesPlayed: 1350 }
  },
  {
    id: 'def2',
    name: 'Tesfaye Alemu',
    team: 'Ethiopian Coffee',
    position: 'DEF',
    price: 5.5,
    points: 88,
    form: 4.3,
    ownedBy: 18.9,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 2, assists: 4, cleanSheets: 7, saves: 0, yellowCards: 3, redCards: 0, minutesPlayed: 1280 }
  },
  {
    id: 'def3',
    name: 'Solomon Kebede',
    team: 'Hawassa City',
    position: 'DEF',
    price: 5.0,
    points: 76,
    form: 3.9,
    ownedBy: 14.2,
    photo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 1, assists: 3, cleanSheets: 5, saves: 0, yellowCards: 5, redCards: 1, minutesPlayed: 1200 }
  },
  {
    id: 'def4',
    name: 'Mulugeta Worku',
    team: 'Bahir Dar Kenema',
    position: 'DEF',
    price: 4.5,
    points: 68,
    form: 3.6,
    ownedBy: 9.8,
    photo: 'https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 0, assists: 2, cleanSheets: 4, saves: 0, yellowCards: 3, redCards: 0, minutesPlayed: 1050 }
  },
  {
    id: 'def5',
    name: 'Abebe Tsegaye',
    team: 'Dire Dawa City',
    position: 'DEF',
    price: 4.0,
    points: 62,
    form: 3.2,
    ownedBy: 6.5,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 0, assists: 1, cleanSheets: 3, saves: 0, yellowCards: 4, redCards: 0, minutesPlayed: 980 }
  },
  {
    id: 'def6',
    name: 'Getachew Mengistu',
    team: 'St. George',
    position: 'DEF',
    price: 5.2,
    points: 82,
    form: 4.1,
    ownedBy: 16.7,
    photo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 1, assists: 4, cleanSheets: 6, saves: 0, yellowCards: 2, redCards: 0, minutesPlayed: 1220 }
  },
  
  // Midfielders
  {
    id: 'mid1',
    name: 'Shimelis Bekele',
    team: 'Ethiopian Coffee',
    position: 'MID',
    price: 8.5,
    points: 125,
    form: 5.2,
    ownedBy: 45.8,
    photo: 'https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 8, assists: 12, cleanSheets: 2, saves: 0, yellowCards: 3, redCards: 0, minutesPlayed: 1400 }
  },
  {
    id: 'mid2',
    name: 'Yidnekachew Shimelis',
    team: 'St. George',
    position: 'MID',
    price: 7.5,
    points: 98,
    form: 4.6,
    ownedBy: 32.1,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 5, assists: 8, cleanSheets: 3, saves: 0, yellowCards: 4, redCards: 0, minutesPlayed: 1320 }
  },
  {
    id: 'mid3',
    name: 'Minase Tesfaye',
    team: 'Hawassa City',
    position: 'MID',
    price: 6.5,
    points: 86,
    form: 4.0,
    ownedBy: 22.6,
    photo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 4, assists: 6, cleanSheets: 1, saves: 0, yellowCards: 5, redCards: 1, minutesPlayed: 1250 }
  },
  {
    id: 'mid4',
    name: 'Fikadu Kebede',
    team: 'Bahir Dar Kenema',
    position: 'MID',
    price: 5.5,
    points: 74,
    form: 3.7,
    ownedBy: 15.3,
    photo: 'https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 3, assists: 4, cleanSheets: 2, saves: 0, yellowCards: 2, redCards: 0, minutesPlayed: 1180 }
  },
  {
    id: 'mid5',
    name: 'Alemayehu Tadesse',
    team: 'Dire Dawa City',
    position: 'MID',
    price: 5.0,
    points: 68,
    form: 3.4,
    ownedBy: 11.8,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 2, assists: 5, cleanSheets: 1, saves: 0, yellowCards: 3, redCards: 0, minutesPlayed: 1120 }
  },
  {
    id: 'mid6',
    name: 'Dawit Solomon',
    team: 'Ethiopian Coffee',
    position: 'MID',
    price: 6.0,
    points: 79,
    form: 3.8,
    ownedBy: 19.4,
    photo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 3, assists: 5, cleanSheets: 2, saves: 0, yellowCards: 1, redCards: 0, minutesPlayed: 1290 }
  },
  
  // Forwards
  {
    id: 'fwd1',
    name: 'Getaneh Kebede',
    team: 'St. George',
    position: 'FWD',
    price: 11.5,
    points: 145,
    form: 5.8,
    ownedBy: 68.9,
    photo: 'https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 15, assists: 6, cleanSheets: 0, saves: 0, yellowCards: 2, redCards: 0, minutesPlayed: 1380 }
  },
  {
    id: 'fwd2',
    name: 'Abel Mamo',
    team: 'Ethiopian Coffee',
    position: 'FWD',
    price: 9.5,
    points: 112,
    form: 5.1,
    ownedBy: 42.7,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 11, assists: 4, cleanSheets: 0, saves: 0, yellowCards: 3, redCards: 0, minutesPlayed: 1305 }
  },
  {
    id: 'fwd3',
    name: 'Saladin Said',
    team: 'Hawassa City',
    position: 'FWD',
    price: 8.0,
    points: 89,
    form: 4.3,
    ownedBy: 28.5,
    photo: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 8, assists: 3, cleanSheets: 0, saves: 0, yellowCards: 4, redCards: 1, minutesPlayed: 1240 }
  },
  {
    id: 'fwd4',
    name: 'Oumed Oukri',
    team: 'Bahir Dar Kenema',
    position: 'FWD',
    price: 7.0,
    points: 76,
    form: 3.9,
    ownedBy: 19.2,
    photo: 'https://images.pexels.com/photos/2834917/pexels-photo-2834917.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 6, assists: 2, cleanSheets: 0, saves: 0, yellowCards: 1, redCards: 0, minutesPlayed: 1150 }
  },
  {
    id: 'fwd5',
    name: 'Ramadan Yusef',
    team: 'Dire Dawa City',
    position: 'FWD',
    price: 6.5,
    points: 68,
    form: 3.5,
    ownedBy: 14.8,
    photo: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    stats: { goals: 5, assists: 1, cleanSheets: 0, saves: 0, yellowCards: 2, redCards: 0, minutesPlayed: 1080 }
  }
];