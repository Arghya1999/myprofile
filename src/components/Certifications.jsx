import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Certifications = () => {
    return (
        <section id="certifications" className="py-24 bg-dark relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="flex items-center gap-3 mb-12 justify-center">
                        <Award className="text-primary w-8 h-8" />
                        <h2 className="text-3xl font-bold">Certifications</h2>
                    </div>

                    <div className="bg-gradient-to-br from-dark-lighter to-dark p-8 rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors relative overflow-hidden group max-w-2xl mx-auto">
                        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Award size={120} />
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold text-white mb-2">AWS Certified Cloud Practitioner</h3>
                            <p className="text-gray-400 mb-6 text-lg">Amazon Web Services (AWS)</p>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="bg-dark p-3 rounded-lg border border-gray-700">
                                    <p className="text-xs text-gray-500 mb-1">Validation ID</p>
                                    <p className="font-mono text-white tracking-wide">E6MZQTYK8FQ1Q9KH</p>
                                </div>
                                <div className="bg-dark p-3 rounded-lg border border-gray-700">
                                    <p className="text-xs text-gray-500 mb-1">Validity</p>
                                    <p className="text-white">2023 – 2026</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
