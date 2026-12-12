/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { oat: '#F6F1E7', ink: '#231F1E', muted: '#5A524C', terra: '#C85A32', pandan: '#3E6B48', butter: '#EAB308' },
    fontFamily: { display: ['Plus Jakarta Sans', 'sans-serif'], body: ['DM Sans', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] },
    boxShadow: { craft: '4px 4px 0px #231F1E', 'craft-sm': '3px 3px 0px #231F1E' }
  }},
  plugins: []
}