import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-12 bg-transparent border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-xl font-bold text-primary">PORTFOLIO</div>
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} Tharumini Fernando. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        {[
                            { Icon: Github, url: 'https://github.com/tharuminifernando' },
                            { Icon: Linkedin, url: 'https://www.linkedin.com/in/tharuminifernando' }
                        ].map((item, i) => (
                            <a
                                key={i}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-primary transition-colors"
                            >
                                <item.Icon size={20} />
                            </a>
                        ))}
                    </div>
                    <div className="flex gap-8">
                        <a href="#about" className="text-slate-400 hover:text-primary transition-colors text-sm font-medium">About</a>
                        <a href="#projects" className="text-slate-400 hover:text-primary transition-colors text-sm font-medium">Work</a>
                        <a href="#contact" className="text-slate-400 hover:text-primary transition-colors text-sm font-medium">Contact</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
