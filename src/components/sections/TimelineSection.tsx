"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Briefcase, GraduationCap, Milestone } from "lucide-react";
import { PROFILE } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".timeline-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getIcon = (type: string) => {
    if (type === "education") return <GraduationCap className="h-4 w-4 text-cyan-400" />;
    if (type === "hackathon") return <Award className="h-4 w-4 text-amber-400" />;
    return <Briefcase className="h-4 w-4 text-violet-400" />;
  };

  return (
    <section id="timeline" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-500 dark:text-cyan-400">
            <Milestone className="h-3.5 w-3.5" />
            <span>04 / Journey & Milestones</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Education & Hackathons
          </h2>
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static track */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-0.5 bg-[var(--border)]"
          />
          {/* Scroll-driven animated progress line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="origin-top absolute left-3 sm:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-400 via-violet-500 to-fuchsia-500"
          />

          <div className="space-y-8">
            {PROFILE.timeline.map((entry) => (
              <div key={entry.id} className="timeline-card relative">
                <div className="absolute -left-[29px] sm:-left-[37px] top-6 flex h-7 w-7 items-center justify-center rounded-full glass-panel border border-cyan-400/50 shadow-lg">
                  {getIcon(entry.type)}
                </div>

                <div className="rounded-3xl glass-panel p-6 hover:border-cyan-400/40 transition">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-cyan-500/10 border border-cyan-400/30 px-3 py-0.5 text-xs font-mono text-cyan-500 dark:text-cyan-300">
                      {entry.period}
                    </span>
                    <span className="text-xs font-mono text-[var(--fg-muted)]">
                      {entry.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold">{entry.title}</h3>
                  <p className="text-sm font-medium text-violet-500 dark:text-violet-300">
                    {entry.organization}
                  </p>
                  <p className="mt-2.5 text-sm text-[var(--fg-muted)] leading-relaxed">
                    {entry.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--border)] bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-[var(--fg-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
