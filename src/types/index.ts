// Types pour l'application météo

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  visibility: number;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
  timezone: number;
  timestamp: number;
}

export interface ForecastDay {
  date: number;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  pop: number; // Probability of precipitation
}

export interface ApiCurrentWeather {
  name: string;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
    temp_min: number;
    temp_max: number;
  };
  weather: Array<{
    description: string;
    icon: string;
    main: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  visibility: number;
  timezone: number;
  dt: number;
}

export interface ApiForecastItem {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
    temp_min: number;
    temp_max: number;
  };
  weather: Array<{
    description: string;
    icon: string;
    main: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  pop: number;
  dt_txt: string;
}

export interface ApiForecastResponse {
  list: ApiForecastItem[];
  city: {
    name: string;
    country: string;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';

export interface SearchHistoryItem {
  city: string;
  country: string;
  timestamp: number;
}

export interface WeatherCardProps {
  weather: WeatherData;
  unit: TemperatureUnit;
  onUnitToggle: () => void;
}

export interface WeatherDetailsProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

export interface ForecastListProps {
  forecast: ForecastDay[];
  unit: TemperatureUnit;
}

export interface ForecastCardProps {
  day: ForecastDay;
  unit: TemperatureUnit;
}

export interface SearchBarProps {
  onSearch: (city: string) => void;
  onGeolocate: () => void;
  isLoading: boolean;
  history: SearchHistoryItem[];
  onSelectHistory: (city: string) => void;
  onClearHistory: () => void;
}

export interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}