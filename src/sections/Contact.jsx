import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate form submission
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus(''), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 bg-transparent backdrop-blur-sm">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-bold mb-6 text-foreground">Get in Touch</h2>
                            <p className="text-lg text-slate-400 mb-10">
                                Have a project in mind or just want to chat? Feel free to reach out.
                                I'm always open to new opportunities and collaborations.
                            </p>

                            <div className="space-y-8 mb-12">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 glass-card rounded-xl text-primary">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-foreground">Email</div>
                                        <div className="text-slate-500"><a href='mailto:tharuminialoka@gmail.com'>tharuminialoka@gmail.com</a></div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-3 glass-card rounded-xl text-secondary">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-foreground">Location</div>
                                        <div className="text-slate-500">Ja-ela, Colombo, Sri Lanka</div>
                                    </div>
                                </div>
                            </div>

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
                                        className="p-4 glass-card rounded-2xl text-slate-400 hover:text-primary transition-all"
                                    >
                                        <item.Icon size={24} />
                                    </a>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-8 md:p-12 rounded-3xl border border-white/5"
                        >
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-400 mb-2">Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-5 py-4 bg-slate-900/50 border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all text-white"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-400 mb-2">Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-5 py-4 bg-slate-900/50 border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all text-white"
                                        placeholder="example@gmail.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-400 mb-2">Message</label>
                                    <textarea
                                        rows="4"
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-5 py-4 bg-slate-900/50 border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all text-white resize-none"
                                        placeholder="Tell me about your project..."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className={`w-full py-4 bg-primary text-slate-950 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95 disabled:opacity-70 ${status === 'success' ? 'bg-green-500' : ''
                                        }`}
                                >
                                    {status === 'sending' ? (
                                        'Sending...'
                                    ) : status === 'success' ? (
                                        'Message Sent!'
                                    ) : (
                                        <>
                                            Send Message <Send size={18} />
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
