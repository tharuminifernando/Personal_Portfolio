import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, ExternalLink } from 'lucide-react';

const education = [
    {
        id: 1,
        institution: 'BCI Campus Negombo',
        degree: 'BSc. in Software Engineering (Undergraduate)',
        year: '2023 - 2027',
        description: 'Currently pursuing a specialization in Software Engineering, focusing on building high-quality, scalable software solutions.',
        icon: <GraduationCap className="text-primary" />,
    },
    {
        id: 2,
        institution: 'Aquinas College',
        degree: 'Diploma in English',
        year: '2023 - 2025',
        description: 'Completed a Diploma in English, strengthening professional communication, technical writing, and interpersonal skills essential for corporate and academic environments.',
        icon: <GraduationCap className="text-primary" />,
    },
];

const certifications = [
    {
        id: 1,
        title: 'Python for Beginners',
        issuer: 'University of Moratuwa',
        date: '2026',
        link: 'https://open.uom.lk/lms/mod/customcert/view.php?id=675&downloadown=1',
        icon: <Award className="text-secondary" />,
    },
    {
        id: 2,
        title: 'Introduction to Selenium',
        issuer: 'Simplilearn',
        date: '2026',
        link: 'https://media.licdn.com/dms/document/media/v2/D562DAQFidHXIl_kHEg/profile-treasury-document-pdf-analyzed/B56ZwtOW52HYAg-/0/1770285267797?e=1772668800&v=beta&t=47slxgKi-ex3IkIoPNfzOYWoEH8qT4o_AAXfm144Kk8',
        icon: <Award className="text-secondary" />,
    },
    {
        id: 3,
        title: 'Introduction to Software Testing',
        issuer: 'Simplilearn',
        date: '2026',
        link: 'https://media.licdn.com/dms/document/media/v2/D562DAQFLv05f_YVl5A/profile-treasury-document-pdf-analyzed/B56ZxBM6VpKIAg-/0/1770620433651?e=1772668800&v=beta&t=RorRyouyfhFYifC7dpknelzMXLHZjTRIRZLcLJbOfaw',
        icon: <Award className="text-secondary" />,
    },
    {
        id: 4,
        title: 'Pythoo 101 for Data Science',
        issuer: 'Cognitive Class',
        date: '2025',
        link: 'https://courses.cognitiveclass.ai/certificates/f2e06a363b5b4935b2826b777afb3787',
        icon: <Award className="text-secondary" />,
    },
    {
        id: 5,
        title: 'Agile Scrum Master',
        issuer: 'Simplilearn',
        date: '2026',
        link: 'https://media.licdn.com/dms/document/media/v2/D4D2DAQF_1dniGxOAew/profile-treasury-document-pdf-analyzed/B4DZxvKWnQHcAg-/0/1771391515016?e=1772668800&v=beta&t=cScEUkwLHbca4UeYL2PO_UZBzbxDTnNziqUANwCSh0s',
        icon: <Award className="text-secondary" />,
    },
];

const EducationCertifications = () => {
    return (
        <section id="education" className="py-24 bg-transparent">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl font-bold mb-4 text-foreground">Education & Certifications</h2>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        My academic foundation and professional milestones that define my technical expertise.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Education Side */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold mb-6 flex items-center justify-center lg:justify-start gap-3 text-foreground text-center lg:text-left">
                            <GraduationCap className="text-primary" /> Academic Background
                        </h3>
                        {education.map((edu, index) => (
                            <motion.div
                                key={edu.id}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="p-8 rounded-3xl glass-card border border-slate-100 dark:border-slate-800 relative overflow-hidden group"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h4 className="text-xl font-bold text-foreground mb-1">{edu.degree}</h4>
                                        <p className="text-primary font-semibold">{edu.institution}</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                                        <Calendar size={14} /> {edu.year}
                                    </div>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {edu.description}
                                </p>
                                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-primary/10 transition-colors" />
                            </motion.div>
                        ))}
                    </div>

                    {/* Certifications Side */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold mb-6 flex items-center justify-center lg:justify-start gap-3 text-foreground text-center lg:text-left">
                            <Award className="text-secondary" /> Certifications
                        </h3>
                        <div className="grid gap-6">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={cert.id}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className="p-6 rounded-2xl glass-card border border-slate-100 dark:border-slate-800 flex items-center gap-6 hover:shadow-lg transition-all group"
                                >
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl group-hover:scale-110 transition-transform">
                                        {cert.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-lg font-bold text-foreground mb-1">{cert.title}</h4>
                                        <p className="text-slate-500 text-sm">{cert.issuer} • {cert.date}</p>
                                    </div>
                                    <a
                                        href={cert.link}
                                        className="p-2 text-slate-400 hover:text-secondary transition-colors"
                                        aria-label="View Certificate"
                                    >
                                        <ExternalLink size={18} />
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EducationCertifications;
