import {
  convertTemperature,
  getTemperatureSymbol,
  getWeatherIconUrl,
//   getWeatherBackground,
} from '../utils/weatherUtils';
import { formatDate } from '../utils/dateUtils';
import type { WeatherCardProps } from '../types';

export const WeatherCard = ({ weather, unit, onUnitToggle }: WeatherCardProps) => {
  const temp = convertTemperature(weather.temperature, unit);
  const tempSymbol = getTemperatureSymbol(unit);

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-4xl font-bold text-white mb-1">
            {weather.city}
          </h2>
          <p className="text-white/70 text-lg">
            {weather.country} • {formatDate(weather.timestamp)}
          </p>
          <p className="text-white/80 capitalize mt-1">
            {weather.description}
          </p>
        </div>

        {/* Weather icon */}
        <img
          src={getWeatherIconUrl(weather.icon)}
          alt={weather.description}
          className="w-24 h-24"
        />
      </div>

      {/* Temperature */}
      <div className="flex items-end gap-4 mb-4">
        <div className="text-8xl font-bold text-white">
          {temp}
          <span className="text-5xl">{tempSymbol}</span>
        </div>

        {/* Unit toggle */}
        <button
          onClick={onUnitToggle}
          className="mb-4 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg font-semibold transition-all border border-white/30"
        >
          {unit === 'celsius' ? '→ °F' : '→ °C'}
        </button>
      </div>
    </div>
  );
};