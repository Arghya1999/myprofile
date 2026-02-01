import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "Expense Tracking System",
            description: "Developed a secure full-stack expense tracking application with JWT authentication. Built RESTful APIs for managing expenses with create, update, delete, and filter features.",
            tech: ["Java 21", "Spring Boot", "React", "PostgreSQL", "Redis", "Docker"],
            link: "https://github.com/Arghya1999",
            year: "2025"
        },
        {
            title: "Hotel Booking System",
            description: "Built hotel booking APIs with secure authentication and booking workflows. Integrated AWS S3 for optimized image storage and faster retrieval.",
            tech: ["React", "Spring Boot", "AWS", "MySQL"],
            link: "https://github.com/Arghya1999",
            year: "2022"
        }
    ];

    return (
        <section id="projects" className="py-24 bg-dark relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
                    <p className="text-gray-400">Some of the things I've built.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-dark-lighter border border-gray-800 rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 group"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-gray-800 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Folder size={24} />
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                        <Github size={20} />
                                    </a>
                                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tech.map((t) => (
                                    <span key={t} className="text-xs font-mono text-secondary">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
