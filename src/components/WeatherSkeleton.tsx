export const WeatherSkeleton = () => {
  return (
    <div className="animate-pulse space-y-6">
      {/* Main card skeleton */}
      <div className="bg-white/20 rounded-2xl p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="h-8 bg-white/30 rounded w-48 mb-2" />
            <div className="h-5 bg-white/20 rounded w-32" />
          </div>
          <div className="w-20 h-20 bg-white/30 rounded-full" />
        </div>
        <div className="h-24 bg-white/30 rounded w-48 mb-4" />
        <div className="h-6 bg-white/20 rounded w-64" />
      </div>

      {/* Details skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white/20 rounded-xl p-4">
            <div className="h-5 bg-white/30 rounded w-16 mb-2" />
            <div className="h-8 bg-white/30 rounded w-20" />
          </div>
        ))}
      </div>

      {/* Forecast skeleton */}
      <div className="grid grid-cols-5 gap-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-white/20 rounded-xl p-4">
            <div className="h-4 bg-white/30 rounded w-full mb-3" />
            <div className="w-10 h-10 bg-white/30 rounded-full mx-auto mb-3" />
            <div className="h-4 bg-white/30 rounded w-3/4 mx-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};