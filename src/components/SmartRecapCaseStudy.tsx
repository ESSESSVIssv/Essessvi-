/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  FileText,
  ImageIcon,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { SMARTRECAP_DETAILS } from '../constants';

type TabKey = 'overview' | 'decisions' | 'learnings' | 'visuals';

export default function SmartRecapCaseStudy() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  return (
    <div className="w-full bg-[#FAF9F6] py-12 sm:py-20 md:py-24 min-h-screen text-neutral-900 selection:bg-[#B87333] selection:text-white font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12">

        {/* Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Experience
          </Link>
          <Link
            to="/work"
            className="inline-flex items-center gap-1.5 text-xs font-sans font-bold uppercase tracking-wider text-neutral-500 hover:text-[#B87333] transition-colors"
          >
            Selected Work <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Summary Header Card */}
        <div className="bg-white border-2 border-[#B87333] p-6 sm:p-8 shadow-xs mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 bg-[#B87333] text-white text-[11px] font-bold uppercase tracking-wider">
                Product Management Experience
              </span>
              <span className="px-2.5 py-0.5 bg-neutral-100 border border-neutral-200 text-neutral-800 text-[11px] font-bold uppercase tracking-wider">
                {SMARTRECAP_DETAILS.projectType}
              </span>
            </div>
            <span className="text-xs font-mono font-semibold text-neutral-500">
              {SMARTRECAP_DETAILS.organisation} · {SMARTRECAP_DETAILS.duration}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 mb-6">
            <div>
              <h1 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-[#B87333] mb-2 uppercase">
                {SMARTRECAP_DETAILS.project}
              </h1>
              <p className="text-base sm:text-lg font-bold text-neutral-800">
                {SMARTRECAP_DETAILS.role} · {SMARTRECAP_DETAILS.organisation} · {SMARTRECAP_DETAILS.duration}
              </p>
            </div>

            <a
              href={SMARTRECAP_DETAILS.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#B87333] text-white text-xs font-sans font-bold uppercase tracking-wider hover:bg-neutral-900 transition-colors shadow-xs shrink-0 min-h-[44px]"
            >
              <span>View Live Prototype</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="space-y-3 text-sm sm:text-base font-sans text-neutral-700 leading-relaxed pb-6 border-b border-neutral-200">
            {SMARTRECAP_DETAILS.descriptions.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* 30-Second Quick Scan Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-5 text-xs">
            <div className="bg-[#FAF9F6] p-3 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-0.5 text-[10px]">Role</span>
              <strong className="text-neutral-900 block">{SMARTRECAP_DETAILS.role}</strong>
            </div>
            <div className="bg-[#FAF9F6] p-3 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-0.5 text-[10px]">Organisation</span>
              <strong className="text-neutral-900 block">{SMARTRECAP_DETAILS.organisation}</strong>
            </div>
            <div className="bg-[#FAF9F6] p-3 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-0.5 text-[10px]">Duration</span>
              <strong className="text-neutral-900 block">{SMARTRECAP_DETAILS.duration}</strong>
            </div>
            <div className="bg-[#FAF9F6] p-3 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-0.5 text-[10px]">Project Type</span>
              <strong className="text-neutral-900 block">{SMARTRECAP_DETAILS.projectType}</strong>
            </div>
          </div>
        </div>

        {/* Project Metrics & Achievements Grid */}
        <section className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <div>
              <div className="text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider">
                Project Metrics & Achievements
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-black text-neutral-900 uppercase">
                At a Glance
              </h2>
            </div>
            <p className="text-[11px] font-sans text-neutral-600 max-w-md">
              Labels distinguish actual research findings, documented specs/plans, prototype checks, and proposed launch metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {SMARTRECAP_DETAILS.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-white border border-neutral-200 p-4 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-2xl sm:text-3xl font-display font-black text-[#B87333] leading-none">
                      {metric.value}
                    </span>
                    <span className={`px-2 py-0.5 border text-[10px] font-sans font-bold uppercase tracking-wider shrink-0 ${metric.categoryStyle}`}>
                      {metric.category}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm font-sans font-bold text-neutral-900 mb-1">
                    {metric.label}
                  </div>
                </div>
                <div className="text-[11px] font-sans text-neutral-500 pt-2 border-t border-neutral-100 mt-2">
                  {metric.note}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 p-3 bg-blue-50/70 border border-blue-200 text-xs font-sans text-blue-900 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <span>
              <strong>Measurement Note:</strong> The 100% pass rate reflects five tested prototype scenarios (5/5) only—it is <strong>not</strong> presented as overall AI accuracy. The 8 adoption, quality, and safety metrics are proposed metrics defined for launch planning.
            </span>
          </div>
        </section>

        {/* Slide-Style Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-neutral-200">
          {[
            { id: 'overview', label: '1. Responsibilities (10)' },
            { id: 'decisions', label: '2. Workflow & Product Decisions' },
            { id: 'learnings', label: '3. Challenges & Learnings' },
            { id: 'visuals', label: '4. Screenshots & Deliverables' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabKey)}
              className={`px-3.5 py-2 text-xs font-sans font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#B87333] text-white border-[#B87333] shadow-2xs'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#B87333] hover:text-[#B87333]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: RESPONSIBILITIES & CONTRIBUTIONS */}
        {activeTab === 'overview' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
            <div className="text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
              Slide 01 — End-to-End Product Management Scope
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-6 uppercase">
              Responsibilities & Contributions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SMARTRECAP_DETAILS.responsibilities.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#FAF9F6] border border-neutral-200 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-bold text-[#B87333] bg-white border border-[#B87333]/30 w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-sans font-bold text-neutral-900 normal-case tracking-normal mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-sans text-neutral-700 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: WORKFLOW & KEY PRODUCT DECISIONS */}
        {activeTab === 'decisions' && (
          <div className="space-y-8">
            {/* 5 Main Prototype Workflow States */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
                <Layers className="w-3.5 h-3.5" /> Slide 02 — Working Prototype Flow
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-5 uppercase">
                5 Main Prototype Workflow States
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {SMARTRECAP_DETAILS.workflowStates.map((state, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-[#FAF9F6] border border-neutral-300 flex flex-col justify-between relative"
                  >
                    <div>
                      <span className="inline-block px-2 py-0.5 bg-[#B87333] text-white text-[10px] font-mono font-bold mb-2">
                        STATE {state.step}
                      </span>
                      <div className="text-sm font-sans font-bold text-neutral-900 mb-1">
                        {state.title}
                      </div>
                      <p className="text-xs font-sans text-neutral-600 leading-relaxed">
                        {state.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Product Decisions */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
                Slide 03 — Trade-offs & V1 / V2 Scope
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-5 uppercase">
                Key Product Decisions
              </h2>

              <ul className="space-y-3">
                {SMARTRECAP_DETAILS.productDecisions.map((decision, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 bg-[#FAF9F6] border border-neutral-200 flex items-start gap-3 text-sm font-sans text-neutral-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 3: CHALLENGES & LEARNINGS */}
        {activeTab === 'learnings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-700 uppercase tracking-wider mb-2">
                <AlertTriangle className="w-4 h-4" /> Key Challenges
              </div>
              <h2 className="text-xl font-display font-black text-neutral-900 mb-5 uppercase">
                Problems & Risks Faced
              </h2>
              <ul className="space-y-3">
                {SMARTRECAP_DETAILS.challenges.map((challenge, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 bg-amber-50/40 border border-amber-200 text-sm font-sans text-neutral-800 flex items-start gap-2.5"
                  >
                    <span className="font-mono text-xs font-bold text-amber-800 shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider mb-2">
                <Lightbulb className="w-4 h-4" /> Key Learnings
              </div>
              <h2 className="text-xl font-display font-black text-neutral-900 mb-5 uppercase">
                Product Takeaways
              </h2>
              <ul className="space-y-3">
                {SMARTRECAP_DETAILS.learnings.map((learning, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 bg-emerald-50/40 border border-emerald-200 text-sm font-sans text-neutral-800 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB 4: SCREENSHOTS & DELIVERABLES */}
        {activeTab === 'visuals' && (
          <div className="space-y-8">
            {/* Actual Screenshot Placeholders */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
                    <ImageIcon className="w-3.5 h-3.5" /> Application Screenshots
                  </div>
                  <h2 className="text-2xl font-display font-black text-neutral-900 uppercase">
                    Actual Screenshot Placeholders
                  </h2>
                </div>

                <a
                  href={SMARTRECAP_DETAILS.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#B87333] text-white text-xs font-sans font-bold uppercase tracking-wider hover:bg-neutral-900 transition-colors shrink-0"
                >
                  <span>View Live Prototype</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SMARTRECAP_DETAILS.screenshots.map((shot) => (
                  <div
                    key={shot.number}
                    className="border-2 border-dashed border-neutral-300 bg-[#FAF9F6] p-5 flex flex-col justify-between min-h-[210px]"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-[11px] font-bold text-[#B87333]">
                        SCREENSHOT {shot.number}
                      </span>
                      <span className="px-2 py-0.5 bg-white border border-neutral-200 text-[10px] font-sans font-bold uppercase text-neutral-500">
                        Placeholder
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center my-4">
                      <ImageIcon className="w-8 h-8 text-neutral-400 mb-2" />
                      <div className="text-sm font-sans font-bold text-neutral-900">
                        {shot.title}
                      </div>
                    </div>

                    <p className="text-[11px] font-sans text-neutral-500 text-center leading-relaxed">
                      {shot.caption}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Project Deliverables */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
                <FileText className="w-3.5 h-3.5" /> Project Documentation
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-5 uppercase">
                Weekly Project Deliverables
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SMARTRECAP_DETAILS.deliverables.map((del) => (
                  <div
                    key={del.week}
                    className="p-4 bg-[#FAF9F6] border border-neutral-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B87333] block mb-0.5">
                        {del.week}
                      </span>
                      <div className="text-sm font-sans font-bold text-neutral-900">
                        {del.title}
                      </div>
                    </div>

                    {del.url ? (
                      <a
                        href={del.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-[#B87333] text-[#B87333] text-[11px] font-sans font-bold uppercase tracking-wider hover:bg-[#B87333] hover:text-white transition-colors shrink-0"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="px-2.5 py-1 bg-white border border-dashed border-neutral-300 text-[10px] font-sans font-semibold uppercase tracking-wider text-neutral-500 shrink-0">
                        Link Pending
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom Pagination */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/work/agentroomai"
            className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous: AgentRoomAI Case Study
          </Link>

          <Link
            to="/work"
            className="text-xs font-sans font-bold uppercase tracking-wider text-[#B87333] hover:underline inline-flex items-center gap-1.5"
          >
            All Work <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
