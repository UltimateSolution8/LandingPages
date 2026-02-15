module.exports = {
  content: ['./**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary-default': '#000000',
        'secondary-default': '#1F2937',
        'accent-default': '#00FF88',
        'primary-blue': '#0F172A',
        'secondary-blue': '#1E3A5F',
        'accent-blue': '#00D4FF',
        'primary-teal': '#134E4A',
        'secondary-teal': '#115E59',
        'accent-teal': '#2DD4BF',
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
