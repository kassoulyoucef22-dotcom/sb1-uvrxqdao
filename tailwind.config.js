/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00F0FF',
          magenta: '#FF00FF',
          blue: '#0080FF',
          green: '#00FF80',
          pink: '#FF0080',
          purple: '#8000FF',
        },
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '12px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(0, 240, 255, 0.5), inset 0 0 20px rgba(0, 240, 255, 0.1)',
        'neon-cyan-lg': '0 0 40px rgba(0, 240, 255, 0.6), inset 0 0 30px rgba(0, 240, 255, 0.15)',
        'neon-blue': '0 0 20px rgba(0, 128, 255, 0.5), inset 0 0 20px rgba(0, 128, 255, 0.1)',
        'neon-blue-lg': '0 0 40px rgba(0, 128, 255, 0.6), inset 0 0 30px rgba(0, 128, 255, 0.15)',
        'neon-magenta': '0 0 20px rgba(255, 0, 255, 0.5), inset 0 0 20px rgba(255, 0, 255, 0.1)',
        'neon-magenta-lg': '0 0 40px rgba(255, 0, 255, 0.6), inset 0 0 30px rgba(255, 0, 255, 0.15)',
        'neon-green': '0 0 20px rgba(0, 255, 128, 0.5), inset 0 0 20px rgba(0, 255, 128, 0.1)',
        'neon-green-lg': '0 0 40px rgba(0, 255, 128, 0.6), inset 0 0 30px rgba(0, 255, 128, 0.15)',
        'glass-sm': '0 4px 30px rgba(0, 0, 0, 0.1), inset 0 0 60px rgba(255, 255, 255, 0.05)',
        'glass-md': '0 8px 50px rgba(0, 0, 0, 0.2), inset 0 0 80px rgba(255, 255, 255, 0.08)',
        'glass-lg': '0 12px 80px rgba(0, 0, 0, 0.3), inset 0 0 100px rgba(255, 255, 255, 0.1)',
      },
      keyframes: {
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'data-flow': {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100%)', opacity: '0' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 240, 255, 0.8)' },
        },
        'neon-flicker': {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.4' },
        },
        'pulse-neon': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'particle-float': {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) translateX(var(--tx, 0))', opacity: '0' },
        },
        'grid-move': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '30px 30px' },
        },
        'hologram-shine': {
          '0%, 100%': { backgroundPosition: '200% 0' },
          '50%': { backgroundPosition: '0 0' },
        },
        'corner-glow': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.1)' },
        },
        'matrix-rain': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
      },
      animation: {
        'scan-line': 'scan-line 8s linear infinite',
        'data-flow': 'data-flow 4s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'neon-flicker': 'neon-flicker 0.15s infinite',
        'pulse-neon': 'pulse-neon 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'particle-float': 'particle-float 2s ease-out forwards',
        'grid-move': 'grid-move 20s linear infinite',
        'hologram-shine': 'hologram-shine 3s ease-in-out infinite',
        'corner-glow': 'corner-glow 2s ease-in-out infinite',
        'matrix-rain': 'matrix-rain 6s ease-in-out infinite',
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(0deg, transparent 24%, rgba(0, 240, 255, 0.05) 25%, rgba(0, 240, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 240, 255, 0.05) 75%, rgba(0, 240, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 240, 255, 0.05) 25%, rgba(0, 240, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 240, 255, 0.05) 75%, rgba(0, 240, 255, 0.05) 76%, transparent 77%, transparent)',
        'grid-pattern-blue': 'linear-gradient(0deg, transparent 24%, rgba(0, 128, 255, 0.05) 25%, rgba(0, 128, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 128, 255, 0.05) 75%, rgba(0, 128, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 128, 255, 0.05) 25%, rgba(0, 128, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 128, 255, 0.05) 75%, rgba(0, 128, 255, 0.05) 76%, transparent 77%, transparent)',
        'grid-pattern-magenta': 'linear-gradient(0deg, transparent 24%, rgba(255, 0, 255, 0.05) 25%, rgba(255, 0, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(255, 0, 255, 0.05) 75%, rgba(255, 0, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 0, 255, 0.05) 25%, rgba(255, 0, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(255, 0, 255, 0.05) 75%, rgba(255, 0, 255, 0.05) 76%, transparent 77%, transparent)',
        'grid-pattern-green': 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 128, 0.05) 25%, rgba(0, 255, 128, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 128, 0.05) 75%, rgba(0, 255, 128, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 128, 0.05) 25%, rgba(0, 255, 128, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 128, 0.05) 75%, rgba(0, 255, 128, 0.05) 76%, transparent 77%, transparent)',
      },
    },
  },
  plugins: [],
};
