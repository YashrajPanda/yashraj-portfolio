"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const roles = [
    "AI Developer",
    "Machine Learning Engineer",
    "Full Stack Developer"
];

export default function Hero() {
    const [currentRole, setCurrentRole] = useState(0);
    const [isMounted, setIsMounted] = useState(false);
    const [particles, setParticles] = useState<{ id: number, x: number, y: number, opacity: number, yMove: number, duration: number }[]>([]);

    useEffect(() => {
        setIsMounted(true);

        const generatedParticles = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1000),
            opacity: Math.random() * 0.5 + 0.1,
            yMove: Math.random() * -100 - 50,
            duration: Math.random() * 10 + 10
        }));
        setParticles(generatedParticles);

        const interval = setInterval(() => {
            setCurrentRole((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Particles (Subtle) */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                {isMounted && particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className="absolute bg-accent w-1 h-1 rounded-full"
                        initial={{
                            x: p.x,
                            y: p.y,
                            opacity: p.opacity
                        }}
                        animate={{
                            y: [null, p.yMove],
                            opacity: [null, 0]
                        }}
                        transition={{
                            duration: p.duration,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                {/* Animated Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-glow"
                >
                    Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Yashraj Panda</span>
                </motion.h1>

                {/* Typing Animation Role */}
                <div className="h-12 mb-6">
                    <motion.h2
                        key={currentRole}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-2xl md:text-3xl font-semibold text-gray-300"
                    >
                        {roles[currentRole]}
                    </motion.h2>
                </div>

                {/* Short Summary */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-gray-400 max-w-2xl mx-auto text-lg mb-10"
                >
                    Specializing in cutting-edge Artificial Intelligence, Machine Learning, and highly optimized Deep Learning systems. Building scalable architecture that bridges research and real-world impact.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-4 mb-12"
                >
                    <a
                        href="#projects"
                        className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-blue-600 transition-all glow-blue glass-hover"
                    >
                        View Projects
                    </a>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        className="px-8 py-3 rounded-full bg-transparent border border-gray-600 text-white font-medium hover:border-accent hover:text-accent transition-all glass hover:glow-cyan"
                    >
                        Download Resume
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-3 rounded-full bg-white/5 text-white font-medium hover:bg-white/10 transition-all glass glass-hover"
                    >
                        Contact Me
                    </a>
                </motion.div>

                {/* Social Icons */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex justify-center gap-6"
                >
                    <a href="https://github.com/YashrajPanda" target="_blank" rel="noreferrer" className="text-2xl text-gray-400 hover:text-white hover:glow-cyan transition-all">
                        <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/yashraj-panda-11764a302" target="_blank" rel="noreferrer" className="text-2xl text-gray-400 hover:text-white hover:glow-blue transition-all">
                        <FaLinkedin />
                    </a>
                    <a href="mailto:yashrajpanda320@gmail.com" className="text-2xl text-gray-400 hover:text-white hover:text-glow transition-all">
                        <FaEnvelope />
                    </a>
                </motion.div>
            </div>

            {/* Decorative Bottom Gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-0" />
        </section>
    );
}
