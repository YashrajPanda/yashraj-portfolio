"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { FaProjectDiagram, FaUsers, FaSearch, FaNetworkWired } from "react-icons/fa";

export default function Leadership() {
    const leadershipRoles = [
        {
            title: "Project Lead for AI R&D",
            desc: "Spearheaded research and development for multiple advanced AI systems.",
            icon: <FaProjectDiagram className="text-3xl text-primary" />
        },
        {
            title: "End-to-End Architecture",
            desc: "Orchestrated complete pipeline design from raw data consumption to scalable cloud deployment.",
            icon: <FaNetworkWired className="text-3xl text-purple-400" />
        },
        {
            title: "Technical Team Collaboration",
            desc: "Guided cross-functional developer teams to deliver optimized intelligent solutions.",
            icon: <FaUsers className="text-3xl text-accent" />
        },
        {
            title: "Research-Driven Mindset",
            desc: "Constantly integrating state-of-the-art papers into practical engineering workloads.",
            icon: <FaSearch className="text-3xl text-yellow-400" />
        }
    ];

    return (
        <section id="leadership" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 -skew-y-3 z-0" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Leadership</span> & Impact
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {leadershipRoles.map((role, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <GlassCard className="h-full text-center group hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors group-hover:scale-110 duration-300">
                                    {role.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-white">{role.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{role.desc}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
