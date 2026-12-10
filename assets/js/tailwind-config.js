// Tailwind (Play CDN) configuration: Bio Farma theme colours and font.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        bf: {
          navy: '#0a2a52',
          blue: '#0b5cab',
          sky: '#e8f1fb',
          sky2: '#36a3e0',
          teal: '#11a3a8',
          red: '#e2262b',
          gold: '#f5b62a',
        },
      },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: { 'fade-up': 'fade-up .7s ease-out both' },
    },
  },
};
