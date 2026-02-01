import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-24 bg-dark-lighter relative">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">Professional Summary</h2>
                    <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6">
                        I am a <strong className="text-secondary">Java Backend Developer</strong> with over <strong className="text-white">4+ years</strong> of hands-on experience in building high-performance web applications using <strong className="text-primary">Spring Boot</strong> and related Java technologies.
                    </p>
                    <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                        I specialize in designing and optimizing RESTful APIs, enhancing system efficiency, and developing robust server-side logic. My proficient skillset includes <span className="text-white">SQL databases, Docker-based deployments, and AWS cloud services</span>. I am focused on delivering scalable, secure, and maintainable backend solutions that drive business growth.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
