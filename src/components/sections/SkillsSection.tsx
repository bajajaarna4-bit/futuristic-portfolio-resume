"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>02 / Technical Matrix</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Stack & Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--fg-muted)]">
            Grouped by engineering domain — hover any node to inspect how I use it in production builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROFILE.skills.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: groupIdx * 0.08 }}
              className="group relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-7 hover:border-cyan-400/40 transition"
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br ${group.accent} opacity-10 blur-2xl group-hover:opacity-25 transition`}
              />

              <div className="flex items-baseline justify-between mb-5">
                <div>
                  <h3 className="font-display text-xl font-bold">{group.category}</h3>
                  <p className="text-xs font-mono text-[var(--fg-muted)] mt-0.5">
                    {group.subtitle}
                  </p>
                </div>
                <span className="text-xs font-mono text-[var(--fg-muted)]">
                  0{groupIdx + 1}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => {
                  const isActive = hoveredSkill === `${group.category}-${item.name}`;
                  return (
                    <motion.div
                      key={item.name}
                      onMouseEnter={() => setHoveredSkill(`${group.category}-${item.name}`)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      whileHover={{ y: -2, scale: 1.02 }}
                      className={`cursor-default rounded-2xl border px-3.5 py-2 transition ${
                        isActive
                          ? "border-cyan-400/70 bg-cyan-500/10"
                          : "border-[var(--border)] bg-white/5"
                      }`}
                    >
                      <div className="text-sm font-semibold">{item.name}</div>
                      <div className="text-[11px] font-mono text-[var(--fg-muted)]">
                        {item.detail}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
