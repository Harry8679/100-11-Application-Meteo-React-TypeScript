import type {
  ApiCurrentWeather,
  ApiForecastResponse,
  WeatherData,
  ForecastDay,
  ApiForecastItem,
} from '../types';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Vérification de la clé API
if (!API_KEY) {
  console.warn('⚠️ VITE_OPENWEATHER_API_KEY is not set in .env file');
}

export const weatherApi = {
  // Météo actuelle par nom de ville
  async getCurrentWeather(city: string): Promise<WeatherData> {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=fr`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Ville "${city}" introuvable`);
      }
      if (response.status === 401) {
        throw new Error('Clé API invalide. Vérifiez votre fichier .env');
      }
      throw new Error(`Erreur serveur: ${response.status}`);
    }

    const data: ApiCurrentWeather = await response.json();
    return transformCurrentWeather(data);
  },

  // Météo actuelle par coordonnées
  async getCurrentWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`
    );

    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération de la météo: ${response.status}`);
    }

    const data: ApiCurrentWeather = await response.json();
    return transformCurrentWeather(data);
  },

  // Prévisions sur 5 jours
  async getForecast(city: string): Promise<ForecastDay[]> {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=fr`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Prévisions pour "${city}" introuvables`);
      }
      throw new Error(`Erreur serveur: ${response.status}`);
    }

    const data: ApiForecastResponse = await response.json();
    return transformForecast(data);
  },

  // Prévisions par coordonnées
  async getForecastByCoords(lat: number, lon: number): Promise<ForecastDay[]> {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`
    );

    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération des prévisions: ${response.status}`);
    }

    const data: ApiForecastResponse = await response.json();
    return transformForecast(data);
  },
};

// Transformer les données de l'API en notre format
function transformCurrentWeather(data: ApiCurrentWeather): WeatherData {
  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // m/s → km/h
    windDirection: data.wind.deg,
    pressure: data.main.pressure,
    visibility: Math.round(data.visibility / 1000), // m → km
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    timezone: data.timezone,
    timestamp: data.dt,
  };
}

function transformForecast(data: ApiForecastResponse): ForecastDay[] {
  // Grouper par jour (prendre une mesure par jour à midi)
  const dailyMap = new Map<string, ApiForecastItem>();

  data.list.forEach((item: ApiForecastItem) => {
    const date = new Date(item.dt * 1000);
    const dateKey = date.toISOString().split('T')[0];
    const hour = date.getHours();

    // Prendre la mesure la plus proche de midi
    if (!dailyMap.has(dateKey) || Math.abs(hour - 12) < Math.abs(new Date(dailyMap.get(dateKey)!.dt * 1000).getHours() - 12)) {
      dailyMap.set(dateKey, item);
    }
  });

  // Récupérer les min/max par jour
  const minMaxMap = new Map<string, { min: number; max: number }>();
  data.list.forEach((item: ApiForecastItem) => {
    const dateKey = new Date(item.dt * 1000).toISOString().split('T')[0];
    const existing = minMaxMap.get(dateKey);
    if (!existing) {
      minMaxMap.set(dateKey, { min: item.main.temp_min, max: item.main.temp_max });
    } else {
      minMaxMap.set(dateKey, {
        min: Math.min(existing.min, item.main.temp_min),
        max: Math.max(existing.max, item.main.temp_max),
      });
    }
  });

  return Array.from(dailyMap.entries())
    .slice(0, 5) // 5 jours
    .map(([dateKey, item]) => {
      const minMax = minMaxMap.get(dateKey) || { min: item.main.temp_min, max: item.main.temp_max };
      return {
        date: item.dt,
        tempMin: Math.round(minMax.min),
        tempMax: Math.round(minMax.max),
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        humidity: item.main.humidity,
        windSpeed: Math.round(item.wind.speed * 3.6),
        pop: Math.round(item.pop * 100),
      };
    });
}