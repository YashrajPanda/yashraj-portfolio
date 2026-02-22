"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import GlassCard from "@/components/ui/GlassCard";
import { useState } from "react";
import { cn } from "@/lib/utils";

const projects = [
    {
        title: "Smart Agriculture with Face Recognition",
        shortDesc: "AI-based farmer authentication and IoT irrigation automation.",
        features: [
            "AI-based farmer authentication",
            "IoT irrigation automation",
            "Crop disease prediction",
            "35% efficiency improvement"
        ],
        techStack: ["Python", "OpenCV", "TensorFlow", "IoT", "Flask"],
        github: "https://github.com/YashrajPanda/Smart-Agriculture",
        color: "from-green-500 to-emerald-400"
    },
    {
        title: "Disaster Management using UAV",
        shortDesc: "Real-time AI surveillance drones for disaster zones.",
        features: [
            "AI-powered disaster detection",
            "Real-time surveillance streaming",
            "GPS + Computer Vision integration",
            "Deep Learning-based obstacle avoidance"
        ],
        techStack: ["Python", "DroneKit", "OpenCV", "TensorFlow", "Edge AI"],
        github: "https://github.com/YashrajPanda/UAV-Disaster-Management",
        color: "from-blue-500 to-cyan-400"
    },
    {
        title: "ArgoOceanic AI Conversational Interface",
        shortDesc: "RAG architecture for querying Oceanographic datasets via natural language.",
        features: [
            "Advanced RAG architecture implementation",
            "Natural language data querying",
            "Interactive oceanographic visual dashboards",
            "Real-time multi-agent processing"
        ],
        techStack: ["Python", "LangChain", "NLP", "Pandas", "Generative AI"],
        github: "https://github.com/YashrajPanda/ArgoOceanic-AI",
        color: "from-purple-500 to-indigo-400"
    }
];

export default function Projects() {
    const [expandedId, setExpandedId] = useState<number | null>(null);

    return (
        <section id="projects" className="py-24 relative z-10">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => {
                        const isExpanded = expandedId === idx;
                        return (
                            <motion.div
                                key={idx}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className={cn(
                                    "relative group cursor-pointer",
                                    isExpanded ? "col-span-1 lg:col-span-3 lg:w-2/3 lg:mx-auto" : "col-span-1"
                                )}
                                onClick={() => setExpandedId(isExpanded ? null : idx)}
                            >
                                {/* Glow Border Effect */}
                                <div className="absolute -inset-[1px] bg-gradient-to-r opacity-30 group-hover:opacity-100 blur-[2px] rounded-2xl transition-all duration-500" style={{ backgroundImage: `var(--tw-gradient-stops)` }} />
                                <div className={cn("absolute -inset-[1px] bg-gradient-to-r opacity-50 rounded-2xl", project.color)} />

                                <GlassCard className="relative h-full bg-[#0a0a0a]/90 hover:bg-[#111]/90 z-10 transition-colors flex flex-col">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>
                                        <p className="text-gray-400 mb-6">{project.shortDesc}</p>

                                        <motion.div
                                            layout
                                            initial={false}
                                            animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                                            className="overflow-hidden"
                                        >
                                            <ul className="space-y-2 mb-6 text-gray-300">
                                                {project.features.map((feature, fIdx) => (
                                                    <li key={fIdx} className="flex items-center gap-2">
                                                        <span className={cn("w-1.5 h-1.5 rounded-full bg-gradient-to-r", project.color)} />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>

                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.techStack.map((tech, tIdx) => (
                                                <span key={tIdx} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                                        <span className="text-sm text-accent hidden lg:block">
                                            {isExpanded ? "Click to collapse" : "Click to expand"}
                                        </span>
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex items-center gap-2 text-white hover:text-accent transition-colors ml-auto"
                                        >
                                            <FaGithub className="text-xl" />
                                            <span className="font-medium">Repository</span>
                                            <FaExternalLinkAlt className="text-xs" />
                                        </a>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
