// src/components/Header.jsx
import { useState } from "react";
import { Moon, Sun, Download, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

function Header() {
    const { theme, toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = ["Home", "About", "Skills", "Experience", "Projects", "Contact"];

    const handleNavClick = (e, link) => {
        e.preventDefault();
        setMenuOpen(false);
        setTimeout(() => {
            const section = document.getElementById(link.toLowerCase());
            if (section) {
                section.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${link.toLowerCase()}`);
            }
        }, 300);
    };
    
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-5 md:px-6 h-20 flex items-center justify-between">
                <a href="#home" onClick={closeMenu} className="text-lg md:text-xl font-bold tracking-wide whitespace-nowrap">
                    SHIVAM <span className="text-red-500">UPADHYAY</span>
                </a>

                <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
                    {navLinks.map(link => (
                        <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-[var(--muted)] hover:text-red-500 transition-colors">
                            {link}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3 md:gap-4">
                    <button onClick={toggleTheme} aria-label="Toggle theme" className="w-10 h-10 flex shrink-0 items-center justify-center rounded-full border border-[var(--border)] hover:border-red-500 hover:text-red-500 transition-all">
                        {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
                    </button>

                    <a href="/resume.pdf" download className="hidden sm:flex items-center gap-2 px-4 md:px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold transition-all">
                        <Download size={17} /> Resume
                    </a>

                    <button onClick={() => setMenuOpen(prev => !prev)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[var(--border)] hover:border-red-500 hover:text-red-500 transition-all">
                        {menuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="lg:hidden overflow-hidden border-t border-[var(--border)]"
                        style={{ background: "var(--bg)" }}
                    >
                        <div className="px-5 py-4 flex flex-col">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    onClick={(e) => handleNavClick(e, link)}
                                    initial={{ opacity: 0, x: -15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.04 }}
                                    className="py-3 text-sm font-medium border-b border-[var(--border)] last:border-0 text-[var(--muted)] hover:text-red-500 transition-colors"
                                >
                                    {link}
                                </motion.a>
                            ))}
                            <a href="/resume.pdf" download onClick={closeMenu} className="sm:hidden mt-4 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 transition-all">
                                <Download size={17} /> Download Resume
                            </a>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}

export default Header;