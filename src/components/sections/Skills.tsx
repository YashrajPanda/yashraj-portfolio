"use client";

import { motion, type Variants } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import {
    SiPython, SiJavascript, SiC, SiNodedotjs,
    SiTensorflow, SiPytorch, SiLangchain,
    SiSupabase, SiGit, SiGithub, SiDocker, SiRaspberrypi
} from "react-icons/si";
import { TbBrain, TbSettings, TbWorldWww, TbDatabase } from "react-icons/tb";

const skillCategories = [
    {
        title: "Programming",
        icon: <TbSettings className="text-xl text-primary" />,
        skills: [
            { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
            { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
            { name: "C", icon: <SiC className="text-[#A8B9CC]" /> },
            { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        ]
    },
    {
        title: "AI / Machine Learning",
        icon: <TbBrain className="text-xl text-purple-400" />,
        skills: [
            { name: "TensorFlow", icon: <SiTensorflow className="text-[#FF6F00]" /> },
            { name: "PyTorch", icon: <SiPytorch className="text-[#EE4C2C]" /> },
            { name: "LangChain", icon: <SiLangchain className="text-white" /> },
            { name: "CNN / NLP / Transformers", icon: <TbBrain className="text-purple-400" /> },
            { name: "RAG Architecture", icon: <TbDatabase className="text-cyan-400" /> },
        ]
    },
    {
        title: "Core Concepts",
        icon: <TbWorldWww className="text-xl text-accent" />,
        skills: [
            { name: "Data Structures & Algorithms", icon: <TbSettings className="text-gray-400" /> },
            { name: "Backend Development", icon: <TbDatabase className="text-gray-400" /> },
            { name: "Web Development", icon: <TbWorldWww className="text-gray-400" /> },
        ]
    },
    {
        title: "Tools & Technologies",
        icon: <TbSettings className="text-xl text-yellow-400" />,
        skills: [
            { name: "Supabase", icon: <SiSupabase className="text-[#3ECF8E]" /> },
            { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
            { name: "GitHub", icon: <SiGithub className="text-white" /> },
            { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
            { name: "Raspberry Pi", icon: <SiRaspberrypi className="text-[#A22846]" /> },
        ]
    }
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100 }
    }
};

export default function Skills() {
    return (
        <section id="skills" className="py-24 relative">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Skills</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                >
                    {skillCategories.map((category, idx) => (
                        <motion.div key={idx} variants={itemVariants}>
                            <GlassCard className="h-full group">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 rounded-lg bg-white/5 group-hover:bg-primary/20 transition-colors duration-300">
                                        {category.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold">{category.title}</h3>
                                </div>

                                <div className="space-y-4">
                                    {category.skills.map((skill, sIdx) => (
                                        <div key={sIdx} className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="text-xl">{skill.icon}</span>
                                                <span className="text-gray-300 font-medium group-hover:text-white transition-colors">{skill.name}</span>
                                            </div>

                                            {/* Optional Interactive Glow Bar */}
                                            <div className="h-1 w-24 bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    className="h-full bg-gradient-to-r from-primary to-accent"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${Math.floor(Math.random() * 20) + 70}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.5 + Math.random() * 0.5 }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Background Decorative glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        </section>
    );
}
