import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
    {
        role: "Odoo Developer",
        company: "Tech Solutions Inc.",
        period: "2023 - Present",
        description: "Developing custom Odoo modules, optimizing database performance, and integrating 3rd party APIs."
    },
    {
        role: "Web Developer",
        company: "Freelance",
        period: "2021 - 2023",
        description: "Built responsive websites using React and WordPress for various international clients."
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-20 relative z-10">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-16 text-center text-white"
                >
                    Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Experience</span>
                </motion.h2>

                <div className="max-w-4xl mx-auto relative">
                    {/* Glowing Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-purple-500 to-primary md:-ml-0.5 shadow-[0_0_15px_rgba(0,242,234,0.4)]" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className={`relative flex items-start md:items-center justify-between md:justify-normal mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            <div className="order-1 w-5/12 hidden md:block" />

                            <div className="z-20 flex items-center justify-center order-1 bg-black border-2 border-primary shadow-[0_0_15px_rgba(0,242,234,0.5)] w-10 h-10 md:w-14 md:h-14 rounded-full shrink-0 md:mx-auto transition-transform hover:scale-110 mt-1 md:mt-0">
                                <Briefcase size={20} className="text-primary w-4 h-4 md:w-6 md:h-6" />
                            </div>

                            <div className="order-1 w-full pl-8 md:w-5/12 md:pl-0 md:px-6">
                                <div className="glass-card p-6 rounded-xl text-left border border-white/5 hover:border-white/20 transition-all hover:bg-white/5 relative group">
                                    <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="text-secondary text-xs md:text-sm font-bold tracking-widest uppercase mb-1 block">{exp.period}</span>
                                    <h3 className="text-lg md:text-xl font-bold text-white mb-1">{exp.role}</h3>
                                    <h4 className="text-cyan-200 text-sm mb-4 font-medium">{exp.company}</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
