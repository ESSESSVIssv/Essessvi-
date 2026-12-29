/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  MessageSquare, 
  AlertCircle, 
  CheckCircle2, 
  Cpu, 
  Sparkles, 
  ArrowDown,
  Layers,
  Check,
  X,
  HelpCircle,
  Clock,
  Zap,
  Target,
  Sliders,
  FileText
} from 'lucide-react';

export default function AgentRoomAICaseStudy() {
  const [activeTab, setActiveTab] = useState<'overview' | 'flow' | 'edgecases' | 'prioritization'>('overview');

  return (
    <div className="w-full bg-[#FAF9F6] py-12 sm:py-20 md:py-24 min-h-screen text-neutral-900 selection:bg-[#B87333] selection:text-white font-sans">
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
              Internship Experience
            </span>
            <span className="text-xs font-mono font-semibold text-neutral-500">
              Dec '25 — Apr '26 · Chittoor, AP
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-[#B87333] mb-2 uppercase">
            AgentRoomAI
          </h1>
          <p className="text-lg sm:text-xl font-bold text-neutral-800 mb-6">
            Designing Automated WhatsApp Conversational Workflows for Unstructured Ordering
          </p>

          {/* 30-Second Quick Scan Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5 border-t border-neutral-200 text-xs">
            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                My Role
              </span>
              <strong className="text-neutral-900 text-sm block">AI Workflow Engineer</strong>
              <span className="text-neutral-600 mt-0.5 block">Conversational Flow Design & Intent Logic</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Core Problem
              </span>
              <strong className="text-neutral-900 text-sm block">Unstructured Inbound Messages</strong>
              <span className="text-neutral-600 mt-0.5 block">Fragmented chats, missing details, heavy manual overhead</span>
            </div>

            <div className="bg-[#FAF9F6] p-3.5 border border-neutral-200/80">
              <span className="font-bold text-neutral-500 uppercase tracking-wider block mb-1">
                Solution Built
              </span>
              <strong className="text-neutral-900 text-sm block">Automated WhatsApp Engine</strong>
              <span className="text-neutral-600 mt-0.5 block">Built using n8n, OpenAI, & WhatsApp Business API</span>
            </div>
          </div>
        </div>

        {/* Slide-Style Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-neutral-200">
          {[
            { id: 'overview', label: '1. Problem & Before vs After' },
            { id: 'flow', label: '2. Conversational User Flow' },
            { id: 'edgecases', label: '3. Edge Cases & Intent Parsing' },
            { id: 'prioritization', label: '4. MVP Decisions & Learnings' }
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
        {/* SLIDE 1: PROBLEM & BEFORE VS AFTER                       */}
        {/* ======================================================== */}
        {(activeTab === 'overview') && (
          <div className="space-y-10">
            
            {/* Visual Problem Card */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
                Slide 01 — Context & Root Friction
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
                The Anatomy of an Unstructured WhatsApp Order
              </h2>

              <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
                Unlike formal e-commerce apps with structured shopping carts, WhatsApp customers order using conversational shorthand. This created 3 friction bottlenecks:
              </p>

              {/* Real World WhatsApp Inbound Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                
                {/* How Customers Actually Talk */}
                <div className="bg-neutral-50 border border-neutral-300 p-4">
                  <div className="text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-red-600" />
                    Typical Inbound Chat Fragment
                  </div>
                  <div className="space-y-2 text-xs font-mono bg-white p-3 border border-neutral-200 text-neutral-700">
                    <div className="p-1.5 bg-neutral-100 rounded-sm">
                      <span className="text-neutral-500 text-[10px]">12:04 PM:</span> "need 2 chicken biryanis, 1 coke send fast"
                    </div>
                    <div className="p-1.5 bg-neutral-100 rounded-sm">
                      <span className="text-neutral-500 text-[10px]">12:05 PM:</span> "also add raita extra spicy pls"
                    </div>
                    <div className="p-1.5 bg-neutral-100 rounded-sm">
                      <span className="text-neutral-500 text-[10px]">12:07 PM:</span> "deliver to flat 402 green apartments"
                    </div>
                  </div>
                  <div className="mt-3 text-[11px] text-red-700 font-semibold">
                    ✕ Missing: Phone verification, spice variant confirmation, payment method, delivery timeframe.
                  </div>
                </div>

                {/* Operator Pain Points */}
                <div className="bg-neutral-50 border border-neutral-300 p-4">
                  <div className="text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    Operator Friction & Delay
                  </div>
                  <ul className="space-y-2 text-xs font-sans text-neutral-700">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      <span><strong>High Cognitive Overhead:</strong> Operators constantly scroll up and down long message threads to assemble line items.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      <span><strong>Long Turnaround:</strong> 4 to 6 manual back-and-forth messages required just to confirm an order.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      <span><strong>Customer Drop-Off:</strong> Delays of 5–10 minutes in operator response lead to abandoned orders.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Before vs After Diagram */}
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#B87333] mb-4">
                  Before vs. After Workflow Comparison
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Before */}
                  <div className="p-4 bg-red-50/50 border border-red-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-red-800">
                        Before: Manual Handling
                      </span>
                      <span className="text-[11px] font-mono text-red-600 font-semibold">~10–15 Mins</span>
                    </div>
                    <div className="space-y-2 text-xs font-sans text-neutral-700">
                      <div className="p-2 bg-white border border-red-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-[10px]">1</span>
                        <span>Customer sends unstructured fragmented message</span>
                      </div>
                      <div className="p-2 bg-white border border-red-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-[10px]">2</span>
                        <span>Operator delayed by backlog of other pending chats</span>
                      </div>
                      <div className="p-2 bg-white border border-red-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-[10px]">3</span>
                        <span>Multiple manual clarification messages exchanged</span>
                      </div>
                      <div className="p-2 bg-white border border-red-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-[10px]">4</span>
                        <span>Manual price calculation & copy-paste to spreadsheet</span>
                      </div>
                    </div>
                  </div>

                  {/* After */}
                  <div className="p-4 bg-emerald-50/50 border border-emerald-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                        After: AI Workflow Engine
                      </span>
                      <span className="text-[11px] font-mono text-emerald-700 font-semibold">&lt; 60 Seconds</span>
                    </div>
                    <div className="space-y-2 text-xs font-sans text-neutral-700">
                      <div className="p-2 bg-white border border-emerald-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">1</span>
                        <span>Inbound parsed in real-time via LLM intent model</span>
                      </div>
                      <div className="p-2 bg-white border border-emerald-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">2</span>
                        <span>Instant automated clarification prompt for missing items</span>
                      </div>
                      <div className="p-2 bg-white border border-emerald-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">3</span>
                        <span>Itemized summary with calculated subtotal returned</span>
                      </div>
                      <div className="p-2 bg-white border border-emerald-100 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">4</span>
                        <span>Direct 1-tap confirmation & automated backend logging</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 2: CONVERSATIONAL USER FLOW                        */}
        {/* ======================================================== */}
        {(activeTab === 'flow') && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 02 — End-to-End System Flowchart
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-4 uppercase">
              How the Conversational Engine Evaluates Messages
            </h2>

            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-8">
              I mapped the conversation as a stateful flow with automated validation checkpoints. If any parameter is missing, the workflow prompts specifically for that missing piece without resetting context.
            </p>

            {/* Visual Process Flowchart */}
            <div className="space-y-4 max-w-2xl mx-auto py-2">
              
              {/* Step 1 */}
              <div className="p-4 bg-white border-2 border-neutral-800 relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-neutral-900 text-white font-mono text-xs font-bold">STAGE 1</span>
                    <strong className="text-sm text-neutral-900">Inbound Message Ingestion</strong>
                  </div>
                  <span className="text-[11px] font-mono text-neutral-500">WhatsApp Webhook</span>
                </div>
                <p className="text-xs text-neutral-600 mt-1">
                  Message arrives via WhatsApp Business API into n8n workflow engine. Raw text payload received.
                </p>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-[#B87333]" />
              </div>

              {/* Step 2 */}
              <div className="p-4 bg-white border-2 border-[#B87333] relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#B87333] text-white font-mono text-xs font-bold">STAGE 2</span>
                    <strong className="text-sm text-neutral-900">Intent & Entity Extraction (OpenAI LLM)</strong>
                  </div>
                  <span className="text-[11px] font-mono text-[#B87333] font-bold">JSON Extraction</span>
                </div>
                <div className="mt-2 text-xs font-mono bg-neutral-50 p-2.5 border border-neutral-200 text-neutral-800">
                  {`{ items: ["biryani", "coke"], quantity: [2, 1], address: "flat 402", intent: "ORDER_INTAKE" }`}
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-[#B87333]" />
              </div>

              {/* Step 3: Decision Gate */}
              <div className="p-4 bg-amber-50/70 border-2 border-amber-400">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-amber-500 text-white font-mono text-xs font-bold">GATE</span>
                    <strong className="text-sm text-neutral-900">Information Completeness Check</strong>
                  </div>
                  <span className="text-xs font-mono font-bold text-amber-700">Validation Check</span>
                </div>
                <p className="text-xs text-neutral-700 mt-1">
                  Checks for: Items verified in catalog? Quantity explicit? Delivery address present?
                </p>

                <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-amber-200 text-xs">
                  <div className="p-2 bg-white border border-amber-200">
                    <span className="font-bold text-red-600 block mb-0.5">Missing Info:</span>
                    <span>Trigger targeted micro-prompt for the exact missing field (e.g., "Which spice level?").</span>
                  </div>
                  <div className="p-2 bg-white border border-amber-200">
                    <span className="font-bold text-emerald-600 block mb-0.5">Complete Info:</span>
                    <span>Proceed to pricing compilation and order summary card.</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <ArrowDown className="w-5 h-5 text-[#B87333]" />
              </div>

              {/* Step 4 */}
              <div className="p-4 bg-white border-2 border-emerald-600">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-emerald-600 text-white font-mono text-xs font-bold">STAGE 3</span>
                    <strong className="text-sm text-neutral-900">Structured Summary & 1-Tap Confirmation</strong>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-700 font-bold">Final Confirmation</span>
                </div>
                <p className="text-xs text-neutral-600 mt-1">
                  Sends formatted summary with item names, prices, total, and direct confirmation quick-reply button.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 3: EDGE CASES & INTENT PARSING                     */}
        {/* ======================================================== */}
        {(activeTab === 'edgecases') && (
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
              Slide 03 — Product Robustness & Edge Cases
            </div>
            <h2 className="text-2xl font-display font-black text-neutral-900 mb-2 uppercase">
              Designing for Conversational Failure Modes
            </h2>
            <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
              A major PM learning was that happy-path prompts fail on ~35% of real chats. I systematically tested edge cases to design fallback logic:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              
              {/* Edge Case 1 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B87333]" />
                  1. Mid-Order Corrections
                </div>
                <div className="font-mono text-[11px] text-neutral-600 mb-2 bg-white p-2 border border-neutral-200">
                  "wait make that 1 biryani instead of 2"
                </div>
                <p className="text-neutral-700">
                  <strong>Solution:</strong> Stateful session tracking that overwrites quantity keys instead of appending duplicate items.
                </p>
              </div>

              {/* Edge Case 2 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B87333]" />
                  2. Ambiguous Item Names & Slang
                </div>
                <div className="font-mono text-[11px] text-neutral-600 mb-2 bg-white p-2 border border-neutral-200">
                  "send 1 regular coke pet bottle"
                </div>
                <p className="text-neutral-700">
                  <strong>Solution:</strong> Fuzzy match with catalog embeddings to resolve volume variants (300ml can vs 750ml PET).
                </p>
              </div>

              {/* Edge Case 3 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B87333]" />
                  3. Incomplete Delivery Addresses
                </div>
                <div className="font-mono text-[11px] text-neutral-600 mb-2 bg-white p-2 border border-neutral-200">
                  "deliver near church"
                </div>
                <p className="text-neutral-700">
                  <strong>Solution:</strong> Trigger location pin request or ask for landmark and street number before order lock.
                </p>
              </div>

              {/* Edge Case 4 */}
              <div className="p-4 bg-[#FAF9F6] border border-neutral-300">
                <div className="flex items-center gap-2 font-bold text-neutral-900 text-sm mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B87333]" />
                  4. Sudden Intent Switch
                </div>
                <div className="font-mono text-[11px] text-neutral-600 mb-2 bg-white p-2 border border-neutral-200">
                  "where is my yesterday order status?"
                </div>
                <p className="text-neutral-700">
                  <strong>Solution:</strong> Intent diversion from ORDER_FLOW to SUPPORT_TRACKING without polluting current cart.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* SLIDE 4: PRIORITIZATION & AUTHENTIC LEARNINGS            */}
        {/* ======================================================== */}
        {(activeTab === 'prioritization') && (
          <div className="space-y-8">
            
            {/* 2x2 Feature Prioritization Matrix */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B87333] uppercase tracking-wider mb-2">
                Slide 04 — Product Trade-offs & Scoping
              </div>
              <h2 className="text-2xl font-display font-black text-neutral-900 mb-3 uppercase">
                MVP Feature Prioritization Matrix
              </h2>
              <p className="text-sm font-sans text-neutral-700 leading-relaxed mb-6">
                To deliver a reliable internship outcome within scope, I used an Impact vs. Complexity matrix to separate core MVP features from deferred ideas:
              </p>

              {/* 2x2 Grid Visual */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                
                <div className="p-4 bg-emerald-50 border-2 border-emerald-400">
                  <div className="font-bold text-emerald-900 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                    <span>P0: Core MVP (High Value, Feasible)</span>
                    <span className="text-[10px] bg-emerald-200 text-emerald-900 px-2 py-0.5 font-mono">BUILT</span>
                  </div>
                  <ul className="space-y-1.5 text-neutral-800 mt-2">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>Natural language intent & item extraction</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>Missing detail clarification prompts</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                      <span>Itemized pricing summary & quick confirm</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-300">
                  <div className="font-bold text-amber-900 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                    <span>P1: Fast Follow-up (High Value, Medium Effort)</span>
                    <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 font-mono">V1.5</span>
                  </div>
                  <ul className="space-y-1.5 text-neutral-800 mt-2">
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                      <span>Automated order status notification on dispatch</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                      <span>Repeat customer address caching</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-neutral-100 border border-neutral-300">
                  <div className="font-bold text-neutral-800 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                    <span>P2: Deferred (Low Priority for MVP)</span>
                    <span className="text-[10px] bg-neutral-300 text-neutral-800 px-2 py-0.5 font-mono">DEFERRED</span>
                  </div>
                  <ul className="space-y-1.5 text-neutral-600 mt-2">
                    <li className="flex items-start gap-1.5">
                      <X className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                      <span>Loyalty points & coupon code redemption</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <X className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" />
                      <span>Voice message transcription & audio orders</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-neutral-100 border border-neutral-300">
                  <div className="font-bold text-neutral-800 text-sm mb-1 uppercase tracking-wider flex items-center justify-between">
                    <span>Why Scope Was Cut</span>
                    <span className="text-[10px] bg-neutral-300 text-neutral-800 px-2 py-0.5 font-mono">RATIONALE</span>
                  </div>
                  <p className="text-neutral-700 mt-2 leading-relaxed">
                    Adding coupons and audio increased prompt hallucination risks. Prioritizing order clarity and confirmation speed protected the core customer experience.
                  </p>
                </div>

              </div>
            </div>

            {/* Authentic PM Learnings */}
            <div className="bg-[#FAF9F6] border-2 border-neutral-800 p-6 sm:p-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#B87333] mb-3">
                Key Product Management Takeaways
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
                <div className="p-3.5 bg-white border border-neutral-300">
                  <strong className="text-neutral-900 block mb-1">1. LLMs Need Strict Boundaries</strong>
                  <p className="text-neutral-700 leading-relaxed">
                    AI isn't a silver bullet. Free-form generation causes order errors; constraining outputs to JSON schemas produced reliable business logic.
                  </p>
                </div>

                <div className="p-3.5 bg-white border border-neutral-300">
                  <strong className="text-neutral-900 block mb-1">2. Optimize for User Effort</strong>
                  <p className="text-neutral-700 leading-relaxed">
                    Customers won't read long bot messages. Short 1-sentence questions with numbered choices cut order abandonment dramatically.
                  </p>
                </div>

                <div className="p-3.5 bg-white border border-neutral-300">
                  <strong className="text-neutral-900 block mb-1">3. Observe Real Transcripts</strong>
                  <p className="text-neutral-700 leading-relaxed">
                    Testing with synthetic prompts is deceiving. Real chat logs revealed abbreviations and multi-part messages that reshaped the entire architecture.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Bottom Pagination */}
        <div className="mt-12 pt-8 border-t border-neutral-200 flex items-center justify-between">
          <Link
            to="/work"
            className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Projects
          </Link>

          <Link
            to="/work/smartrecap"
            className="text-xs font-sans font-bold uppercase tracking-wider text-[#B87333] hover:underline inline-flex items-center gap-1.5"
          >
            Next: SkillMe — SmartRecap Case Study <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
