// src/sections/Contact.jsx
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEmail } from "../utils/contact";

function getContactDetails(email) {
  return [
    { icon: Mail, label: "Email", value: email || "Send me an email", link: email ? `mailto:${email}` : null },
    { icon: Phone, label: "Phone", value: "+91 6306932533", link: "tel:+916306932533" },
    { icon: MapPin, label: "Location", value: "Noida, India", link: null },
  ];
}

const socials = [
  { icon: FaGithub, label: "GitHub", link: "https://github.com/demon-shiv" },
  { icon: FaLinkedin, label: "LinkedIn", link: "https://www.linkedin.com/in/shivam-upadhyay-9b93b323b" },
];

export default function Contact() {
  const email = useEmail();
  const contactDetails = getContactDetails(email);
  return (
    <section id="contact" className="px-5 py-24 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-red-500">Get In Touch</p>
          <h2 className="text-4xl font-bold md:text-5xl">Let's Work <span className="text-red-500">Together</span></h2>
          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
            Have a project in mind or looking for a Full Stack Developer? Feel free to reach out. I'd be happy to connect and discuss opportunities.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-7 md:p-9">
            <h3 className="text-2xl font-bold">Contact Information</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Reach out through any of the following channels.</p>

            <div className="mt-8 space-y-6">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500 transition-all duration-300 group-hover:bg-red-500 group-hover:text-white">
                      <Icon size={21} />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--muted)]">{item.label}</p>
                      <p className="mt-1 break-all text-sm font-semibold">{item.value}</p>
                    </div>
                  </div>
                );
                return item.link ? (
                  <a key={index} href={item.link} className="group block transition-transform duration-300 hover:translate-x-2">{content}</a>
                ) : <div key={index}>{content}</div>;
              })}
            </div>

            <div className="mt-9 border-t border-[var(--border)] pt-7">
              <p className="mb-4 text-sm font-semibold">Connect with me</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, link }) => (
                  <a key={label} href={link} target="_blank" rel="noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:bg-red-500 hover:text-white">
                    <Icon size={19} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--card)] p-7 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
              <Mail size={27} />
            </div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-red-500">Have an opportunity?</p>
            <h3 className="text-3xl font-bold leading-tight md:text-4xl">Let's build something meaningful together.</h3>
            <p className="mt-5 leading-7 text-[var(--muted)]">
              I'm open to discussing Full Stack Development projects, collaborations and new career opportunities.
            </p>
            <a href={email ? `mailto:${email}?subject=Let's%20Connect` : "#contact"} className="mt-8 inline-flex w-fit items-center gap-3 rounded-lg bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/20">
              Send Me an Email <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}