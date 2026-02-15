module.exports = {
  content: ['./**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary-start': '#F8FAFC',
        'primary-end': '#E2E8F0',
        'accent-default': '#6366F1',
        'accent-blue': '#2563EB',
        'accent-teal': '#0891B2',
        'secondary': '#FFFFFF',
      },
      screens: {
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
      },
    },
  },
  plugins: [],
}