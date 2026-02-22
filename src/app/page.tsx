import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Leadership from "@/components/sections/Leadership";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Leadership />
      <Contact />

      <footer className="text-center py-8 text-gray-500 text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} Yashraj Panda. All rights reserved.</p>
        <p className="mt-1 flex items-center justify-center gap-1">
          Built with <span className="text-accent">Next.js</span> & <span className="text-primary">Framer Motion</span>
        </p>
      </footer>
    </main>
  );
}
