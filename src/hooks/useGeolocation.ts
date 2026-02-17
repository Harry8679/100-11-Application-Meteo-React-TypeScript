import { useState, useCallback } from 'react';

interface GeolocationState {
  loading: boolean;
  error: string | null;
  coordinates: { lat: number; lon: number } | null;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    loading: false,
    error: null,
    coordinates: null,
  });

  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState(prev => ({
        ...prev,
        error: 'La géolocalisation n\'est pas supportée par votre navigateur',
      }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          loading: false,
          error: null,
          coordinates: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
        });
      },
      (error) => {
        const errorMessages: Record<number, string> = {
          1: 'Permission de géolocalisation refusée',
          2: 'Position non disponible',
          3: 'Délai d\'attente dépassé',
        };
        setState({
          loading: false,
          error: errorMessages[error.code] || 'Erreur de géolocalisation',
          coordinates: null,
        });
      }
    );
  }, []);

  return { ...state, getLocation };
};