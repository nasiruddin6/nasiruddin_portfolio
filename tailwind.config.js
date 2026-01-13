/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0a0a0a",
                foreground: "#ededed",
                primary: {
                    DEFAULT: "#00f2ea", // Cyan neon
                    foreground: "#000000",
                },
                secondary: {
                    DEFAULT: "#7c3aed", // Purple neon
                    foreground: "#ffffff",
                },
                muted: "#1a1a1a",
                accent: "#2a2a2a",
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Outfit', 'sans-serif'],
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 10px rgba(0, 242, 234, 0.5)' },
                    '100%': { boxShadow: '0 0 20px rgba(0, 242, 234, 0.8), 0 0 30px rgba(124, 58, 237, 0.6)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        },
    },
    plugins: [],
}
