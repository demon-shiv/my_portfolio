// src/components/FloatingWhatsApp.jsx
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
    const phone = "916306932533";
    const message = "Hi Shivam, I visited your portfolio and would like to connect with you.";

    return (
        <motion.a
            href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-6 right-5 md:bottom-8 md:right-8 z-[60] w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-green-500/30"
        >
            <FaWhatsapp size={30} />
            <span className="absolute right-16 whitespace-nowrap rounded-lg bg-[var(--card)] border border-[var(--border)] px-3 py-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Chat on WhatsApp
            </span>
        </motion.a>
    );
}