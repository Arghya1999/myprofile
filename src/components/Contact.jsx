import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Heart } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="bg-dark pt-24 pb-12 relative border-t border-gray-800">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Get In Touch</h2>
                    <p className="text-gray-400 text-lg mb-12">
                        I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <a href="mailto:panarghya2015@gmail.com" className="bg-dark-lighter p-6 rounded-2xl border border-gray-800 hover:border-primary/50 hover:-translate-y-1 transition-all group">
                            <Mail className="mx-auto w-8 h-8 text-secondary mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-white font-medium mb-1">Email Me</h3>
                            <p className="text-gray-400 text-sm">panarghya2015@gmail.com</p>
                        </a>
                        <a href="tel:+919734187531" className="bg-dark-lighter p-6 rounded-2xl border border-gray-800 hover:border-primary/50 hover:-translate-y-1 transition-all group">
                            <Phone className="mx-auto w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-white font-medium mb-1">Call Me</h3>
                            <p className="text-gray-400 text-sm">+91 9734187531</p>
                        </a>
                        <div className="bg-dark-lighter p-6 rounded-2xl border border-gray-800 hover:border-primary/50 transition-all group">
                            <MapPin className="mx-auto w-8 h-8 text-pink-500 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-white font-medium mb-1">Location</h3>
                            <p className="text-gray-400 text-sm">Kolkata, West Bengal, India</p>
                        </div>
                    </div>
                </motion.div>

                <div className="border-t border-gray-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm">
                        © 2026 Arghya Pan. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        Made with <Heart size={14} className="text-red-500 fill-red-500" /> using React & Tailwind
                    </div>
                    <div className="flex gap-6">
                        <a href="https://github.com/Arghya1999" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <Github size={20} />
                        </a>
                        <a href="https://linkedin.com/in/arghya-pan" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
