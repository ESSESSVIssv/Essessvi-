/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft,
  ArrowRight,
  Info,
  Layers,
  Sparkles,
  ArrowDown,
  Check,
  X,
  TrendingUp,
  Percent,
  Compass
} from 'lucide-react';

export default function ProductTeardowns() {
  const [activeTab, setActiveTab] = useState<'funnel' | 'friction' | 'prioritization' | 'learnings'>('funnel');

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
              Independent Product Management Teardown
            </span>
            <span className="text-xs font-mono font-semibold text-neutral-500">
              Feb '26 — Mar '26 · Acquisition & Conversion
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-[#B87333] mb-2 uppercase">
            CashKaro Teardown
          </h1>
          <p className="text-lg sm:text-xl font-bold text-neutral-800 mb-6">
            Analyzing New-User Activation Friction & Affiliate Cashback Transparency
          </p>

          {/* 30-Second Quick Scan Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 border-t border-neutral-200 text-xs">
            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Analysis Scope
              </span>
              <strong className="text-neutral-900 text-sm block">New-User Activation Funnel</strong>
              <span className="text-neutral-600 mt-0.5 block">Public consumer web & mobile experience audit</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Core Friction
              </span>
              <strong className="text-neutral-900 text-sm block">Value Ambiguity & Tracking Anxiety</strong>
              <span className="text-neutral-600 mt-0.5 block">Unclear rupee savings before redirect; fear of untracked purchases</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                PM Recommendations
              </span>
              <strong className="text-neutral-900 text-sm block">4 High-Impact UX Interventions</strong>
              <span className="text-neutral-600 mt-0.5 block">Explicit rupee savings calculator & visual tracking guarantee</span>
            </div>
          </div>
        </div>

        {/* Slide-Style Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-neutral-200">
          {[
            { id: 'funnel', label: '1. Acquisition to Conversion Funnel' },
            { id: 'friction', label: '2. 4 Friction Points & Solutions' },
            { id: 'prioritization', label: '3. Impact vs Effort Matrix' },
            { id: 'learnings', label: '4. Key Product Takeaways' }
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
        {/* SLIDE 1: ACQUISITION TO CONVERSION FUNNEL                */}
        {/* ======================================================== */}
        {activeTab === 'funnel' && (
          <div className="space-y-8">
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
                Slide 01 — The First-Time User Activation Funnel
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
                Where Do New Users Drop Off?
              </h2>

              <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-8">
                CashKaro's business model relies on affiliate redirection. A user must understand the value proposition, click through an external redirect, and complete an off-site purchase:
              </p>

              {/* Visual Funnel Diagram */}
              <div className="space-y-3 max-w-2xl mx-auto">
                
                <div className="p-3.5 bg-neutral-50 border border-neutral-300 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-neutral-900 block">Stage 1: Inbound Discovery</span>
                    <span className="text-neutral-500">User arrives from search / ad seeking discounts on Amazon or Nykaa</span>
                  </div>
                  <span className="font-mono font-bold text-neutral-800">100% Traffic</span>
                </div>

                <div className="flex justify-center">
                  <ArrowDown className="w-4 h-4 text-[#B87333]" />
                </div>

                <div className="p-3.5 bg-amber-50/60 border border-amber-300 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-amber-900 block">Stage 2: Offer Evaluation (Choke Point #1)</span>
                    <span className="text-neutral-600">Confusing percentages ("Up to 7.5% Rewards*") with tiny asterisks</span>
                  </div>
                  <span className="font-mono font-bold text-amber-800">~60% Drop</span>
                </div>

                <div className="flex justify-center">
                  <ArrowDown className="w-4 h-4 text-[#B87333]" />
                </div>

                <div className="p-3.5 bg-red-50/60 border border-red-300 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-red-900 block">Stage 3: Outbound Redirection (Choke Point #2)</span>
                    <span className="text-neutral-600">Jarring redirect screen causes anxiety: "Did my cart get cleared?"</span>
                  </div>
                  <span className="font-mono font-bold text-red-800">~40% Drop</span>
                </div>

                <div className="flex justify-center">
                  <ArrowDown className="w-4 h-4 text-[#B87333]" />
                </div>

                <div className="p-3.5 bg-emerald-50 border border-emerald-400 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-emerald-900 block">Stage 4: Merchant Checkout & Tracking</span>
                    <span className="text-neutral-600">User completes purchase; waits 72 hours for cashback notification</span>
                  </div>
                  <span className="font-mono font-bold text-emerald-800">Active User</span>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 2: 4 FRICTION POINTS & SOLUTIONS                   */}
        {/* ======================================================== */}
        {activeTab === 'friction' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 02 — Product Solutions & UX Experiments
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-3 uppercase">
              4 Targeted Product Recommendations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              
              {/* Rec 1 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center justify-between mb-2">
                  <strong className="text-sm font-bold text-neutral-900">1. Rupee-Value Calculator</strong>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold">HIGH IMPACT</span>
                </div>
                <div className="space-y-1.5 text-neutral-700">
                  <p><strong>Problem:</strong> "Up to 5.6% cashback" requires mental math that users don't do.</p>
                  <p><strong>Proposed UX:</strong> Interactive quick slider: "Spent ₹1,000 → You Get ₹56 Directly in Bank".</p>
                  <p className="text-emerald-700 font-semibold pt-1 border-t border-neutral-200">
                    Expected Outcome: +15% increase in outbound click-through rate.
                  </p>
                </div>
              </div>

              {/* Rec 2 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center justify-between mb-2">
                  <strong className="text-sm font-bold text-neutral-900">2. Transparent Tracking Guarantee</strong>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold">TRUST BUILDER</span>
                </div>
                <div className="space-y-1.5 text-neutral-700">
                  <p><strong>Problem:</strong> First-time buyers fear their purchase won't track and their data is lost.</p>
                  <p><strong>Proposed UX:</strong> Visual confirmation modal: "Tracking session #CK-982 active for 2 hours".</p>
                  <p className="text-emerald-700 font-semibold pt-1 border-t border-neutral-200">
                    Expected Outcome: Lowers bounce rate on merchant redirect by ~20%.
                  </p>
                </div>
              </div>

              {/* Rec 3 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center justify-between mb-2">
                  <strong className="text-sm font-bold text-neutral-900">3. In-App Direct Cart Check</strong>
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold">MEDIUM IMPACT</span>
                </div>
                <div className="space-y-1.5 text-neutral-700">
                  <p><strong>Problem:</strong> Users don't know if products already in their cart qualify for cashback.</p>
                  <p><strong>Proposed UX:</strong> Clarification banner: "Items added AFTER clicking count toward rewards".</p>
                  <p className="text-emerald-700 font-semibold pt-1 border-t border-neutral-200">
                    Expected Outcome: Eliminates #1 customer support dispute reason.
                  </p>
                </div>
              </div>

              {/* Rec 4 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center justify-between mb-2">
                  <strong className="text-sm font-bold text-neutral-900">4. Instant Confirmation SMS</strong>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold">RETENTION</span>
                </div>
                <div className="space-y-1.5 text-neutral-700">
                  <p><strong>Problem:</strong> 72-hour delay between order and first cashback notification causes anxiety.</p>
                  <p><strong>Proposed UX:</strong> Immediate ping within 15 mins: "We spotted your order! ₹56 is pending confirmation".</p>
                  <p className="text-emerald-700 font-semibold pt-1 border-t border-neutral-200">
                    Expected Outcome: 2x repeat transaction rate within 30 days.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 3: IMPACT VS EFFORT MATRIX                         */}
        {/* ======================================================== */}
        {activeTab === 'prioritization' && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 03 — Product Decision Framework
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-3 uppercase">
              Prioritizing the Recommendations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              
              <div className="p-4 bg-emerald-50 border-2 border-emerald-400">
                <div className="font-bold text-emerald-900 text-sm mb-1 uppercase tracking-wider">
                  Quick Wins (High Impact, Low Effort)
                </div>
                <ul className="space-y-1.5 text-neutral-800 mt-2">
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Rupee-Value Calculator Widget:</strong> Frontend JavaScript calculation requiring zero backend modifications.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Pre-Redirect Reassurance Screen:</strong> Clean 3-second loader confirming active tracking token.</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-neutral-100 border border-neutral-300">
                <div className="font-bold text-neutral-800 text-sm mb-1 uppercase tracking-wider">
                  Strategic Bets (High Impact, High Effort)
                </div>
                <ul className="space-y-1.5 text-neutral-700 mt-2">
                  <li className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 mt-1.5 shrink-0" />
                    <span><strong>Instant Affiliate Postback Webhook:</strong> Requires partnership integration with Amazon/Flipkart APIs to deliver real-time 15-minute order confirmation pings.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 4: KEY PRODUCT TAKEAWAYS                           */}
        {/* ======================================================== */}
        {activeTab === 'learnings' && (
          <div className="bg-[#FAF9F6] border-2 border-neutral-800 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-1">
              Slide 04 — Honest Takeaways
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
              What This Teardown Taught Me as an Aspiring PM
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">1. Reduce Cognitive Math</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Never make users calculate percentages in their heads. Tangible numbers ("Save ₹120") convert significantly better than abstract percentages ("Up to 6%").
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">2. Manage Transition Anxiety</strong>
                <p className="text-neutral-700 leading-relaxed">
                  Any off-site redirect is a high-risk drop-off moment. Providing transparent state messaging maintains user confidence across apps.
                </p>
              </div>

              <div className="p-4 bg-white border border-neutral-300">
                <strong className="text-neutral-900 text-sm block mb-1">3. Frame Problems Structurally</strong>
                <p className="text-neutral-700 leading-relaxed">
                  A strong teardown doesn't just critique UI—it links user behavior to the business model and identifies scalable product levers.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Pagination */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex items-center justify-between">
          <Link
            to="/work/joblence"
            className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous: JobLence
          </Link>

          <Link
            to="/work"
            className="text-xs font-sans font-bold uppercase tracking-wider text-[#B87333] hover:underline inline-flex items-center gap-1.5"
          >
            All Projects <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
