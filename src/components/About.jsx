import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 min-h-screen flex items-center relative overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden group"
                >
                    {/* Animated Gradient Border */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-primary opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

                    <h2 className="text-3xl md:text-5xl font-bold mb-10 text-white relative z-10"><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">About</span> Me</h2>
                    <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
                        {/* Placeholder for Profile Image if user wants later */}
                        {/* <div className="w-40 h-40 rounded-full bg-gray-800 shrink-0" /> */}

                        <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light">
                            <p className="border-l-2 border-primary pl-4">
                                Hello! I'm <strong className="text-white font-medium">MD Nasir Uddin</strong>, a passionate Full Stack Developer with specialized expertise in Odoo development.
                                I enjoy building modern, interactive, and high-performance web applications that provide excellent user experiences.
                            </p>
                            <p>
                                With a strong foundation in <span className="text-cyan-300">React</span> and <span className="text-cyan-300">JavaScript</span>, combined with backend proficiency in <span className="text-green-400">Python</span> and <span className="text-blue-400">PostgreSQL</span>,
                                I bridge the gap between complex backend logic and beautiful frontend interfaces.
                            </p>
                            <p>
                                I am constantly learning and exploring new technologies to stay at the forefront of web development.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
