// src/sections/Projects.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Code2, Globe, Layers, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "SplitKaro – Bill Splitter for Groups",
    category: "Full Stack",
    description: "A bill splitting app for trips, flats, offices and parties that tracks shared expenses, simplifies debts and lets friends settle up with one-tap UPI links.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Groups & Events with Separate Totals",
      "Multiple Payers per Expense",
      "Equal, Exact, Percentage & Share Splits",
      "Debt Simplification (Fewest Payments)",
      "One-Tap UPI Settle-Up Links",
      "Email & WhatsApp Summaries and Reminders",
      "Recurring Expenses",
      "Reports with Charts, CSV & PDF Export",
      "Quick Split without Sign-Up",
      "Dark Mode & Installable PWA",
    ],
    role: "Full Stack Development",
    liveUrl: "https://bill-splitter-eight-self.vercel.app/",
  },
  {
    title: "NuviFile – File Utility Toolkit",
    category: "Full Stack",
    description: "A modern online file utility platform offering image conversion, compression, resizing and PDF management tools.",
    stack: ["Next.js", "React.js", "JavaScript", "Tailwind CSS", "Sharp", "PDF-lib"],
    features: [
      "Image Format Conversion (JPG, PNG, WEBP, AVIF and more)",
      "Image Compression & Resizing",
      "PDF Merger & Splitter",
      "PDF to JPG Conversion",
      "PDF Compression & Rotation",
      "Multiple File Processing",
      "ZIP Download Support",
      "Responsive Design & SEO Optimization",
    ],
    role: "Full Stack Development",
    liveUrl: "https://nuvifile.vercel.app/",
  },
  {
    title: "HRMS – Human Resource Management System",
    category: "Full Stack",
    description: "A centralized HR management platform for managing employees, attendance, payroll and organizational operations.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    features: ["Employee Management", "Attendance & Biometric Integration", "Leave & Shift Management", "Payroll & Salary Slips", "Role-Based Permissions", "Asset Management"],
    role: "Full Stack Development",
  },
  {
    title: "Employee Screenshot Capture System",
    category: "Full Stack",
    description: "A desktop-based employee monitoring system that automatically captures screenshots at configurable intervals.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    features: ["Automatic Screenshot Capture – Default 1-minute interval", "Configurable Capture Interval", "Team-Based Monitoring", "Manager-Level Access", "Bulk & Individual Screenshot Deletion", "Device Naming & Management", "Remote Active/Inactive Capture Control"],
    role: "Full Stack Development",
  },
  {
    title: "Lead CRM & Sales Management",
    category: "Full Stack",
    description: "A CRM platform designed to manage leads, sales pipelines, communication and invoicing workflows.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    features: ["Lead Management", "Sales Pipeline", "Lead Assignment", "IMAP/SMTP Mail Integration", "Email Tracking", "Multi-Currency Invoicing"],
    role: "Full Stack Development",
  },
  {
    title: "Uptown Spaces – Real Estate Portal",
    category: "Full Stack",
    description: "A real estate platform for managing property listings and helping users discover properties.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    features: ["Property Listings", "Property Search", "Advanced Filters", "Property Upload", "Admin Management"],
    role: "Full Stack Development",
  },
  {
    title: "AVCSL – E-commerce Platform",
    category: "CMS & E-commerce",
    description: "A single-vendor e-commerce platform developed using WordPress with custom-coded payment gateway integrations.",
    stack: ["WordPress", "WooCommerce", "PHP", "JavaScript"],
    features: [
      "WordPress E-commerce Development",
      "Product & Order Management",
      "PayPal Integration",
      "Worldpay Integration",
    ],
    role: "WordPress Development & Custom Payment Gateway Integration",
  },
  {
    title: "SEO CRM",
    category: "Full Stack",
    description: "A CRM platform for organizing SEO activities, assigning tasks and tracking progress.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL"],
    features: ["Category-Based SEO Tasks", "Task Assignment", "Daily Progress Tracking", "Team Management", "Progress Monitoring"],
    role: "Full Stack Development",
  },
  {
    title: "WordPress & WooCommerce Websites",
    category: "CMS & E-commerce",
    description: "Development and maintenance of 30+ client websites using WordPress, custom themes, plugins and WooCommerce.",
    stack: ["WordPress", "WooCommerce", "PHP", "JavaScript"],
    features: ["Custom Theme Development", "Custom Plugin Development", "WooCommerce Customization", "Responsive Layouts", "SEO-Ready Websites"],
    role: "WordPress Development",
  },
  {
    title: "Shopify E-commerce",
    category: "CMS & E-commerce",
    description: "E-commerce website development and customization using Shopify.",
    stack: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    features: ["Store Customization", "Theme Customization", "Product Management", "Responsive Storefront"],
    role: "Shopify Development",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "Full Stack", "CMS & E-commerce"];
  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="px-5 py-24 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-red-500">My Work</p>
          <h2 className="text-4xl font-bold md:text-5xl">Featured <span className="text-red-500">Projects</span></h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
            A selection of applications and websites I've developed, covering full-stack development, business platforms and e-commerce solutions.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map(category => (
            <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${activeCategory === category ? "border-red-500 bg-red-600 text-white shadow-lg shadow-red-500/20" : "border-[var(--border)] hover:border-red-500 hover:text-red-500"}`}>
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article key={project.title} layout initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35, delay: index * 0.04 }} whileHover={{ y: -8 }} onClick={() => setSelectedProject(project)} className="group cursor-pointer rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all duration-300 hover:border-red-500/60 hover:shadow-xl hover:shadow-red-500/5">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-500 transition-all duration-300 group-hover:bg-red-500 group-hover:text-white">
                    {project.category === "Full Stack" ? <Code2 size={23} /> : <Globe size={23} />}
                  </div>
                  <ArrowUpRight className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500" size={22} />
                </div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-red-500">{project.category}</p>
                <h3 className="mb-3 text-xl font-bold">{project.title}</h3>
                <p className="min-h-[72px] text-sm leading-6 text-[var(--muted)]">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map(tech => <span key={tech} className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--muted)]">{tech}</span>)}
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
                  <span className="flex items-center gap-2 text-red-500">View Case Study <ArrowUpRight size={16} /></span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener"
                      onClick={e => e.stopPropagation()}
                      aria-label={`Visit the live ${project.title.split(" – ")[0]} website`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)] transition-colors hover:border-red-500 hover:text-red-500"
                    >
                      Live Site <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <motion.div initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }} transition={{ duration: 0.25 }} onClick={e => e.stopPropagation()} className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 md:p-9">
              <button onClick={() => setSelectedProject(null)} aria-label="Close project details" className="absolute right-5 top-5 rounded-full border border-[var(--border)] p-2 transition-colors hover:border-red-500 hover:text-red-500"><X size={20} /></button>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-500"><Layers size={24} /></div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-500">{selectedProject.category}</p>
              <h3 className="pr-8 text-2xl font-bold md:text-3xl">{selectedProject.title}</h3>
              <p className="mt-4 leading-7 text-[var(--muted)]">{selectedProject.description}</p>
              <h4 className="mb-3 mt-8 font-semibold">Key Features</h4>
              <ul className="grid gap-3 sm:grid-cols-2">
                {selectedProject.features.map(feature => <li key={feature} className="flex items-start gap-2 text-sm text-[var(--muted)]"><span className="mt-1 text-red-500">✦</span>{feature}</li>)}
              </ul>
              <h4 className="mb-3 mt-8 font-semibold">Technology Stack</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map(tech => <span key={tech} className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm">{tech}</span>)}
              </div>
              <div className="mt-8 border-t border-[var(--border)] pt-5">
                <p className="text-sm text-[var(--muted)]">My Role</p>
                <p className="mt-1 font-semibold">{selectedProject.role}</p>
              </div>
              {selectedProject.liveUrl && (
                <div className="mt-7">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}