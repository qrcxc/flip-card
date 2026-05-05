import React from 'react';
import type { ICard } from '../../types';
import { FlipCard } from '../FlipCard/FlipCard';
import { useDragAndDrop } from '../../hooks/useDragAndDrop';
import './CardGrid.css';

interface Props {
  cards: ICard[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onReorder: (newCards: ICard[]) => void;
}

export const CardGrid: React.FC<Props> = ({ cards, onDelete, onToggleFavorite, onReorder }) => {
  const { handleDragStart, handleDragOver, handleDragEnd, draggedIndex } = useDragAndDrop(cards, onReorder);

  return (
    <div className="card-grid">
      {cards.map((card, index) => (
        <FlipCard 
          key={card.id}
          card={card}
          index={index}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          isDragging={draggedIndex === index}
        />
      ))}
    </div>
  );
};