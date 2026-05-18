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
        royal: {
          DEFAULT: '#1a3a8f',
          dark: '#102570',
          light: '#2550c8',
          pale: '#e8eeff',
        },
        crimson: {
          DEFAULT: '#c0181e',
          dark: '#8f0f13',
          light: '#e83c42',
        },
        pinnacle: {
          gold: '#f4b942',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
