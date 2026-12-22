/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Onest"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Onest"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        paper: '#F4EFEA',
        ink: '#141414',
        'ink-muted': '#6E6A66',
        charcoal: '#121212',
        ivory: '#F2EFE9',
        'ivory-muted': '#7A7672',
        gold: '#C8A45D',
      },
    },
  },
  plugins: [],
};
