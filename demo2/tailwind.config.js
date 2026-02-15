module.exports = {
  content: ['./**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary-default': '#FFFFFF',
        'secondary-default': '#F1F5F9',
        'accent-default': '#3B82F6',
        'primary-blue': '#F0F9FF',
        'accent-blue': '#0284C7',
        'primary-teal': '#F0FDFA',
        'accent-teal': '#0D9488',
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