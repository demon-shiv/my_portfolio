import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin, CalendarDays } from "lucide-react";

const experiences = [
    {
        role: "Full Stack Developer (React.js)",
        company: "Code Calibre",
        location: "Noida, India",
        duration: "Nov 2021 – Present",
        current: true,
        points: [
            "Developed and maintained multiple in-house and client products, handling frontend, backend APIs, database design and deployment.",
            "Designed and developed a production HRMS covering biometric and web attendance, shifts, leave management, payroll, salary slips, overtime, loans and asset management.",
            "Implemented role-based access control with department-level permissions, API authorization and data access management.",
            "Built CRM and sales management workflows with lead assignment, sales pipeline tracking, multi-currency invoicing and automated payment status updates.",
            "Developed and maintained 30+ WordPress websites, including custom themes, plugins, WooCommerce and responsive SEO-friendly layouts; also worked with Shopify.",
            "Managed VPS and shared hosting, server configuration, domain pointing, DNS, SSL, database migrations, PM2 processes and production deployments.",
            "Used AI-assisted development for code generation, debugging, refactoring and documentation while managing architecture, implementation and technical decisions.",
            "Mentored junior developers and optimized application performance, code quality and user experience."
        ]
    },
    {
        role: "Frontend Developer (Trainee)",
        company: "Oxford Software Institute",
        location: "Delhi, India",
        duration: "Jan 2020 – Jan 2021",
        current: false,
        points: [
            "Built responsive, cross-browser websites with SEO basics.",
            "Collaborated with the design team on UI/UX using Photoshop and CorelDRAW."
        ]
    }
];

function Experience() {
    return (
        <section id="experience" className="py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
                    <p className="text-red-500 tracking-[5px] text-sm font-semibold mb-3">MY JOURNEY</p>
                    <h2 className="text-4xl md:text-5xl font-bold">Work <span className="text-red-500">Experience</span></h2>
                    <p className="text-[var(--muted)] mt-4">My professional journey and career growth.</p>
                </motion.div>
                <div className="relative">
                    <div className="absolute left-[9px] md:left-1/2 top-0 bottom-0 w-[2px] bg-[var(--border)] md:-translate-x-1/2"></div>
                    <motion.div initial={{ height: 0 }} whileInView={{ height: "100%" }} viewport={{ once: true }} transition={{ duration: 1.5 }} className="absolute left-[9px] md:left-1/2 top-0 w-[2px] bg-red-500 md:-translate-x-1/2 origin-top"></motion.div>
                    {experiences.map((item, index) => (
                        <motion.div key={item.company} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: index * 0.2 }} className={`relative pl-10 md:pl-0 mb-12 last:mb-0 md:w-1/2 ${index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}`}>
                            <div className="absolute left-0 md:left-auto md:right-[-9px] top-7 w-5 h-5 rounded-full bg-red-500 border-4 border-[var(--bg)] shadow-[0_0_15px_rgba(239,68,68,0.7)] z-10" style={index % 2 !== 0 ? { left: "-10px" } : {}}></div>
                            <motion.div whileHover={{ y: -7, scale: 1.01 }} transition={{ duration: 0.25 }} className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 md:p-8 hover:border-red-500 hover:shadow-[0_10px_40px_rgba(239,68,68,0.12)] transition-all duration-300">
                                <div className="flex items-start justify-between gap-3 mb-5">
                                    <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                                        <BriefcaseBusiness size={23} />
                                    </div>
                                    {item.current && <span className="text-xs text-green-500 bg-green-500/10 px-3 py-1.5 rounded-full whitespace-nowrap">Currently Working</span>}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{item.role}</h3>
                                <h4 className="text-red-500 font-semibold mb-4">{item.company}</h4>
                                <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)] mb-6">
                                    <span className="flex items-center gap-2"><CalendarDays size={15} />{item.duration}</span>
                                    <span className="flex items-center gap-2"><MapPin size={15} />{item.location}</span>
                                </div>
                                <ul className="space-y-3">
                                    {item.points.map((point, i) => (
                                        <li key={i} className="flex gap-3 text-sm leading-7 text-[var(--muted)]">
                                            <span className="text-red-500 mt-1">▹</span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;