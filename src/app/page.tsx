"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Ruler, Move, ArrowRight, Weight, Zap, StretchHorizontal,
  Waves, Layers, Plug, CircuitBoard, Atom,
  BookOpen, Calculator, Brain, Lightbulb, Clock, ChevronDown,
  ChevronUp, ChevronRight, RotateCcw, CheckCircle2,
  AlertTriangle, GraduationCap, Search, Sparkles, Target,
  Copy, Check, Flame, Timer,
  ListChecks, Trophy, Printer, Shield, Video,
  FileText, GripVertical, XCircle, AlertOctagon,
  ExternalLink, PlayCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import {
  topics,
  examTips,
  importantConstants,
  siPrefixes,
  emSpectrum,
  visibleLightSpectrum,
  measurementInstruments,
  mnemonics,
  derivedUnits,
  graphInterpretations,
  type Topic,
  type Formula,
  type Definition,
} from "@/lib/physics-data";

// ─── Extended types for new data (graceful fallback) ───
interface ExamTrap {
  trap: string;
  solution: string;
}

interface ExamTrapCategory {
  category: string;
  traps: ExamTrap[];
}

interface MarkingSchemePoint {
  point: string;
  marks?: number;
}

interface MarkingSchemeAnalysis {
  category: string;
  description: string;
  points: string[];
  importance?: "high" | "medium" | "low";
}

interface VideoTutorial {
  title: string;
  url: string;
  channel: string;
  description?: string;
  duration?: string;
}

// ─── Local fallback data for new sections ───
const examTrapsByCategory: ExamTrapCategory[] = [
  {
    category: "Significant Figures & Units",
    traps: [
      { trap: "Giving answers to too many or too few significant figures", solution: "Match your SF to the data in the question. If data is given to 3 SF, give your answer to 3 SF (or sometimes 4 SF)" },
      { trap: "Forgetting to convert units before substituting into formulas", solution: "Always write units next to every value. Convert cm→m, g→kg, km/h→m/s before using formulas" },
      { trap: "Mixing up unit prefixes (e.g., m = milli vs M = mega)", solution: "Remember: T G M k h da d c m μ n p. Capital = large, lowercase = small" },
      { trap: "Writing answer without units", solution: "Every numerical answer MUST have units. The only exception is ratios, angles (degrees/radians), and pure numbers" },
    ],
  },
  {
    category: "Definitions & Key Terms",
    traps: [
      { trap: "Writing a vague description instead of a precise definition", solution: "Learn exact syllabus definitions word-for-word. Key terms like 'rate of change', 'per unit', 'resultant' carry marks" },
      { trap: "Confusing scalar and vector quantities", solution: "Remember: vectors have BOTH magnitude AND direction. Force, velocity, displacement are vectors. Energy, speed, distance are scalars" },
      { trap: "Mixing up systematic and random errors", solution: "Systematic = same error every time (zero error, calibration). Random = different error each time (reading, reaction time)" },
    ],
  },
  {
    category: "Forces & Motion",
    traps: [
      { trap: "Forgetting Newton's Third Law pairs act on DIFFERENT objects", solution: "The reaction to weight does NOT act upwards on the object — it acts on the Earth. Weight and normal force are NOT a 3rd law pair" },
      { trap: "Confusing mass and weight in calculations", solution: "Mass (kg) is constant. Weight (N) = mg. On the Moon, weight changes but mass stays the same" },
      { trap: "Not defining a positive direction in vector problems", solution: "Always write 'taking right as positive' or 'taking upward as positive'. Apply signs consistently" },
      { trap: "Using F = ma when mass is NOT constant (e.g., rocket)", solution: "Use F = dp/dt for changing mass. F = ma only when mass is constant" },
    ],
  },
  {
    category: "Energy & Work",
    traps: [
      { trap: "Forgetting that work done can be negative", solution: "If force opposes motion (friction), work done by that force is negative. W = Fd cos θ where θ > 90° gives negative work" },
      { trap: "Assuming all collisions are elastic", solution: "Unless stated 'perfectly elastic', assume energy may be lost. Always check: does total KE before = total KE after?" },
      { trap: "Using GPE = mgh without checking h is the VERTICAL height", solution: "h must be the vertical height difference, not the distance along a slope" },
    ],
  },
  {
    category: "Waves & Interference",
    traps: [
      { trap: "Confusing intensity and amplitude relationship", solution: "Intensity ∝ amplitude². Doubling amplitude gives 4× intensity" },
      { trap: "Forgetting that stationary waves do NOT transfer energy", solution: "Standing waves store energy in nodes/antinodes. Energy oscillates but net transfer = 0" },
      { trap: "Using wrong formula for two-source vs grating interference", solution: "Two slits: w = λD/s (fringe spacing). Grating: d sin θ = nλ (maxima positions). These are DIFFERENT formulas" },
    ],
  },
  {
    category: "Electricity",
    traps: [
      { trap: "Confusing EMF and potential difference (p.d.)", solution: "EMF is the total energy per coulomb from the source (includes internal resistance). p.d. = energy per coulomb across a component" },
      { trap: "Using V = IR without considering internal resistance", solution: "Terminal p.d. = EMF − Ir. The voltmeter reading is V, not EMF (unless I = 0)" },
      { trap: "Getting series/parallel resistance rules wrong", solution: "Series: R_total = R₁ + R₂ + ... Parallel: 1/R_total = 1/R₁ + 1/R₂ + ..." },
    ],
  },
  {
    category: "Quantum & Nuclear",
    traps: [
      { trap: "Confusing photon energy and electron energy levels", solution: "Photon energy E = hf = hc/λ. An electron transitions between DISCRETE energy levels, absorbing/emitting a photon" },
      { trap: "Using the wrong formula for photoelectric effect", solution: "hf = φ + KE_max. If hf < φ, no photoelectrons are emitted regardless of intensity. KE depends on frequency, not intensity" },
      { trap: "Forgetting that activity A = λN, not A = λ/N", solution: "Activity = decay constant × number of nuclei remaining. More nuclei = higher activity" },
    ],
  },
];

const markingSchemeAnalysis: MarkingSchemeAnalysis[] = [
  {
    category: "Paper 1: Multiple Choice (40 marks, 1 hour)",
    description: "40 MCQs covering all AS topics. Each worth 1 mark. Average time per question: 1.5 minutes.",
    importance: "high",
    points: [
      "Read the FULL question and ALL options before answering",
      "Eliminate obviously wrong answers first (usually 2 can be dismissed quickly)",
      "Check units: if options differ only in units, you likely made a unit conversion error in your calc",
      "For definition questions, look for the option with precise physics terminology (per unit, rate of change)",
      "Graph questions often test 'what does the gradient/area represent' — know these for every graph type",
      "If unsure, NEVER leave blank — there is no negative marking",
      "Watch for 'NOT' questions — you need the FALSE statement",
      "Common trick: answer that's true but doesn't answer the question asked",
      "Numerical MCQs: work backwards from the options if the direct calculation is complex",
      "SI prefixes: always check if answer needs to be in standard form",
    ],
  },
  {
    category: "Paper 2: Structured Questions (60 marks, 2 hours)",
    description: "Section A (variable marks) and Section B (20 marks). Show all working for method marks.",
    importance: "high",
    points: [
      "Show EVERY step of working: formula → substitution → calculation. Method marks are awarded even with wrong final answer",
      "State formula in words or symbols BEFORE substituting values",
      "Include units at every substitution step, not just the final answer",
      "For 'show that' questions: you MUST show the working leading to the given answer, not just state it",
      "Definition questions require precise wording from the syllabus — partial answers get partial marks",
      "Graph questions: label axes with quantity AND unit, use at least half the graph paper, sharp pencil for points",
      "For line of best fit: equal points above and below, large triangle for gradient calculation",
      "Error analysis: always comment on the LARGEST source of uncertainty first",
      "Sketch graphs: label key features (intercepts, maxima, asymptotes) even if shape is approximate",
      "Time management: ~1.5 min per mark. Don't spend 15 min on a 3-mark question",
    ],
  },
  {
    category: "Definitions: How Marks Are Awarded",
    description: "Definitions typically carry 1-2 marks. Examiners look for specific key terms.",
    importance: "high",
    points: [
      "Use the exact syllabus definition where possible",
      "Key phrases that earn marks: 'per unit time', 'rate of change of', 'per unit mass', 'product of'",
      "1-mark definitions: a single precise statement",
      "2-mark definitions: need two distinct physics ideas (e.g., define + condition)",
      "For 'define scalar/vector': always include 'has/does not have direction'",
      "Do NOT use examples as definitions (e.g., 'weight is like when you stand on a scale')",
      "Common definitions to memorize: pressure, density, stress, strain, Young's modulus, momentum, impulse, work done, power, e.m.f., potential difference",
    ],
  },
  {
    category: "Calculation Questions: Mark Allocation",
    description: "Understanding how calculation marks are split helps you maximize scores.",
    importance: "medium",
    points: [
      "Typically: 1 mark for correct formula + 1 mark for substitution + 1 mark for final answer with units",
      "3-mark calculations: formula (1) + substitution with correct values (1) + answer with correct SF and units (1)",
      "4-mark calculations: often includes an intermediate step or algebraic rearrangement",
      "If you make an arithmetic error but show correct method, you typically lose only 1 mark",
      "Always quote final answer to same or one more SF than the least precise data given",
      "If question gives data to 2 SF, give answer to 2 or 3 SF (never 4 or more)",
      "For powers of 10: use standard form (not e.g., 50000 → write 5.0 × 10⁴)",
    ],
  },
  {
    category: "Practical & Graph Skills",
    description: "Papers often include questions about experimental techniques and data analysis.",
    importance: "medium",
    points: [
      "Know how to measure with: ruler, vernier caliper (±0.05mm), micrometer (±0.005mm), stopwatch",
      "Repeated readings: take at least 3 and calculate a mean to improve precision",
      "Identifying uncertainty: look for the measurement with largest fractional uncertainty",
      "Improvements must be SPECIFIC: 'use a more sensitive balance' not 'be more careful'",
      "Control variables: state WHAT must be constant and WHY it affects the results",
      "For timing experiments: measure over a longer distance/time to reduce % uncertainty",
      "When describing an experiment: include apparatus, method, measurements to take, and how to analyse data",
    ],
  },
  {
    category: "Quality of Response (Q) Marks",
    description: "Some questions have a 'Q' mark for the quality of written communication.",
    importance: "medium",
    points: [
      "Q marks reward clear, logical, structured answers",
      "Use paragraphs with clear physics arguments",
      "Link ideas together: cause → effect → consequence",
      "Use correct scientific terminology throughout",
      "Avoid vague language: 'it goes up' → 'the velocity increases in the positive direction'",
      "Address ALL parts of the question — a Q-mark question typically has multiple components",
    ],
  },
];

const videoTutorialsByTopic: Record<string, VideoTutorial[]> = {
  "general": [
    { title: "Complete AS Physics in 3 Hours", url: "https://www.youtube.com/watch?v=7XzQylTK6xo", channel: "Exam Crash Course", description: "A complete, exam-focused crash course summarizing all major AS Level units with visual overviews of Kinematics, Waves, and Electricity alongside exam-style question practice." },
    { title: "Specimen Paper 1 MCQ Walkthrough", url: "https://youtube.com", channel: "Exam Strategy", description: "Step-by-step methods to approach tricky multiple-choice questions, eliminate false options, and calculate units quickly." },
    { title: "AS Level Physics 9702 Paper 22 Solved Walkthrough", url: "https://youtube.com", channel: "Exam Strategy", description: "Step-by-step working of a complete Paper 2 variant — showing exactly how to write calculations, state laws, and structure explanations to satisfy examiner marking schemes." },
    { title: "October/November Variant Long-Question Review", url: "https://youtube.com", channel: "Exam Strategy", description: "Comprehensive review of an Autumn exam paper variant — breaking down long written questions on superposition, interference, and electric fields using diagram color-coding." },
  ],
  "physical-quantities": [
    { title: "Unit 1 — Physical Quantities and Units", url: "https://youtube.com", channel: "Pla Academy", description: "In-depth foundational video on SI base units and estimation — checking equation homogeneity using base units, calculating scalar/vector components, and visual vector resolution triangles." },
  ],
  "kinematics": [
    { title: "Unit 2 — Kinematics Core Concepts", url: "https://youtube.com", channel: "Pla Academy", description: "Highly graphical lesson explaining how objects move in a straight line — interpreting gradients and areas under displacement-time and velocity-time graphs." },
    { title: "Kinematics Lesson 4 — Projectile Motion", url: "https://www.youtube.com/watch?v=PM6wtbGHIa0", channel: "Pla Academy", description: "Specialized concept lesson breaking down 2D parabolic motion under gravity — separating horizontal motion (constant velocity) from vertical motion (constant acceleration) with clear vector diagrams." },
  ],
  "dynamics": [
    { title: "Unit 3 — Dynamics & Newton's Laws", url: "https://youtube.com", channel: "Pla Academy", description: "Comprehensive look at mass, weight, momentum, and forces — applying Newton's three laws of motion and visually mapping momentum conservation during elastic and inelastic collisions." },
  ],
  "forces": [
    { title: "Unit 4 — Forces, Density, and Pressure", url: "https://youtube.com", channel: "Pla Academy", description: "Covers turning effects, centre of gravity, and fluid dynamics — visualizing the principle of moments, upthrust derivation, and resolving coplanar force triangles in equilibrium." },
    { title: "Focus Session — Forces, Density & Pressure Revision", url: "https://youtube.com", channel: "Physics with Talha", description: "Long-form masterclass breaking down structural problems on fluid dynamics — solving complex past-paper problems involving torque, couples, upthrust, and pressure variation." },
  ],
  "work-energy": [
    { title: "Unit 5 — Work, Energy, and Power", url: "https://youtube.com", channel: "Pla Academy", description: "Breaks down mechanical energy transfer and system efficiencies — graphical analysis of work done by variable force, deriving kinetic energy and gravitational potential energy." },
    { title: "Focus Session — Work, Energy, Power & Solid Deformation", url: "https://youtube.com", channel: "Physics with Talha", description: "Comprehensive compilation on energy conservation and material mechanics — solving multi-part questions where kinetic energy transfers into elastic potential energy within strained wires." },
  ],
  "deformation": [
    { title: "Unit 6 — Deformation of Solids", url: "https://youtube.com", channel: "Pla Academy", description: "Visual deep-dive into mechanical properties of materials under load — Hooke's Law, stress, strain, Young's Modulus calculations, and shading elastic vs. plastic regions on force-extension graphs." },
  ],
  "waves": [
    { title: "Unit 7 — Waves & Progressive Wave Properties", url: "https://youtube.com", channel: "Pla Academy", description: "Introduction to transverse, longitudinal, and electromagnetic waves — visually defining amplitude, period, frequency, phase difference, and cathode-ray oscilloscope representation." },
    { title: "Two Graphs of Particle Displacement in Waves", url: "https://youtube.com", channel: "ETphysics", description: "Highly rated short visual guide targeting a common point of confusion — the visual and mathematical distinction between a displacement-distance graph and a displacement-time graph." },
    { title: "Labelling Wave Graphs with Past Paper Practice", url: "https://youtube.com", channel: "ETphysics", description: "Practical walk-through of wave parameters in Paper 1 and Paper 2 questions — identifying nodes, antinodes, wavelengths, and calculating wave speed from given test diagrams." },
  ],
  "superposition": [
    { title: "Kinetic Energy Oscillation Graphs", url: "https://youtube.com", channel: "ETphysics", description: "High-level conceptual graphical visualization for energy transitions — plotting and analyzing how kinetic energy changes over time and displacement during wave propagation." },
  ],
  "dc-circuits": [
    { title: "Potential Dividers & Sensors", url: "https://www.youtube.com/watch?v=u8msiYSCk1c", channel: "Circuit Specialist", description: "Focuses on current electricity circuits, a notoriously challenging topic — circuit diagrams explaining how LDRs and Thermistors control output voltage in sensing circuits." },
  ],
  "particle-physics": [
    { title: "Particle Physics — Plum Pudding to Quarks", url: "https://www.youtube.com/watch?v=VpX4QAtZd5E", channel: "Pla Academy", description: "Covers the structure of the atom and the standard model of matter — visually mapping the alpha-particle scattering experiment, identifying Quarks, Leptons, Hadrons, and evaluating Beta decay equations." },
    { title: "Quantum Physics Lesson 1 — Photoelectric Effect", url: "https://www.youtube.com/watch?v=7WMuD1Q2ask", channel: "Quantum Physics", description: "Transition lesson from classical mechanics to quantum phenomena — interactive diagrams of photon packets, work function equations, threshold frequency, and the gold-leaf electroscope experiment." },
  ],
};

// ─── Icon mapping ───
const iconMap: Record<string, React.ElementType> = {
  Ruler, Move, ArrowRight, Weight, Zap, StretchHorizontal,
  Waves, Layers, Plug, CircuitBoard, Atom,
};

// ─── Topic color mapping ───
const colorClasses: Record<string, { bg: string; text: string; border: string; light: string }> = {
  emerald: { bg: "bg-emerald-100 dark:bg-emerald-950/50", text: "text-emerald-700 dark:text-emerald-300", border: "border-emerald-200 dark:border-emerald-800", light: "bg-emerald-50 dark:bg-emerald-950/30" },
  amber: { bg: "bg-amber-100 dark:bg-amber-950/50", text: "text-amber-700 dark:text-amber-300", border: "border-amber-200 dark:border-amber-800", light: "bg-amber-50 dark:bg-amber-950/30" },
  rose: { bg: "bg-rose-100 dark:bg-rose-950/50", text: "text-rose-700 dark:text-rose-300", border: "border-rose-200 dark:border-rose-800", light: "bg-rose-50 dark:bg-rose-950/30" },
  violet: { bg: "bg-violet-100 dark:bg-violet-950/50", text: "text-violet-700 dark:text-violet-300", border: "border-violet-200 dark:border-violet-800", light: "bg-violet-50 dark:bg-violet-950/30" },
  orange: { bg: "bg-orange-100 dark:bg-orange-950/50", text: "text-orange-700 dark:text-orange-300", border: "border-orange-200 dark:border-orange-800", light: "bg-orange-50 dark:bg-orange-950/30" },
  teal: { bg: "bg-teal-100 dark:bg-teal-950/50", text: "text-teal-700 dark:text-teal-300", border: "border-teal-200 dark:border-teal-800", light: "bg-teal-50 dark:bg-teal-950/30" },
  cyan: { bg: "bg-cyan-100 dark:bg-cyan-950/50", text: "text-cyan-700 dark:text-cyan-300", border: "border-cyan-200 dark:border-cyan-800", light: "bg-cyan-50 dark:bg-cyan-950/30" },
  fuchsia: { bg: "bg-fuchsia-100 dark:bg-fuchsia-950/50", text: "text-fuchsia-700 dark:text-fuchsia-300", border: "border-fuchsia-200 dark:border-fuchsia-800", light: "bg-fuchsia-50 dark:bg-fuchsia-950/30" },
};

const getColorStyle = (color: string) => colorClasses[color] || colorClasses.emerald;

// ─── Print Styles (embedded in new window) ───
const PRINT_CSS = `
  @page { size: A4; margin: 15mm 12mm 20mm 12mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, Helvetica, sans-serif; font-size: 11pt; line-height: 1.5; color: #000; background: #fff; padding: 0; }
  .ph { font-size: 9pt; color: #888; text-align: center; padding-bottom: 6px; border-bottom: 1px solid #ccc; margin-bottom: 14px; }
  .sh { font-size: 15pt; font-weight: bold; border-bottom: 2px solid #333; padding-bottom: 4px; margin-top: 16px; margin-bottom: 8px; break-after: avoid; color: #111; }
  .sh:first-of-type { margin-top: 0; }
  .ssh { font-size: 12pt; font-weight: bold; border-bottom: 1px solid #aaa; padding-bottom: 2px; margin-top: 10px; margin-bottom: 6px; break-after: avoid; color: #333; }
  .card { break-inside: avoid; page-break-inside: avoid; margin-bottom: 6px; border: 1px solid #ddd; padding: 6px 8px; border-radius: 3px; }
  .formula { border: 1px solid #444; padding: 5px 8px; margin: 3px 0; background: #f6f6f6; break-inside: avoid; font-family: "Courier New", monospace; font-size: 10pt; border-radius: 2px; }
  .badge { display: inline-block; padding: 0 5px; border: 1px solid #999; border-radius: 3px; font-size: 8pt; color: #555; background: #eee; margin-left: 4px; }
  .trap { border-left: 3px solid #c00; padding-left: 8px; margin: 5px 0; break-inside: avoid; }
  .trap-solution { color: #065f06; }
  .tip { border-left: 3px solid #c90; padding-left: 8px; margin: 5px 0; break-inside: avoid; }
  .pb { break-after: page; page-break-after: always; }
  p, li { font-size: 10pt; }
  ul, ol { padding-left: 18px; }
  li { margin-bottom: 2px; }
  strong { font-weight: 700; }
`;

// ─── Print Content Builder ───
function buildPrintHtml(
  mode: "topic" | "standalone",
  selectedTopics: Set<string>,
  selectedSections: Set<string>
): string {
  let body = "";

  if (mode === "topic") {
    // ── BY TOPIC: Each selected topic as a "chapter" with its sections ──
    const selTopics = topics.filter((t) => selectedTopics.has(t.id));

    selTopics.forEach((topic, tIdx) => {
      if (tIdx > 0) body += '<div class="pb"></div>';
      body += `<div class="sh">${topic.number}. ${topic.title}</div>`;

      if (selectedSections.has("notes") && topic.subtopics.length > 0) {
        body += '<div class="ssh">Notes</div>';
        topic.subtopics.forEach((sub) => {
          body += `<div class="card"><strong>${sub.title}</strong>`;
          sub.content.forEach((p) => { body += `<p style="margin:2px 0">${p}</p>`; });
          if (sub.keyPoints?.length) {
            body += '<p style="margin-top:4px"><strong>Key Points:</strong></p><ul>';
            sub.keyPoints.forEach((kp) => { body += `<li>${kp}</li>`; });
            body += '</ul>';
          }
          body += '</div>';
        });
      }

      if (selectedSections.has("formulas") && topic.formulas.length > 0) {
        body += '<div class="ssh">Formulas</div>';
        topic.formulas.forEach((f) => {
          body += `<div class="formula"><strong>${f.name}:</strong> ${f.formula}`;
          if (f.units) body += ` <span class="badge">${f.units}</span>`;
          if (f.theory) body += `<br><span style="font-family:Arial;font-size:9pt;color:#444">${f.theory}</span>`;
          body += '</div>';
        });
      }

      if (selectedSections.has("definitions") && topic.definitions.length > 0) {
        body += '<div class="ssh">Definitions</div>';
        topic.definitions.forEach((d) => {
          body += `<div class="card"><strong>${d.term}:</strong> ${d.definition}</div>`;
        });
      }

      if (selectedSections.has("exam-tips") && topic.examTips?.length) {
        body += '<div class="ssh">Exam Tips</div>';
        topic.examTips.forEach((tip) => { body += `<div class="tip">⚠ ${tip}</div>`; });
      }
    });
  } else {
    // ── STANDALONE: Print all of each selected section across all topics ──
    if (selectedSections.has("formulas")) {
      body += '<div class="sh">All Formulas</div>';
      topics.forEach((topic) => {
        if (topic.formulas.length === 0) return;
        body += `<div class="ssh">§${topic.number} ${topic.title}</div>`;
        topic.formulas.forEach((f) => {
          body += `<div class="formula"><strong>${f.name}:</strong> ${f.formula}`;
          if (f.units) body += ` <span class="badge">${f.units}</span>`;
          body += '</div>';
        });
      });
    }

    if (selectedSections.has("definitions")) {
      if (body.length > 0) body += '<div class="pb"></div>';
      body += '<div class="sh">All Definitions</div>';
      topics.forEach((topic) => {
        if (topic.definitions.length === 0) return;
        body += `<div class="ssh">§${topic.number} ${topic.title}</div>`;
        topic.definitions.forEach((d) => {
          body += `<div class="card"><strong>${d.term}:</strong> ${d.definition}</div>`;
        });
      });
    }

    if (selectedSections.has("notes")) {
      if (body.length > 0) body += '<div class="pb"></div>';
      body += '<div class="sh">All Notes</div>';
      topics.forEach((topic, tIdx) => {
        if (topic.subtopics.length === 0) return;
        if (tIdx > 0) body += '<div class="pb"></div>';
        body += `<div class="sh">§${topic.number} ${topic.title}</div>`;
        topic.subtopics.forEach((sub) => {
          body += `<div class="card"><strong>${sub.title}</strong>`;
          sub.content.forEach((p) => { body += `<p style="margin:2px 0">${p}</p>`; });
          if (sub.keyPoints?.length) {
            body += '<p style="margin-top:4px"><strong>Key Points:</strong></p><ul>';
            sub.keyPoints.forEach((kp) => { body += `<li>${kp}</li>`; });
            body += '</ul>';
          }
          body += '</div>';
        });
      });
    }
  }

  // ── Global sections (available in both modes) ──
  if (selectedSections.has("exam-traps")) {
    if (body.length > 0) body += '<div class="pb"></div>';
    body += '<div class="sh" style="color:#c00">Exam Traps to Avoid</div>';
    examTrapsByCategory.forEach((cat) => {
      body += `<div class="ssh">${cat.category}</div>`;
      cat.traps.forEach((t) => {
        body += `<div class="trap"><strong>Trap:</strong> ${t.trap}<br><strong class="trap-solution">Solution:</strong> ${t.solution}</div>`;
      });
    });
  }

  if (selectedSections.has("marking-scheme")) {
    if (body.length > 0) body += '<div class="pb"></div>';
    body += '<div class="sh">Marking Scheme Analysis</div>';
    markingSchemeAnalysis.forEach((ms) => {
      body += `<div class="card"><strong>${ms.category}</strong><br><em style="font-size:9pt;color:#666">${ms.description}</em><ol style="margin-top:4px">`;
      ms.points.forEach((p) => { body += `<li>${p}</li>`; });
      body += '</ol></div>';
    });
  }

  if (selectedSections.has("exam-tips-global")) {
    // Collect all exam tips across topics
    const allTips = topics.flatMap((t) =>
      (t.examTips || []).map((tip) => ({ tip, topicTitle: t.title, topicNum: t.number }))
    );
    if (allTips.length > 0) {
      if (body.length > 0) body += '<div class="pb"></div>';
      body += '<div class="sh">All Exam Tips</div>';
      topics.forEach((topic) => {
        if (!topic.examTips?.length) return;
        body += `<div class="ssh">§${topic.number} ${topic.title}</div>`;
        topic.examTips.forEach((tip) => { body += `<div class="tip">⚠ ${tip}</div>`; });
      });
    }
  }

  return body;
}

// Opens a hidden iframe and triggers print (avoids popup blockers)
function openPrintWindow(contentHtml: string) {
  const fullHtml = `<!DOCTYPE html><html><head><title>AS Physics 9702 — Print</title><style>${PRINT_CSS}</style></head><body><div class="ph">AS Level Physics 9702 — Revision Notes — Cambridge International</div>${contentHtml}</body></html>`;

  // Method 1: Blob URL in new window (most reliable for printing)
  try {
    const blob = new Blob([fullHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const printWin = window.open(url, "_blank");
    if (printWin) {
      printWin.addEventListener("afterprint", () => {
        URL.revokeObjectURL(url);
        printWin.close();
      });
      // Give the browser time to render content before printing
      setTimeout(() => { printWin.print(); }, 800);
      return;
    }
  } catch (e) {
    // Fallback to iframe method
  }

  // Method 2: Hidden iframe fallback
  const iframe = document.createElement("iframe");
  iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (doc) {
    doc.open();
    doc.write(fullHtml);
    doc.close();
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => document.body.removeChild(iframe), 2000);
    }, 800);
  }
}

// ─── Print System ───
function PrintDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mode, setMode] = useState<"topic" | "standalone">("topic");
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(
    new Set(topics.map((t) => t.id))
  );

  // Topic-mode sections
  const [topicSections, setTopicSections] = useState<Set<string>>(
    new Set(["formulas", "definitions"])
  );
  // Standalone sections
  const [standaloneSections, setStandaloneSections] = useState<Set<string>>(
    new Set(["formulas", "definitions"])
  );
  // Global sections (both modes)
  const [globalSections, setGlobalSections] = useState<Set<string>>(
    new Set(["exam-traps", "marking-scheme"])
  );

  const toggleTopic = (id: string) => {
    const next = new Set(selectedTopics);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelectedTopics(next);
  };
  const toggle = (set: Set<string>, id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  };

  const selectAllTopics = () => setSelectedTopics(new Set(topics.map((t) => t.id)));
  const deselectAllTopics = () => setSelectedTopics(new Set());

  const topicSectionOptions = [
    { id: "notes", label: "Notes", icon: BookOpen },
    { id: "formulas", label: "Formulas", icon: Calculator },
    { id: "definitions", label: "Definitions", icon: Brain },
    { id: "exam-tips", label: "Exam Tips", icon: Lightbulb },
  ];

  const standaloneSectionOptions = [
    { id: "formulas", label: "All Formulas", icon: Calculator },
    { id: "definitions", label: "All Definitions", icon: Brain },
    { id: "notes", label: "All Notes", icon: BookOpen },
  ];

  const globalSectionOptions = [
    { id: "exam-traps", label: "Exam Traps", icon: AlertOctagon },
    { id: "marking-scheme", label: "Marking Scheme", icon: FileText },
  ];

  const activeSections = mode === "topic" ? topicSections : standaloneSections;

  const handlePrint = useCallback(() => {
    const allSections = new Set([...activeSections, ...globalSections]);
    const body = buildPrintHtml(mode, selectedTopics, allSections);
    if (!body.trim()) return;
    onClose();
    setTimeout(() => openPrintWindow(body), 100);
  }, [mode, selectedTopics, activeSections, globalSections, onClose]);

  const canPrint =
    (mode === "standalone" || selectedTopics.size > 0) &&
    (activeSections.size > 0 || globalSections.size > 0);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto no-print">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Printer className="h-5 w-5" />
            Print Revision Notes
          </DialogTitle>
          <DialogDescription>Choose what to print — optimized for A4 paper</DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          {/* Mode Toggle */}
          <div className="flex gap-2">
            <Button
              variant={mode === "topic" ? "default" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setMode("topic")}
            >
              <BookOpen className="h-3.5 w-3.5 mr-1.5" />
              By Topic (Book)
            </Button>
            <Button
              variant={mode === "standalone" ? "default" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setMode("standalone")}
            >
              <ListChecks className="h-3.5 w-3.5 mr-1.5" />
              Standalone Sections
            </Button>
          </div>

          <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-3">
            {mode === "topic"
              ? "Select topics to print like a book — each topic becomes a chapter with its own sections (notes, formulas, definitions, exam tips)."
              : "Print entire sections independently — e.g. print ALL formulas across all topics at once, without topic-by-topic structure."}
          </div>

          {/* Topics (only in topic mode) */}
          {mode === "topic" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">Topics (Chapters)</h4>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={selectAllTopics}>All</Button>
                  <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={deselectAllTopics}>None</Button>
                </div>
              </div>
              <div className="max-h-44 overflow-y-auto rounded-md border p-2 space-y-1 custom-scrollbar">
                {topics.map((t) => (
                  <label key={t.id} className="flex items-center gap-2 p-1 rounded hover:bg-muted/50 cursor-pointer">
                    <Checkbox checked={selectedTopics.has(t.id)} onCheckedChange={() => toggleTopic(t.id)} />
                    <span className="text-sm flex-1 truncate">{t.number}. {t.title}</span>
                    <Badge variant="outline" className="text-[10px] shrink-0">{t.formulas.length}F {t.definitions.length}D</Badge>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Sections */}
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">
              {mode === "topic" ? "Sections per Topic" : "Sections to Print"}
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {(mode === "topic" ? topicSectionOptions : standaloneSectionOptions).map((s) => (
                <label key={s.id} className="flex items-center gap-2 p-2 rounded-md border cursor-pointer hover:bg-muted/50">
                  <Checkbox
                    checked={activeSections.has(s.id)}
                    onCheckedChange={() => {
                      if (mode === "topic") setTopicSections(toggle(topicSections, s.id));
                      else setStandaloneSections(toggle(standaloneSections, s.id));
                    }}
                  />
                  <s.icon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-sm">{s.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Global Sections (always shown) */}
          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Additional Sections</h4>
            <div className="grid grid-cols-2 gap-2">
              {globalSectionOptions.map((s) => (
                <label key={s.id} className="flex items-center gap-2 p-2 rounded-md border cursor-pointer hover:bg-muted/50">
                  <Checkbox
                    checked={globalSections.has(s.id)}
                    onCheckedChange={() => setGlobalSections(toggle(globalSections, s.id))}
                  />
                  <s.icon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-sm">{s.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-2 sm:gap-0">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handlePrint} disabled={!canPrint}>
            <Printer className="h-4 w-4 mr-2" />
            {mode === "topic"
              ? `Print ${selectedTopics.size} topic${selectedTopics.size !== 1 ? "s" : ""}`
              : `Print ${activeSections.size} section${activeSections.size !== 1 ? "s" : ""}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Countdown Timer ───
function ExamCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const examDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    d.setHours(9, 0, 0, 0);
    return d;
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = examDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examDate]);

  return (
    <div className="flex gap-3 sm:gap-4 justify-center">
      {[
        { value: timeLeft.days, label: "Days" },
        { value: timeLeft.hours, label: "Hours" },
        { value: timeLeft.minutes, label: "Mins" },
        { value: timeLeft.seconds, label: "Secs" },
      ].map((item) => (
        <div key={item.label} className="text-center">
          <div className="bg-card border-2 border-primary/20 rounded-xl px-3 py-2 sm:px-5 sm:py-3 min-w-[60px] sm:min-w-[80px] shadow-lg">
            <div className="text-2xl sm:text-3xl font-bold text-primary tabular-nums">
              {String(item.value).padStart(2, "0")}
            </div>
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── Topic Card (Dashboard) ───
function TopicCard({ topic, onClick }: { topic: Topic; onClick: () => void }) {
  const Icon = iconMap[topic.icon] || BookOpen;
  const tc = getColorStyle(topic.color);
  const trapCount = topic.examTips?.length || 0;

  return (
    <Card className="cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all duration-200 group" onClick={onClick}>
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className={`rounded-lg p-2 sm:p-3 ${tc.bg} ${tc.text} shrink-0`}>
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="secondary" className="text-xs shrink-0">{topic.number}</Badge>
              <span className="text-[10px] sm:text-xs text-muted-foreground">§{topic.number}</span>
            </div>
            <h3 className="font-semibold text-sm sm:text-base truncate">{topic.title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              {topic.formulas.length} formulas · {topic.definitions.length} definitions · {topic.subtopics.length} sections
            </p>
          </div>
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground group-hover:text-primary transition-colors mt-1 shrink-0" />
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Dashboard Section ───
function DashboardSection({ onNavigateToTopic }: { onNavigateToTopic: (topicId: string) => void }) {
  const totalFormulas = topics.reduce((sum, t) => sum + t.formulas.length, 0);
  const totalDefinitions = topics.reduce((sum, t) => sum + t.definitions.length, 0);
  const totalTraps = examTrapsByCategory.reduce((sum, c) => sum + c.traps.length, 0);

  const stats = [
    { label: "Topics", value: topics.length, icon: BookOpen, color: "text-primary" },
    { label: "Formulas", value: totalFormulas, icon: Calculator, color: "text-rose-600 dark:text-rose-400" },
    { label: "Definitions", value: totalDefinitions, icon: Brain, color: "text-violet-600 dark:text-violet-400" },
    { label: "Exam Traps", value: totalTraps, icon: AlertOctagon, color: "text-orange-600 dark:text-orange-400" },
  ];

  const quickAccess = [
    { label: "Flashcards", icon: Brain, tab: "definitions", desc: "80+ definitions" },
    { label: "Formula Sheet", icon: Calculator, tab: "formulas", desc: "60+ formulas" },
    { label: "Exam Traps", icon: Shield, tab: "exam-traps", desc: "Common pitfalls" },
    { label: "Marking Scheme", icon: FileText, tab: "marking-scheme", desc: "P1 & P2 analysis" },
    { label: "Video Tutorials", icon: Video, tab: "videos", desc: "Topic by topic" },
    { label: "Reference Data", icon: Sparkles, tab: "reference", desc: "Constants & tables" },
  ];

  return (
    <div className="space-y-6">
      {/* Countdown */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background overflow-hidden relative">
        <CardContent className="p-6 sm:p-8 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="h-5 w-5 text-primary pulse-gentle" />
            <h2 className="text-lg sm:text-xl font-bold">Exam Countdown</h2>
          </div>
          <p className="text-muted-foreground text-sm mb-6">Time remaining until your AS Physics 9702 exam</p>
          <ExamCountdown />
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            <Badge variant="outline" className="gap-1">
              <Flame className="h-3 w-3 text-orange-500" />
              Urgent: 3 days left!
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Target className="h-3 w-3 text-primary" />
              Focus on weak topics first
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="text-center">
              <CardContent className="p-4">
                <Icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Access */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2">
          <GripVertical className="h-5 w-5 text-primary" />
          Quick Access
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {quickAccess.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.tab} className="cursor-pointer hover:shadow-md hover:border-primary/30 transition-all" onClick={() => onNavigateToTopic(item.tab)}>
                <CardContent className="p-4 text-center">
                  <Icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <h3 className="font-semibold text-sm">{item.label}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Study Plan */}
      <Card className="border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h3 className="font-bold text-amber-800 dark:text-amber-300">3-Day Revision Strategy</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { day: "Day 1", title: "Master Fundamentals", desc: "Review ALL formulas & definitions. Focus on Topics 1-6. Do past paper MCQs." },
              { day: "Day 2", title: "Advanced Topics", desc: "Cover Topics 7-11. Practice graph skills. Work through structured questions." },
              { day: "Day 3", title: "Full Practice", desc: "Complete 2+ full past papers timed. Review mark schemes. Sleep well!" },
            ].map((d) => (
              <div key={d.day} className="space-y-1">
                <Badge variant="secondary" className="bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200">{d.day}</Badge>
                <h4 className="font-semibold text-sm">{d.title}</h4>
                <p className="text-xs text-muted-foreground">{d.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* All Topics */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          All AS Topics
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} onClick={() => onNavigateToTopic(topic.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Notes Section ───
function TopicsSection({ initialTopicId }: { initialTopicId?: string }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedTopic, setExpandedTopic] = useState<string | null>(initialTopicId || null);

  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return topics;
    const q = searchQuery.toLowerCase();
    return topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtopics.some((s) => s.title.toLowerCase().includes(q) || s.content.some((c) => c.toLowerCase().includes(q)))
    );
  }, [searchQuery]);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search topics, subtopics, concepts..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>

      {filteredTopics.length === 0 && (
        <Card><CardContent className="p-8 text-center text-muted-foreground">No topics found for &quot;{searchQuery}&quot;</CardContent></Card>
      )}

      <div className="space-y-3">
        {filteredTopics.map((topic) => {
          const Icon = iconMap[topic.icon] || BookOpen;
          const tc = getColorStyle(topic.color);
          const isExpanded = expandedTopic === topic.id;

          return (
            <Card key={topic.id} className={`transition-all duration-200 ${isExpanded ? "shadow-lg border-primary/30" : ""}`}>
              <CardContent className="p-0">
                <button
                  className="w-full p-4 sm:p-5 flex items-center gap-3 sm:gap-4 text-left hover:bg-muted/50 transition-colors rounded-lg"
                  onClick={() => setExpandedTopic(isExpanded ? null : topic.id)}
                >
                  <div className={`rounded-lg p-2 sm:p-3 ${tc.bg} ${tc.text} shrink-0`}>
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <Badge variant="secondary" className="text-xs shrink-0">§{topic.number}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {topic.formulas.length} formulas · {topic.definitions.length} definitions
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base">{topic.title}</h3>
                  </div>
                  {isExpanded ? <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" /> : <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />}
                </button>

                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-4 border-t">
                    <Accordion type="multiple" className="pt-3">
                      {topic.subtopics.map((sub, idx) => (
                        <AccordionItem key={idx} value={`${topic.id}-${idx}`}>
                          <AccordionTrigger className="text-sm sm:text-base font-medium">{sub.title}</AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-3 pl-1">
                              {sub.content.map((paragraph, pIdx) => (
                                <p key={pIdx} className="text-sm leading-relaxed text-muted-foreground">{paragraph}</p>
                              ))}
                              {sub.keyPoints && (
                                <div className="mt-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                                  <h4 className="text-xs font-bold text-primary mb-2 uppercase tracking-wider">Key Points</h4>
                                  <ul className="space-y-1.5">
                                    {sub.keyPoints.map((point, kIdx) => (
                                      <li key={kIdx} className="text-sm flex items-start gap-2">
                                        <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                                        <span>{point}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>

                    <div className="p-3 bg-muted/50 rounded-lg">
                      <h4 className="text-xs font-bold uppercase tracking-wider mb-2 text-muted-foreground">Key Formulas in This Topic</h4>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {topic.formulas.slice(0, 4).map((f, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-sm">
                            <span className="font-mono text-primary font-semibold shrink-0">{f.formula}</span>
                            <span className="text-muted-foreground truncate">— {f.name}</span>
                          </div>
                        ))}
                        {topic.formulas.length > 4 && (
                          <span className="text-xs text-muted-foreground">+{topic.formulas.length - 4} more formulas (see Formula Sheet tab)</span>
                        )}
                      </div>
                    </div>

                    {topic.examTips && topic.examTips.length > 0 && (
                      <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800/50">
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-2 text-amber-700 dark:text-amber-400 flex items-center gap-1">
                          <AlertTriangle className="h-3 w-3" /> Exam Tips
                        </h4>
                        <ul className="space-y-1">
                          {topic.examTips.map((tip, tIdx) => (
                            <li key={tIdx} className="text-sm text-amber-800 dark:text-amber-300 flex items-start gap-2">
                              <span className="shrink-0">•</span><span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── Expandable Formula Card ───
function FormulaCard({ formula, topicName }: { formula: Formula; topicName: string }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Check for any expandable content
  const hasDetails = !!(formula.notes || formula.theory || formula.example || formula.whenToUse?.length || formula.commonMistakes?.length);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${formula.name}: ${formula.formula}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`rounded-lg border bg-card hover:shadow-sm transition-all group ${expanded ? "shadow-md border-primary/30" : ""}`}>
      <div className="w-full text-left p-3 sm:p-4 cursor-pointer" role="button" tabIndex={0} onClick={() => { if (hasDetails) setExpanded(!expanded); }} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && hasDetails) { e.preventDefault(); setExpanded(!expanded); } }}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-sm mb-1.5">{formula.name}</div>
            <div className="font-mono text-base sm:text-lg text-primary font-bold bg-primary/5 px-3 py-2 rounded-md border border-primary/10">
              {formula.formula}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formula.units && <Badge variant="outline" className="text-xs font-mono">{formula.units}</Badge>}
              {formula.notes && <Badge variant="secondary" className="text-xs">{formula.notes}</Badge>}
              {formula.theory && <Badge variant="outline" className="text-xs text-primary border-primary/20">📖 Theory</Badge>}
              {formula.example && <Badge variant="outline" className="text-xs text-emerald-600 border-emerald-200">✏️ Example</Badge>}
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleCopy(); }}
                    className="p-1.5 rounded-md hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
                  </button>
                </TooltipTrigger>
                <TooltipContent>{copied ? "Copied!" : "Copy formula"}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            {hasDetails && (
              expanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </div>
      </div>

      {expanded && hasDetails && (
        <div className="px-3 sm:px-4 pb-3 sm:pb-4 border-t pt-3 formula-expand space-y-3">
          {formula.theory && (
            <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">📖 What this formula does</div>
              <p className="text-sm leading-relaxed">{formula.theory}</p>
            </div>
          )}
          {formula.example && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg border border-emerald-200 dark:border-emerald-800/50">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">✏️ Worked Example</div>
              <p className="text-sm leading-relaxed whitespace-pre-line">{formula.example}</p>
            </div>
          )}
          {formula.whenToUse && formula.whenToUse.length > 0 && (
            <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800/50">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-2">🎯 When to use</div>
              <ul className="space-y-1">
                {formula.whenToUse.map((w, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 mt-0.5 shrink-0" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {formula.commonMistakes && formula.commonMistakes.length > 0 && (
            <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200 dark:border-red-800/50">
              <div className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400 mb-2">⚠️ Common Mistakes</div>
              <ul className="space-y-1">
                {formula.commonMistakes.map((m, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <XCircle className="h-3.5 w-3.5 text-red-500 mt-0.5 shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {formula.notes && !formula.theory && (
            <div className="p-2.5 bg-muted/50 rounded-md">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Notes: </span>
              <span className="text-sm">{formula.notes}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Formula Sheet Section ───
function FormulaSheetSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");

  const allFormulas = useMemo(() => {
    return topics.flatMap((topic) =>
      topic.formulas.map((formula) => ({ ...formula, topicName: topic.title, topicId: topic.id, topicNumber: topic.number }))
    );
  }, []);

  const filteredFormulas = useMemo(() => {
    let results = allFormulas;
    if (selectedTopic !== "all") results = results.filter((f) => f.topicId === selectedTopic);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter((f) => f.name.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q) || f.topicName.toLowerCase().includes(q));
    }
    return results;
  }, [allFormulas, selectedTopic, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search formulas..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 no-print">
        <Badge variant={selectedTopic === "all" ? "default" : "outline"} className="cursor-pointer shrink-0" onClick={() => setSelectedTopic("all")}>
          All ({allFormulas.length})
        </Badge>
        {topics.map((t) => (
          <Badge key={t.id} variant={selectedTopic === t.id ? "default" : "outline"} className="cursor-pointer shrink-0" onClick={() => setSelectedTopic(t.id)}>
            §{t.number} ({t.formulas.length})
          </Badge>
        ))}
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Calculator className="h-4 w-4" />
        <span>{filteredFormulas.length} formula{filteredFormulas.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredFormulas.map((formula, idx) => (
          <FormulaCard key={`${formula.topicId}-${idx}`} formula={formula} topicName={formula.topicName} />
        ))}
      </div>
    </div>
  );
}

// ─── Flashcard Component ───
function Flashcard({ definition, onPrev, onNext, currentIndex, total }: {
  definition: Definition; onPrev: () => void; onNext: () => void; currentIndex: number; total: number;
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <Progress value={((currentIndex + 1) / total) * 100} className="flex-1" />
        <span className="text-sm text-muted-foreground font-mono">{currentIndex + 1}/{total}</span>
      </div>
      <div className="flashcard-container cursor-pointer" onClick={() => setIsFlipped(!isFlipped)} style={{ minHeight: "220px" }}>
        <div className={`flashcard-inner w-full ${isFlipped ? "flipped" : ""}`} style={{ minHeight: "220px" }}>
          <div className="flashcard-front w-full h-full">
            <Card className="w-full border-2 border-primary/20 hover:border-primary/40 transition-colors" style={{ minHeight: "220px" }}>
              <CardContent className="flex flex-col items-center justify-center p-6 sm:p-8 text-center" style={{ minHeight: "220px" }}>
                <Brain className="h-8 w-8 text-primary mb-3" />
                <h3 className="text-xl sm:text-2xl font-bold">{definition.term}</h3>
                <p className="text-sm text-muted-foreground mt-3">Click to reveal definition</p>
              </CardContent>
            </Card>
          </div>
          <div className="flashcard-back w-full h-full absolute inset-0">
            <Card className="w-full border-2 border-primary/40 bg-primary/5" style={{ minHeight: "220px" }}>
              <CardContent className="flex flex-col items-center justify-center p-6 sm:p-8 text-center" style={{ minHeight: "220px" }}>
                <Sparkles className="h-6 w-6 text-primary mb-3" />
                <h4 className="font-semibold text-primary mb-2">{definition.term}</h4>
                <p className="text-base leading-relaxed">{definition.definition}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3">
        <Button variant="outline" size="sm" onClick={onPrev} disabled={currentIndex === 0}>
          <ChevronRight className="h-4 w-4 rotate-180" /> Previous
        </Button>
        <Button variant="outline" size="sm" onClick={() => setIsFlipped(!isFlipped)}>
          <RotateCcw className="h-4 w-4" /> Flip
        </Button>
        <Button variant="outline" size="sm" onClick={onNext} disabled={currentIndex === total - 1}>
          Next <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// ─── Definitions Section ───
function DefinitionsSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"flashcards" | "list">("flashcards");

  const allDefinitions = useMemo(() => {
    return topics.flatMap((topic) =>
      topic.definitions.map((def) => ({ ...def, topicName: topic.title, topicId: topic.id, topicNumber: topic.number }))
    );
  }, []);

  const filteredDefinitions = useMemo(() => {
    let results = allDefinitions;
    if (selectedTopic !== "all") results = results.filter((d) => d.topicId === selectedTopic);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter((d) => d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q));
    }
    return results;
  }, [allDefinitions, selectedTopic, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search definitions..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex gap-2">
          <Button variant={viewMode === "flashcards" ? "default" : "outline"} size="sm" onClick={() => setViewMode("flashcards")}>
            <Brain className="h-4 w-4 mr-1" /> Flashcards
          </Button>
          <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
            <ListChecks className="h-4 w-4 mr-1" /> List
          </Button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 no-print">
        <Badge variant={selectedTopic === "all" ? "default" : "outline"} className="cursor-pointer shrink-0" onClick={() => setSelectedTopic("all")}>All ({allDefinitions.length})</Badge>
        {topics.map((t) => (
          <Badge key={t.id} variant={selectedTopic === t.id ? "default" : "outline"} className="cursor-pointer shrink-0" onClick={() => setSelectedTopic(t.id)}>
            §{t.number} ({t.definitions.length})
          </Badge>
        ))}
      </div>

      {filteredDefinitions.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-muted-foreground">No definitions found</CardContent></Card>
      ) : viewMode === "flashcards" ? (
        <Flashcard
          definition={filteredDefinitions[currentIndex]}
          onPrev={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          onNext={() => setCurrentIndex(Math.min(filteredDefinitions.length - 1, currentIndex + 1))}
          currentIndex={currentIndex}
          total={filteredDefinitions.length}
          key={`${selectedTopic}-${searchQuery}-${currentIndex}`}
        />
      ) : (
        <div className="space-y-2">
          {filteredDefinitions.map((def, idx) => (
            <Card key={idx}>
              <CardContent className="p-4 flex flex-col sm:flex-row gap-2 sm:gap-4">
                <div className="font-semibold text-primary shrink-0 min-w-[140px]">{def.term}</div>
                <Separator orientation="vertical" className="hidden sm:block h-auto" />
                <p className="text-sm text-muted-foreground">{def.definition}</p>
                <Badge variant="outline" className="text-xs shrink-0 self-start">§{def.topicNumber}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Exam Traps Section ───
function ExamTrapsSection() {
  const [viewMode, setViewMode] = useState<"category" | "topic">("category");
  const [searchQuery, setSearchQuery] = useState("");

  const topicTraps = useMemo(() => {
    return topics
      .filter((t) => t.examTips && t.examTips.length > 0)
      .map((t) => ({ topicId: t.id, topicTitle: t.title, topicNumber: t.number, topicColor: t.color, traps: (t.examTips || []).map((tip) => ({ trap: tip, solution: "" })) }));
  }, []);

  const filteredCategoryTraps = useMemo(() => {
    if (!searchQuery.trim()) return examTrapsByCategory;
    const q = searchQuery.toLowerCase();
    return examTrapsByCategory
      .map((cat) => ({
        ...cat,
        traps: cat.traps.filter((t) => t.trap.toLowerCase().includes(q) || t.solution.toLowerCase().includes(q)),
      }))
      .filter((cat) => cat.traps.length > 0);
  }, [searchQuery]);

  const totalTraps = examTrapsByCategory.reduce((sum, c) => sum + c.traps.length, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search exam traps..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex gap-2 no-print">
          <Button variant={viewMode === "category" ? "default" : "outline"} size="sm" onClick={() => setViewMode("category")}>
            <AlertOctagon className="h-4 w-4 mr-1" /> By Category
          </Button>
          <Button variant={viewMode === "topic" ? "default" : "outline"} size="sm" onClick={() => setViewMode("topic")}>
            <BookOpen className="h-4 w-4 mr-1" /> By Topic
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Shield className="h-4 w-4" />
        <span>{totalTraps} exam traps across {examTrapsByCategory.length} categories</span>
      </div>

      {viewMode === "category" ? (
        <Accordion type="multiple" defaultValue={["0", "2"]} className="space-y-2">
          {filteredCategoryTraps.map((cat, idx) => (
            <AccordionItem key={idx} value={String(idx)} className="border rounded-lg px-1">
              <AccordionTrigger className="text-sm sm:text-base font-semibold hover:no-underline">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500 shrink-0" />
                  <span>{cat.category}</span>
                  <Badge variant="secondary" className="text-xs">{cat.traps.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pl-1 pt-1">
                  {cat.traps.map((trap, tIdx) => (
                    <div key={tIdx} className="p-3 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50">
                      <div className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-red-700 dark:text-red-400">{trap.trap}</p>
                          {trap.solution && (
                            <p className="text-sm mt-1.5 text-emerald-700 dark:text-emerald-400 flex items-start gap-1.5">
                              <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                              {trap.solution}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="space-y-3">
          {topicTraps.map((tt) => {
            const tc = getColorStyle(tt.topicColor);
            return (
              <Card key={tt.topicId}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">§{tt.topicNumber}</Badge>
                    {tt.topicTitle}
                    <Badge variant="outline" className="text-xs">{tt.traps.length} tips</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  {tt.traps.map((trap, tIdx) => (
                    <div key={tIdx} className="p-2.5 rounded-md bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 text-sm">
                      <span className="text-red-700 dark:text-red-400">⚠ {trap.trap}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Marking Scheme Section ───
function MarkingSchemeSection() {
  const importanceLabel: Record<string, { label: string; cls: string }> = {
    high: { label: "Frequently Tested", cls: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300 border-red-200 dark:border-red-800" },
    medium: { label: "Often Tested", cls: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200 dark:border-amber-800" },
    low: { label: "Occasionally Tested", cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800" },
  };

  return (
    <div className="space-y-4">
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h3 className="font-semibold">Understanding the Marking Scheme</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Cambridge marking schemes award marks for method, working, and final answers. Understanding how marks are allocated helps you maximize your score even when unsure of the final answer.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Accordion type="multiple" defaultValue={["0", "1"]} className="space-y-2">
        {markingSchemeAnalysis.map((ms, idx) => {
          const imp = ms.importance ? importanceLabel[ms.importance] : null;
          return (
            <AccordionItem key={idx} value={String(idx)} className="border rounded-lg px-1">
              <AccordionTrigger className="text-sm sm:text-base font-semibold hover:no-underline text-left">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="flex-1">{ms.category}</span>
                  {imp && <Badge variant="outline" className={`text-xs shrink-0 ${imp.cls}`}>{imp.label}</Badge>}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pl-1 pt-1">
                  <p className="text-sm text-muted-foreground">{ms.description}</p>
                  <div className="space-y-2">
                    {ms.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2 p-2.5 rounded-md bg-muted/50 border text-sm">
                        <span className="font-bold text-muted-foreground shrink-0 min-w-[20px]">{pIdx + 1}.</span>
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}

// ─── Video Tutorials Section ───
function VideoTutorialsSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allVideos = useMemo(() => {
    const topicVideos = topics.flatMap((topic) => {
      const vids = videoTutorialsByTopic[topic.id] || [];
      return vids.map((v) => ({ ...v, topicId: topic.id, topicTitle: topic.title, topicNumber: topic.number, topicColor: topic.color }));
    });
    // Include "general" category videos (crash courses, exam strategy)
    const generalVids = (videoTutorialsByTopic["general"] || []).map((v) => ({
      ...v, topicId: "general", topicTitle: "General & Exam Strategy", topicNumber: 0, topicColor: "emerald"
    }));
    return [...generalVids, ...topicVideos];
  }, []);

  const filteredVideos = useMemo(() => {
    let results = allVideos;
    if (selectedTopic !== "all") results = results.filter((v) => v.topicId === selectedTopic);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter((v) => v.title.toLowerCase().includes(q) || v.channel.toLowerCase().includes(q) || (v.description || "").toLowerCase().includes(q));
    }
    return results;
  }, [allVideos, selectedTopic, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search videos..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 no-print">
        <Badge variant={selectedTopic === "all" ? "default" : "outline"} className="cursor-pointer shrink-0" onClick={() => setSelectedTopic("all")}>
          All ({allVideos.length})
        </Badge>
        <Badge variant={selectedTopic === "general" ? "default" : "outline"} className="cursor-pointer shrink-0" onClick={() => setSelectedTopic("general")}>
          ★ General ({(videoTutorialsByTopic["general"] || []).length})
        </Badge>
        {topics.map((t) => {
          const count = (videoTutorialsByTopic[t.id] || []).length;
          if (count === 0) return null;
          return (
            <Badge key={t.id} variant={selectedTopic === t.id ? "default" : "outline"} className="cursor-pointer shrink-0" onClick={() => setSelectedTopic(t.id)}>
              §{t.number} ({count})
            </Badge>
          );
        })}
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Video className="h-4 w-4" />
        <span>{filteredVideos.length} video{filteredVideos.length !== 1 ? "s" : ""}</span>
      </div>

      {filteredVideos.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-muted-foreground">No videos found</CardContent></Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVideos.map((video, idx) => (
            <Card key={`${video.topicId}-${idx}`} className="overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 p-6 flex items-center justify-center border-b">
                <div className="flex flex-col items-center gap-2">
                  <PlayCircle className="h-10 w-10 text-red-500" />
                  <span className="text-xs text-muted-foreground font-medium">Video Tutorial</span>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="text-[10px]">{video.topicId === "general" ? "★" : `§${video.topicNumber}`}</Badge>
                  <span className="text-xs text-muted-foreground">{video.channel}</span>
                  {video.duration && <Badge variant="outline" className="text-[10px] ml-auto">{video.duration}</Badge>}
                </div>
                <h3 className="font-semibold text-sm line-clamp-2 mb-2">{video.title}</h3>
                {video.description && <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{video.description}</p>}
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Watch on YouTube
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Reference Data Section ───
function ReferenceSection() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" /> Important Constants</CardTitle>
          <CardDescription>Must-know values for your exam</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 px-3 font-semibold">Quantity</th><th className="text-left py-2 px-3 font-semibold">Symbol</th><th className="text-left py-2 px-3 font-semibold">Value</th></tr></thead>
              <tbody>
                {importantConstants.map((c, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50"><td className="py-2 px-3">{c.name}</td><td className="py-2 px-3 font-mono text-primary">{c.symbol}</td><td className="py-2 px-3 font-mono">{c.value}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Calculator className="h-5 w-5 text-primary" /> SI Prefixes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {siPrefixes.map((p, idx) => (
              <div key={idx} className="p-3 rounded-lg border text-center"><div className="text-lg font-bold text-primary">{p.symbol}</div><div className="text-xs text-muted-foreground">{p.prefix}</div><div className="text-xs font-mono mt-0.5">{p.power}</div></div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Waves className="h-5 w-5 text-primary" /> Electromagnetic Spectrum</CardTitle>
          <CardDescription>All EM waves travel at c = 3.00 × 10⁸ m/s in vacuum</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 px-2 font-semibold">Type</th><th className="text-left py-2 px-2 font-semibold">Wavelength</th><th className="text-left py-2 px-2 font-semibold hidden sm:table-cell">Frequency</th><th className="text-left py-2 px-2 font-semibold">Use</th><th className="text-left py-2 px-2 font-semibold hidden md:table-cell">Hazard</th></tr></thead>
              <tbody>
                {emSpectrum.map((item, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50"><td className="py-2 px-2 font-semibold">{item.type}</td><td className="py-2 px-2 font-mono text-xs">{item.wavelength}</td><td className="py-2 px-2 font-mono text-xs hidden sm:table-cell">{item.frequency}</td><td className="py-2 px-2">{item.use}</td><td className="py-2 px-2 text-red-600 dark:text-red-400 hidden md:table-cell">{item.hazard}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Waves className="h-5 w-5 text-primary" /> Visible Light Spectrum</CardTitle>
          <CardDescription>Wavelength range: 380 nm (violet) to 750 nm (red)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-3">
            {visibleLightSpectrum.map((c) => (
              <div key={c.color} className="rounded-lg p-2 text-center" style={{ backgroundColor: c.hex + "20", border: `2px solid ${c.hex}60` }}>
                <div className="w-full h-6 sm:h-8 rounded" style={{ backgroundColor: c.hex }} />
                <div className="text-[10px] sm:text-xs font-semibold mt-1.5">{c.color}</div>
              </div>
            ))}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 px-2 font-semibold">Color</th><th className="text-left py-2 px-2 font-semibold">Wavelength</th><th className="text-left py-2 px-2 font-semibold hidden sm:table-cell">Frequency</th></tr></thead>
              <tbody>
                {visibleLightSpectrum.map((c, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50"><td className="py-2 px-2 font-semibold flex items-center gap-2"><span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: c.hex }} />{c.color}</td><td className="py-2 px-2 font-mono text-xs">{c.wavelength}</td><td className="py-2 px-2 font-mono text-xs hidden sm:table-cell">{c.frequency}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Ruler className="h-5 w-5 text-primary" /> Measurement Instruments & Precision</CardTitle>
          <CardDescription>Know the precision of each instrument for the exam</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 px-2 font-semibold">Instrument</th><th className="text-left py-2 px-2 font-semibold hidden sm:table-cell">Measures</th><th className="text-left py-2 px-2 font-semibold">Precision</th><th className="text-left py-2 px-2 font-semibold">Notes</th></tr></thead>
              <tbody>
                {measurementInstruments.map((m, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50"><td className="py-2 px-2 font-semibold">{m.instrument}</td><td className="py-2 px-2 hidden sm:table-cell">{m.measures}</td><td className="py-2 px-2 font-mono text-xs text-primary">{m.precision}</td><td className="py-2 px-2 text-xs text-muted-foreground">{m.notes}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Brain className="h-5 w-5 text-primary" /> Mnemonics & Memory Aids</CardTitle>
          <CardDescription>Remember these to recall key information quickly in the exam</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mnemonics.map((m, idx) => (
              <div key={idx} className="p-3 rounded-lg border bg-gradient-to-r from-primary/5 to-transparent">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="secondary" className="text-[10px] shrink-0">{m.topic}</Badge>
                </div>
                <p className="font-semibold text-sm">{m.mnemonic}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Calculator className="h-5 w-5 text-primary" /> Derived Units in Base Units</CardTitle>
          <CardDescription>Essential for dimensional analysis and checking equations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 px-2 font-semibold">Quantity</th><th className="text-left py-2 px-2 font-semibold">Unit</th><th className="text-left py-2 px-2 font-semibold">In Base Units</th></tr></thead>
              <tbody>
                {derivedUnits.map((d, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50"><td className="py-2 px-2">{d.quantity}</td><td className="py-2 px-2 font-mono text-primary font-semibold">{d.unit}</td><td className="py-2 px-2 font-mono text-xs">{d.inBaseUnits}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Target className="h-5 w-5 text-primary" /> Graph Interpretations</CardTitle>
          <CardDescription>What does the gradient and area represent? Exam questions LOVE this!</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2 px-2 font-semibold">Graph</th><th className="text-left py-2 px-2 font-semibold">Gradient =</th><th className="text-left py-2 px-2 font-semibold">Area =</th><th className="text-left py-2 px-2 font-semibold hidden sm:table-cell">Notes</th></tr></thead>
              <tbody>
                {graphInterpretations.map((g, idx) => (
                  <tr key={idx} className="border-b last:border-0 hover:bg-muted/50"><td className="py-2 px-2 font-semibold">{g.graph}</td><td className="py-2 px-2 text-primary font-medium">{g.gradient}</td><td className="py-2 px-2 text-emerald-600 dark:text-emerald-400 font-medium">{g.area}</td><td className="py-2 px-2 text-xs text-muted-foreground hidden sm:table-cell">{g.notes}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Main Page ───
export default function PhysicsRevisionPage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [printDialogOpen, setPrintDialogOpen] = useState(false);
  const [navigateToTopic, setNavigateToTopic] = useState<string | undefined>(undefined);

  const handleNavigateToTopic = useCallback((topicId: string) => {
    // Map tab names to tab IDs
    const tabMap: Record<string, string> = {
      definitions: "definitions",
      formulas: "formulas",
      "exam-traps": "exam-traps",
      "marking-scheme": "marking-scheme",
      videos: "videos",
      reference: "reference",
    };

    const tab = tabMap[topicId];
    if (tab) {
      setActiveTab(tab);
    } else {
      setActiveTab("topics");
      setNavigateToTopic(topicId);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (navigateToTopic) {
      const timer = setTimeout(() => setNavigateToTopic(undefined), 100);
      return () => clearTimeout(timer);
    }
  }, [navigateToTopic]);

  const tabs = [
    { value: "dashboard", label: "Dashboard", icon: GraduationCap },
    { value: "topics", label: "Notes", icon: BookOpen },
    { value: "formulas", label: "Formulas", icon: Calculator },
    { value: "definitions", label: "Definitions", icon: Brain },
    { value: "exam-traps", label: "Exam Traps", icon: Shield },
    { value: "marking-scheme", label: "Marking", icon: FileText },
    { value: "videos", label: "Videos", icon: Video },
    { value: "reference", label: "Reference", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Fixed Print Button */}
      <button
        onClick={() => setPrintDialogOpen(true)}
        className="no-print fixed bottom-20 md:bottom-6 right-4 z-40 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:shadow-xl transition-all pulse-print"
        aria-label="Print notes"
      >
        <Printer className="h-5 w-5" />
      </button>

      {/* Print Dialog */}
      <PrintDialog open={printDialogOpen} onClose={() => setPrintDialogOpen(false)} />

      {/* Header */}
      <header className="no-print sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-primary flex items-center justify-center">
                <Atom className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-bold leading-tight">AS Physics 9702</h1>
                <p className="text-[10px] sm:text-xs text-muted-foreground leading-tight hidden sm:block">Complete Revision Hub</p>
              </div>
            </div>

            {/* Desktop Tabs */}
            <nav className="hidden lg:flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <Button key={tab.value} variant={activeTab === tab.value ? "default" : "ghost"} size="sm" onClick={() => setActiveTab(tab.value)} className="gap-1.5">
                    <Icon className="h-3.5 w-3.5" /> {tab.label}
                  </Button>
                );
              })}
            </nav>

            {/* Tablet Tabs (icons only) */}
            <nav className="hidden md:flex lg:hidden items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TooltipProvider key={tab.value}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant={activeTab === tab.value ? "default" : "ghost"} size="sm" onClick={() => setActiveTab(tab.value)} className="p-2">
                          <Icon className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{tab.label}</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              })}
            </nav>

            {/* Mobile menu not needed: bottom nav handles it */}
            <div className="md:hidden" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="screen-content flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-8">
        {activeTab === "dashboard" && <DashboardSection onNavigateToTopic={handleNavigateToTopic} />}
        {activeTab === "topics" && <TopicsSection initialTopicId={navigateToTopic} key={navigateToTopic || "none"} />}
        {activeTab === "formulas" && <FormulaSheetSection />}
        {activeTab === "definitions" && <DefinitionsSection key={`${activeTab}`} />}
        {activeTab === "exam-traps" && <ExamTrapsSection />}
        {activeTab === "marking-scheme" && <MarkingSchemeSection />}
        {activeTab === "videos" && <VideoTutorialsSection />}
        {activeTab === "reference" && <ReferenceSection />}
      </main>

      {/* Footer */}
      <footer className="no-print border-t bg-muted/30 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Atom className="h-4 w-4 text-primary" />
              <span>AS Physics 9702 Revision Hub</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Cambridge International AS & A Level</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Trophy className="h-3 w-3 text-amber-500" /> Good luck on your exam!</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="no-print mobile-nav md:hidden">
        <div className="flex items-center justify-around px-1 py-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-lg min-w-[44px] min-h-[44px] transition-colors ${
                  isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[10px] font-medium leading-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
