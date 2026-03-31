import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          cyan: '#00D9FF',
          pulse: '#00F0FF',
          sky: '#00A8FF'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,217,255,.2), 0 0 30px rgba(0,217,255,.15)'
      },
      backgroundImage: {
        'cyber-grid':
          'linear-gradient(rgba(0,217,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.08) 1px, transparent 1px)'
      }
    }
  },
  plugins: []
} satisfies Config;
