"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Terminal, MapPin, GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/profile";

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let start = 0;
    const duration = 900;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * value);
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
      {display}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          {/* Portrait / Avatar Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm rounded-3xl glass-panel p-4 shadow-2xl">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/20 via-violet-500/20 to-slate-900">
                <Image
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.name} profile avatar`}
                  fill
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-black/55 backdrop-blur-md px-3 py-2 text-xs font-mono text-white border border-white/10">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Open to internships & collabs
                  </span>
                  <span className="text-cyan-300">2024–28</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Stats */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
              <Terminal className="h-3.5 w-3.5" />
              <span>01 / About Me</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Building real systems from{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                first principles
              </span>
              .
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed">
              {PROFILE.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-mono text-[var(--fg-muted)]">
              <span className="inline-flex items-center gap-1.5 rounded-xl glass-panel px-3 py-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-violet-400" />
                K.R. Mangalam University — B.Tech CSE (AI & ML)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl glass-panel px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
            </div>

            {/* Stat Counters */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl glass-panel p-4 sm:p-5 hover:border-cyan-400/40 transition"
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="mt-1 text-xs font-mono text-[var(--fg-muted)]">
                    {stat.label}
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
