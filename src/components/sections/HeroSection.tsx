"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, FileDown, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { MagneticButton } from "@/components/MagneticButton";

function ParticleMeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width / 2, y: height / 2 };
    const count = Math.min(55, Math.floor((width * height) / 24000));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const nodeColor = isDark ? "rgba(34, 211, 238, 0.55)" : "rgba(8, 145, 178, 0.45)";
      const lineBase = isDark ? "139, 92, 246" : "124, 58, 237";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 140) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pdx = n.x - pointer.x;
        const pdy = n.y - pointer.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 170) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - pdist / 170) * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}

export function HeroSection({ onDownloadResume }: { onDownloadResume: () => void }) {
  const words = PROFILE.name.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-[94vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 pt-24 pb-16 bg-grid-pattern"
    >
      <ParticleMeshCanvas />

      {/* Ambient gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-gradient-to-tr from-cyan-500/20 via-violet-500/20 to-fuchsia-500/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-300 shadow-lg"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{PROFILE.role}</span>
          <span className="opacity-40">•</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            Gurugram, IN
          </span>
        </motion.div>

        {/* Split-text kinetic headline */}
        <h1 className="mt-7 font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[1.02]">
          {words.map((word, idx) => (
            <span key={word} className="inline-block overflow-hidden mr-3 sm:mr-5 align-bottom">
              <motion.span
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.12 + idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${
                  idx === 1
                    ? "bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-xl text-[var(--fg-muted)] leading-relaxed"
        >
          {PROFILE.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/20 hover:brightness-110 transition"
          >
            <span>View Work</span>
            <ArrowDownRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 rounded-2xl glass-panel px-7 py-3.5 text-sm font-semibold hover:border-cyan-400/50 transition"
          >
            <FileDown className="h-4 w-4 text-cyan-400" />
            <span>Download Resume</span>
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-mono text-[var(--fg-muted)]"
        >
          <span>@{PROFILE.handle}</span>
          <span>•</span>
          <span>B.Tech CSE (AI & ML) ’28</span>
          <span>•</span>
          <span>30 Public Repos</span>
        </motion.div>
      </div>
    </section>
  );
}
