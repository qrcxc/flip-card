import React from 'react';
import type { ICard } from '../../types';

interface Props { card: ICard; onDelete: (id: string) => void; }

export const CardBack: React.FC<Props> = ({ card, onDelete }) => {
  return (
    <div className="card-back">
      <h3>{card.title}</h3>
      <p className="desc">{card.description}</p>
      
      <div className="stats-container">
        <div className="stat-row">
          <span>Power</span>
          <div className="bar"><div className="fill" style={{width: `${card.stats.power}%`, background: '#ff4444'}}></div></div>
        </div>
        <div className="stat-row">
          <span>Defense</span>
          <div className="bar"><div className="fill" style={{width: `${card.stats.defense}%`, background: '#4444ff'}}></div></div>
        </div>
        <div className="stat-row">
          <span>Speed</span>
          <div className="bar"><div className="fill" style={{width: `${card.stats.speed}%`, background: '#44ff44'}}></div></div>
        </div>
      </div>

      <button className="del-btn" onClick={(e) => { e.stopPropagation(); onDelete(card.id); }}>
        🗑 DELETE SKIN
      </button>
    </div>
  );
};