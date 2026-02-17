import { useState, useRef, useEffect } from 'react';
import type { SearchBarProps } from '../types';

export const SearchBar = ({
  onSearch,
  onGeolocate,
  isLoading,
  history,
  onSelectHistory,
  onClearHistory,
}: SearchBarProps) => {
  const [input, setInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowHistory(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput('');
      setShowHistory(false);
    }
  };

  const handleHistorySelect = (city: string) => {
    onSelectHistory(city);
    setShowHistory(false);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="flex gap-2">
        {/* Input */}
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setShowHistory(true)}
            placeholder="Rechercher une ville..."
            className="w-full px-4 py-3 pl-10 rounded-xl border-2 border-white/30 bg-white/20 backdrop-blur-sm text-white placeholder-white/70 focus:outline-none focus:border-white/60 transition-all"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Search button */}
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-all backdrop-blur-sm border-2 border-white/30 disabled:opacity-50"
        >
          {isLoading ? '⏳' : '🔍'}
        </button>

        {/* Geolocate button */}
        <button
          type="button"
          onClick={onGeolocate}
          disabled={isLoading}
          className="px-4 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all backdrop-blur-sm border-2 border-white/30 disabled:opacity-50"
          title="Ma position"
        >
          📍
        </button>
      </form>

      {/* History dropdown */}
      {showHistory && history.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-xl shadow-2xl overflow-hidden z-50 border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center px-4 py-2 bg-gray-50 dark:bg-gray-700">
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
              Recherches récentes
            </span>
            <button
              onClick={onClearHistory}
              className="text-xs text-red-500 hover:text-red-600"
            >
              Effacer
            </button>
          </div>
          {history.map((item, index) => (
            <button
              key={index}
              onClick={() => handleHistorySelect(item.city)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
            >
              <span className="text-gray-400">🕐</span>
              <span className="font-medium text-gray-800 dark:text-white">
                {item.city}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {item.country}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};