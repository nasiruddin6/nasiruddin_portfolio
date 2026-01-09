import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Layout } from 'lucide-react';
import { cn } from '../lib/utils';

const Hero = () => {
    return (
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Subtle Gradient Glows behind text */}
            <div className="absolute top-[20%] left-[30%] w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] animate-pulse mix-blend-screen" />
            <div className="absolute bottom-[20%] right-[30%] w-[300px] h-[300px] bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-1000 mix-blend-screen" />

            <div className="container mx-auto px-4 z-10 text-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h2 className="text-xl md:text-2xl font-light text-cyan-300 mb-6 tracking-[0.3em] uppercase drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                        Portfolio
                    </h2>
                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        MD Nasir Uddin
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-xl md:text-3xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
                >
                    Full Stack <span className="text-primary font-medium">Developer</span> | <span className="text-purple-400 font-medium">Odoo</span> | React | JavaScript
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="flex justify-center gap-8"
                >
                    <a href="#projects" className="group relative px-10 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]">
                        <span className="relative z-10 flex items-center gap-2">
                            View My Work <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                    <a href="#contact" className="px-10 py-4 border border-white/20 rounded-full text-lg hover:bg-white/5 transition-all hover:border-white/50 backdrop-blur-sm">
                        Contact Me
                    </a>
                </motion.div>
            </div>

            {/* Floating Icons */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[10%] top-[20%] text-gray-800 pointer-events-none"
            >
                <Code size={48} />
            </motion.div>
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute right-[15%] bottom-[20%] text-gray-800 pointer-events-none"
            >
                <Database size={48} />
            </motion.div>
        </section>
    );
};

export default Hero;
