'use client';

import React, { useEffect, useState } from 'react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ForecastDay {
  date: string;
  tempMax: number;
  tempMin: number;
  precipitation: number;
  weatherCode: number;
}

interface WeatherData {
  current: ForecastDay;
  forecast: ForecastDay[];
}

// ---------------------------------------------------------------------------
// WMO weather code → emoji + label
// ---------------------------------------------------------------------------

function weatherIcon(code: number): string {
  if (code === 0) return '☀️';
  if (code <= 2) return '🌤️';
  if (code === 3) return '☁️';
  if (code <= 49) return '🌫️';
  if (code <= 57) return '🌧️';
  if (code <= 67) return '🌨️';
  if (code <= 77) return '❄️';
  if (code <= 82) return '🌦️';
  if (code <= 86) return '🌨️';
  if (code <= 99) return '⛈️';
  return '🌡️';
}

function weatherLabel(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code <= 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code <= 49) return 'Foggy';
  if (code <= 57) return 'Drizzle';
  if (code <= 67) return 'Rain';
  if (code <= 77) return 'Snow';
  if (code <= 82) return 'Rain showers';
  if (code <= 86) return 'Snow showers';
  if (code <= 99) return 'Thunderstorm';
  return 'Unknown';
}

function shortMonth(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// ---------------------------------------------------------------------------
// Skeleton
// ---------------------------------------------------------------------------

function WeatherSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
      <div className="flex gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex-1 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface WeatherWidgetProps {
  lat: number;
  lng: number;
  trailName: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function WeatherWidget({ lat, lng, trailName }: WeatherWidgetProps) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
      `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode` +
      `&forecast_days=7&timezone=auto`;

    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<{
          daily: {
            time: string[];
            temperature_2m_max: number[];
            temperature_2m_min: number[];
            precipitation_sum: number[];
            weathercode: number[];
          };
        }>;
      })
      .then((json) => {
        if (cancelled) return;
        const { time, temperature_2m_max, temperature_2m_min, precipitation_sum, weathercode } =
          json.daily;
        const days: ForecastDay[] = time.map((date, i) => ({
          date,
          tempMax: Math.round(temperature_2m_max[i]),
          tempMin: Math.round(temperature_2m_min[i]),
          precipitation: Math.round(precipitation_sum[i] * 10) / 10,
          weatherCode: weathercode[i],
        }));
        setData({ current: days[0], forecast: days });
        setLoading(false);
        setError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        setError(`Could not load weather data (${msg}). Try again later.`);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [lat, lng]);

  if (loading) return <WeatherSkeleton />;

  if (error) {
    return (
      <div className="rounded-lg border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950 p-4 text-sm text-orange-700 dark:text-orange-300">
        ⚠️ {error}
      </div>
    );
  }

  if (!data) return null;

  const { current, forecast } = data;

  return (
    <div className="space-y-4">
      {/* Current conditions */}
      <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-sky-50 to-blue-50 dark:from-sky-950 dark:to-blue-950 border border-sky-200 dark:border-sky-800">
        <div className="text-5xl" aria-hidden="true">
          {weatherIcon(current.weatherCode)}
        </div>
        <div>
          <p className="text-sm font-medium text-sky-700 dark:text-sky-300">
            Today near {trailName}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {current.tempMax}° / {current.tempMin}°C
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {weatherLabel(current.weatherCode)}
            {current.precipitation > 0 && ` · 💧 ${current.precipitation} mm`}
          </p>
        </div>
      </div>

      {/* 7-day forecast */}
      <div className="grid grid-cols-7 gap-1" role="list" aria-label="7-day forecast">
        {forecast.map((day) => (
          <div
            key={day.date}
            role="listitem"
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-center"
          >
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight font-medium">
              {shortMonth(day.date).split(' ')[0]}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {shortMonth(day.date).split(' ').slice(1).join(' ')}
            </p>
            <span className="text-xl" aria-label={weatherLabel(day.weatherCode)}>
              {weatherIcon(day.weatherCode)}
            </span>
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">
              {day.tempMax}°
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{day.tempMin}°</p>
            {day.precipitation > 0 && (
              <p className="text-xs text-blue-500 dark:text-blue-400">{day.precipitation}mm</p>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500 text-right">
        Weather data from{' '}
        <a
          href="https://open-meteo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-600 dark:hover:text-gray-300"
        >
          Open-Meteo
        </a>{' '}
        (free, no key required)
      </p>
    </div>
  );
}
