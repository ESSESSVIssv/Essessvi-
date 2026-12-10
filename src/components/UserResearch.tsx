/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  Eye, 
  AlertTriangle, 
  Lightbulb, 
  ArrowRight,
  ArrowLeft,
  Users, 
  CheckCircle2,
  MapPin,
  ArrowDown,
  Smartphone,
  Check,
  X,
  FileSpreadsheet,
  ExternalLink
} from 'lucide-react';

export default function UserResearch() {
  const [activeTab, setActiveTab] = useState<'observation' | 'bottleneck' | 'solution' | 'principles' | 'learnings'>('observation');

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
            <span className="px-2.5 py-0.5 bg-[#B87333] text-white text-[11px] font-bold uppercase tracking-wider">
              Field User Research & Operational Prototype
            </span>
            <span className="text-xs font-mono font-semibold text-neutral-500">
              Mar '26 — May '26 · Field Researcher & Concept Designer
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-[#B87333] mb-2 uppercase">
                Mango Farmer Token System
              </h1>
              <p className="text-lg sm:text-xl font-bold text-neutral-800">
                On-Ground User Research & Queue Workflow Optimization in Agricultural Processing Centers
              </p>
            </div>
            <a
              href="https://farmer-token.vercel.app"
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
                Methodology
              </span>
              <strong className="text-neutral-900 text-sm block">Contextual Observation & Field Interviews</strong>
              <span className="text-neutral-600 mt-0.5 block">3–4 yard site visits, 10–12 farmer & staff interviews</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Observed Problem
              </span>
              <strong className="text-neutral-900 text-sm block">6–8 Hour Physical Gate Chokepoint</strong>
              <span className="text-neutral-600 mt-0.5 block">Zero visibility into yard capacity, idling tractors in 40°C heat</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Proposed Solution
              </span>
              <strong className="text-neutral-900 text-sm block">Low-Tech Digital Token System</strong>
              <span className="text-neutral-600 mt-0.5 block">SMS/App staggered queue slots with live gate board</span>
            </div>
          </div>
        </div>

        {/* Slide-Style Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-neutral-200">
          {[
            { id: 'observation', label: '1. Field Context & User Voices' },
            { id: 'bottleneck', label: '2. Physical Bottleneck Diagram' },
            { id: 'solution', label: '3. Before vs After Workflow' },
            { id: 'principles', label: '4. Design for Low-Tech Users' },
            { id: 'learnings', label: '5. What Fieldwork Taught Me' }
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
        {/* SLIDE 1: FIELD CONTEXT & USER VOICES                     */}
        {/* ======================================================== */}
        {activeTab === 'observation' && (
          <div className="space-y-8">
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
                Slide 01 — Contextual Field Observation
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
                Going to Where the Problem Happens
              </h2>

              <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
                Desk research cannot capture the reality of agricultural logistics. I spent time at factory procurement gates during peak mango harvest to observe the human and operational friction:
              </p>

              {/* Qualitative User Quotes Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                
                <div className="p-4 bg-[#FAF9F6] border-l-4 border-red-500">
                  <div className="flex items-center justify-between text-xs font-bold text-neutral-500 mb-2">
                    <span>FARMER QUOTE · CHITTOOR MARKET YARD</span>
                    <Clock className="w-3.5 h-3.5 text-red-500" />
                  </div>
                  <blockquote className="text-xs sm:text-sm font-serif italic text-neutral-900 leading-relaxed mb-2">
                    "I arrived with my tractor at 6:00 AM. It is now 1:30 PM, and I haven't even reached the weighbridge. If I leave the line to eat, someone steals my spot."
                  </blockquote>
                  <div className="text-[11px] font-sans font-semibold text-neutral-600">
                    → Insight: Complete absence of queue visibility causes physical lock-in.
                  </div>
                </div>

                <div className="p-4 bg-[#FAF9F6] border-l-4 border-amber-500">
                  <div className="flex items-center justify-between text-xs font-bold text-neutral-500 mb-2">
                    <span>FACTORY GATE OPERATOR · INTAKE DESK</span>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <blockquote className="text-xs sm:text-sm font-serif italic text-neutral-900 leading-relaxed mb-2">
                    "Every farmer wants to enter first thing in the morning. When our unloading conveyor jams for 45 minutes, 80 trucks pile up on the highway and police complain."
                  </blockquote>
                  <div className="text-[11px] font-sans font-semibold text-neutral-600">
                    → Insight: Intake delays are not communicated outward to inbound farmers.
                  </div>
                </div>

              </div>

              {/* Quantitative Snapshot */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-neutral-200 text-center">
                <div className="p-3 bg-neutral-50 border border-neutral-200">
                  <div className="text-xl font-bold font-display text-red-600">6–8 Hours</div>
                  <div className="text-[10.5px] font-sans text-neutral-600 uppercase font-semibold">Average Wait Time</div>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200">
                  <div className="text-xl font-bold font-display text-neutral-800">100% Manual</div>
                  <div className="text-[10.5px] font-sans text-neutral-600 uppercase font-semibold">Paper Ticket Calling</div>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200">
                  <div className="text-xl font-bold font-display text-[#B87333]">12 Interviews</div>
                  <div className="text-[10.5px] font-sans text-neutral-600 uppercase font-semibold">Farmers & Operators</div>
                </div>
                <div className="p-3 bg-neutral-50 border border-neutral-200">
                  <div className="text-xl font-bold font-display text-neutral-800">40°C Heat</div>
                  <div className="text-[10.5px] font-sans text-neutral-600 uppercase font-semibold">Operating Conditions</div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 2: PHYSICAL BOTTLENECK DIAGRAM                     */}
        {/* ======================================================== */}
        {activeTab === 'bottleneck' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 02 — Physical Bottleneck Journey
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
              Mapping Where the Queue Collapses
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-8">
              By physically walking the entire intake path from road entrance to unloading dock, I identified the 4 choke points causing systemic failure:
            </p>

            {/* Visual Process Flow */}
            <div className="space-y-4 max-w-2xl mx-auto">
              
              <div className="p-4 bg-white border-2 border-red-500">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-red-600 uppercase">BOTTLENECK 1 · 06:00 AM – 09:00 AM</span>
                  <span className="text-[11px] font-bold text-red-700 bg-red-50 px-2 py-0.5">High Congestion</span>
                </div>
                <strong className="text-sm text-neutral-900 block mt-1">Unregulated Highway Arrival</strong>
                <p className="text-xs text-neutral-600 mt-1">
                  Over 60+ tractors arrive simultaneously without appointment slots, blocking public roads.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-white border-2 border-amber-500">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-amber-600 uppercase">BOTTLENECK 2 · INTAKE GATE</span>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5">Physical Dispute</span>
                </div>
                <strong className="text-sm text-neutral-900 block mt-1">Verbal Calling & Disputed Paper Slips</strong>
                <p className="text-xs text-neutral-600 mt-1">
                  Security guards write handwritten numbers on paper slips. Lost slips and queue-jumping spark verbal arguments.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-white border-2 border-amber-500">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-amber-600 uppercase">BOTTLENECK 3 · WEIGHBRIDGE</span>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5">Serial Bottleneck</span>
                </div>
                <strong className="text-sm text-neutral-900 block mt-1">Single Scale Capacity Limit</strong>
                <p className="text-xs text-neutral-600 mt-1">
                  Only one truck can be weighed every 4 minutes. A minor conveyor pause inside the yard backs up the entire line instantly.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-white border-2 border-neutral-800">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-neutral-700 uppercase">BOTTLENECK 4 · DUMPING YARD</span>
                  <span className="text-[11px] font-bold text-neutral-700 bg-neutral-100 px-2 py-0.5">Final Stage</span>
                </div>
                <strong className="text-sm text-neutral-900 block mt-1">Manual Unloading & Tonnage Verification</strong>
                <p className="text-xs text-neutral-600 mt-1">
                  Manual sorting before final slip stamp. Farmers finally exit after spending a whole day waiting.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 3: BEFORE VS AFTER WORKFLOW                        */}
        {/* ======================================================== */}
        {activeTab === 'solution' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 03 — Proposed Digital Token Workflow
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-3 uppercase">
              Transforming Physical Queues into Staggered Slots
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
              The solution doesn't require complex logistics software. It requires <strong>staggered arrival tokens and transparent queue broadcasting</strong>:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Before */}
              <div className="p-4 bg-red-50/50 border border-red-200">
                <div className="font-bold text-xs uppercase tracking-wider text-red-800 mb-3 flex items-center justify-between">
                  <span>Current State (Chaotic Physical Line)</span>
                  <X className="w-4 h-4 text-red-600" />
                </div>
                <ul className="space-y-2.5 text-xs text-neutral-700">
                  <li className="p-2 bg-white border border-red-100">
                    <strong>Arrive whenever:</strong> 80 tractors choke the gate simultaneously.
                  </li>
                  <li className="p-2 bg-white border border-red-100">
                    <strong>Blind waiting:</strong> Farmer has no idea if queue is moving or paused.
                  </li>
                  <li className="p-2 bg-white border border-red-100">
                    <strong>Physical lock-in:</strong> Cannot leave vehicle without forfeiting spot.
                  </li>
                  <li className="p-2 bg-white border border-red-100">
                    <strong>Paper records:</strong> Lost slips create conflict with gate staff.
                  </li>
                </ul>
              </div>

              {/* After */}
              <div className="p-4 bg-emerald-50/50 border border-emerald-200">
                <div className="font-bold text-xs uppercase tracking-wider text-emerald-800 mb-3 flex items-center justify-between">
                  <span>Proposed State (Digital Token Workflow)</span>
                  <Check className="w-4 h-4 text-emerald-600" />
                </div>
                <ul className="space-y-2.5 text-xs text-neutral-700">
                  <li className="p-2 bg-white border border-emerald-100">
                    <strong>Pre-arrival Token Slot:</strong> Token generated via SMS/App with 1-hr arrival window.
                  </li>
                  <li className="p-2 bg-white border border-emerald-100">
                    <strong>Live Queue Board:</strong> Gate LED display & SMS alert: "Tokens 20–35 now entering".
                  </li>
                  <li className="p-2 bg-white border border-emerald-100">
                    <strong>Wait in Comfort:</strong> Farmers wait at nearby tea stalls or home until their window.
                  </li>
                  <li className="p-2 bg-white border border-emerald-100">
                    <strong>Digital Scan at Gate:</strong> QR/Numeric verification in 10 seconds.
                  </li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 4: DESIGN FOR LOW-TECH USERS                       */}
        {/* ======================================================== */}
        {activeTab === 'principles' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 04 — Product Empathy & Accessibility
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-3 uppercase">
              Designing for Low Digital Literacy
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
              Many farmers carry basic feature phones or have limited smartphone familiarity. A product that requires downloading a heavy 50MB app will fail instantly. I prioritized 3 core accessibility constraints:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="w-8 h-8 rounded-full bg-[#B87333]/10 text-[#B87333] flex items-center justify-center font-bold mb-2">
                  <Smartphone className="w-4 h-4" />
                </div>
                <strong className="text-neutral-900 text-sm block mb-1">1. SMS / Missed Call Fallback</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Farmers without smartphones can send an SMS or give a missed call to receive an instant token number via text message.
                </p>
              </div>

              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="w-8 h-8 rounded-full bg-[#B87333]/10 text-[#B87333] flex items-center justify-center font-bold mb-2">
                  <Eye className="w-4 h-4" />
                </div>
                <strong className="text-neutral-900 text-sm block mb-1">2. Giant Numeric Display</strong>
                <p className="text-neutral-700 leading-relaxed">
                  App interface features massive 48pt token digits ("#42") in high-contrast black on amber, easily readable under direct sunlight.
                </p>
              </div>

              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="w-8 h-8 rounded-full bg-[#B87333]/10 text-[#B87333] flex items-center justify-center font-bold mb-2">
                  <Users className="w-4 h-4" />
                </div>
                <strong className="text-neutral-900 text-sm block mb-1">3. Local Language First</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Telugu & Tamil audio prompts and labels; zero English technical jargon like "Authentication" or "Slots".
                </p>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 5: WHAT FIELDWORK TAUGHT ME                        */}
        {/* ======================================================== */}
        {activeTab === 'learnings' && (
          <div className="bg-[#FAF9F6] border-2 border-neutral-800 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
              Slide 05 — Honest Takeaways
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
              What This Research Taught Me as an Aspiring PM
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">1. Environment Shapes Behavior</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Sitting in an air-conditioned room, a 2-hour wait sounds manageable. Standing in 40°C heat with an idling diesel tractor engine changes your entire perception of friction.
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">2. Users Won't Tell You Solutions</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Farmers didn't say "we need a digital token app." They said "they keep letting their friends' trucks in before mine." The real problem was fairness and transparency.
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">3. The Simplest Tech Wins</strong>
                <p className="text-neutral-700 leading-relaxed">
                  A high-tech IoT weighing sensor is useless if dusty tractor vibrations break it in a week. An SMS-backed numeric queue solves the human problem with zero hardware fragility.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Pagination */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex items-center justify-between">
          <Link
            to="/work/sparexchange"
            className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous: SpareXChange
          </Link>

          <Link
            to="/work/joblence"
            className="text-xs font-sans font-bold uppercase tracking-wider text-[#B87333] hover:underline inline-flex items-center gap-1.5"
          >
            Next: JobLence Case Study <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
