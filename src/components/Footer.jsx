// src/components/Footer.jsx
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t px-5 py-8 md:px-10 lg:px-20" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a href="#home" className="text-xl font-bold tracking-wide">
            SHIVAM <span className="text-red-500">UPADHYAY</span>
          </a>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3">
            {navLinks.map(link => (
              <a key={link.label} href={link.href} className="text-sm transition-colors duration-300 hover:text-red-500" style={{ color: "var(--muted)" }}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="https://github.com/demon-shiv" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-red-500">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/shivam-upadhyay-9b93b323b" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-red-500">
              <FaLinkedin size={20} />
            </a>
            <motion.a href="#home" whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }} aria-label="Back to top" className="ml-3 flex h-10 w-10 items-center justify-center rounded-lg bg-red-600 text-white transition-colors hover:bg-red-700">
              <ArrowUp size={20} />
            </motion.a>
          </div>
        </div>
        <div className="mt-7 border-t pt-6 text-center text-sm" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
          © {new Date().getFullYear()} Shivam Upadhyay. All rights reserved.
        </div>
      </div>
    </footer>
  );
}