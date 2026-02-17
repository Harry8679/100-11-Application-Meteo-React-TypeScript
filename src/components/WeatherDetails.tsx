import { convertTemperature, getTemperatureSymbol, getWindDirection } from '../utils/weatherUtils';
import { formatTime } from '../utils/dateUtils';
import type { WeatherDetailsProps } from '../types';

export const WeatherDetails = ({ weather, unit }: WeatherDetailsProps) => {
  const tempSymbol = getTemperatureSymbol(unit);

  const details = [
    {
      icon: '💧',
      label: 'Humidité',
      value: `${weather.humidity}%`,
    },
    {
      icon: '💨',
      label: 'Vent',
      value: `${weather.windSpeed} km/h ${getWindDirection(weather.windDirection)}`,
    },
    {
      icon: '🌡️',
      label: 'Ressenti',
      value: `${convertTemperature(weather.feelsLike, unit)}${tempSymbol}`,
    },
    {
      icon: '📊',
      label: 'Pression',
      value: `${weather.pressure} hPa`,
    },
    {
      icon: '👁️',
      label: 'Visibilité',
      value: `${weather.visibility} km`,
    },
    {
      icon: '🌅',
      label: 'Lever du soleil',
      value: formatTime(weather.sunrise, weather.timezone),
    },
    {
      icon: '🌇',
      label: 'Coucher du soleil',
      value: formatTime(weather.sunset, weather.timezone),
    },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
      <h3 className="text-white font-bold text-lg mb-4">📊 Détails</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="bg-white/10 rounded-xl p-4 text-center hover:bg-white/20 transition-colors"
          >
            <div className="text-2xl mb-2">{detail.icon}</div>
            <div className="text-xs text-white/70 mb-1">{detail.label}</div>
            <div className="text-white font-bold">{detail.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};