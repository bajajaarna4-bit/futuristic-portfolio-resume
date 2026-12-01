"use client";

import jsPDF from "jspdf";
import { PROFILE } from "@/data/profile";

export function generateResumePdf() {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 44;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > doc.internal.pageSize.getHeight() - 44) {
      doc.addPage();
      y = 48;
    }
  };

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(PROFILE.name, margin, y);
  y += 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(70, 80, 95);
  doc.text(`${PROFILE.role}  |  ${PROFILE.location}`, margin, y);
  y += 15;

  doc.setFontSize(9.5);
  doc.text(
    `${PROFILE.email}  •  ${PROFILE.secondaryEmail}  •  github.com/${PROFILE.handle}`,
    margin,
    y
  );
  y += 16;

  doc.setDrawColor(180, 190, 205);
  doc.line(margin, y, pageWidth - margin, y);
  y += 18;

  // Summary
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("SUMMARY", margin, y);
  y += 14;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  for (const para of PROFILE.bio) {
    const lines = doc.splitTextToSize(para, maxWidth);
    ensureSpace(lines.length * 13);
    doc.text(lines, margin, y);
    y += lines.length * 13 + 4;
  }
  y += 6;

  // Education & Hackathons
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("EDUCATION & HACKATHONS", margin, y);
  y += 14;

  for (const item of PROFILE.timeline) {
    ensureSpace(48);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`${item.title} (${item.period})`, margin, y);
    y += 13;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(70, 80, 95);
    doc.text(`${item.organization} — ${item.location}`, margin, y);
    y += 13;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 23, 42);
    const descLines = doc.splitTextToSize(item.description, maxWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 12 + 8;
  }

  // Skills
  ensureSpace(60);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("TECHNICAL SKILLS", margin, y);
  y += 14;

  doc.setFontSize(9.5);
  for (const group of PROFILE.skills) {
    ensureSpace(24);
    const list = group.items.map((i) => i.name).join(", ");
    const line = `${group.category}: ${list}`;
    const wrapped = doc.splitTextToSize(line, maxWidth);
    doc.setFont("helvetica", "normal");
    doc.text(wrapped, margin, y);
    y += wrapped.length * 13 + 3;
  }
  y += 8;

  // Featured Projects
  ensureSpace(60);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("FEATURED PROJECTS", margin, y);
  y += 14;

  for (const proj of PROFILE.projects.filter((p) => p.featured)) {
    ensureSpace(48);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`${proj.title}  [${proj.tech.slice(0, 4).join(", ")}]`, margin, y);
    y += 13;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    const lines = doc.splitTextToSize(proj.description, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * 12 + 6;
  }

  doc.save("Aarna-Bajaj-Resume.pdf");
}
