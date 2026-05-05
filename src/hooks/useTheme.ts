// src/hooks/useTheme.ts
import { useState, useEffect } from 'react';
import type { Theme } from '../types';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    // Вказуємо тип для prev, щоб прибрати помилку "any"
    setTheme((prev: Theme) => (prev === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme };
};