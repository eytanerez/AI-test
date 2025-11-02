import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        navy: {
          primary: '#1A1F2E',
          secondary: '#2C3547',
        },
        cream: {
          primary: '#F8F6F3',
          secondary: '#E8E5E0',
        },
        // Accent Colors
        gold: {
          primary: '#C9A961',
          hover: '#B89851',
        },
        green: {
          primary: '#2D4A3E',
          accent: '#527A6A',
        },
        burgundy: {
          primary: '#7A2828',
        },
        // Grays
        gray: {
          darkest: '#1A1F2E',
          dark: '#4A4A4A',
          medium: '#8B8B8B',
          light: '#C4C4C4',
          lightest: '#F8F6F3',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'SF Pro Display', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        'display-1': ['72px', { lineHeight: '1.1', letterSpacing: '-1px', fontWeight: '300' }],
        'heading-1': ['48px', { lineHeight: '1.2', letterSpacing: '-0.5px', fontWeight: '400' }],
        'heading-2': ['36px', { lineHeight: '1.3', fontWeight: '400' }],
        'heading-3': ['24px', { lineHeight: '1.4', fontWeight: '600' }],
        'body-large': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body': ['16px', { lineHeight: '1.7', fontWeight: '400' }],
        'body-small': ['14px', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['12px', { lineHeight: '1.5', letterSpacing: '0.5px', fontWeight: '400' }],
      },
      spacing: {
        'xs': '8px',
        'sm': '16px',
        'md': '24px',
        'lg': '32px',
        'xl': '48px',
        '2xl': '64px',
        '3xl': '96px',
        '4xl': '128px',
      },
      maxWidth: {
        'container': '1440px',
      },
      transitionDuration: {
        'fast': '200ms',
        'base': '300ms',
        'slow': '400ms',
        'slower': '600ms',
      },
    },
  },
  plugins: [],
};

export default config;
