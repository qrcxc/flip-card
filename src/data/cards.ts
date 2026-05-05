import type { ICard } from '../types';

export const initialCards: ICard[] = [
  {
    id: '1',
    title: 'AWP | Dragon Lore',
    image: 'https://games.24tv.ua/resources/photos/news/202101/1507828.jpg?v=1661265768000',
    description: '200 душ було принесено в жертву, щоб створити цей візерунок.',
    stats: { power: 99, defense: 40, speed: 30 },
    category: 'fire',
    rarity: 'legendary',
    isFavorite: true,
  },
  {
    id: '2',
    title: 'AWP | Lightning Strike',
    image: 'https://images.steamusercontent.com/ugc/964219973637733655/3C8BEBB28D1ACE8147CC9FEB0FBE9A9B23B3AA71/?imw=637&imh=358&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true',
    description: 'Удар блискавки б\'є двічі в одне місце — у голову твого ворога.',
    stats: { power: 85, defense: 30, speed: 95 },
    category: 'water',
    rarity: 'epic',
    isFavorite: false,
  },
  {
    id: '3',
    title: 'AWP | Printstream',
    image: 'https://files.bo3.gg/uploads/image/107586/image/webp-1b7dd2c7233fd388b4a361ed978b3cf4.webp',
    description: 'Елегантний монохромний дизайн з перламутровим відблиском.',
    stats: { power: 70, defense: 50, speed: 90 },
    category: 'air',
    rarity: 'rare',
    isFavorite: false,
  },
  {
    id: '4',
    title: 'AWP | Desert Hydra',
    image: 'https://images.steamusercontent.com/ugc/2290707943326041735/1627E3F267B4DC81CC4A08BEDA2ABA5152170D7A/?imw=1024&imh=576&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true',
    description: 'Древесний змій (Пустельна гідра) з двома головами.',
    stats: { power: 92, defense: 60, speed: 45 },
    category: 'earth',
    rarity: 'legendary',
    isFavorite: false,
  },
  {
    id: '5',
    title: 'AWP | Containment Breach',
    image: 'https://i.ytimg.com/vi/w5piDRmjrl8/maxresdefault.jpg',
    description: 'Радіоактивні монстри намагаються вибратися назовні (Котісейра).',
    stats: { power: 78, defense: 80, speed: 65 },
    category: 'fire',
    rarity: 'epic',
    isFavorite: false,
  }
];