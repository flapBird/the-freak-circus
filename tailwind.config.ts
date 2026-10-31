import type { Config } from 'tailwindcss';

/*
 * The circus palette reads RGB triplets declared in app/globals.css (:root),
 * so both styling systems share one source of truth — the Night palette from
 * designs/the-freak-circus (see its README for the old-name mapping).
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        circus: {
          black: 'rgb(var(--c-bg-deep) / <alpha-value>)',
          deep: 'rgb(var(--c-bg-deep) / <alpha-value>)',
          card: 'rgb(var(--c-surface) / <alpha-value>)',
          border: 'rgb(var(--c-border-strong) / <alpha-value>)',
          red: 'rgb(var(--c-blood) / <alpha-value>)',
          crimson: 'rgb(var(--c-crimson) / <alpha-value>)',
          gold: 'rgb(var(--c-gold-deep) / <alpha-value>)',
          'gold-light': 'rgb(var(--c-gold-soft) / <alpha-value>)',
          purple: 'rgb(var(--c-purple) / <alpha-value>)',
          'purple-light': 'rgb(var(--c-purple-light) / <alpha-value>)',
          muted: 'rgb(var(--c-muted) / <alpha-value>)',
          text: 'rgb(var(--c-ink-soft) / <alpha-value>)',
          white: 'rgb(var(--c-ink) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        body: ['"Crimson Text"', 'Georgia', 'serif'],
        sans: ['"Georgia"', 'serif'],
        mono: ['"Courier Prime"', 'monospace'],
      },
      backgroundImage: {
        'circus-texture': "url('/textures/parchment.png')",
        'gradient-circus': 'linear-gradient(180deg, #0a0608 0%, #1a0f15 50%, #0a0608 100%)',
      },
      boxShadow: {
        'glow-gold': 'var(--shadow-glow-gold)',
        'glow-red': 'var(--shadow-glow-red)',
        'glow-purple': 'var(--shadow-glow-purple)',
      },
      animation: {
        flicker: 'flicker 3s infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
          '75%': { opacity: '0.95' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
