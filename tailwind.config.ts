import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7C3AED',
        surface: '#0F172A',
        surface2: '#111827',
        accent: '#E879F9'
      }
    }
  },
  plugins: []
};

export default config;
