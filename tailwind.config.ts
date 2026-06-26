import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
    './hooks/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        surface: '#050505',
        panel: '#111827',
        glow: '#06b6d4',
        neonblue: '#3B82F6',
        violet: '#8B5CF6'
      },
      boxShadow: {
        glow: '0 0 40px rgba(56, 189, 248, 0.18)',
        soft: '0 20px 80px rgba(15, 23, 42, 0.35)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top left, rgba(59,130,246,0.2), transparent 35%), radial-gradient(circle at bottom right, rgba(8,145,178,0.18), transparent 32%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.8s linear infinite'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
