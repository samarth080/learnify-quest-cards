import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: '#18463E',
          inkDeep: '#0F2E28',
          inkSoft: '#2A5D53',
          gold: '#FED500',
          goldSoft: '#FFF3B8',
          goldDeep: '#D9B400',
          paper: '#FBFAF6',
          surface: '#FFFFFF',
          muted: '#6E827C',
          line: '#DFE3E0',
        },
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        phone: '0 26px 80px rgba(15,46,40,.28)',
        card: '0 10px 30px rgba(15,46,40,.08)',
      },
    },
  },
  plugins: [],
} satisfies Config
