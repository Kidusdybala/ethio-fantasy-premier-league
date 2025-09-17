import React from 'react';
import { Player } from '../types';
import { Star, TrendingUp, TrendingDown } from 'lucide-react';

interface PlayerCardProps {
  player: Player;
  isSelected: boolean;
  isCaptain: boolean;
  isViceCaptain: boolean;
  onCaptainClick: () => void;
  onViceCaptainClick: () => void;
  onClick?: () => void;
  variant?: 'card' | 'pitch';
  highlight?: boolean; // used for valid drop targets
}

export const PlayerCard: React.FC<PlayerCardProps> = ({
  player,
  isSelected,
  isCaptain,
  isViceCaptain,
  onCaptainClick,
  onViceCaptainClick,
  onClick,
  variant = 'card',
  highlight = false,
}) => {
  const positionColors = {
    GKP: 'bg-fpl-accent',
    DEF: 'bg-[#04f5ff]',
    MID: 'bg-[#ff4081]',
    FWD: 'bg-[#e91e63]'
  } as const;

  const getFormIcon = () => {
    if (player.form >= 4.5) return <TrendingUp className="w-3 h-3 text-green-400" />;
    if (player.form <= 3.0) return <TrendingDown className="w-3 h-3 text-red-400" />;
    return null;
  };

  const isPitch = variant === 'pitch';

  return (
    <div
      className={[
        'relative rounded-lg cursor-pointer transition-all duration-200',
        isPitch
          ? 'bg-transparent'
          : 'bg-white shadow-lg hover:shadow-xl hover:scale-105',
        isSelected ? 'ring-2 ring-fpl-accent' : '',
        highlight ? 'outline outline-2 outline-dashed outline-fpl-accent/80' : '',
      ].join(' ')}
      onClick={onClick}
      style={{ width: isPitch ? '88px' : '110px', minHeight: isPitch ? '112px' : '140px' }}
    >
      {/* Captain indicators */}
      {isCaptain && (
        <div className="absolute -top-2 -right-2 bg-fpl-accent rounded-full p-1 z-20">
          <Star className="w-4 h-4 text-fpl-accent-contrast fill-current" />
        </div>
      )}
      {isViceCaptain && !isCaptain && (
        <div className="absolute -top-2 -right-2 border-2 border-fpl-accent bg-white rounded-full p-1 z-20">
          <Star className="w-4 h-4 text-fpl-accent" />
        </div>
      )}

      {/* Player photo and info */}
      <div className={isPitch ? 'p-2' : 'p-3'}>
        <div className="relative mb-2">
          <img
            src={player.photo}
            alt={player.name}
            className={[
              'mx-auto rounded-full object-cover',
              isPitch ? 'w-12 h-12 border-2 border-white/80' : 'w-14 h-14 border-2 border-gray-200',
            ].join(' ')}
          />
          <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 px-2 py-0.5 rounded text-[10px] font-bold text-[#37003c] ${positionColors[player.position]}`}>
            {player.position}
          </div>
        </div>

        <div className="text-center space-y-1">
          <h4 className={[
            'font-bold truncate',
            isPitch ? 'text-[11px] text-white' : 'text-xs text-[#37003c]'
          ].join(' ')} title={player.name}>
            {player.name.split(' ').pop()}
          </h4>
          {!isPitch && (
            <>
              <p className="text-xs text-gray-600 truncate">{player.team}</p>
              <div className="flex items-center justify-center space-x-1">
                <span className="text-sm font-bold text-[#37003c]">£{player.price}m</span>
                {getFormIcon()}
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{player.points}pts</span>
                <span>{player.ownedBy.toFixed(1)}%</span>
              </div>
            </>
          )}
        </div>

        {/* Captain selection buttons - keep in both variants */}
        {isSelected && (
          <div className={isPitch ? 'mt-1 flex space-x-1 justify-center' : 'mt-2 flex space-x-1'}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onCaptainClick();
              }}
              className={`text-xs px-2 py-0.5 rounded font-bold transition-colors ${
                isCaptain
                  ? 'bg-fpl-accent text-fpl-accent-contrast'
                  : 'bg-white/80 text-[#37003c] hover:bg-fpl-accent hover:text-fpl-accent-contrast'
              }`}
            >
              C
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViceCaptainClick();
              }}
              className={`text-xs px-2 py-0.5 rounded font-bold transition-colors ${
                isViceCaptain
                  ? 'bg-fpl-accent text-fpl-accent-contrast'
                  : 'bg-white/80 text-[#37003c] hover:bg-fpl-accent hover:text-fpl-accent-contrast'
              }`}
            >
              V
            </button>
          </div>
        )}
      </div>
    </div>
  );
};