"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  X,
} from "lucide-react";
import { PROFILE, ProjectItem } from "@/data/profile";

const FILTERS = ["All", "AI / Agents", "Systems / Linux", "Full-Stack", "Data & Python", "Live Demo"] as const;

function TiltCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8 });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.18s ease-out",
      }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative flex flex-col justify-between rounded-3xl glass-panel p-6 cursor-pointer hover:border-cyan-400/50 transition-colors shadow-xl"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-[11px] font-mono text-cyan-500 dark:text-cyan-300">
            {project.category}
          </span>
          <span className="text-[11px] font-mono text-[var(--fg-muted)]">
            {project.updatedAt}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--fg-muted)] line-clamp-3 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-lg bg-white/5 border border-[var(--border)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--fg-muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-cyan-500 dark:text-cyan-300 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Inspect Architecture <ArrowUpRight className="h-3.5 w-3.5" />
          </span>

          <div
            className="flex items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-[var(--fg-muted)] hover:text-[var(--fg)] transition"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="text-cyan-500 dark:text-cyan-400 hover:brightness-125 transition"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const featured = useMemo(() => {
    const base = PROFILE.projects.filter((p) => p.featured);
    if (activeFilter === "All") return base;
    if (activeFilter === "Live Demo") return base.filter((p) => Boolean(p.liveUrl));
    return base.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const moreWork = useMemo(() => {
    const base = PROFILE.projects.filter((p) => !p.featured);
    if (activeFilter === "All") return base;
    if (activeFilter === "Live Demo") return base.filter((p) => Boolean(p.liveUrl));
    return base.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
              <Layers className="h-3.5 w-3.5" />
              <span>03 / Selected Work</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Featured Systems & Apps
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-mono transition ${
                    active
                      ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-bold shadow-lg"
                      : "glass-panel text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((project) => (
            <TiltCard key={project.id} project={project} onSelect={setSelected} />
          ))}
        </div>

        {/* More Work Compact Grid */}
        {moreWork.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)] mb-5">
              <FolderGit2 className="h-4 w-4 text-violet-400" />
              <span>More Work & University Capstones ({moreWork.length})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {moreWork.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelected(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  className="group rounded-2xl glass-panel p-4 cursor-pointer hover:border-violet-400/50 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-base group-hover:text-cyan-400 transition">
                        {project.title}
                      </h4>
                      <span className="text-[10px] font-mono text-[var(--fg-muted)]">
                        {project.language}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--fg-muted)] line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  <div
                    className="mt-3 pt-2.5 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    >
                      <Github className="h-3.5 w-3.5" /> Repo
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-500 dark:text-cyan-400"
                      >
                        Live <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expandable Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative w-full max-w-2xl rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl border border-white/15"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl glass-panel hover:border-cyan-400/50"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full border border-[var(--border)] px-3 py-1 text-xs font-mono text-cyan-400">
                {selected.category} • {selected.language}
              </span>

              <h3 id="modal-project-title" className="mt-4 font-display text-2xl sm:text-3xl font-bold">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm font-mono text-[var(--fg-muted)]">
                {selected.tagline}
              </p>

              <p className="mt-5 text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
                {selected.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[var(--fg-muted)] mb-2.5">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-xl border border-[var(--border)] bg-white/5 px-3 py-1 text-xs font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl glass-panel px-5 py-2.5 text-sm font-semibold hover:border-cyan-400/50"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-bold text-slate-950"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Live Deployment</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
