import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
    return (
        <section id="education" className="py-24 bg-dark-lighter relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex items-center gap-3 mb-12 justify-center">
                        <GraduationCap className="text-secondary w-8 h-8" />
                        <h2 className="text-3xl font-bold">Education</h2>
                    </div>

                    <div className="space-y-6 max-w-3xl mx-auto">
                        <div className="bg-dark p-8 rounded-2xl border border-gray-800 hover:border-secondary/30 transition-all hover:-translate-y-1">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <h3 className="text-xl font-bold text-white">B.Tech in Computer Science & Engineering</h3>
                                <span className="text-secondary font-mono text-sm bg-secondary/10 px-3 py-1 rounded-full w-fit">2016 – 2020</span>
                            </div>
                            <p className="text-gray-400 mb-3 text-lg">Bengal College of Engineering and Technology</p>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <span className="text-sm text-gray-300">CGPA: 7.63</span>
                            </div>
                        </div>

                        <div className="bg-dark p-8 rounded-2xl border border-gray-800 hover:border-secondary/30 transition-all hover:-translate-y-1">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                <h3 className="text-xl font-bold text-white">Higher Secondary Education</h3>
                                <span className="text-secondary font-mono text-sm bg-secondary/10 px-3 py-1 rounded-full w-fit">2014 – 2016</span>
                            </div>
                            <p className="text-gray-400 mb-3 text-lg">Nirmal Hriday Ashram CC High School</p>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <span className="text-sm text-gray-300">Score: 78.6%</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
