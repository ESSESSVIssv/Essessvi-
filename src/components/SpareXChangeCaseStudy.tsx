/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Layers, 
  QrCode,
  ArrowDown,
  Check,
  X,
  Search,
  Users,
  Lock,
  Compass,
  ExternalLink
} from 'lucide-react';

export default function SpareXChangeCaseStudy() {
  const [activeTab, setActiveTab] = useState<'problem' | 'flow' | 'prioritization' | 'learnings'>('problem');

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
              Self-Initiated Product Prototype
            </span>
            <span className="text-xs font-mono font-semibold text-neutral-500">
              Jan '25 — Mar '25 · Product Lead
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-[#B87333] mb-2 uppercase">
                SpareXChange
              </h1>
              <p className="text-lg sm:text-xl font-bold text-neutral-800">
                Eliminating Fragmented Search & Compatibility Uncertainty in Automobile Spare Parts
              </p>
            </div>
            <a
              href="https://sparexchange-tau.vercel.app"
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
              <strong className="text-neutral-900 text-sm block">Product Lead</strong>
              <span className="text-neutral-600 mt-0.5 block">User Research, Journey Mapping, & Prototype Scoping</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Core Problem
              </span>
              <strong className="text-neutral-900 text-sm block">Compatibility & Trust Barrier</strong>
              <span className="text-neutral-600 mt-0.5 block">Exhausting offline search, unknown condition, payment risk</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Solution Built
              </span>
              <strong className="text-neutral-900 text-sm block">Dual-Sided Marketplace MVP</strong>
              <span className="text-neutral-600 mt-0.5 block">Model compatibility verification & OTP-verified escrow handover</span>
            </div>
          </div>
        </div>

        {/* Slide-Style Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-neutral-200">
          {[
            { id: 'problem', label: '1. Problem & Dual-Sided Friction' },
            { id: 'flow', label: '2. 5-Step Solution Journey' },
            { id: 'prioritization', label: '3. MVP Prioritization Matrix' },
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
        {/* SLIDE 1: PROBLEM & DUAL-SIDED FRICTION                   */}
        {/* ======================================================== */}
        {activeTab === 'problem' && (
          <div className="space-y-8">
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
                Slide 01 — Dual-Sided Marketplace Problem Map
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
                The Friction Between Buyers and Sellers
              </h2>

              <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
                When a vehicle needs a specific part, buyers face blind physical searches, while local shops and dismantlers lack digital cataloging. I mapped both sides to understand why transactions stall:
              </p>

              {/* Dual-Sided Visual Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                
                {/* Buyer Side */}
                <div className="p-5 bg-red-50/40 border border-red-200">
                  <div className="flex items-center gap-2 text-red-800 font-bold text-sm mb-3">
                    <Users className="w-4 h-4 text-red-600" />
                    Buyer Side (Car Owners & Independent Mechanics)
                  </div>
                  <ul className="space-y-2 text-xs font-sans text-neutral-700">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                      <span><strong>Fragmented Physical Sourcing:</strong> Visiting 3–5 different scrap yards or local shops without knowing if the part exists.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                      <span><strong>Fitment Anxiety:</strong> Fear that an expensive component won't match their exact engine code or model trim.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                      <span><strong>No Return Recourse:</strong> Informal cash payments leave buyers helpless if a second-hand part is internally defective.</span>
                    </li>
                  </ul>
                </div>

                {/* Seller Side */}
                <div className="p-5 bg-amber-50/40 border border-amber-200">
                  <div className="flex items-center gap-2 text-amber-800 font-bold text-sm mb-3">
                    <ShieldCheck className="w-4 h-4 text-amber-600" />
                    Seller Side (Dismantlers & Spare Shops)
                  </div>
                  <ul className="space-y-2 text-xs font-sans text-neutral-700">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      <span><strong>Uncataloged Idle Inventory:</strong> Valuable salvageable engines and transmission parts sitting unsorted on yard shelves.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      <span><strong>Buyer Distrust:</strong> Sellers spend hours fielding calls from skeptics asking "Is this genuine? Will it fit?".</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      <span><strong>Payment Friction:</strong> Dealing with unpaid reserves or customers haggling down agreed prices in person.</span>
                    </li>
                  </ul>
                </div>

              </div>

              {/* Research Insight Callout */}
              <div className="p-4 bg-[#FAF9F6] border-l-4 border-[#B87333] text-xs font-sans">
                <strong className="text-neutral-900 block mb-1 text-sm">Key Research Insight:</strong>
                <p className="text-neutral-700 leading-relaxed">
                  The primary roadblock was NOT price—it was <strong>lack of fitment certainty and post-purchase vulnerability</strong>. Sourcing an automobile part feels like gambling. Solving trust unlocks the transaction.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 2: 5-STEP SOLUTION JOURNEY                         */}
        {/* ======================================================== */}
        {activeTab === 'flow' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 02 — User Flow & System Architecture
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
              The 5-Step Trust-Verified Transaction Flow
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-8">
              Rather than a generic classifieds board, I designed a structured verification journey with a 2-party OTP handshake:
            </p>

            {/* Step-by-Step Flowchart */}
            <div className="grid grid-cols-1 gap-3 max-w-2xl mx-auto">
              
              <div className="p-4 bg-white border-2 border-neutral-800 flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">1</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">Model-Trim Guided Search</strong>
                  <p className="text-xs text-neutral-600">
                    Buyer selects Make → Model Year → Engine Trim → Part Category (e.g. 2018 Swift VDi Alternator). Filters out incompatible components upfront.
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-white border-2 border-[#B87333] flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#B87333] text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">2</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">Standardized 3-Angle Photos & Grade Tag</strong>
                  <p className="text-xs text-neutral-600">
                    Sellers must upload 3 mandatory angle photos, serial stamp verification, and choose from 3 standardized condition tiers: A (Like New), B (Functional Wear), C (Core Salvage).
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-white border-2 border-neutral-800 flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-neutral-900 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">3</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">Escrow Hold Payment</strong>
                  <p className="text-xs text-neutral-600">
                    Buyer pays via QR code. Funds are held in escrow rather than paid directly to the seller, removing financial risk for the buyer.
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-emerald-50 border-2 border-emerald-500 flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">4</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">In-Person OTP Handover Verification</strong>
                  <p className="text-xs text-neutral-600">
                    Buyer inspects physical part at workshop/shop. If satisfied, buyer shares unique 4-digit OTP generated in app with seller.
                  </p>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-[#B87333]" />
              </div>

              <div className="p-4 bg-white border-2 border-emerald-700 flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">5</span>
                <div>
                  <strong className="text-sm text-neutral-900 block mb-0.5">Immediate Settlement & 48-Hour Guarantee</strong>
                  <p className="text-xs text-neutral-600">
                    Entering OTP triggers instant payout release to seller account with 48-hour mechanical fitment return window.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 3: MVP PRIORITIZATION MATRIX                       */}
        {/* ======================================================== */}
        {activeTab === 'prioritization' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 03 — Product Scoping & Trade-offs
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-3 uppercase">
              MVP Scoping: What We Built vs. What We Cut
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
              As Product Lead on a prototype, managing scope creep was vital. I evaluated proposed features against user trust impact and implementation complexity:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              
              <div className="p-4 bg-emerald-50 border-2 border-emerald-400">
                <div className="font-bold text-emerald-900 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                  <span>Included in MVP (High Impact / Essential Trust)</span>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 font-mono">SCOPED</span>
                </div>
                <ul className="space-y-1.5 text-neutral-800 mt-2">
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Make/Model/Year Compatibility Tree:</strong> Solved wrong-part ordering before checkout.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Standardized Photo Upload (3 Angles):</strong> Enforced visual evidence of condition.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>QR/OTP Payment Handoff:</strong> Protected both parties without complex banking integration.</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-neutral-100 border border-neutral-300">
                <div className="font-bold text-neutral-800 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                  <span>Explicitly Deferred (High Friction / Premature)</span>
                  <span className="text-[10px] bg-neutral-300 text-neutral-800 px-2 py-0.5 font-mono">CUT</span>
                </div>
                <ul className="space-y-1.5 text-neutral-600 mt-2">
                  <li className="flex items-start gap-1.5">
                    <X className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                    <span><strong>Nationwide Courier Delivery:</strong> Heavy car parts (engines, bumpers) incur high shipping friction. Decided to keep prototype local-pickup first.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <X className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                    <span><strong>Dynamic Pricing Bidding Engine:</strong> Sellers found bidding confusing; fixed price with instant buy was prioritized.</span>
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
              What This Project Taught Me as an Aspiring PM
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">1. Marketplace Chicken & Egg</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Supply drives demand. Without real inventory from scrapyards, buyers leave immediately. In a marketplace, onboarding reliable suppliers first is 80% of the battle.
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">2. Trust Must Be Programmed</strong>
                <p className="text-neutral-700 leading-relaxed">
                  You cannot just tell users "trust our platform." You must encode trust through structural mechanics like escrow holds, standardized photo angles, and OTP confirmations.
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">3. Keep Prototypes Testable</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Focusing on a local geographic radius made user testing with 5 real vehicle owners realistic, avoiding logistics traps that derail early prototypes.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Pagination */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex items-center justify-between">
          <Link
            to="/work/agentroomai"
            className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous: AgentRoomAI
          </Link>

          <Link
            to="/research/farmer-token"
            className="text-xs font-sans font-bold uppercase tracking-wider text-[#B87333] hover:underline inline-flex items-center gap-1.5"
          >
            Next: Farmer Token Research <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
