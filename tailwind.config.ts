import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#0b0f19',
        ink: '#0f172a',
        glow: { teal: '#24f6de', purple: '#a879ff', pink: '#ff4fd8', green: '#90ff46' },
      },
      boxShadow: {
        neon: '0 0 18px rgba(36, 246, 222, .32), inset 0 0 18px rgba(36, 246, 222, .05)',
        purple: '0 0 24px rgba(168, 121, 255, .3)',
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Arial', 'sans-serif'] },
    },
  },
  plugins: [],
};

export default config;
