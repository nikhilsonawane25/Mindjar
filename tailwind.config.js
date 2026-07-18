/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dusk palette — a firefly jar at twilight
        night: '#171426',
        dusk: '#241a38',
        plum: '#2f2247',
        horizon: '#e8a87c',
        glass: 'rgba(255,255,255,0.05)',
        moon: '#f1edf7',
        muted: '#9a92b3',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(6px, -8px)' },
          '50%': { transform: 'translate(-5px, -4px)' },
          '75%': { transform: 'translate(4px, -10px)' },
        },
        shakejar: {
          '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
          '15%': { transform: 'translateX(-7px) rotate(-2deg)' },
          '30%': { transform: 'translateX(7px) rotate(2deg)' },
          '45%': { transform: 'translateX(-6px) rotate(-1.5deg)' },
          '60%': { transform: 'translateX(6px) rotate(1.5deg)' },
          '75%': { transform: 'translateX(-3px) rotate(-0.7deg)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        drift: 'drift var(--drift-dur,7s) ease-in-out infinite',
        shakejar: 'shakejar 0.7s ease-in-out',
        rise: 'rise 0.45s cubic-bezier(0.22,1,0.36,1) both',
        glow: 'glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
