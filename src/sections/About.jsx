import React from 'react';
import { motion } from 'framer-motion';
import { Code, Layout, Server, Sparkles } from 'lucide-react';

const stats = [
    { icon: <Code className="text-blue-500" />, label: '0+ Years', title: 'Combined Exp.' },
    { icon: <Layout className="text-purple-500" />, label: '10+', title: 'Features Built' },
    { icon: <Server className="text-green-500" />, label: '20+', title: 'Tested' },
    { icon: <Sparkles className="text-yellow-500" />, label: '100%', title: 'Code Quality' },
];

const About = () => {
    return (
        <section id="about" className="py-24 bg-slate-950/50 backdrop-blur-sm">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        <h2 className="text-4xl font-bold mb-8 text-foreground">
                            Crafting <span className="text-primary">Reliable</span> Software through Development & Rigorous Testing.
                        </h2>
                        <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                            I am a Software Developer and QA Specialist who believes that high-quality code and comprehensive testing go hand-in-hand.
                            My dual expertise allows me to not only build scalable, feature-rich applications but also to ensure they are stable, secure, and user-ready from day one.
                        </p>
                        <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                            With a focus on modern development frameworks and both manual and automated testing practices,
                            I bridge the gap between creation and validation, helping teams deliver exceptional results faster.
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-4 rounded-2xl glass-card text-center"
                                >
                                    <div className="flex justify-center mb-2">{stat.icon}</div>
                                    <div className="text-xl font-bold text-foreground">{stat.label}</div>
                                    <div className="text-sm text-slate-500">{stat.title}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[300px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl animate-float lg:order-last order-first mb-12 lg:mb-0"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 z-10" />
                        <img
                            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1744&q=80"
                            alt="Developer workspace"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default About;
