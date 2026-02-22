"use client";

import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
    return (
        <section id="education" className="py-24 relative">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Education</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="max-w-3xl mx-auto relative">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-transparent -translate-x-1/2 rounded-full opacity-30" />

                    {/* Timeline Item */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="relative flex flex-col md:flex-row items-center md:justify-between w-full mb-12"
                    >
                        {/* Left Side (Empty on Desktop) */}
                        <div className="hidden md:block w-[45%]" />

                        {/* Center Icon */}
                        <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background border-4 border-accent flex items-center justify-center z-10 glow-cyan">
                            <FaGraduationCap className="text-accent text-xl" />
                        </div>

                        {/* Content Card */}
                        <div className="w-full pl-24 md:pl-0 md:w-[45%]">
                            <div className="glass glass-hover p-6 rounded-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10 group-hover:bg-primary/20 transition-colors" />

                                <span className="inline-block px-3 py-1 mb-4 text-sm font-semibold text-accent bg-accent/10 rounded-full">
                                    2023 – 2027
                                </span>
                                <h3 className="text-2xl font-bold text-white mb-2">Bachelor of Technology</h3>
                                <h4 className="text-lg text-gray-300 mb-4">Computer Science & Engineering</h4>
                                <p className="text-gray-400 font-medium">
                                    University of Engineering and Management, Kolkata
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10 text-gray-300">Artificial Intelligence</span>
                                    <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10 text-gray-300">Machine Learning</span>
                                    <span className="text-xs px-2 py-1 bg-white/5 rounded border border-white/10 text-gray-300">Deep Learning</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Animated Glow on Timeline */}
                    <motion.div
                        className="absolute left-8 md:left-1/2 w-2 h-20 bg-accent rounded-full -translate-x-1/2 z-0 glow-cyan mix-blend-screen"
                        initial={{ top: "0%" }}
                        whileInView={{ top: "100%" }}
                        viewport={{ once: false }}
                        transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                    />
                </div>
            </div>
        </section>
    );
}
