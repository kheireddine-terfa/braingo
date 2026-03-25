import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f4ff',
          100: '#dde6ff',
          200: '#c3d1ff',
          300: '#9fb4ff',
          400: '#778bf5',
          500: '#5a66e8',
          600: '#4347db',
          700: '#3737c0',
          800: '#2f319b',
          900: '#2b2e7a',
          950: '#1a1b4b',
        },
        accent: {
          DEFAULT: '#00e5c3',
          dark: '#00b89c',
        },
        surface: {
          DEFAULT: '#0a0a14',
          1: '#0f0f1e',
          2: '#141428',
          3: '#1a1a35',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        noise: "url('/noise.svg')",
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'slide-right': 'slideRight 0.5s ease forwards',
        'border-spin': 'borderSpin 4s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,229,195,0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(0,229,195,0.35)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        borderSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      boxShadow: {
        'glow-accent': '0 0 30px rgba(0,229,195,0.2)',
        'glow-brand': '0 0 30px rgba(90,102,232,0.25)',
        card: '0 4px 32px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}
export default config
