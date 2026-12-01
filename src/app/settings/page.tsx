'use client';

import React from 'react';
import { useTheme, type Theme } from '@/components/ui/ThemeProvider';
import { useUnits, type Units } from '@/hooks/useUnits';

function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </legend>
      <div className="inline-flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={value === opt.value}
            className={`px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 ${
              value === opt.value
                ? 'bg-green-700 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: 'light', label: '☀️ Light' },
  { value: 'dark', label: '🌙 Dark' },
  { value: 'system', label: '💻 System' },
];

const UNITS_OPTIONS: { value: Units; label: string }[] = [
  { value: 'metric', label: 'Metric (km, m)' },
  { value: 'imperial', label: 'Imperial (mi, ft)' },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { units, setUnits } = useUnits();

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>

      <div className="space-y-8">
        {/* Theme */}
        <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
            Appearance
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Choose how Trail Explorer looks. &ldquo;System&rdquo; follows your OS preference.
          </p>
          <ToggleGroup
            label="Theme"
            options={THEME_OPTIONS}
            value={theme}
            onChange={setTheme}
          />
        </section>

        {/* Units */}
        <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
            Units of measurement
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Distances and elevations throughout the app will use your chosen units.
          </p>
          <ToggleGroup
            label="Units"
            options={UNITS_OPTIONS}
            value={units}
            onChange={setUnits}
          />
        </section>
      </div>
    </div>
  );
}
