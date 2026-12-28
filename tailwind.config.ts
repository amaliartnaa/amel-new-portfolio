import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  darkMode: ['class'],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-main)', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        /** Blue-violet, for links and small details. */
        highlight: 'hsl(var(--highlight))',
      },
      keyframes: {
        twinkle: {
          '50%': { opacity: '0.2', transform: 'translateY(-2px)' },
        },
        'plane-float': {
          '50%': { transform: 'translate(6px, -10px)' },
        },
        'shooting-star': {
          '0%': {
            opacity: '0',
            transform:
              'translate3d(0, 0, 0) rotate(var(--shooting-angle, -35deg))',
          },
          '1%': { opacity: '1' },
          '6%': {
            opacity: '0',
            transform:
              'translate3d(var(--shooting-x, -50vw), var(--shooting-y, 35vw), 0) rotate(var(--shooting-angle, -35deg))',
          },
          '100%': {
            opacity: '0',
            transform:
              'translate3d(var(--shooting-x, -50vw), var(--shooting-y, 35vw), 0) rotate(var(--shooting-angle, -35deg))',
          },
        },
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        'plane-float': 'plane-float 5s ease-in-out infinite',
        'shooting-star': 'shooting-star 30s linear infinite',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
