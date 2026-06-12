import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        wine:   { DEFAULT: '#5a0020', light: '#8a0034', dark: '#3a0015' },
        petrol: { DEFAULT: '#0a3040', light: '#0d4a60', dark: '#061e29' },
        gold:   { DEFAULT: '#c9a84c', light: '#dfc870', dark: '#9a7c2e' },
        cream:  { DEFAULT: '#f5f0e8', dark: '#e0d8c8' },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        serif:   ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':      'float 6s ease-in-out infinite',
        'glow':       'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        glow: {
          from: { textShadow: '0 0 10px rgba(180,30,60,0.3)' },
          to:   { textShadow: '0 0 30px rgba(180,30,60,0.8), 0 0 60px rgba(180,30,60,0.4)' },
        },
      },
      backgroundImage: {
        'radial-wine':   'radial-gradient(ellipse at center, rgba(90,0,32,0.4) 0%, transparent 70%)',
        'radial-petrol': 'radial-gradient(ellipse at center, rgba(10,48,64,0.4) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
export default config
