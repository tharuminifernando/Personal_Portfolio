import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Code2, Globe, Rocket } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'Sweet Haven E-Commerce',
        category: ['Development', 'Quality Assurance'],
        image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?q=80&w=1000&auto=format&fit=crop',
        description: 'A full-featured, responsive online Sweet store built using Angular and Bootstrap.',
        idea: 'To create a vibrant and intuitive digital storefront for a local confectionery, enabling online orders and nationwide reach.',
        solution: 'Developed a high-performance Angular application with a mobile-first Bootstrap grid. In addition to frontend development, I led the Quality Assurance phase, performing thorough manual testing and ensuring 90%+ test coverage to deliver a bug-free shopping experience.',
        tags: ['TypeScript', 'HTML', 'CSS', 'Angular', 'Bootstrap'],
        link: '#',
        github: 'https://github.com/tharuminifernando/Angular-Sweet-Haven',
    },
    {
        id: 2,
        title: 'Digital Diary Web App',
        category: 'Development',
        image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop',
        description: 'Secure platform for capturing and organizing daily thoughts and memories.',
        idea: 'To provide a private, digital alternative to traditional paper diaries, allowing users to safely store memories with mood tracking.',
        solution: 'Built with PHP and MySQL, the app features secure user authentication and encrypted data storage. It offers a clean, distraction-free interface for writing and a chronological organization for easy review.',
        tags: ['PHP', 'CSS', 'HTML', 'MySQL'],
        link: '#',
        github: 'https://github.com/tharuminifernando/PHP_Digital_Diary',
    },
    {
        id: 3,
        title: 'Kandy Wear Mobile App',
        category: 'Development',
        image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop',
        description: 'Flutter-based application for traditional and modern sarees.',
        idea: 'To digitize the shopping experience for authentic Sri Lankan sarees, providing a mobile-first platform for a traditional market.',
        solution: 'Using Flutter and Dart, I created a cross-platform app optimized for high-quality image rendering and fast browsing. The app integrates real-time inventory and a secure payment gateway for a trust-worthy shopping experience.',
        tags: ['Flutter', 'Dart', 'Swift', 'C++', 'HTML'],
        link: '#',
        github: 'https://github.com/tharuminifernando/Flutter_Kandy_wear',

    },
    {
        id: 4,
        title: 'ATSmart Web App',
        category: 'Development',
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1000&auto=format&fit=crop',
        description: 'ATSmart is a Resume Analyzer Website designed to help job seekers optimize their resumes for Applicant Tracking Systems (ATS).',
        idea: 'To empower job seekers by providing tools to understand how ATS algorithms read their resumes, bridging the gap between talent and visibility.',
        solution: 'Built a full-stack React application with a Node.js backend. Implemented a keyword extraction algorithm to compare resume content against job descriptions, providing heatmaps and improvement suggestions.',
        tags: ['JavaScript', 'CSS', 'HTML', 'React'],
        link: '#',
        github: 'https://github.com/tharuminifernando/Javascript_ATSmart',
    },
    {
        id: 5,
        title: 'Hela Quiz Web Application',
        category: 'Development',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop',
        description: 'A web-based quiz application for creating, attempting, and evaluating quizzes with instant feedback.',
        idea: 'To provide a comprehensive digital platform for users to evaluate their knowledge across all subjects through interactive quizzes with real-time feedback.',
        solution: 'Developed a feature-rich PHP web application with a MySQL database. Implemented an instant grading system that provides immediate performance analytics, allowing users to track their progress and identify areas for improvement across various educational topics.',
        tags: ['PHP', 'CSS', 'HTML', 'MySQL'],
        link: '#',
        github: 'https://github.com/tharuminifernando/PHP_Hela_Quiz',
    },
    {
        id: 6,
        title: 'Robot Monitoring System',
        category: 'Quality Assurance',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop',
        description: 'Responsive monitoring dashboard for real-time robotic system telemetry.',
        idea: 'Engineered a responsive monitoring dashboard to display real-time robotic system data, ensuring operators have constant visibility into system health.',
        solution: 'I led the quality assurance and frontend optimization for this system. This included designing reusable React components, implementing client-side validation for data integrity, and authoring detailed SRS documentation. I followed structured SDLC practices and performed comprehensive testing to ensure zero-lag telemetry visualization.',
        tags: ['React.js', 'JavaScript', 'HTML5', 'CSS'],
        link: '#',
        github: 'https://github.com/Tharushika64/bluvny_webTeamProject',
    },
    {
        id: 7,
        title: 'Personal Professional Portfolio',
        category: ['Development', 'Quality Assurance'],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
        description: 'A modern, high-performance portfolio website built to showcase a dual-career focus in Software Development and QA.',
        idea: 'To design a unique digital brand that serves as a live demonstration of both technical front-end proficiency and a structured, document-driven approach to software quality.',
        solution: 'Engineered with React 18, Vite, and Framer Motion for high-fidelity animations. Implemented a custom Project Detail Modal system and glassmorphism UI components. The project follows best practices in responsive design and is optimized for both visual appeal and lightning-fast performance.',
        tags: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite', 'Lucide'],
        link: '#',
        github: 'https://github.com/tharuminifernando/Personal_Portfolio',
    },
];

const categories = ['Development', 'Quality Assurance'];

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-card rounded-[40px] border border-white/10 shadow-2xl bg-slate-900/90"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors z-10"
                >
                    <X size={24} className="text-white" />
                </button>

                <div className="grid lg:grid-cols-2 gap-0 overflow-hidden">
                    <div className="h-[300px] lg:h-full relative overflow-hidden group">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-6 left-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider">
                            {Array.isArray(project.category) ? project.category.join(' & ') : project.category}
                        </div>
                    </div>

                    <div className="p-8 md:p-12 flex flex-col justify-center">
                        <div className="mb-8">
                            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                                {project.title}
                            </h3>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-white/5 px-2 py-1 rounded border border-white/5">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Project Idea</h4>
                                    <p className="text-slate-300 text-base leading-relaxed">
                                        {project.idea}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Proposed Solution</h4>
                                    <p className="text-slate-300 text-base leading-relaxed">
                                        {project.solution}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 mt-auto">
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
                            >
                                <Github size={20} />
                                GitHub
                            </a>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-2xl font-bold hover:opacity-90 transition-opacity"
                            >
                                <Globe size={20} />
                                Live Demo
                            </a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Projects = () => {
    const [filter, setFilter] = useState('Development');
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = projects.filter(
        (p) => Array.isArray(p.category) ? p.category.includes(filter) : p.category === filter
    );

    return (
        <section id="projects" className="py-24 bg-transparent backdrop-blur-sm relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold mb-4 text-foreground">Featured Projects</h2>
                        <p className="text-slate-400 max-w-md">
                            A curated selection of my development and QA work. Click on a project to learn more.
                        </p>
                    </motion.div>

                    <div className="flex bg-slate-900/50 p-1 rounded-2xl border border-white/5 overflow-x-auto max-w-full scrollbar-hide">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${filter === cat
                                    ? 'bg-white dark:bg-slate-700 text-primary dark:text-white shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>


                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                onClick={() => setSelectedProject(project)}
                                className="group relative glass-card rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all cursor-pointer"
                            >
                                <div className="aspect-video relative overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Card Hover Buttons */}
                                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-10">
                                        <a
                                            href={project.github}
                                            onClick={(e) => e.stopPropagation()}
                                            className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform shadow-lg"
                                        >
                                            <Github size={20} />
                                        </a>
                                        <a
                                            href={project.link}
                                            onClick={(e) => e.stopPropagation()}
                                            className="p-3 bg-white text-slate-900 rounded-full hover:scale-110 transition-transform shadow-lg"
                                        >
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white text-xs font-bold whitespace-nowrap">
                                            Click for details
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
                                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                                                {project.description}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 bg-slate-900/50 px-3 py-1 rounded-md border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
