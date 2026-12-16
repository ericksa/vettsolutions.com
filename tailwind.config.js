/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: '#081b33',
          DEFAULT: '#0f294a',
          light: '#1a3a5f',
        },
        cyan: {
          300: '#38bdf8',
          400: '#0ea5e9',
        },
        gold: {
          DEFAULT: '#d4af37',
          light: '#e5be53',
        },
        slate: {
          DEFAULT: '#cbd5e1',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
