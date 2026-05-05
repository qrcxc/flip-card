import React from 'react';
import type { ICard } from '../../types';
import { useFlipSound } from '../../hooks/useFlipSound';
import { CardFront } from './CardFront'; // Імпортуємо
import { CardBack } from './CardBack';   // Імпортуємо
import './FlipCard.css';

interface Props {
  card: ICard;
  index: number;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
  isDragging: boolean;
}

export const FlipCard: React.FC<Props> = ({ 
  card, 
  index, 
  onDelete, 
  onToggleFavorite, 
  onDragStart, 
  onDragOver, 
  onDragEnd, 
  isDragging 
}) => {
  const { playFlip } = useFlipSound();

  return (
    <div 
      className={`flip-card ${isDragging ? 'dragging' : ''} ${card.isFavorite ? 'favorite-glow' : ''}`}
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnd={onDragEnd}
      onMouseEnter={playFlip} // Звук при наведенні
    >
      <div className="flip-card-inner">
        {/* Використовуємо CardFront та CardBack, щоб прибрати помилку */}
        <CardFront card={card} onToggleFavorite={onToggleFavorite} />
        <CardBack card={card} onDelete={onDelete} />
      </div>
    </div>
  );
};