import { motion } from 'framer-motion';
import { Code, Server, Database, Cloud, Terminal } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            icon: <Code className="w-6 h-6 text-primary" />,
            skills: ["Java 8+", "Java 17", "JavaScript", "SQL"]
        },
        {
            title: "Backend",
            icon: <Server className="w-6 h-6 text-secondary" />,
            skills: ["Spring Boot", "Microservices", "Hibernate", "Spring Security", "REST API"]
        },
        {
            title: "Frontend",
            icon: <Terminal className="w-6 h-6 text-pink-500" />,
            skills: ["React.js", "HTML", "CSS"]
        },
        {
            title: "Databases",
            icon: <Database className="w-6 h-6 text-yellow-500" />,
            skills: ["PostgreSQL", "MySQL"]
        },
        {
            title: "Cloud & DevOps",
            icon: <Cloud className="w-6 h-6 text-blue-500" />,
            skills: ["AWS (EC2, Lambda, S3, RDS)", "Docker", "Git", "CI/CD"]
        }
    ];

    return (
        <section id="skills" className="py-24 bg-dark relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Skills</h2>
                    <p className="text-gray-400"> Technologies I work with to build robust solutions.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-dark-lighter border border-gray-800 p-6 rounded-2xl hover:border-primary/50 transition-colors group"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold">{category.title}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span key={skill} className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-medium rounded-full border border-gray-700">
                                        {skill}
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

export default Skills;
