// src/components/ContactForm.jsx
import { useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { getEmail } from "../utils/contact";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "mt-2 w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none transition placeholder:text-[var(--muted)] focus:border-red-500 focus:ring-2 focus:ring-red-500/20";

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const openMailApp = () => {
    const subject = encodeURIComponent(form.subject || "Let's Connect");
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${getEmail()}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setSent(true);
        setForm(EMPTY_FORM);
        return;
      }
      if (data.fallback === "mailto") {
        openMailApp();
        return;
      }
      setSubmitError(data.error || "Your message could not be sent. Please try again.");
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center justify-center py-10 text-center">
        <CheckCircle2 size={44} className="text-red-500" />
        <h3 className="mt-4 text-2xl font-bold">Thanks, your message has been sent.</h3>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">I will get back to you as soon as I can.</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 cursor-pointer text-sm font-semibold text-red-500 hover:text-red-600">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-semibold">Name *</label>
          <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} placeholder="Your name" aria-invalid={!!errors.name} className={inputClass} />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-semibold">Email *</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="you@example.com" aria-invalid={!!errors.email} className={inputClass} />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="text-sm font-semibold">Subject</label>
        <input id="contact-subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Project, job opportunity, collaboration..." className={inputClass} />
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-semibold">Message *</label>
        <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell me a little about what you need" aria-invalid={!!errors.message} className={`${inputClass} resize-none`} />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      {submitError && <p role="alert" className="text-sm text-red-500">{submitError}</p>}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={17} />}
        {sending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
