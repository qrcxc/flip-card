import React, { useState } from 'react';
import type { ICard, Category, Rarity } from '../../types';
import './AddCardForm.css';

interface Props { onAdd: (card: ICard) => void; }

export const AddCardForm: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [category, setCategory] = useState<Category>('fire');
  const [rarity, setRarity] = useState<Rarity>('common'); // Додаємо стан рідкості

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !imageFile) return alert('Введіть назву та виберіть фото з ноутбука!');

    const imageUrl = URL.createObjectURL(imageFile);

    const newCard: ICard = {
      id: Date.now().toString(),
      title,
      image: imageUrl,
      description: 'Скін завантажено з вашого комп\'ютера.',
      category,
      rarity, // Використовуємо вибрану рідкість
      isFavorite: false,
      stats: { power: 80, defense: 50, speed: 70 }
    };

    onAdd(newCard);
    setTitle('');
    setImageFile(null);
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add Skin from Laptop</h2>
      
      <div className="input-group">
        <label>Skin Name:</label>
        <input 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          placeholder="Наприклад: AWP | Gungnir" 
        />
      </div>

      <div className="input-group">
        <label>Select Photo from PC:</label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="file-input"
        />
      </div>

      <div className="input-group">
        <label>Category (Color):</label>
        <select value={category} onChange={e => setCategory(e.target.value as Category)}>
          <option value="fire">Covert (Red)</option>
          <option value="water">Classified (Pink)</option>
          <option value="earth">Restricted (Purple)</option>
        </select>
      </div>

      <div className="input-group">
        <label>Rarity Level:</label>
        {/* ТУТ ми використовуємо setRarity, щоб прибрати помилку */}
        <select value={rarity} onChange={e => setRarity(e.target.value as Rarity)}>
          <option value="common">Common</option>
          <option value="rare">Rare</option>
          <option value="epic">Epic</option>
          <option value="legendary">Legendary</option>
        </select>
      </div>

      <button type="submit">Upload & Add Skin</button>
    </form>
  );
};