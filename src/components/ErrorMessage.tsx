import type { ErrorMessageProps } from '../types';

export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="bg-red-500/20 backdrop-blur-sm border-2 border-red-400/50 rounded-2xl p-8 text-center text-white">
      <div className="text-5xl mb-4">⛈️</div>
      <h3 className="text-2xl font-bold mb-2">Oups !</h3>
      <p className="text-white/80 mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-all border border-white/30"
        >
          Réessayer
        </button>
      )}
    </div>
  );
};