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
        pink: {
          50:  '#fff0f5',
          100: '#ffd6e7',
          200: '#ffadd1',
          300: '#ff85bb',
          400: '#e8679e',
          500: '#c94f84',
          600: '#a8366a',
          700: '#862752',
          800: '#64193c',
          900: '#420b27',
        },
        blush: '#fce4ec',
        rose:  '#f48fb1',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        dm:       ['DM Sans', 'sans-serif'],
      },
      animation: {
        'petal-fall':   'petalFall 6s linear infinite',
        'heart-rise':   'heartRise 3s ease-out forwards',
        'float':        'float 3s ease-in-out infinite',
        'pulse-soft':   'pulseSoft 2s ease-in-out infinite',
        'fade-in':      'fadeIn 0.7s ease forwards',
        'slide-up':     'slideUp 0.5s ease forwards',
        'typewriter':   'typewriter 0.05s steps(1) forwards',
        'blink':        'blink 0.7s step-end infinite',
        'confetti-drop':'confettiDrop 3s ease-in forwards',
        'sparkle':      'sparkle 1.5s ease-in-out infinite',
      },
      keyframes: {
        petalFall: {
          '0%':   { transform: 'translateY(-20px) rotate(0deg)',   opacity: '0.9' },
          '100%': { transform: 'translateY(110vh) rotate(360deg)', opacity: '0'   },
        },
        heartRise: {
          '0%':   { transform: 'translateY(0) scale(0.5)',    opacity: '1' },
          '100%': { transform: 'translateY(-120px) scale(1.2)', opacity: '0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%,100%': { transform: 'scale(1)' },
          '50%':     { transform: 'scale(1.08)' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)'    },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)'    },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        confettiDrop: {
          '0%':   { transform: 'translateY(-20px) rotate(0deg)',   opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        sparkle: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%':     { opacity: '0.5', transform: 'scale(0.8)' },
        },
      },
      backdropBlur: { xl: '20px' },
      boxShadow: {
        glass: '0 8px 40px rgba(200,80,130,0.12)',
        glow:  '0 0 30px rgba(200,80,130,0.25)',
        card:  '0 4px 24px rgba(200,80,130,0.10)',
      },
    },
  },
  plugins: [],
}
