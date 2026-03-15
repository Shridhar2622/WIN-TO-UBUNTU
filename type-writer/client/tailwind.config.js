/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0f1115',
                surface: '#161920',
                surfaceLight: '#20242d',
                primary: '#60a5fa',
                primaryGlow: 'rgba(96, 165, 250, 0.3)',
                accent: '#34d399',
                error: '#ef4444',
                textMain: '#e2e8f0',
                textMuted: '#64748b',
                border: '#1e293b'
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            },
            animation: {
                'caret-blink': 'blink 1s step-end infinite',
                'fade-in': 'fadeIn 0.3s ease-out',
            },
            keyframes: {
                blink: {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0 },
                },
                fadeIn: {
                    '0%': { opacity: 0, transform: 'translateY(5px)' },
                    '100%': { opacity: 1, transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
