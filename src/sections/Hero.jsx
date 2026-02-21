import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Animated Background */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 animate-gradient" />

            {/* Floating Glass Shapes */}
            <div className="absolute top-1/4 left-10 w-32 h-32 glass-card rounded-3xl animate-float blur-sm hidden lg:block" />
            <div className="absolute bottom-1/4 right-20 w-48 h-48 glass-card rounded-[40px] animate-float-delayed blur-sm hidden lg:block" />
            <div className="absolute top-1/3 right-1/4 w-24 h-24 glass-card rounded-full animate-float blur-md hidden lg:block" />

            {/* Mesh Gradients */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-700" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <span className="px-4 py-2 rounded-full bg-primary/10 text-primary dark:text-blue-400 font-medium text-sm mb-6 inline-block">
                            Available for new opportunities
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tight">
                            Hi, I'm <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                Tharumini Fernando
                            </span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-slate-700 dark:text-slate-300">
                            Software Developer & Quality Assurance Engineer
                        </h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="text-lg md:text-xl text-slate-400 max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0"
                        >
                            Bridging the gap between code and quality. I specialize in developing scalable applications while implementing rigorous manual and automated testing to deliver seamless user experiences.
                        </motion.p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <a
                                href="#projects"
                                className="px-8 py-4 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform w-full sm:w-auto text-center"
                            >
                                View My Work
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-4 glass-card text-foreground border border-slate-200 dark:border-slate-700 rounded-xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm w-full sm:w-auto text-center"
                            >
                                Contact Me
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden md:block"
                    >
                        <div className="relative w-full max-w-[450px] aspect-square mx-auto lg:mr-0">
                            {/* Glass Background Shapes */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-[60px] rotate-6 scale-105 blur-2xl" />

                            {/* Photo Container */}
                            <div className="relative w-full h-full glass-card rounded-[60px] overflow-hidden border-2 border-white/50 dark:border-white/10 shadow-2xl animate-float group cursor-pointer">
                                <a
                                    href="https://www.linkedin.com/in/tharuminifernando"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img
                                        src="src/assets/Profile_Photo.png"
                                        alt="Professional QA Specialist"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                </a>

                                {/* Floating Badge */}
                                <div className="absolute bottom-6 left-6 right-6 p-4 glass-card rounded-2xl border border-white/20 backdrop-blur-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                        <p className="text-sm font-bold text-white uppercase tracking-wider">
                                            Clean Code & Certified Quality
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400"
            >
                <ChevronDown size={32} />
            </motion.div>
        </section>
    );
};

export default Hero;
