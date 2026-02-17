import { useState, useCallback, useEffect } from 'react';
import { weatherApi } from '../services/weatherApi';
import { useGeolocation } from './useGeolocation';
import { getFromCache, setToCache } from '../utils/weatherUtils';
import type { WeatherData, ForecastDay, SearchHistoryItem, TemperatureUnit } from '../types';

const HISTORY_KEY = 'weather-search-history';

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('celsius');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { getLocation, coordinates, loading: geoLoading, error: geoError } = useGeolocation();

  // Sauvegarder l'historique
  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(searchHistory));
  }, [searchHistory]);

  // Ajouter à l'historique
  const addToHistory = useCallback((city: string, country: string) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(item =>
        item.city.toLowerCase() !== city.toLowerCase()
      );
      const newEntry: SearchHistoryItem = {
        city,
        country,
        timestamp: Date.now(),
      };
      return [newEntry, ...filtered].slice(0, 5);
    });
  }, []);

  // Recherche par ville
  const searchByCity = useCallback(async (city: string) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      // Vérifier le cache
      const cacheKey = city.toLowerCase();
      const cachedWeather = getFromCache<WeatherData>(cacheKey);
      const cachedForecast = getFromCache<ForecastDay[]>(`${cacheKey}-forecast`);

      if (cachedWeather && cachedForecast) {
        setWeather(cachedWeather);
        setForecast(cachedForecast);
        setLoading(false);
        return;
      }

      // Appels API parallèles
      const [weatherData, forecastData] = await Promise.all([
        weatherApi.getCurrentWeather(city),
        weatherApi.getForecast(city),
      ]);

      // Mettre en cache
      setToCache(cacheKey, weatherData);
      setToCache(`${cacheKey}-forecast`, forecastData);

      setWeather(weatherData);
      setForecast(forecastData);
      addToHistory(weatherData.city, weatherData.country);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Une erreur est survenue';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [addToHistory]);

  // Recherche par géolocalisation
  const searchByGeolocation = useCallback(async () => {
    getLocation();
  }, [getLocation]);

  // Effet quand les coordonnées changent
  useEffect(() => {
    if (!coordinates) return;

    const fetchByCoords = async () => {
      setLoading(true);
      setError(null);

      try {
        const [weatherData, forecastData] = await Promise.all([
          weatherApi.getCurrentWeatherByCoords(coordinates.lat, coordinates.lon),
          weatherApi.getForecastByCoords(coordinates.lat, coordinates.lon),
        ]);

        setWeather(weatherData);
        setForecast(forecastData);
        addToHistory(weatherData.city, weatherData.country);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Une erreur est survenue';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchByCoords();
  }, [coordinates, addToHistory]);

  // Gérer l'erreur de géolocalisation
  useEffect(() => {
    if (geoError) {
      setError(geoError);
    }
  }, [geoError]);

  const toggleUnit = useCallback(() => {
    setUnit(prev => prev === 'celsius' ? 'fahrenheit' : 'celsius');
  }, []);

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  }, []);

  return {
    weather,
    forecast,
    loading: loading || geoLoading,
    error,
    unit,
    searchHistory,
    searchByCity,
    searchByGeolocation,
    toggleUnit,
    clearHistory,
  };
};