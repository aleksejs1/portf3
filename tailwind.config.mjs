const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        wash: token('wash'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        accent: { DEFAULT: token('accent'), ink: token('accent-ink') },
      },
      fontFamily: {
        sans: ['"Sofia Sans Variable"', 'system-ui', 'sans-serif'],
        display: ['"Sofia Sans Condensed Variable"', '"Arial Narrow"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
