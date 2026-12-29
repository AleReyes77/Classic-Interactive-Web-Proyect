tailwind.config = {
  theme: {
    extend: {
      colors: { brand: { 50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81' } },
      boxShadow: { glow: '0 0 0 3px rgb(99 102 241 / 0.15)', innerxl: 'inset 0 2px 12px rgba(0,0,0,.25)' },
      animation: { float: 'float 6s ease-in-out infinite', blob: 'blob 12s infinite', 'gradient-xy': 'gradient-xy 8s ease infinite' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        blob: { '0%': { transform: 'translate(0px, 0px) scale(1)' }, '33%': { transform: 'translate(10px, -10px) scale(1.05)' }, '66%': { transform: 'translate(-10px, 10px) scale(0.95)' }, '100%': { transform: 'translate(0px, 0px) scale(1)' } },
        'gradient-xy': { '0%, 100%': { backgroundPosition: '0% 0%' }, '50%': { backgroundPosition: '100% 100%' } }
      }
    }
  }
};
