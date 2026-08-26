const plugin = require('tailwindcss/plugin');

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        void: '#F8FAFC',
        deep: '#F1F5F9',
        surface: '#FFFFFF',
        elevated: '#FFFFFF',
        brand: {
          indigo: '#6366F1',
          violet: '#8B5CF6',
          cyan: '#22D3EE',
          gold: '#F59E0B',
          goldLt: '#FCD34D',
          rose: '#F43F5E',
        },
        text: '#0F172A',
        muted: '#475569',
        dim: '#64748B',
        dark: {
          bg: '#081120',
          surface: '#101A2F',
          text: '#F5F7FB',
          muted: '#B7C3D9',
          dim: '#DBE6F7',
        },
      },
      borderRadius: {
        card: '20px',
        btn: '10px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        'indigo-glow': '0 8px 32px rgba(99,102,241,0.35)',
        'violet-glow': '0 8px 32px rgba(139,92,246,0.45)',
        'gold-glow': '0 8px 24px rgba(245,158,11,0.3)',
        'card-lg': '0 20px 60px rgba(15,23,42,0.10)',
        'card-dark': '0 20px 50px rgba(0,0,0,0.35)',
        'card-indigo': '0 16px 40px rgba(79,70,229,0.09)',
        'card-cyan': '0 16px 40px rgba(8,145,178,0.08)',
        'card-violet': '0 16px 40px rgba(109,40,217,0.08)',
      },
      backgroundImage: {
        'mesh-indigo': 'radial-gradient(circle, rgba(99,102,241,0.3), transparent 70%)',
        'mesh-cyan': 'radial-gradient(circle, rgba(34,211,238,0.15), transparent 70%)',
        'scooter-dark': 'linear-gradient(135deg, rgba(36,198,220,0.18), #101A2F 52%, rgba(81,74,157,0.30))',
        'edge-glow': 'linear-gradient(90deg, transparent, #24C6DC, #7DD3FC, transparent)',
        'text-gradient-light': 'linear-gradient(90deg, #6366F1, #8B5CF6, #22D3EE)',
        'text-gradient-dark': 'linear-gradient(90deg, #24C6DC, #7DD3FC)',
      },
      keyframes: {
        orbFloat: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(40px, -60px) scale(1.05)' },
          '66%': { transform: 'translate(-30px, 40px) scale(0.95)' },
          '100%': { transform: 'translate(20px, -20px) scale(1.02)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(105%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        heroFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '40%': { transform: 'translateY(-18px) rotate(0.4deg)' },
          '70%': { transform: 'translateY(-8px) rotate(-0.3deg)' },
        },
        badgeBob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '0.5' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        edgeGlow: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        cardEntrance: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ringSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'orb-float': 'orbFloat 20s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.85s cubic-bezier(0.16,1,0.3,1) both',
        'hero-float': 'heroFloat 7s ease-in-out infinite',
        'badge-bob': 'badgeBob 4s ease-in-out infinite',
        'badge-bob-delay': 'badgeBob 4s ease-in-out infinite -1.8s',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'spin-fast': 'spin 0.9s linear infinite',
        'edge-glow': 'edgeGlow 4s linear infinite',
        'card-entrance': 'cardEntrance 0.55s cubic-bezier(0.16,1,0.3,1) both',
        'ring-spin': 'ringSpin 12s linear infinite',
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities, addBase, theme }) {
      addBase({
        '*': { boxSizing: 'border-box' },
        '*, *::before, *::after': { boxSizing: 'border-box' },
        'html': { scrollBehavior: 'smooth' },
        'body': {
          backgroundColor: theme('colors.void'),
          color: theme('colors.text'),
          fontFamily: 'Inter, sans-serif',
          WebkitFontSmoothing: 'antialiased',
          overflowX: 'hidden',
        },
        '.dark body': {
          backgroundColor: theme('colors.dark.bg'),
          color: theme('colors.dark.text'),
        },
        'a': { textDecoration: 'none', color: 'inherit' },
      });

      addUtilities({
        '.scrollbar-thin::-webkit-scrollbar': { width: '6px' },
        '.scrollbar-thin::-webkit-scrollbar-track': { background: theme('colors.deep') },
        '.scrollbar-thin::-webkit-scrollbar-thumb': { background: theme('colors.brand.indigo'), borderRadius: '3px' },

        '.mesh-orb': {
          position: 'absolute',
          borderRadius: '9999px',
          filter: 'blur(100px)',
          pointerEvents: 'none',
        },

        '.dot-grid': {
          position: 'fixed',
          inset: '0',
          zIndex: '0',
          pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.10) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        },
        '.dark .dot-grid': {
          backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.11) 1px, transparent 1px)',
        },

        '.reveal': {
          opacity: '0',
          transform: 'translateY(36px)',
          transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
        },
        '.reveal.revealed': { opacity: '1', transform: 'translateY(0)' },

        '.reveal-left': {
          opacity: '0',
          transform: 'translateX(-48px)',
          transition: 'opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1)',
        },
        '.reveal-right': {
          opacity: '0',
          transform: 'translateX(48px)',
          transition: 'opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.16,1,0.3,1)',
        },
        '.reveal-left.revealed, .reveal-right.revealed': { opacity: '1', transform: 'translateX(0)' },

        '.reveal-scale': {
          opacity: '0',
          transform: 'scale(0.92)',
          transition: 'opacity .7s cubic-bezier(0.16,1,0.3,1), transform .7s cubic-bezier(0.34,1.56,0.64,1)',
        },
        '.reveal-scale.revealed': { opacity: '1', transform: 'scale(1)' },

        '.stagger-reveal > *': {
          opacity: '0',
          transform: 'translateY(28px)',
          transition: 'opacity .55s cubic-bezier(0.16,1,0.3,1), transform .55s cubic-bezier(0.16,1,0.3,1)',
        },
        '.stagger-reveal.stagger-revealed > *:nth-child(1)': { opacity: '1', transform: 'none', transitionDelay: '.05s' },
        '.stagger-reveal.stagger-revealed > *:nth-child(2)': { opacity: '1', transform: 'none', transitionDelay: '.15s' },
        '.stagger-reveal.stagger-revealed > *:nth-child(3)': { opacity: '1', transform: 'none', transitionDelay: '.25s' },
        '.stagger-reveal.stagger-revealed > *:nth-child(4)': { opacity: '1', transform: 'none', transitionDelay: '.35s' },

        '.hero-line': { display: 'block', overflow: 'hidden' },
        '.hero-line span': {
          display: 'block',
          animation: 'slideUp 0.85s cubic-bezier(0.16,1,0.3,1) both',
        },
        '.hero-line:nth-child(2) span': { animationDelay: '.1s' },
        '.hero-line:nth-child(3) span': { animationDelay: '.2s' },

        '.loader': {
          width: '36px',
          height: '36px',
          border: '3px solid rgba(99,102,241,0.16)',
          borderTopColor: '#6366F1',
          borderRadius: '9999px',
          animation: 'spin 0.9s linear infinite',
          margin: '3rem auto',
        },

        '.light-card': {
          background: 'linear-gradient(145deg, rgba(255,255,255,0.96), rgba(238,242,255,0.82))',
          borderColor: 'rgba(129,140,248,0.20)',
          boxShadow: '0 16px 40px rgba(79,70,229,0.09)',
        },
        '.light-card:hover': {
          borderColor: 'rgba(99,102,241,0.42)',
          boxShadow: '0 22px 48px rgba(79,70,229,0.16)',
        },
        '.dark .light-card': {
          background: 'rgba(255,255,255,0.06)',
          borderColor: 'rgba(255,255,255,0.12)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
        },

        '.light-card-cyan': {
          background: 'linear-gradient(145deg, #FFFFFF, #ECFEFF)',
          borderColor: 'rgba(6,182,212,0.20)',
          boxShadow: '0 16px 40px rgba(8,145,178,0.08)',
        },
        '.dark .light-card-cyan': {
          background: 'rgba(255,255,255,0.06)',
        },

        '.light-card-violet': {
          background: 'linear-gradient(145deg, #FFFFFF, #F5F3FF)',
          borderColor: 'rgba(139,92,246,0.20)',
          boxShadow: '0 16px 40px rgba(109,40,217,0.08)',
        },
        '.dark .light-card-violet': {
          background: 'rgba(255,255,255,0.06)',
        },

        '.theme-toggle svg': { transition: 'transform .35s cubic-bezier(0.34,1.56,0.64,1)' },
        '.theme-toggle:hover svg': { transform: 'rotate(18deg) scale(1.08)' },

        '.scooter-card': { animation: 'cardEntrance 0.55s cubic-bezier(0.16,1,0.3,1) both' },
        '.scooter-card:nth-child(2)': { animationDelay: '.08s' },
        '.scooter-card:nth-child(3)': { animationDelay: '.16s' },
        '.scooter-card::before': {
          content: '""',
          position: 'absolute',
          inset: '0 0 auto',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #24C6DC, #7DD3FC, transparent)',
          backgroundSize: '200% 100%',
          animation: 'edgeGlow 4s linear infinite',
          zIndex: '20',
        },
        '.scooter-card:hover': {
          boxShadow: '0 24px 58px rgba(36,198,220,0.16)',
        },

        '.header-nav-link::after': {
          content: "''",
          position: 'absolute',
          bottom: '-3px',
          left: '0',
          height: '2px',
          width: '0',
          borderRadius: '2px',
          background: 'linear-gradient(90deg, #6366F1, #22D3EE)',
          transition: 'width .3s cubic-bezier(0.16,1,0.3,1)',
        },
        '.header-nav-link:hover::after': { width: '100%' },
        '.header-nav-link:hover': { color: '#0F172A' },
        '.dark .header-nav-link:hover': { color: '#F5F7FB' },
        '.dark .header-nav-link::after': {
          background: 'linear-gradient(90deg, #24C6DC, #7DD3FC)',
        },

        '.text-gradient-light': {
          backgroundImage: 'linear-gradient(90deg, #6366F1, #8B5CF6, #22D3EE)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
        },
        '.dark .text-gradient-light, .text-gradient-dark': {
          backgroundImage: 'linear-gradient(90deg, #24C6DC, #7DD3FC)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
        },

        '.btn-shine': {
          position: 'relative',
          overflow: 'hidden',
        },
        '.btn-shine::before': {
          content: '""',
          position: 'absolute',
          inset: '0',
          backgroundImage: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)',
          transform: 'translateX(-100%)',
          transitionProperty: 'transform',
          transitionDuration: '500ms',
          transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
        },
        '.btn-shine:hover::before': { transform: 'translateX(100%)' },

        '.input-base': {
          backgroundColor: 'rgba(255,255,255,0.78)',
          border: '1px solid #CBD5E1',
          color: '#0F172A',
        },
        '.dark .input-base': {
          backgroundColor: 'rgba(255,255,255,0.06)',
          borderColor: 'rgba(255,255,255,0.12)',
          color: '#F5F7FB',
        },
        '.input-base:focus': {
          borderColor: '#6366F1',
          backgroundColor: 'rgba(99,102,241,0.05)',
          boxShadow: '0 0 0 3px rgba(99,102,241,0.15)',
          outline: 'none',
        },

        '.dark .gradient-from-indigo': { '--tw-gradient-from': '#24C6DC var(--tw-gradient-from-position)' },
        '.dark .gradient-via-violet': { '--tw-gradient-via': '#514A9D var(--tw-gradient-via-position)' },
        '.dark .gradient-to-violet': { '--tw-gradient-to': '#514A9D var(--tw-gradient-to-position)' },
        '.dark .gradient-to-cyan': { '--tw-gradient-to': '#7DD3FC var(--tw-gradient-to-position)' },
      });

      if (process.env.NODE_ENV !== 'production') {
        addUtilities({
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': {
              animationDuration: '.01ms !important',
              animationIterationCount: '1 !important',
              transitionDuration: '.01ms !important',
            },
            'html': { scrollBehavior: 'auto !important' },
          },
        });
      }
    }),
  ],
};
