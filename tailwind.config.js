/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Built from the app's own palette (_kDarkBack, _kDarkContr, _kPrimary, _kSecondary)
      colors: {
        ink: {
          950: '#040F0F', // page, same as the app's dark background
          900: '#0A1717', // card
          800: '#112121', // raised
        },
        fg: {
          DEFAULT: '#FCFFFC', // primary text, the app's dark-mode contrast color
          2: '#A9B5B3',       // secondary text
          3: '#7F8D8B',       // muted text and icons
        },
        periwinkle: { DEFAULT: '#6777B5', light: '#97A3D6' },
        rose: '#D37089',
      },
      fontFamily: {
        'suvenir': ['TANSONGBIRD', 'sans-serif'],
        'sans': ['Figtree', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
