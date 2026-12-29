/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ExternalLink,
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Search, 
  Users, 
  Bot, 
  Briefcase,
  TrendingUp,
  FileText
} from 'lucide-react';

export default function WorkPage() {
  const projects = [
    {
      id: "agentroomai",
      number: "01",
      title: "AgentRoomAI",
      subtitle: "Designing WhatsApp Conversational Ordering Workflows",
      type: "Internship Experience",
      typeColor: "bg-[#B87333] text-white",
      role: "AI Workflow Engineer (Dec '25 — Apr '26)",
      problem: "Customers send fragmented, incomplete order messages over WhatsApp, causing severe operator delays and abandoned carts.",
      solution: "Engineered automated conversational flow using n8n, OpenAI, and WhatsApp Business API to extract intent, clarify missing fields, and confirm orders in <60 seconds.",
      tools: ["WhatsApp Business API", "n8n", "OpenAI LLM", "Prompt Engineering", "Conversational UX"],
      link: "/work/agentroomai",
      icon: Bot
    },
    {
      id: "smartrecap",
      number: "02",
      title: "SkillMe — SmartRecap",
      subtitle: "AI Meeting Memory Platform · Turning Transcripts into Grounded, Reviewable Action Items",
      type: "Product Management Experience",
      typeColor: "bg-[#B87333] text-white",
      role: "Product Management Intern · SkillMe (2 Months)",
      problem: "Small teams face forgotten meeting discussions, unclear task ownership, missed deadlines, and poor follow-up.",
      solution: "Led end-to-end AI PM work—15-respondent survey, 3-competitor analysis, PRD (15 FRs), structured prompts, 10-scenario eval plan, 5-state prototype, and launch plan.",
      tools: ["AI Product Management", "User Research", "PRD Development", "Prompt Engineering", "AI Evaluation"],
      link: "/work/smartrecap",
      liveUrl: "https://smartrecap.ai.studio/",
      icon: FileText
    }
  ];

  return (
    <div className="w-full bg-[#FAF9F6] py-12 sm:py-20 md:py-28 min-h-screen text-neutral-900 selection:bg-[#B87333] selection:text-white font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12">
        
        {/* Page Header */}
        <div className="mb-10 sm:mb-14 pb-8 border-b border-neutral-200">
          <div className="text-xs font-sans uppercase tracking-widest text-[#B87333] font-bold mb-2">
            Essessvi Vadlamudi • Product Management Portfolio
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-[#B87333] mb-4 uppercase">
            Selected Work
          </h1>
          <p className="text-sm sm:text-base md:text-lg font-sans text-neutral-700 max-w-2xl leading-relaxed">
            Case studies structured around user problems, contextual observations, solution flows, and product decisions. Each project is designed to be scanned in 30–60 seconds.
          </p>

          {/* Authentic Positioning Bar */}
          <div className="mt-6 p-4 bg-white border border-neutral-200 text-xs text-neutral-600 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-bold text-neutral-900 uppercase tracking-wider">Featured Work:</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#B87333]" /> 01 AgentRoomAI (AI Workflow Internship)</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-neutral-900" /> 02 SkillMe — SmartRecap (PM Internship, 2 Months)</span>
          </div>
        </div>

        {/* Project Slide-Style Cards */}
        <div className="space-y-6 sm:space-y-8">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <div
                key={project.id}
                className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs hover:border-[#B87333]/60 transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-200 mb-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-sm font-mono font-bold text-neutral-400">
                      {project.number}
                    </span>
                    <span className={`px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${project.typeColor}`}>
                      {project.type}
                    </span>
                    <span className="text-xs font-mono font-semibold text-neutral-500">
                      {project.role}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-6">
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-display font-black text-[#B87333] mb-1.5 uppercase group-hover:text-[#A0622A] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm font-bold text-neutral-800 mb-4">
                      {project.subtitle}
                    </p>

                    <div className="space-y-2.5 text-xs sm:text-sm font-sans">
                      <div className="p-3 bg-red-50/40 border border-red-200/80">
                        <strong className="text-red-900 block mb-0.5 uppercase tracking-wider text-[11px]">User Friction:</strong>
                        <span className="text-neutral-700 leading-relaxed">{project.problem}</span>
                      </div>

                      <div className="p-3 bg-emerald-50/40 border border-emerald-200/80">
                        <strong className="text-emerald-900 block mb-0.5 uppercase tracking-wider text-[11px]">Proposed Solution:</strong>
                        <span className="text-neutral-700 leading-relaxed">{project.solution}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: Tools & Action Link */}
                <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-sans font-medium bg-[#FAF9F6] border border-neutral-200 px-2.5 py-1 text-neutral-600"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-sans font-bold uppercase tracking-wider text-neutral-700 hover:text-[#B87333] border border-neutral-300 px-3 py-1.5 bg-white hover:border-[#B87333] transition-colors"
                      >
                        <span>Live Prototype</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <Link
                      to={project.link}
                      className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#B87333] group-hover:translate-x-1 transition-transform"
                    >
                      <span>Read Visual Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
