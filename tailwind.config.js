/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx,mdx}',
    './components/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#7C3AED',
          600: '#5B21B6',
          700: '#4338CA',
          800: '#2563EB',
          900: '#0F172A'
        }
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.15)'
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(1000px 600px at 50% -20%, rgba(124,58,237,0.35), transparent)',
        'ring-gradient': 'conic-gradient(from 180deg at 50% 50%, #7C3AED, #2563EB, #06B6D4, #7C3AED)'
      }
    },
  },
  plugins: [],
}
