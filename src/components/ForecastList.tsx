import type { ForecastListProps } from '../types';
import { ForecastCard } from './ForecastCard';

export const ForecastList = ({ forecast, unit }: ForecastListProps) => {
  if (forecast.length === 0) return null;

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
      <h3 className="text-white font-bold text-lg mb-4">📅 Prévisions 5 jours</h3>
      <div className="grid grid-cols-5 gap-3">
        {forecast.map((day) => (
          <ForecastCard key={day.date} day={day} unit={unit} />
        ))}
      </div>
    </div>
  );
};