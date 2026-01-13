import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "E-Commerce Platform",
        description: "A full-featured online store built with React and Odoo backend integration.",
        tech: ["React", "Odoo", "PostgreSQL"],
        link: "#",
        github: "#"
    },
    {
        title: "Portfolio Website",
        description: "Modern dark-themed portfolio with high-performance animations.",
        tech: ["React", "Tailwind CSS", "Framer Motion"],
        link: "#",
        github: "#"
    },
    {
        title: "Odoo ERP Module",
        description: "Custom Odoo module for inventory management and automated reporting.",
        tech: ["Python", "Odoo", "XML"],
        link: "#",
        github: "#"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 md:py-32 min-h-screen relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-heading font-bold mb-16 md:mb-24 text-center text-white"
                >
                    Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Projects</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass-card rounded-3xl overflow-hidden group shadow-lg border border-white/5 hover:border-primary/30 transition-all duration-500 flex flex-col"
                        >
                            <div className="h-48 md:h-60 bg-gradient-to-br from-gray-900 to-black group-hover:from-gray-800 group-hover:to-gray-900 transition-colors flex items-center justify-center relative overflow-hidden shrink-0">
                                {/* Glow effect in image area */}
                                <div className="absolute inset-0 bg-primary/20 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="text-gray-600 font-mono text-xl group-hover:text-white transition-colors relative z-10">&lt;{project.title} /&gt;</span>
                            </div>
                            <div className="p-6 md:p-8 relative flex-1 flex flex-col">
                                <h3 className="text-2xl font-heading font-bold mb-3 text-gray-100 group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-gray-400 mb-6 line-clamp-3 leading-relaxed flex-1 text-sm md:text-base">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map(t => (
                                        <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-cyan-200 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-6 mt-auto">
                                    <a href={project.github} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                                        <Github size={18} /> Code
                                    </a>
                                    <a href={project.link} className="flex items-center gap-2 text-sm text-primary hover:text-cyan-300 transition-colors">
                                        <ExternalLink size={18} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
