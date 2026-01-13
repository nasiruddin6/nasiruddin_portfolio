import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, Code, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
    const [hidden, setHidden] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        setScrolled(latest > 50);
    });

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [menuOpen]);

    const links = [
        { name: "Home", href: "#hero" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    const socialLinks = [
        { icon: Github, href: "https://github.com", label: "GitHub" },
        { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: Mail, href: "mailto:nasiruddin.psnl@gmail.com", label: "Email" },
    ];

    return (
        <>
            <motion.nav
                variants={{
                    visible: { y: 0 },
                    hidden: { y: "-100%" },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className={`fixed top-0 left-0 right-0 z-50 flex justify-between md:justify-center py-4 px-6 md:px-8 items-center transition-all duration-300 ${scrolled ? 'bg-black/50 backdrop-blur-md border-b border-white/5' : ''}`}
            >
                {/* Mobile Logo/Brand */}
                <a href="#" className="md:hidden flex items-center gap-2 group relative z-50">
                    {/* <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-black font-bold text-sm">
                        MN
                    </div> */}
                    <span className="font-heading font-bold text-lg tracking-tight">Nasir</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex glass rounded-full px-2 py-2 gap-1 items-center border border-white/10 shadow-lg bg-black/40 backdrop-blur-xl">
                    {/* Logo for Desktop inside the pill */}
                    {/* <a href="#" className="mr-6 ml-4 font-heading font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        MNU.
                    </a> */}

                    {links.map(link => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="relative px-5 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors rounded-full group overflow-hidden"
                        >
                            <span className="relative z-10">{link.name}</span>
                            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 rounded-full transition-opacity duration-300" />
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-[50%]" />
                        </a>
                    ))}

                    <div className="w-[1px] h-6 bg-white/10 mx-2" />

                    <a
                        href="#contact"
                        className="ml-1 px-6 py-2 bg-gradient-to-r from-primary to-secondary text-black font-bold text-sm rounded-full hover:shadow-[0_0_20px_rgba(0,242,234,0.4)] transition-all transform hover:scale-105 active:scale-95"
                    >
                        Hire Me
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-white p-2 glass rounded-full relative z-50 hover:bg-white/10 transition-colors"
                >
                    <AnimatePresence mode="wait">
                        {menuOpen ? (
                            <motion.div
                                key="close"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <X size={24} />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="menu"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Menu size={24} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </button>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm z-50 bg-[#0a0a0a] border-l border-white/10 shadow-2xl md:hidden flex flex-col pt-24 px-8 pb-8"
                        >
                            {/* Decorative Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                            <div className="flex flex-col gap-2 mb-10">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Navigation</span>
                                <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent" />
                            </div>

                            <div className="flex flex-col gap-6 relative z-10">
                                {links.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 + index * 0.05 }}
                                        className="text-3xl font-heading font-light text-white hover:text-primary transition-colors flex items-center gap-4 group"
                                    >
                                        <span className="text-sm font-mono text-gray-600 group-hover:text-primary/50 transition-colors">0{index + 1}</span>
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>

                            <div className="mt-auto relative z-10">
                                <div className="flex flex-col gap-2 mb-6">
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Connect</span>
                                    <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent" />
                                </div>
                                <div className="flex gap-4">
                                    {socialLinks.map((social, idx) => (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.4 + idx * 0.05 }}
                                            className="p-3 bg-white/5 rounded-full border border-white/10 text-gray-400 hover:text-white hover:bg-primary/20 hover:border-primary/50 transition-all duration-300"
                                            aria-label={social.label}
                                        >
                                            <social.icon size={20} />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
