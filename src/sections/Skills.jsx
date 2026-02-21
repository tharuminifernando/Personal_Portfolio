import React from 'react';
import { motion } from 'framer-motion';

const skillsData = {
    'Development': ['JavaScript', 'Python', 'SQL', 'React', 'Angular','Dart', 'HTML', 'CSS', 'PHP','Flutter'],
    'QA Automation': ['Selenium'],
    'Strategy & DevOps': ['Manual Testing', 'Test Case Writing', 'Test Planning', 'Bug Tracking', 'Git'],
};

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-transparent backdrop-blur-sm">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 text-foreground">Technical Expertise</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        A comprehensive overview of the technologies and tools I use to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.entries(skillsData).map(([category, skills], categoryIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: categoryIndex * 0.2 }}
                            className={`p-8 rounded-3xl glass-card border border-slate-100 dark:border-slate-800 ${categoryIndex % 2 === 0 ? 'animate-float' : 'animate-float-delayed'
                                }`}
                        >
                            <h3 className="text-2xl font-bold mb-6 text-primary dark:text-secondary">{category}</h3>
                            <div className="flex flex-wrap justify-center gap-3">
                                {skills.map((skill, index) => (
                                    <motion.span
                                        key={skill}
                                        whileHover={{ scale: 1.1 }}
                                        className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-slate-700"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
