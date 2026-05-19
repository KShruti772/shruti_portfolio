/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        void: '#05030a',
        cyanGlow: '#2ee9ff',
        violetGlow: '#a855f7',
      },
      boxShadow: {
        glow: '0 0 48px rgba(46, 233, 255, 0.22)',
        violet: '0 0 48px rgba(168, 85, 247, 0.28)',
      },
      backgroundImage: {
        'ai-grid':
          'linear-gradient(rgba(46,233,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,.08) 1px, transparent 1px)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
        scan: 'scan 5s linear infinite',
      },
    },
  },
  plugins: [],
};
