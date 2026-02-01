import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block px-3 py-1 mb-4 border border-secondary/30 rounded-full bg-secondary/10 text-secondary text-sm font-medium">
                        Java Backend Developer
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        Hi, I'm <br />
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            Arghya Pan
                        </span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
                        Building robust, scalable, and secure server-side applications with Spring Boot &amp; Cloud Technologies.
                        Focused on delivering high-performance solutions.
                    </p>
                    
                    <div className="flex flex-wrap gap-4">
                        <a href="#projects" className="px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-medium transition-all flex items-center gap-2 group">
                            View Work
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="/resume.pdf" download className="px-8 py-3 bg-dark-lighter border border-gray-700 hover:border-gray-500 text-white rounded-full font-medium transition-all flex items-center gap-2">
                            Download CV
                            <Download size={18} />
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-8 text-gray-500 text-sm font-medium">
                        <div>
                            <span className="block text-2xl font-bold text-white">4+</span>
                            Years Exp.
                        </div>
                        <div className="h-8 w-px bg-gray-700" />
                        <div>
                            <span className="block text-2xl font-bold text-white">10+</span>
                            Projects
                        </div>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden md:block"
                >
                    <div className="relative z-10 w-full h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-6 shadow-2xl overflow-hidden group">
                        {/* Abstract Tech Representation */}
                         <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:24px_24px]" />
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/30 rounded-full blur-[64px]" />
                         
                         <pre className="relative rounded-lg bg-black/50 p-4 text-xs text-green-400 font-mono leading-relaxed opacity-80 h-full overflow-hidden">
{`// Professional Summary
class BackendDeveloper {
    String name = "Arghya Pan";
    String[] skills = {
        "Java 17", 
        "Spring Boot", 
        "Microservices", 
        "AWS", 
        "Docker"
    };

    void solveProblem() {
        optimizeSystem(efficiency -> 
            efficiency.increase(30%)
        );
        deployScalable(
            Architecture.MICROSERVICES
        );
    }
}
`}
                         </pre>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary rounded-full opacity-20 blur-xl animate-pulse" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
