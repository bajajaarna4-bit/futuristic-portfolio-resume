"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticButton } from "@/components/MagneticButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="no-print relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl glass-panel p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
              <Mail className="h-3.5 w-3.5" />
              <span>06 / Get in Touch</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Let’s build something ambitious.
            </h2>

            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              Open to internships, AI/ML engineering collaborations, hackathons, and full-stack product builds.
            </p>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={copyEmail}
                className="w-full flex items-center justify-between rounded-2xl border border-[var(--border)] bg-white/5 px-4 py-3 text-xs font-mono hover:border-cyan-400/50 transition"
              >
                <span className="truncate">{PROFILE.email}</span>
                <span className="inline-flex items-center gap-1 text-cyan-500 dark:text-cyan-400 shrink-0 ml-2">
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </span>
              </button>

              <div className="text-[11px] font-mono text-[var(--fg-muted)] px-1">
                University: {PROFILE.secondaryEmail}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl glass-panel px-4 py-2.5 text-xs font-mono hover:border-cyan-400/50 transition"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl glass-panel px-4 py-2.5 text-xs font-mono hover:border-cyan-400/50 transition"
              >
                <Linkedin className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </MagneticButton>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-[var(--fg-muted)] mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-[var(--border)] bg-white/5 px-4 py-3 text-sm outline-none focus:border-cyan-400 transition"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono text-[var(--fg-muted)] mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-[var(--border)] bg-white/5 px-4 py-3 text-sm outline-none focus:border-cyan-400 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono text-[var(--fg-muted)] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about the project, role, or hackathon..."
                className="w-full rounded-2xl border border-[var(--border)] bg-white/5 px-4 py-3 text-sm outline-none focus:border-cyan-400 transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg hover:brightness-110 transition"
            >
              <Send className="h-4 w-4" />
              <span>{submitted ? "Mail Client Opened" : "Send Message"}</span>
            </button>
          </form>
        </motion.div>

        <footer className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--fg-muted)] border-t border-[var(--border)] pt-6">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, Framer Motion, GSAP & Lenis.
          </span>
          <span>@{PROFILE.handle} • {PROFILE.location}</span>
        </footer>
      </div>
    </section>
  );
}
