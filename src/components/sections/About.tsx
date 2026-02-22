"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { FaPython, FaBrain, FaCloud, FaLightbulb } from "react-icons/fa";

export default function About() {
    const highlights = [
        { icon: <FaPython className="text-blue-500" />, text: "Python & Node.js Expertise" },
        { icon: <FaBrain className="text-purple-500" />, text: "Machine Learning & Deep Learning" },
        { icon: <FaCloud className="text-cyan-500" />, text: "AI Conversational RAG Architecture" },
        { icon: <FaLightbulb className="text-yellow-500" />, text: "Solution-oriented Mindset" },
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">About</span> Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/3 flex justify-center"
                    >
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass p-2 group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <Image
                                src="/yash.jpg"
                                alt="Yashraj Panda"
                                fill
                                className="object-cover rounded-xl grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </motion.div>

                    {/* powerful summary */}
                    <div className="w-full lg:w-2/3">
                        <GlassCard className="h-full">
                            <h3 className="text-2xl font-bold mb-4 text-glow">Transforming Ideas into Intelligent Systems</h3>
                            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                                I am a passionate AI Researcher and Full Stack Developer specializing in building robust, scalable
                                artificial intelligence solutions. With a deep foundation in <span className="text-accent font-semibold">Computer Science Engineering</span>,
                                my expertise spans across training complex machine learning models, deploying UAV-based disaster surveillance,
                                and architecting intelligent RAG conversational interfaces.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                {highlights.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + idx * 0.1 }}
                                        className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:border-accent/30 transition-all"
                                    >
                                        <div className="text-xl">{item.icon}</div>
                                        <span className="text-gray-200 font-medium">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </section>
    );
}
