// src/components/Header.jsx
import { Moon, Sun, Download, Menu } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function Header() {
    const { theme, toggleTheme } = useTheme();
    const navLinks = [
        "Home",
        "About",
        "Skills",
        "Experience",
        "Projects",
        "Contact"
    ];
    return (
        <header className="fixed top-0 left-0 w-full z-50 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="text-xl font-bold tracking-wide">
                    SHIVAM <span className="text-red-500">UPADHYAY</span>
                </a>
                {/* Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-sm font-medium text-[var(--muted)] hover:text-red-500 transition-colors"
                        >
                            {link}
                        </a>
                    ))}
                </nav>
                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border)] hover:border-red-500 transition-all"
                    >
                        {theme === "dark" ? (
                            <Sun size={19} />
                        ) : (
                            <Moon size={19} />
                        )}
                    </button>
                    <a
                        href="/resume.pdf"
                        download
                        className="hidden sm:flex items-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold transition-all"
                    >
                        <Download size={17} />
                        Resume
                    </a>
                    <button className="lg:hidden">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;