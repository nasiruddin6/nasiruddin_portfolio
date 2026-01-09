import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 min-h-screen flex items-center relative z-10 overflow-hidden">

            <div className="container mx-auto px-4 z-10">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-20 text-center text-white"
                >
                    Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Touch</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <h3 className="text-3xl font-bold text-white">Let's Talk About Your Project</h3>
                        <p className="text-gray-400 text-lg">I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-6 group cursor-pointer">
                                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(0,242,234,0.3)] transition-all duration-300">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Email Me</p>
                                    <p className="font-medium text-xl text-white group-hover:text-primary transition-colors">contact@nasiruddin.dev</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 group cursor-pointer">
                                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:scale-110 group-hover:border-secondary/50 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all duration-300">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Call Me</p>
                                    <p className="font-medium text-xl text-white group-hover:text-secondary transition-colors">+880 1234 567890</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 group cursor-pointer">
                                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Location</p>
                                    <p className="font-medium text-xl text-white group-hover:text-cyan-400 transition-colors">Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-10 rounded-3xl border border-white/10 shadow-2xl relative"
                    >
                        <form className="space-y-6 relative z-10">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 font-medium">Name</label>
                                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder-gray-600" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 font-medium">Email</label>
                                <input type="email" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder-gray-600" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 font-medium">Message</label>
                                <textarea rows="4" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder-gray-600 resize-none" placeholder="Your message..." />
                            </div>
                            <button type="button" className="w-full bg-gradient-to-r from-primary to-cyan-500 text-black font-bold py-5 rounded-xl hover:shadow-[0_0_30px_rgba(0,242,234,0.4)] transition-all flex items-center justify-center gap-3 text-lg transform hover:-translate-y-1">
                                Send Message <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
