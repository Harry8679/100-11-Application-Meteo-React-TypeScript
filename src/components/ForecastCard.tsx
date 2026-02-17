import { convertTemperature, getTemperatureSymbol, getWeatherIconUrl } from '../utils/weatherUtils';
import { formatShortDay } from '../utils/dateUtils';
import type { ForecastCardProps } from '../types';

export const ForecastCard = ({ day, unit }: ForecastCardProps) => {
  const tempSymbol = getTemperatureSymbol(unit);

  return (
    <div className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center text-white transition-all duration-300 hover:scale-105">
      {/* Jour */}
      <div className="text-sm font-semibold text-white/80 mb-2 capitalize">
        {formatShortDay(day.date)}
      </div>

      {/* Icône */}
      <img
        src={getWeatherIconUrl(day.icon)}
        alt={day.description}
        className="w-12 h-12 mx-auto"
      />

      {/* Températures */}
      <div className="mt-2">
        <div className="font-bold text-lg">
          {convertTemperature(day.tempMax, unit)}{tempSymbol}
        </div>
        <div className="text-sm text-white/60">
          {convertTemperature(day.tempMin, unit)}{tempSymbol}
        </div>
      </div>

      {/* Précipitations */}
      {day.pop > 0 && (
        <div className="mt-2 text-xs text-blue-200 font-semibold">
          💧 {day.pop}%
        </div>
      )}
    </div>
  );
};