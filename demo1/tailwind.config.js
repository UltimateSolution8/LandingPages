/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        secondary: '#ffffff',
        'primary-default-start': '#f3f4f6',
        'primary-default-end': '#e5e7eb',
        'accent-default': '#1f2937',
        'primary-blue-start': '#1e40af',
        'primary-blue-end': '#3b82f6',
        'accent-blue': '#1e3a8a',
        'primary-teal-start': '#0f766e',
        'primary-teal-end': '#14b8a6',
        'accent-teal': '#134e4a',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
