import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
    darkMode: "class",
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
        extend: {
                fontFamily: {
                        sans: ['var(--font-sans)', 'Poppins', 'sans-serif'],
                        serif: ['var(--font-serif)', 'Playfair Display', 'serif'],
                },
                colors: {
                        // Maharaja Brand Colors
                        burgundy: {
                                DEFAULT: '#5A0F1E',
                                light: '#7A2535',
                                dark: '#3D0A15',
                        },
                        gold: {
                                DEFAULT: '#D4AF37',
                                light: '#E8C967',
                                dark: '#B8942D',
                        },
                        cream: {
                                DEFAULT: '#FDF8F0',
                                dark: '#F5E6C8',
                        },
                        // Theme Colors
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        chart: {
                                '1': 'hsl(var(--chart-1))',
                                '2': 'hsl(var(--chart-2))',
                                '3': 'hsl(var(--chart-3))',
                                '4': 'hsl(var(--chart-4))',
                                '5': 'hsl(var(--chart-5))'
                        }
                },
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                backgroundImage: {
                        'gradient-burgundy': 'linear-gradient(135deg, #5A0F1E 0%, #7A2535 100%)',
                        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #E8C967 100%)',
                        'gradient-hero': 'linear-gradient(180deg, #FDF8F0 0%, #F5E6C8 100%)',
                }
        }
  },
  plugins: [tailwindcssAnimate],
};
export default config;
