/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        bakery: {
          50: '#fdf7f4',
          100: '#faece4',
          200: '#f4d5c6',
          300: '#eab69d',
          400: '#dc8f6c',
          500: '#c86d48',
          600: '#b35533',
          700: '#944327',
          800: '#793823',
          900: '#643020',
        },
        cream: {
          50: '#FAF6F0',
          100: '#F4EDE3',
          200: '#EAE0D2',
          300: '#DDD0BE',
        },
        espresso: {
          600: '#6B5B53',
          700: '#50423B',
          800: '#382D27',
          900: '#231B17',
        },
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(35, 27, 23, 0.06), 0 1px 3px -1px rgba(35, 27, 23, 0.04)',
        elevated: '0 12px 32px -6px rgba(35, 27, 23, 0.10), 0 4px 12px -2px rgba(35, 27, 23, 0.05)',
        bakery: '0 8px 24px -6px rgba(179, 85, 51, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 12px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96) translate3d(0, 6px, 0)' },
          '100%': { opacity: '1', transform: 'scale(1) translate3d(0, 0, 0)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translate3d(16px, 0, 0) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
        'bar-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -6px, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.25s ease-out both',
        'scale-in': 'scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        'toast-in': 'toast-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'bar-grow': 'bar-grow 0.65s cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 1.8s infinite linear',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
