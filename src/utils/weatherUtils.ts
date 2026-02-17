import type { TemperatureUnit } from '../types';

export const convertTemperature = (
  celsius: number,
  unit: TemperatureUnit
): number => {
  if (unit === 'fahrenheit') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return celsius;
};

export const getTemperatureSymbol = (unit: TemperatureUnit): string => {
  return unit === 'celsius' ? '°C' : '°F';
};

export const getWeatherIconUrl = (icon: string): string => {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
};

export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

export const getUVIndex = (index: number): string => {
  if (index <= 2) return 'Faible';
  if (index <= 5) return 'Modéré';
  if (index <= 7) return 'Élevé';
  if (index <= 10) return 'Très élevé';
  return 'Extrême';
};

export const getWeatherBackground = (icon: string): string => {
  const code = icon.slice(0, 2);
  const backgrounds: Record<string, string> = {
    '01': 'from-blue-400 to-yellow-300', // Clair
    '02': 'from-blue-400 to-gray-300',   // Peu nuageux
    '03': 'from-gray-400 to-gray-300',   // Nuageux
    '04': 'from-gray-500 to-gray-400',   // Très nuageux
    '09': 'from-gray-600 to-blue-400',   // Averses
    '10': 'from-blue-600 to-gray-400',   // Pluie
    '11': 'from-gray-700 to-purple-600', // Orage
    '13': 'from-blue-200 to-white',      // Neige
    '50': 'from-gray-400 to-gray-300',   // Brouillard
  };
  return backgrounds[code] || 'from-blue-400 to-blue-600';
};

export const CACHE_KEY = 'weather-cache';
export const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export const getFromCache = <T>(key: string): T | null => {
  try {
    const cached = localStorage.getItem(`${CACHE_KEY}-${key}`);
    if (!cached) return null;

    const entry: CacheEntry<T> = JSON.parse(cached);
    if (Date.now() - entry.timestamp > CACHE_DURATION) {
      localStorage.removeItem(`${CACHE_KEY}-${key}`);
      return null;
    }

    return entry.data;
  } catch {
    return null;
  }
};

export const setToCache = <T>(key: string, data: T): void => {
  try {
    const entry: CacheEntry<T> = { data, timestamp: Date.now() };
    localStorage.setItem(`${CACHE_KEY}-${key}`, JSON.stringify(entry));
  } catch {
    console.warn('Cache write failed');
  }
};