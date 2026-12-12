/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#09070D',
          900: '#100C17',
          800: '#181223',
          700: '#241B33',
        },
        slate: {
          50: '#faf8fc',
          100: '#f3eff8',
          200: '#e4ddf0',
          300: '#cbc0df',
          400: '#9e90b8',
          500: '#776991',
          600: '#584b70',
          700: '#392f4a',
          800: '#241c31',
          900: '#140f1d',
          950: '#0b0811',
        },
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
