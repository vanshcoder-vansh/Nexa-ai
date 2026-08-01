/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light Mode Colors
        background: {
          primary: '#FFFFFF',
          secondary: '#FAFAFA',
          tertiary: '#F5F5F5',
        },
        surface: {
          card: '#FFFFFF',
          modal: '#FFFFFF',
          sidebar: '#FCFCFC',
          workspace: '#FFFFFF',
        },
        text: {
          primary: '#0A0A0A',
          secondary: '#525252',
          muted: '#737373',
          disabled: '#A3A3A3',
        },
        border: {
          light: '#E5E5E5',
          medium: '#D4D4D4',
          strong: '#A3A3A3',
        },
        // Dark Mode Colors
        dark: {
          primary: '#09090B',
          secondary: '#111113',
          tertiary: '#18181B',
        },
        'dark-surface': {
          card: '#18181B',
          modal: '#1E1E20',
          sidebar: '#121214',
          workspace: '#09090B',
        },
        'dark-text': {
          primary: '#FAFAFA',
          secondary: '#D4D4D8',
          muted: '#A1A1AA',
          disabled: '#71717A',
        },
        'dark-border': {
          light: '#27272A',
          medium: '#3F3F46',
          strong: '#52525B',
        },
        // Brand Accent Colors
        accent: {
          blue: '#3B82F6',
          purple: '#8B5CF6',
          cyan: '#06B6D4',
        },
        success: '#22C55E',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#0EA5E9',
      },
      fontFamily: {
        sans: ['Geist Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      fontSize: {
        'display': ['64px', { lineHeight: '1.1' }],
        'hero': ['52px', { lineHeight: '1.2' }],
        'h1': ['40px', { lineHeight: '1.2' }],
        'h2': ['32px', { lineHeight: '1.3' }],
        'h3': ['28px', { lineHeight: '1.3' }],
        'h4': ['24px', { lineHeight: '1.4' }],
        'h5': ['20px', { lineHeight: '1.4' }],
        'body-lg': ['18px', { lineHeight: '1.5' }],
        'body': ['16px', { lineHeight: '1.5' }],
        'small': ['14px', { lineHeight: '1.5' }],
        'caption': ['12px', { lineHeight: '1.5' }],
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'card': '24px',
        'pill': '999px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      },
      animation: {
        'fast': 'fade-in 150ms ease-out',
        'normal': 'fade-in 250ms ease-out',
        'slow': 'fade-in 400ms ease-out',
        'page': 'fade-in 600ms ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

