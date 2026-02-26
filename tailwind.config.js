/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.5rem',
        xl: '3rem',
      },
    },
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        void: '#000000',
        surface: '#040405',
        card: '#08080a',
        frost: '#f8fafc',
        ash: '#94a3b8',
        muted: '#475569',
        cyan: {
          DEFAULT: '#00ffd2',
          dim: 'rgba(0,255,210,0.10)',
          glow: 'rgba(0,255,210,0.22)',
        },
        violet: {
          DEFAULT: '#d946ef',
          dim: 'rgba(217,70,239,0.10)',
          glow: 'rgba(217,70,239,0.22)',
        },
        ember: {
          DEFAULT: '#f43f5e',
          300: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          dim: 'rgba(244,63,94,0.10)',
          glow: 'rgba(244,63,94,0.28)',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'glow-cyan': '0 0 40px rgba(0,255,210,0.12)',
        'glow-violet': '0 0 40px rgba(217,70,239,0.12)',
        'glow-ember': '0 0 40px rgba(244,63,94,0.18)',
        'inset-top': 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'grid': 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        'grad-brand': 'linear-gradient(135deg, #00ffd2 0%, #d946ef 100%)',
        'grad-ember': 'linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)',
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'scan-line': 'scanLine 4s linear infinite',
        'float-node': 'floatNode 7s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'progress-fill': 'progressFill 1.4s cubic-bezier(0.16,1,0.3,1) forwards',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        floatNode: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '33%': { transform: 'translateY(-10px) translateX(5px)' },
          '66%': { transform: 'translateY(5px) translateX(-5px)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        progressFill: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--progress-width)' },
        },
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.text-gradient-brand': {
          'background': 'linear-gradient(90deg, #00FFEA, #7B2FFF)',
          'background-clip': 'text',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.text-gradient-ember': {
          'background': 'linear-gradient(90deg, #FF6B35, #FF9A6C)',
          'background-clip': 'text',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.border-gradient-brand': {
          'border': '1px solid transparent',
          'background': 'linear-gradient(#0F1115, #0F1115) padding-box, linear-gradient(135deg, #00FFEA, #7B2FFF) border-box',
        },
        '.writing-vertical': {
          'writing-mode': 'vertical-rl',
          'text-orientation': 'mixed',
        },
        '.chain-dot': {
          'position': 'relative',
          'padding-left': '1.25rem',
        },
        '.chain-dot::before': {
          'content': '""',
          'position': 'absolute',
          'left': '0',
          'top': '50%',
          'transform': 'translateY(-50%)',
          'width': '6px',
          'height': '6px',
          'border-radius': '50%',
          'background': '#00FFEA',
        },
      });
    },
  ],
};
