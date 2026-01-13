import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Layout } from 'lucide-react';
import { cn } from '../lib/utils';

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20 md:pt-0">
            {/* Subtle Gradient Glows behind text */}
            <div className="absolute top-[20%] left-[20%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-primary/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse mix-blend-screen pointer-events-none opacity-60 md:opacity-100" />
            <div className="absolute bottom-[20%] right-[20%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-secondary/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse delay-1000 mix-blend-screen pointer-events-none opacity-60 md:opacity-100" />

            <div className="container mx-auto px-6 z-10 text-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-8 md:mb-12"
                >
                    <h2 className="text-xs md:text-xl font-medium text-primary mb-4 md:mb-6 tracking-[0.3em] uppercase drop-shadow-[0_0_15px_rgba(0,242,234,0.4)]">
                        Portfolio v2.0
                    </h2>
                    <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-bold mb-6 md:mb-8 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)] leading-[0.9]">
                        MD Nasir <br className="md:hidden" /> Uddin
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-base sm:text-lg md:text-2xl text-gray-400 mb-10 md:mb-16 max-w-2xl mx-auto font-light leading-relaxed px-2"
                >
                    Transforming ideas into <span className="text-white font-medium">digital reality</span> with clean code and pixel-perfect design.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 w-full max-w-md mx-auto sm:max-w-none"
                >
                    <a href="#projects" className="group relative w-full sm:w-auto px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]">
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            View Work <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                    <a href="#contact" className="w-full sm:w-auto px-8 py-4 border border-white/20 rounded-full text-lg hover:bg-white/5 transition-all hover:border-white/50 backdrop-blur-sm text-center text-white/90 hover:text-white">
                        Contact Me
                    </a>
                </motion.div>
            </div>

            {/* Floating Icons - Hidden on very small screens to reduce clutter */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute left-[5%] md:left-[10%] top-[20%] text-gray-800 pointer-events-none opacity-30 md:opacity-60"
            >
                <Code size={48} className="w-10 h-10 md:w-16 md:h-16" />
            </motion.div>
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="hidden sm:block absolute right-[5%] md:right-[15%] bottom-[20%] text-gray-800 pointer-events-none opacity-30 md:opacity-60"
            >
                <Database size={48} className="w-10 h-10 md:w-16 md:h-16" />
            </motion.div>
        </section>
    );
};

export default Hero;
