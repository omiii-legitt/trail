'use client';

import { useCallback, useEffect, useState } from 'react';

export type Units = 'metric' | 'imperial';

interface UseUnitsReturn {
  units: Units;
  setUnits: (units: Units) => void;
  formatDistance: (km: number) => string;
  formatElevation: (m: number) => string;
}

export function useUnits(): UseUnitsReturn {
  const [units, setUnitsState] = useState<Units>('metric');

  useEffect(() => {
    function readStored() {
      const stored = localStorage.getItem('units') as Units | null;
      if (stored === 'metric' || stored === 'imperial') {
        setUnitsState(stored);
      }
    }
    readStored();
  }, []);

  const setUnits = useCallback((next: Units) => {
    localStorage.setItem('units', next);
    setUnitsState(next);
  }, []);

  const formatDistance = useCallback(
    (km: number): string => {
      if (units === 'imperial') {
        const miles = km * 0.621371;
        return `${miles.toFixed(1)} mi`;
      }
      return `${km.toFixed(1)} km`;
    },
    [units],
  );

  const formatElevation = useCallback(
    (m: number): string => {
      if (units === 'imperial') {
        const ft = Math.round(m * 3.28084);
        return `${ft.toLocaleString()} ft`;
      }
      return `${Math.round(m).toLocaleString()} m`;
    },
    [units],
  );

  return { units, setUnits, formatDistance, formatElevation };
}
