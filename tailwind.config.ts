import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        sky: {
          deep: '#12092b',
          mid: '#24124d',
          end: '#160a33',
        },
        gold: {
          light: '#ffd98e',
          warm: '#f6a96b',
          amber: '#ffbe6b',
        },
      },
      boxShadow: {
        cta: '0 10px 30px -6px rgba(246, 169, 107, 0.55), 0 0 24px rgba(255, 217, 142, 0.35)',
        'cta-hover': '0 14px 36px -6px rgba(246, 169, 107, 0.7), 0 0 32px rgba(255, 217, 142, 0.5)',
        glass: '0 24px 60px -18px rgba(8, 3, 24, 0.75), inset 0 1px 0 rgba(255, 240, 215, 0.16)',
      },
    },
  },
  plugins: [],
} satisfies Config;
