//src/components/About.jsx
import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

function Counter({ value, suffix = "" }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    // Pre-rendered HTML shows the final value; the browser still animates up from 0.
    const count = useMotionValue(typeof window === "undefined" ? value : 0);
    const rounded = useTransform(count, latest => Math.round(latest));

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, value, { duration: 2, ease: "easeOut" });
            return controls.stop;
        }
    }, [isInView, value, count]);

    return <span ref={ref}><motion.span>{rounded}</motion.span>{suffix}</span>;
}

function About() {
    // const stats = [
    //     { value: "5+", label: "Years Experience" },
    //     { value: "30+", label: "WordPress Websites" },
    //     { value: "5+", label: "Full Stack Products" },
    //     { value: "10+", label: "Web Applications" },
    //     { value: "3", label: "CMS & E-commerce Technologies" },
    //     { value: "100%", label: "Project Commitment" }
    // ];
    const stats = [
        { value: 5, suffix: "+", label: "Years Experience" },
        { value: 30, suffix: "+", label: "WordPress Websites" },
        { value: 5, suffix: "+", label: "Full Stack Projects" },
        { value: 3, suffix: "", label: "E-commerce Platforms" }
    ];

    return (
        <section id="about" className="py-24 px-6 bg-[var(--bg)]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-red-500 tracking-[4px] text-sm font-semibold mb-3">GET TO KNOW ME</p>
                    <h2 className="text-4xl md:text-5xl font-bold">About <span className="text-red-500">Me</span></h2>
                </div>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="border border-[var(--border)] rounded-2xl p-8 bg-[var(--card)]">
                        <div className="w-20 h-20 rounded-2xl bg-red-600/10 border border-red-500/30 flex items-center justify-center mb-6">
                            <span className="text-3xl font-bold text-red-500">SU</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Full Stack Developer</h3>
                        <p className="text-[var(--muted)] leading-8">
                            I'm Shivam Upadhyay, a Full Stack Developer with around 5 years of professional experience building responsive, scalable and user-friendly web applications.
                        </p>
                        <p className="text-[var(--muted)] leading-8 mt-4">
                            I specialize in React.js, JavaScript, Node.js, Express.js, MySQL and MongoDB. I also work with WordPress, WooCommerce and Shopify to build customized websites and e-commerce solutions.
                        </p>
                        <p className="text-[var(--muted)] leading-8 mt-4">
                            Beyond development, I handle VPS and shared hosting, server configuration, domain pointing, DNS management, SSL setup and website deployment.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                        {stats.map((item) => (
                            <div key={item.label} className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-7 text-center hover:border-red-500 transition-all duration-300 hover:-translate-y-2">
                                <p className="text-4xl font-bold text-red-500">
                                    <Counter value={item.value} suffix={item.suffix} />
                                </p>
                                <p className="text-sm text-[var(--muted)] mt-3">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;