import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            company: "Cognizant Technology Solutions",
            role: "Java Backend Developer",
            period: "Dec 2021 – Present",
            location: "Kolkata, India",
            projects: [
                {
                    name: "Nike Service",
                    description: "Developed and deployed scalable microservices using Spring Boot and Java 17.",
                    achievements: [
                        "Built and optimized REST APIs improving response quality and reducing latency by ~30%.",
                        "Implemented Docker-based containerization for consistent and scalable deployments.",
                        "Enhanced system capability to handle 300K+ requests/day through performance tuning.",
                        "Integrated AWS services (EC2, S3) for cloud-hosted architecture."
                    ],
                    tech: ["Java 11", "Spring Boot", "Docker", "PostgreSQL", "AWS", "GitLab"]
                },
                {
                    name: "IELTS System (Legacy Modernization)",
                    description: "Modernized a monolithic application into independent microservices improving modularity.",
                    achievements: [
                        "Designed PostgreSQL schemas and optimized complex queries for high-volume data.",
                        "Developed Spring Boot microservices enabling faster deployments and easier maintenance.",
                        "Collaborated in an Agile environment with cross-functional teams.",
                        "Provided L2 production support ensuring application uptime and rapid issue resolution."
                    ],
                    tech: ["Java 8+", "Spring Boot", "PostgreSQL", "ReactJS", "Docker", "AWS"]
                }
            ]
        }
    ];

    return (
        <section id="experience" className="py-24 bg-dark-lighter relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Work Experience</h2>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <div key={index} className="relative pl-8 md:pl-0">
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-800 -translate-x-1/2" />

                            {exp.projects.map((project, pIndex) => (
                                <motion.div
                                    key={pIndex}
                                    initial={{ opacity: 0, x: pIndex % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={`relative mb-12 flex flex-col md:flex-row ${pIndex % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center gap-8`}
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute left-[-2rem] md:left-1/2 w-4 h-4 bg-primary rounded-full md:-translate-x-1/2 mt-1.5 shadow-[0_0_0_4px_rgba(139,92,246,0.2)]" />

                                    <div className="w-full md:w-1/2" />

                                    <div className="w-full md:w-1/2">
                                        <div className="bg-dark border border-gray-800 p-6 rounded-2xl hover:border-secondary/50 transition-colors">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                                <span className="text-xs font-mono text-gray-400 bg-gray-800 px-2 py-1 rounded">{exp.period}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-primary text-sm font-medium mb-4">
                                                <Briefcase size={16} />
                                                {exp.company} - {project.name}
                                            </div>
                                            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                                {project.description}
                                            </p>
                                            <ul className="space-y-2 mb-6">
                                                {project.achievements.map((item, i) => (
                                                    <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                                                        <span className="mt-1.5 w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="flex flex-wrap gap-2">
                                                {project.tech.map((t) => (
                                                    <span key={t} className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded border border-gray-700">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
