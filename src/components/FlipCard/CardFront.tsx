import React from 'react';
import type { ICard } from '../../types';

interface Props { card: ICard; onToggleFavorite: (id: string) => void; }

export const CardFront: React.FC<Props> = ({ card, onToggleFavorite }) => {
  return (
    <div className="card-front">
      <img src={card.image} alt={card.title} className="full-image" />
      <div className="card-overlay">
        <h3>{card.title}</h3>
        <button 
          className={`fav-star ${card.isFavorite ? 'active' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(card.id); }}
        >
          {card.isFavorite ? '★' : '☆'}
        </button>
      </div>
    </div>
  );
};