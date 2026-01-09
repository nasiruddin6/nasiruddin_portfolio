import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    { name: "React", level: "Advanced", color: "border-blue-500" },
    { name: "Tailwind CSS", level: "Advanced", color: "border-cyan-400" },
    { name: "JavaScript", level: "Advanced", color: "border-yellow-400" },
    { name: "Odoo 18/19", level: "Expert", color: "border-purple-500" },
    { name: "Python", level: "Advanced", color: "border-green-500" },
    { name: "PostgreSQL", level: "Advanced", color: "border-blue-400" },
    { name: "Git", level: "Intermediate", color: "border-orange-500" },
    { name: "Node.js", level: "Intermediate", color: "border-green-600" },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 relative z-10">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-16 text-center text-white"
                >
                    My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Skills</span>
                </motion.h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.05 }}
                            className={`glass p-6 rounded-xl border-l-4 ${skill.color} hover:bg-white/10 transition-all duration-300 group relative overflow-hidden shadow-lg`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors relative z-10">{skill.name}</h3>
                            <p className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors relative z-10">{skill.level}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
