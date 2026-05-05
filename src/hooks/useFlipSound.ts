import { useRef } from 'react';

export const useFlipSound = () => {
  // Створюємо аудіо-об'єкт один раз для кожної картки
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playFlip = () => {
    if (!audioRef.current) {
      // Шлях обов'язково починається з / (це папка public)
      audioRef.current = new Audio('/sounds/flip.mp3');
      audioRef.current.volume = 0.4;
    }

    // Скидаємо звук на початок, щоб він міг грати знову, 
    // навіть якщо попередній раз ще не закінчився
    audioRef.current.currentTime = 0;
    
    // Граємо звук і обробляємо помилку блокування браузером
    audioRef.current.play().catch((error) => {
      console.warn("Звук заблоковано браузером. Клікніть по сторінці!", error);
    });
  };

  return { playFlip };
};