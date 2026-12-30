//src/sections/Hero.jsx
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Code2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEmail } from "../utils/contact";

const technologies = ["React.js", "JavaScript", "Node.js", "Express.js", "MySQL"];

function Hero() {
    const email = useEmail();
    return (
        <section id="home" className="min-h-screen flex items-center overflow-hidden px-4 sm:px-6 pt-28 pb-12 sm:pt-32 sm:pb-16">
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                    <p className="text-red-500 tracking-[5px] text-sm font-semibold mb-5">HELLO, I'M SHIVAM</p>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight break-words">
                        SHIVAM <span className="text-red-500">UPADHYAY</span>
                    </h1>
                    <h2 className="text-xl md:text-2xl font-semibold mt-5">Full Stack Developer in Noida, Delhi NCR</h2>
                    <p className="text-[var(--muted)] leading-7 sm:leading-8 mt-5 sm:mt-6 max-w-xl text-sm sm:text-base">
                        Building scalable web applications, HRMS and CRM systems and e-commerce websites with React.js, Next.js, Node.js, MongoDB, PHP and WordPress.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-7">
                        {technologies.map(item => (
                            <span key={item} className="px-4 py-2 rounded-full border border-[var(--border)] text-sm text-[var(--muted)]">{item}</span>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-4 mt-9">
                        <a href="#projects" className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all">
                            Explore My Work <ArrowRight size={18} />
                        </a>
                        <a href="/resume.pdf" download className="flex items-center gap-2 px-6 py-3 border border-[var(--border)] rounded-lg font-semibold hover:border-red-500 transition-all">
                            <Download size={18} /> Download CV
                        </a>
                    </div>
                    <div className="flex gap-5 mt-9 text-[var(--muted)]">
                        <a href="https://github.com/demon-shiv" aria-label="GitHub" className="hover:text-red-500"><FaGithub size={22} /></a>
                        <a href="https://www.linkedin.com/in/shivam-upadhyay-9b93b323b" aria-label="LinkedIn" className="hover:text-red-500"><FaLinkedin size={22} /></a>
                        <a href={email ? `mailto:${email}` : "#contact"} aria-label="Email" className="hover:text-red-500"><Mail size={22} /></a>
                    </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative flex items-center justify-center min-h-[320px] sm:min-h-[420px] my-4 lg:my-0">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="absolute w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border border-red-500/30" />
                    <motion.div animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="absolute w-64 h-64 rounded-full bg-red-600/20 blur-3xl" />
                    <motion.div animate={{ y: [-12, 12, -12] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-3xl border border-red-500/40 bg-[var(--card)] shadow-[0_0_70px_rgba(229,9,20,0.2)] flex flex-col items-center justify-center">
                        <Code2 size={38} className="text-red-500 mb-5" />
                        <p aria-hidden="true" className="text-8xl font-black tracking-tighter">S<span className="text-red-500">U</span></p>
                        <p className="text-xs tracking-[5px] text-[var(--muted)] mt-5">DEVELOPER</p>
                    </motion.div>
                    {["React.js", "Node.js", "MySQL", "JavaScript"].map((tech, i) => (
                        <motion.div key={tech} animate={{ y: [0, -10, 0] }} transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.3 }} className={`absolute z-20 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--card)] shadow-lg text-sm font-semibold ${["top-10 left-0", "top-20 right-0", "bottom-14 left-0", "bottom-8 right-0"][i]}`}>
                            {tech}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
export default Hero;