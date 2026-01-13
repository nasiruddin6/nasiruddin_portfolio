import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    // Load saved data from localStorage on mount
    useEffect(() => {
        const savedData = localStorage.getItem('contactFormData');
        if (savedData) {
            try {
                setFormData(JSON.parse(savedData));
            } catch (e) {
                console.error("Failed to parse saved contact form data");
            }
        }
    }, []);

    // Save data to localStorage whenever it changes
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            localStorage.setItem('contactFormData', JSON.stringify(formData));
        }, 500); // 500ms debounce to avoid excessive writes
        return () => clearTimeout(timeoutId);
    }, [formData]);

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic Validation
        if (!formData.name || !formData.email || !formData.message) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
            return;
        }

        setStatus('submitting');

        // Simulate API Call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success Action
        setStatus('success');
        localStorage.removeItem('contactFormData');
        setFormData({ name: '', email: '', message: '' });

        // Reset status after a few seconds
        setTimeout(() => setStatus('idle'), 5000);
    };

    return (
        <section id="contact" className="py-20 md:py-32 min-h-screen flex items-center relative z-10 overflow-hidden">
            <div className="container mx-auto px-6 z-10">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-heading font-bold mb-16 md:mb-24 text-center text-white"
                >
                    Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Touch</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto items-start">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10 md:space-y-12"
                    >
                        <div>
                            <h3 className="text-3xl font-heading font-bold text-white mb-4">Let's Talk About Your Project</h3>
                            <p className="text-gray-400 text-lg leading-relaxed">I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group p-4 rounded-2xl transition-all hover:bg-white/5 border border-transparent hover:border-white/5">
                                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(0,242,234,0.3)] transition-all duration-300 shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Email Me</p>
                                    <a href="mailto:nasiruddin.psnl@gmail.com" className="font-medium text-xl text-white group-hover:text-primary transition-colors">nasiruddin.psnl@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group p-4 rounded-2xl transition-all hover:bg-white/5 border border-transparent hover:border-white/5">
                                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:scale-110 group-hover:border-secondary/50 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all duration-300 shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Call Me</p>
                                    <a href="tel:+8801730865130" className="font-medium text-xl text-white group-hover:text-secondary transition-colors">+8801730865130</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 group p-4 rounded-2xl transition-all hover:bg-white/5 border border-transparent hover:border-white/5">
                                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300 shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Location</p>
                                    <p className="font-medium text-xl text-white group-hover:text-cyan-400 transition-colors">Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden"
                    >
                        {/* Success Overlay */}
                        <AnimatePresence>
                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                                    animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
                                    exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                                    className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 text-center p-8"
                                >
                                    <motion.div
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-6 border border-green-500/50 shadow-[0_0_30px_rgba(74,222,128,0.3)]"
                                    >
                                        <CheckCircle size={40} />
                                    </motion.div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                                    <p className="text-gray-300">Thank you for reaching out. I'll get back to you shortly.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 font-medium ml-1">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder-gray-600 appearance-none"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 font-medium ml-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder-gray-600 appearance-none"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2 font-medium ml-1">Message</label>
                                <div className="relative">
                                    <textarea
                                        rows="4"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all text-white placeholder-gray-600 resize-none appearance-none"
                                        placeholder="Your message..."
                                    />
                                    {/* Auto-save indicator */}
                                    <div className="absolute bottom-4 right-4 text-[10px] uppercase tracking-widest text-gray-600 flex items-center gap-1">
                                        {formData.name || formData.email || formData.message ? (
                                            <>
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500/50 animate-pulse" />
                                                Saved
                                            </>
                                        ) : null}
                                    </div>
                                </div>
                            </div>

                            {status === 'error' && (
                                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                                    <AlertCircle size={16} />
                                    Please fill in all fields.
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="w-full bg-gradient-to-r from-primary to-cyan-500 text-black font-bold py-4 md:py-5 rounded-xl hover:shadow-[0_0_30px_rgba(0,242,234,0.4)] transition-all flex items-center justify-center gap-3 text-lg transform hover:-translate-y-1 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {status === 'submitting' ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Sending...
                                    </span>
                                ) : (
                                    <>Send Message <Send size={20} /></>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
