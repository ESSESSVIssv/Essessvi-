/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  Search, 
  FileText,
  ArrowDown,
  Check,
  X,
  Target,
  Sparkles,
  Layers,
  Filter,
  ExternalLink
} from 'lucide-react';

export default function JobLenceCaseStudy() {
  const [activeTab, setActiveTab] = useState<'funnel' | 'solution' | 'prioritization' | 'learnings'>('funnel');

  return (
    <div className="w-full bg-[#FAF9F6] py-12 sm:py-20 md:py-28 min-h-screen text-neutral-900 selection:bg-[#B87333] selection:text-white font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12">
        
        {/* Back Link */}
        <Link 
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Selected Work
        </Link>

        {/* 30-Second Recruiter Summary Header */}
        <div className="bg-white border-2 border-[#B87333] p-6 sm:p-8 shadow-xs mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="px-2.5 py-0.5 bg-neutral-900 text-white text-[11px] font-bold uppercase tracking-wider">
              Self-Initiated Prototype Case Study
            </span>
            <span className="text-xs font-mono font-semibold text-neutral-500">
              May '26 — Jun '26 · Product Discovery
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-[#B87333] mb-2 uppercase">
                JobLence
              </h1>
              <p className="text-lg sm:text-xl font-bold text-neutral-800">
                Eliminating Candidate Search Fatigue & Hidden Qualification Gates
              </p>
            </div>
            <a
              href="https://joblens-ten.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#B87333] text-white font-sans font-bold text-xs uppercase tracking-wider hover:bg-neutral-900 transition-colors shrink-0 shadow-2xs"
            >
              <span>View Live Prototype</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 30-Second Quick Scan Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 border-t border-neutral-200 text-xs">
            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                My Role
              </span>
              <strong className="text-neutral-900 text-sm block">Product Discovery & Prototype</strong>
              <span className="text-neutral-600 mt-0.5 block">Candidate Interviews & Search UX Scoping</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Core Problem
              </span>
              <strong className="text-neutral-900 text-sm block">"Spray-and-Pray" Fatigue</strong>
              <span className="text-neutral-600 mt-0.5 block">Buried "3+ yrs experience required" in entry-level posts</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Solution Concept
              </span>
              <strong className="text-neutral-900 text-sm block">Transparent Fit & Gap Filter</strong>
              <span className="text-neutral-600 mt-0.5 block">Surfacing qualifications before reading 1,000 words of JD</span>
            </div>
          </div>
        </div>

        {/* Slide-Style Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-neutral-200">
          {[
            { id: 'funnel', label: '1. Candidate Friction Funnel' },
            { id: 'solution', label: '2. Solution Architecture' },
            { id: 'prioritization', label: '3. MVP Feature Trade-offs' },
            { id: 'learnings', label: '4. Key Product Learnings' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 text-xs font-sans font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#B87333] text-white border-[#B87333] shadow-2xs'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:border-[#B87333] hover:text-[#B87333]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ======================================================== */}
        {/* SLIDE 1: CANDIDATE FRICTION FUNNEL                       */}
        {/* ======================================================== */}
        {activeTab === 'funnel' && (
          <div className="space-y-8">
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
                Slide 01 — The Breakdown of Current Job Boards
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
                The Early-Career Search Trap
              </h2>

              <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
                When talking to fellow final-year college students, I found a consistent pattern: candidates spend 15–20 hours a week applying blindly because job boards incentivize volume over relevance.
              </p>

              {/* Visual Funnel Degradation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-red-50/50 border border-red-200">
                  <div className="text-xs font-bold text-red-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Filter className="w-3.5 h-3.5 text-red-600" />
                    1. Information Deluge
                  </div>
                  <p className="text-xs font-sans text-neutral-700 leading-relaxed">
                    Searching "Product Intern" returns 300+ jobs, half of which are actually senior roles with inflated titles or software sales positions.
                  </p>
                </div>

                <div className="p-4 bg-amber-50/50 border border-amber-200">
                  <div className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    2. Hidden Qualification Gates
                  </div>
                  <p className="text-xs font-sans text-neutral-700 leading-relaxed">
                    Applicant reads 500 words of buzzwords, only to find bullet #14: "Must have 3 years enterprise SaaS experience." Time wasted: 10 mins.
                  </p>
                </div>

                <div className="p-4 bg-neutral-100 border border-neutral-300">
                  <div className="text-xs font-bold text-neutral-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <X className="w-3.5 h-3.5 text-neutral-600" />
                    3. Spray-and-Pray Despair
                  </div>
                  <p className="text-xs font-sans text-neutral-700 leading-relaxed">
                    Exhausted candidates stop reading requirements and submit 50 generic resumes a day, resulting in 98% silent rejections and recruiter spam.
                  </p>
                </div>
              </div>

              {/* Core Problem Statement Callout */}
              <div className="p-4 bg-[#FAF9F6] border-l-4 border-[#B87333] text-xs font-sans">
                <strong className="text-neutral-900 block mb-1 text-sm">Product Opportunity Hypothesis:</strong>
                <p className="text-neutral-700 leading-relaxed">
                  If candidates can see <strong>immediate qualification match indicators upfront</strong> (e.g. "You meet 4/5 core criteria · Missing: SQL experience"), they will apply to 70% fewer jobs with 3x higher interview conversion.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 2: SOLUTION ARCHITECTURE                           */}
        {/* ======================================================== */}
        {activeTab === 'solution' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 02 — User Flow & Matching Model
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
              How JobLence Filters for True Relevance
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-8">
              Instead of browsing raw text listings, JobLence parses job requirements into discrete checkable tags and compares them with candidate background:
            </p>

            {/* Visual Process Flowchart */}
            <div className="space-y-4 max-w-2xl mx-auto">
              
              <div className="p-4 bg-white border-2 border-neutral-800 flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">1</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">Structured Candidate Skill Profile</strong>
                  <p className="text-xs text-neutral-600">
                    Candidate inputs coursework, tools (Figma, SQL, n8n), project types, and graduation year.
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-white border-2 border-[#B87333] flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#B87333] text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">2</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">Job Description Hard-Filter Extractor</strong>
                  <p className="text-xs text-neutral-600">
                    System extracts strict dealbreaker constraints (Years Experience, Degree requirement, Work Authorization, Location).
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-emerald-50 border-2 border-emerald-500 flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">3</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">Transparent Fit Badge & Skill Gap Highlighting</strong>
                  <p className="text-xs text-neutral-600">
                    Job card displays: <span className="font-bold text-emerald-800">"Strong Fit (85%)"</span> with green badges for matching skills and orange for missing skills, saving 10 mins per listing.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 3: MVP FEATURE TRADE-OFFS                          */}
        {/* ======================================================== */}
        {activeTab === 'prioritization' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 03 — Scoping & Trade-offs
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-3 uppercase">
              MVP Trade-offs: Transparency vs. Complexity
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
              When scoping the prototype, the biggest temptation was building automated application bots. I rejected this to focus on candidate judgment:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              
              <div className="p-4 bg-emerald-50 border-2 border-emerald-400">
                <div className="font-bold text-emerald-900 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                  <span>In Scope (Core Product Value)</span>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 font-mono">MVP</span>
                </div>
                <ul className="space-y-1.5 text-neutral-800 mt-2">
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Hard-Gate Extraction:</strong> Instantly hide jobs requiring &gt;1 year experience for entry-level candidates.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Visual Skill Gap Badges:</strong> Display exactly which 1 or 2 tools the candidate lacks.</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-neutral-100 border border-neutral-300">
                <div className="font-bold text-neutral-800 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                  <span>Rejected / Deferred (Scope Trap)</span>
                  <span className="text-[10px] bg-neutral-300 text-neutral-800 px-2 py-0.5 font-mono">REJECTED</span>
                </div>
                <ul className="space-y-1.5 text-neutral-600 mt-2">
                  <li className="flex items-start gap-1.5">
                    <X className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                    <span><strong>"Auto-Apply" Bot:</strong> Spamming companies harms candidate reputation. We want candidates to apply intentionally to the right roles.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <X className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                    <span><strong>AI Cover Letter Generator:</strong> Generic AI letters are easily spotted by hiring managers; guidance prompts work better.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 4: KEY PRODUCT LEARNINGS                           */}
        {/* ======================================================== */}
        {activeTab === 'learnings' && (
          <div className="bg-[#FAF9F6] border-2 border-neutral-800 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
              Slide 04 — Honest Takeaways
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
              What This Case Study Taught Me
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">1. Good UX Removes Fatigue</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Job search anxiety is fueled by opaque criteria. Clear feedback ("You are qualified for 8 out of 10 requirements") restores agency to the user.
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">2. Don't Automate Bad Habits</strong>
                <p className="text-neutral-700 leading-relaxed">
                  When users complain of low responses, the instinct is to build a bot that applies faster. True PM thinking addresses the root cause: application quality and match fit.
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">3. Simple Heuristics Win</strong>
                <p className="text-neutral-700 leading-relaxed">
                  You don't need a massive neural network to filter jobs; simple regex matching on experience clauses solves 80% of candidate frustration.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Pagination */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex items-center justify-between">
          <Link
            to="/research/farmer-token"
            className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous: Farmer Token Research
          </Link>

          <Link
            to="/teardowns/cashkaro"
            className="text-xs font-sans font-bold uppercase tracking-wider text-[#B87333] hover:underline inline-flex items-center gap-1.5"
          >
            Next: CashKaro Teardown <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
