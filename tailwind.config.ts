// Tailwind CSS v4 uses CSS-based configuration (@theme in globals.css).
// This file is kept for editor tooling and future v4 plugin compatibility.
// The canonical design tokens live in src/app/globals.css.

import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          900: '#0d2419',
          800: '#1a3d2b',
          700: '#1a4731',
          600: '#2d6a4f',
          500: '#40916c',
          400: '#52b788',
        },
        earth: {
          700: '#7f4f24',
          500: '#b08968',
          300: '#ddb892',
        },
        snow: '#f8f9fa',
        'dark-bg': '#0a1a0f',
        difficulty: {
          easy:     '#52b788',
          moderate: '#f9c74f',
          hard:     '#f8961e',
          expert:   '#f94144',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-barlow)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '360px',
      },
    },
  },
  plugins: [],
};

export default config;
