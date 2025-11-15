import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          50: '#f7f8f9',
          100: '#eceff3',
          200: '#d7dde5',
          300: '#b7c0cf',
          400: '#8e9db3',
          500: '#6b7f9a',
          600: '#516482',
          700: '#405169',
          800: '#344156',
          900: '#2c3648',
          950: '#161b23'
        },
        accent: {
          500: '#7dd3fc'
        }
      },
      boxShadow: {
        'soft-card': '0 1px 2px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.08)'
      }
    }
  },
  plugins: [],
} satisfies Config;
