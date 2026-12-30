// src/components/Skills.jsx
import { motion } from "framer-motion";
import { Code2, Server, Database, ShoppingCart, Cloud } from "lucide-react";

const skillGroups = [
    {
        title: "Frontend Development",
        icon: Code2,
        skills: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap", "jQuery", "Responsive Design"]
    },
    {
        title: "Backend Development",
        icon: Server,
        skills: ["Node.js", "Express.js", "PHP", "Laravel", "CodeIgniter", "REST APIs", "JWT Authentication", "Middleware", "API Integration"]
    },
    {
        title: "Database",
        icon: Database,
        skills: ["MySQL", "MongoDB", "Database Design", "CRUD Operations", "Relationships"]
    },
    {
        title: "CMS & E-commerce",
        icon: ShoppingCart,
        skills: ["WordPress", "WooCommerce", "Shopify", "Custom Themes", "Plugin Development", "E-commerce"]
    },
    {
        title: "Hosting & Deployment",
        icon: Cloud,
        skills: ["VPS Hosting", "Shared Hosting", "cPanel", "Hostinger", "Domain Configuration", "DNS Management", "A Records", "MX Records", "SSL Setup", "Website Deployment", "Git"]
    }
];

function Skills() {
    return (
        <section id="skills" className="py-24 px-6 bg-[var(--bg)]">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-red-500 tracking-[4px] text-sm font-semibold mb-3">MY EXPERTISE</p>
                    <h2 className="text-4xl md:text-5xl font-bold">Technical <span className="text-red-500">Skills</span></h2>
                    <p className="text-[var(--muted)] mt-4">Technologies and tools I use to build digital solutions.</p>
                </motion.div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillGroups.map((group, index) => {
                        const Icon = group.icon;
                        return (
                            <motion.div
                                key={group.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="group bg-[var(--card)] border border-[var(--border)] rounded-2xl p-7 hover:border-red-500 hover:shadow-[0_10px_40px_rgba(239,68,68,0.12)] transition-all duration-300"
                            >
                                <div className="w-14 h-14 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:bg-red-500 transition-colors duration-300">
                                    <Icon size={28} className="text-red-500 group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-xl font-bold mb-6">{group.title}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {group.skills.map((skill, skillIndex) => (
                                        <motion.span
                                            key={skill}
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 + skillIndex * 0.04 }}
                                            whileHover={{ scale: 1.08, y: -3 }}
                                            className="px-3 py-2 text-sm rounded-lg border border-[var(--border)] text-[var(--muted)] hover:text-red-500 hover:border-red-500 hover:bg-red-500/5 transition-colors duration-200 cursor-default"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Skills;