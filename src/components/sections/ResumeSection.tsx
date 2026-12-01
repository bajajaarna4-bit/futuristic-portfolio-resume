"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileDown, FileText, Printer } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticButton } from "@/components/MagneticButton";

export function ResumeSection({ onDownloadPdf }: { onDownloadPdf: () => void }) {
  const featuredProjects = PROFILE.projects.filter((p) => p.featured).slice(0, 6);

  return (
    <section id="resume" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
              <FileText className="h-3.5 w-3.5" />
              <span>05 / Curriculum Vitae</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Interactive Resume
            </h2>
          </div>

          <div className="no-print flex flex-wrap gap-3">
            <MagneticButton
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg hover:brightness-110 transition"
            >
              <FileDown className="h-4 w-4" />
              <span>Download PDF</span>
            </MagneticButton>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-2xl glass-panel px-5 py-3 text-sm font-semibold hover:border-cyan-400/50 transition"
            >
              <Printer className="h-4 w-4 text-[var(--fg-muted)]" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Resume Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl glass-panel p-6 sm:p-10 shadow-2xl space-y-8"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">{PROFILE.name}</h3>
              <p className="text-sm font-medium text-cyan-500 dark:text-cyan-400 mt-1">
                {PROFILE.role}
              </p>
            </div>
            <div className="text-xs font-mono text-[var(--fg-muted)] space-y-1 sm:text-right">
              <div>{PROFILE.location}</div>
              <div>{PROFILE.email}</div>
              <div>github.com/{PROFILE.handle}</div>
            </div>
          </div>

          {/* Education & Hackathons */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)] mb-4">
              Education & Hackathons
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROFILE.timeline.slice(0, 4).map((item) => (
                <div key={item.id} className="rounded-2xl border border-[var(--border)] bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-cyan-500 dark:text-cyan-300">
                    <span>{item.period}</span>
                    <span className="uppercase">{item.type}</span>
                  </div>
                  <div className="mt-1.5 font-display font-bold text-sm">{item.title}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{item.organization}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Matrix */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)] mb-3">
              Technical Skills
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {PROFILE.skills.map((group) => (
                <div key={group.category} className="rounded-2xl border border-[var(--border)] bg-white/5 p-3.5">
                  <span className="font-semibold">{group.category}: </span>
                  <span className="text-[var(--fg-muted)]">
                    {group.items.map((i) => i.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)] mb-3">
              Selected Projects
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {featuredProjects.map((proj) => (
                <div key={proj.id} className="rounded-2xl border border-[var(--border)] bg-white/5 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm">{proj.title}</span>
                    <span className="text-[11px] font-mono text-cyan-500 dark:text-cyan-300">
                      {proj.language}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--fg-muted)] line-clamp-2">
                    {proj.tagline}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
