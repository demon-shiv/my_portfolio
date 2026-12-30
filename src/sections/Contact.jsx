// src/sections/Contact.jsx
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEmail } from "../utils/contact";
import ContactForm from "../components/ContactForm";

function getContactDetails(email) {
  return [
    { icon: Mail, label: "Email", value: email || "Send me an email", link: email ? `mailto:${email}` : null },
    { icon: Phone, label: "Phone", value: "+91 6306932533", link: "tel:+916306932533" },
    { icon: MapPin, label: "Location", value: "Noida, Delhi NCR, India", link: null },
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
            Have a project in mind or looking for a Full Stack Developer in Noida, Delhi, Ghaziabad or Gurugram, or for remote work? Feel free to reach out. I'd be happy to connect and discuss opportunities.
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

          <motion.div initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl border border-[var(--border)] bg-[var(--card)] p-7 md:p-9">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-500">Have an opportunity?</p>
            <h3 className="text-2xl font-bold">Send me a message</h3>
            <p className="mt-3 mb-7 text-sm leading-6 text-[var(--muted)]">
              I'm open to Full Stack Development projects, collaborations and new career opportunities.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}