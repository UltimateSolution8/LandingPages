module.exports = {
  content: ['./**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary-default': '#FFFFFF',
        'accent-default': '#000000',
        'primary-blue': '#FFFFFF',
        'accent-blue': '#1E293B',
        'primary-teal': '#FFFFFF',
        'accent-teal': '#0F172A',
        'secondary': '#F8FAFC',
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