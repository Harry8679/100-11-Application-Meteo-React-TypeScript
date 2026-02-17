import { useWeather } from '../hooks/useWeather';
import { getWeatherBackground } from '../utils/weatherUtils';
import { SearchBar } from './SearchBar';
import { WeatherCard } from './WeatherCard';
import { WeatherDetails } from './WeatherDetails';
import { ForecastList } from './ForecastList';
import { WeatherSkeleton } from './WeatherSkeleton';
import { ErrorMessage } from './ErrorMessage';

export const WeatherApp = () => {
  const {
    weather,
    forecast,
    loading,
    error,
    unit,
    searchHistory,
    searchByCity,
    searchByGeolocation,
    toggleUnit,
    clearHistory,
  } = useWeather();

  const background = weather
    ? getWeatherBackground(weather.icon)
    : 'from-blue-500 to-blue-700';

  return (
    <div className={`min-h-screen bg-gradient-to-br ${background} transition-all duration-1000 p-4 md:p-8`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🌤️ Météo
          </h1>
          <p className="text-white/70">
            Projet 11/100 • Fetch API & Async/Await
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar
            onSearch={searchByCity}
            onGeolocate={searchByGeolocation}
            isLoading={loading}
            history={searchHistory}
            onSelectHistory={searchByCity}
            onClearHistory={clearHistory}
          />
        </div>

        {/* Content */}
        {loading ? (
          <WeatherSkeleton />
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={() => weather && searchByCity(weather.city)}
          />
        ) : weather ? (
          <div className="space-y-6">
            <WeatherCard
              weather={weather}
              unit={unit}
              onUnitToggle={toggleUnit}
            />
            <WeatherDetails weather={weather} unit={unit} />
            <ForecastList forecast={forecast} unit={unit} />
          </div>
        ) : (
          <div className="text-center text-white py-20">
            <div className="text-7xl mb-6">🌍</div>
            <h3 className="text-2xl font-bold mb-3">
              Recherchez une ville
            </h3>
            <p className="text-white/70">
              Entrez le nom d'une ville ou utilisez votre position
            </p>
          </div>
        )}
      </div>
    </div>
  );
};