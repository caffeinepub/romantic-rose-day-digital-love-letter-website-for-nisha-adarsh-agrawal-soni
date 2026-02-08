import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'oklch(var(--border))',
                input: 'oklch(var(--input))',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                rose: {
                    50: 'oklch(var(--rose-50))',
                    100: 'oklch(var(--rose-100))',
                    200: 'oklch(var(--rose-200))',
                    300: 'oklch(var(--rose-300))',
                    400: 'oklch(var(--rose-400))',
                    500: 'oklch(var(--rose-500))',
                    600: 'oklch(var(--rose-600))',
                    700: 'oklch(var(--rose-700))',
                    800: 'oklch(var(--rose-800))',
                    900: 'oklch(var(--rose-900))',
                    950: 'oklch(var(--rose-950))',
                },
                gold: {
                    300: 'oklch(var(--gold-300))',
                    400: 'oklch(var(--gold-400))',
                },
                promise: {
                    ivory: 'oklch(var(--promise-ivory))',
                    blush: 'oklch(var(--promise-blush))',
                    'pastel-red': 'oklch(var(--promise-pastel-red))',
                    gold: 'oklch(var(--promise-gold))',
                    'gold-dark': 'oklch(var(--promise-gold-dark))',
                    text: 'oklch(var(--promise-text))',
                    'text-dark': 'oklch(var(--promise-text-dark))',
                },
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
                romantic: '0 4px 20px oklch(var(--rose-900) / 0.5), 0 0 40px oklch(var(--rose-800) / 0.3)',
                'romantic-lg': '0 8px 30px oklch(var(--rose-900) / 0.6), 0 0 60px oklch(var(--rose-700) / 0.4)',
                promise: '0 4px 20px oklch(var(--promise-gold) / 0.2), 0 0 40px oklch(var(--promise-blush) / 0.3)',
            },
            fontFamily: {
                cursive: ['"Great Vibes"', '"Brush Script MT"', 'cursive'],
                romantic: ['Lora', 'Georgia', 'serif'],
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                'float-petal': {
                    '0%': {
                        transform: 'translateY(-10%) translateX(0) rotate(0deg)',
                        opacity: '0',
                    },
                    '10%': {
                        opacity: '0.6',
                    },
                    '90%': {
                        opacity: '0.6',
                    },
                    '100%': {
                        transform: 'translateY(110vh) translateX(100px) rotate(360deg)',
                        opacity: '0',
                    },
                },
                'float-light': {
                    '0%, 100%': {
                        transform: 'translate(0, 0) scale(1)',
                        opacity: '0.3',
                    },
                    '25%': {
                        transform: 'translate(20px, -20px) scale(1.1)',
                        opacity: '0.5',
                    },
                    '50%': {
                        transform: 'translate(-15px, 15px) scale(0.9)',
                        opacity: '0.4',
                    },
                    '75%': {
                        transform: 'translate(15px, 20px) scale(1.05)',
                        opacity: '0.45',
                    },
                },
                'pulse-glow': {
                    '0%, 100%': {
                        opacity: '1',
                        filter: 'drop-shadow(0 0 8px oklch(var(--rose-400)))',
                    },
                    '50%': {
                        opacity: '0.7',
                        filter: 'drop-shadow(0 0 16px oklch(var(--rose-300)))',
                    },
                },
                'pulse-glow-promise': {
                    '0%, 100%': {
                        opacity: '1',
                        filter: 'drop-shadow(0 0 12px oklch(var(--promise-gold)))',
                    },
                    '50%': {
                        opacity: '0.8',
                        filter: 'drop-shadow(0 0 20px oklch(var(--promise-gold-dark)))',
                    },
                },
                'fade-in': {
                    from: {
                        opacity: '0',
                        transform: 'translateY(20px)',
                    },
                    to: {
                        opacity: '1',
                        transform: 'translateY(0)',
                    },
                },
                'celebration-glow': {
                    '0%, 100%': {
                        boxShadow: '0 0 20px oklch(var(--promise-gold) / 0.3)',
                    },
                    '50%': {
                        boxShadow: '0 0 40px oklch(var(--promise-gold) / 0.6)',
                    },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'float-petal': 'float-petal linear infinite',
                'float-light': 'float-light ease-in-out infinite',
                'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                'pulse-glow-promise': 'pulse-glow-promise 3s ease-in-out infinite',
                'fade-in': 'fade-in 1s ease-out',
                'celebration-glow': 'celebration-glow 2s ease-in-out infinite',
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
