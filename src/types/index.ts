// src/types/index.ts
export type Theme = 'light' | 'dark'; // Обов'язково додай цей рядок!

export type Category = 'fire' | 'water' | 'earth' | 'air';
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface CardStats {
  power: number;
  defense: number;
  speed: number;
}

export interface ICard {
  id: string;
  title: string;
  image: string;
  description: string;
  stats: CardStats;
  category: Category;
  rarity: Rarity;
  isFavorite: boolean;
}