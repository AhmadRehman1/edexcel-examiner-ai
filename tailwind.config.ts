import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Crimson Pro', 'Georgia', 'serif'],
        mono:  ['JetBrains Mono', 'ui-monospace', 'monospace'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: '#e2b714',
        surface: '#111111',
        border: '#1e1e1e',
        muted: '#646669',
        'text-primary': '#d1d0c5',
      },
    },
  },
  plugins: [],
};

export default config;
