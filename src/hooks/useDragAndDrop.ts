import { useState } from 'react';
import type { ICard } from '../types';

export const useDragAndDrop = (items: ICard[], onReorder: (newItems: ICard[]) => void) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newItems = [...items];
    const draggedItem = newItems[draggedIndex];
    newItems.splice(draggedIndex, 1);
    newItems.splice(index, 0, draggedItem);
    
    setDraggedIndex(index);
    onReorder(newItems);
  };

  const handleDragEnd = () => setDraggedIndex(null);

  return { handleDragStart, handleDragOver, handleDragEnd, draggedIndex };
};