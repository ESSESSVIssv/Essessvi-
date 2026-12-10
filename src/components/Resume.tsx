/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { 
  Download, 
  ArrowLeft, 
  Printer, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  Check,
  ExternalLink,
  FileText,
  Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../constants';

export default function Resume() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [viewMode, setViewMode] = useState<'document' | 'pdf'>('document');

  const handlePrint = () => {
    window.print();
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 15, 160));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 15, 75));
  const handleResetZoom = () => setZoomLevel(100);

  return (
    <div className="min-h-screen bg-[#F4F4F5] py-10 md:py-16 px-3 sm:px-6 md:px-12 font-sans text-neutral-900 selection:bg-[#B87333] selection:text-white">
      
      {/* Top Header & Interactive Action Bar (Hidden during print) */}
      <div className="max-w-4xl mx-auto mb-8 print-hide">
        <div className="flex items-center justify-between gap-4 mb-5">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-neutral-600 hover:text-[#B87333] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold uppercase tracking-wider rounded-xs">
              <Check className="w-3 h-3" /> Official Updated Resume PDF
            </span>
          </div>
        </div>

        {/* Action Panel */}
        <div className="bg-white border border-neutral-200 shadow-xs p-5 md:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="text-[11px] font-sans uppercase tracking-widest text-[#B87333] font-bold mb-1">
                Official Resume Document
              </div>
              <h1 className="text-2xl md:text-3xl font-display font-black tracking-tight text-neutral-900">
                <span className="text-[#B87333]">Essessvi Vadlamudi</span> — Resume
              </h1>
              <p className="text-xs md:text-sm text-neutral-600 mt-1 max-w-xl">
                Official 1-page resume of Essessvi Vadlamudi, Aspiring Product Manager. Available to view as an interactive document or download as vector PDF.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <a 
                href="/Essessvi_Vadlamudi_Resume.pdf"
                download="Essessvi_Vadlamudi_Resume.pdf"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-[#B87333] text-white font-sans font-bold text-xs uppercase tracking-wider hover:bg-[#A0622A] transition-colors shadow-2xs cursor-pointer"
                title="Download original vector PDF"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <a 
                href="/Essessvi_Vadlamudi_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white border border-neutral-300 text-neutral-700 font-sans font-bold text-xs uppercase tracking-wider hover:border-[#B87333] hover:text-[#B87333] transition-colors shadow-2xs"
                title="Open PDF in a new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Open PDF</span>
              </a>

              <button 
                onClick={handlePrint}
                className="hidden sm:flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white border border-neutral-300 text-neutral-700 font-sans font-bold text-xs uppercase tracking-wider hover:border-[#B87333] hover:text-[#B87333] transition-colors shadow-2xs cursor-pointer"
                title="Print Document"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* View Mode & Zoom Controls */}
          <div className="mt-5 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
            
            {/* Toggle View Mode */}
            <div className="flex items-center gap-1.5 bg-neutral-100 p-1 border border-neutral-200">
              <button
                onClick={() => setViewMode('document')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-sans font-bold cursor-pointer transition-colors ${
                  viewMode === 'document' 
                    ? 'bg-white text-neutral-900 shadow-2xs' 
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-[#B87333]" />
                <span>Document View</span>
              </button>

              <button
                onClick={() => setViewMode('pdf')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-sans font-bold cursor-pointer transition-colors ${
                  viewMode === 'pdf' 
                    ? 'bg-white text-neutral-900 shadow-2xs' 
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5 text-[#B87333]" />
                <span>Original PDF Viewer</span>
              </button>
            </div>

            {/* Zoom Controls (only shown for document view) */}
            {viewMode === 'document' && (
              <div className="flex items-center gap-2 text-xs font-sans text-neutral-600">
                <span className="hidden sm:inline text-neutral-400">Zoom:</span>
                <button 
                  onClick={handleZoomOut}
                  className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-white border border-neutral-200 hover:bg-neutral-50 cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-[40px] text-center font-mono font-semibold text-neutral-800">
                  {zoomLevel}%
                </span>
                <button 
                  onClick={handleZoomIn}
                  className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center bg-white border border-neutral-200 hover:bg-neutral-50 cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={handleResetZoom}
                  className="px-2.5 py-1.5 sm:py-1 bg-white border border-neutral-200 hover:bg-neutral-50 text-[11px] font-semibold cursor-pointer flex items-center gap-1"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* VIEWPORT AREA: EMBEDDED PDF MODE */}
      {viewMode === 'pdf' && (
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white border border-neutral-300 shadow-md p-2">
            <iframe 
              src="/Essessvi_Vadlamudi_Resume.pdf#toolbar=1&navpanes=0" 
              title="Essessvi Vadlamudi Resume PDF"
              className="w-full h-[850px] border-none"
            />
          </div>
          <div className="text-center mt-4">
            <a 
              href="/Essessvi_Vadlamudi_Resume.pdf" 
              download="Essessvi_Vadlamudi_Resume.pdf"
              className="text-xs font-sans font-bold text-[#B87333] hover:underline inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Direct link to download Essessvi_Vadlamudi_Resume.pdf (13 KB)
            </a>
          </div>
        </div>
      )}

      {/* VIEWPORT AREA: DOCUMENT REPLICA MODE */}
      {viewMode === 'document' && (
        <div className="max-w-4xl mx-auto overflow-x-auto pb-12 print:p-0 print:m-0 print:max-w-none print:overflow-visible">
          
          <div 
            className="flex justify-center transition-transform origin-top min-w-full"
            style={{ transform: zoomLevel !== 100 ? `scale(${zoomLevel / 100})` : 'none' }}
          >
            <div 
              ref={resumeRef}
              id="resume-document-container"
              className="print-page w-full max-w-[820px] bg-white border border-neutral-300 shadow-md p-6 sm:p-9 md:p-11 text-black leading-snug print:border-none print:shadow-none print:p-0"
              style={{
                fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif'
              }}
            >
              {/* 1. HEADER */}
              <div className="text-center pb-2 mb-3">
                <h1 className="text-2xl sm:text-[30px] font-bold tracking-normal text-black mb-1 leading-tight">
                  Essessvi Vadlamudi
                </h1>
                <div className="text-[13px] sm:text-[14px] text-black mb-1.5 font-normal">
                  Aspiring Product Manager
                </div>
                
                {/* Contact Line with Clickable Links */}
                <div className="text-[10px] sm:text-[11px] text-black flex flex-wrap justify-center items-center gap-x-2 gap-y-0.5">
                  <a href="tel:9392964456" className="text-black hover:underline">
                    9392964456
                  </a>
                  <span>◇</span>
                  <a href="mailto:vessessvi2005@gmail.com" className="text-black hover:underline">
                    vessessvi2005@gmail.com
                  </a>
                  <span>◇</span>
                  <span>Chittoor, Andhra Pradesh, India</span>
                  <span>◇</span>
                  <a 
                    href="https://linkedin.com/in/essessvi-vadlamudi" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-black hover:underline"
                  >
                    LinkedIn
                  </a>
                  <span>◇</span>
                  <a 
                    href="https://github.com/vessessvi" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-black hover:underline"
                  >
                    GitHub
                  </a>
                  <span>◇</span>
                  <a 
                    href="https://ais-pre-kgvfukpkgrg6ymk6xigkuz-772909933897.asia-southeast1.run.app/work" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-black hover:underline"
                  >
                    Portfolio (Work)
                  </a>
                </div>
              </div>

              {/* 2. SUMMARY */}
              <div className="mb-3">
                <div className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 text-black">
                  SUMMARY
                </div>
                <p className="text-[10.5px] sm:text-[11px] leading-relaxed text-black text-justify">
                  Aspiring Product Manager with hands-on experience building AI-powered WhatsApp workflows and three user-research-driven product projects. Skilled at identifying user problems, researching markets and competitors, mapping user journeys, and defining MVP features. Focused on using AI and automation to solve practical, real-world problems.
                </p>
              </div>

              {/* 3. EXPERIENCE */}
              <div className="mb-3">
                <div className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 text-black">
                  EXPERIENCE
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-[11.5px] font-bold text-black">
                      AI Workflow Engineer
                    </span>
                    <span className="text-[10.5px] font-bold text-black">
                      Dec '25 — Apr '26
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-[10.5px] text-neutral-800 mb-1">
                    <span>AgentRoomAI</span>
                    <span>Chittoor, Andhra Pradesh</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[10px] sm:text-[10.5px] text-black space-y-1 leading-snug">
                    <li>Identified customer friction across incomplete orders, unclear messages, confirmations, and support requests, including key ordering edge cases.</li>
                    <li>Designed and built AI-powered WhatsApp workflows using n8n, OpenAI, and WhatsApp Business API to understand customer intent, automate repetitive interactions, and generate real-time responses.</li>
                    <li>Tested and iterated workflows based on observed user interactions, making the ordering process faster, simpler, and more reliable.</li>
                  </ul>
                </div>
              </div>

              {/* 4. SKILLS */}
              <div className="mb-3">
                <div className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 text-black">
                  SKILLS
                </div>
                <div className="text-[10px] sm:text-[10.5px] leading-relaxed text-black space-y-1">
                  <div>
                    <span className="font-bold">Product Management :</span> User Research, Product Discovery, Problem Framing, Customer Journey Mapping, Market Research, Market Analysis, Product Analysis, MVP Definition, Prototyping, Process Automation, Competitor Analysis, Feature Analysis
                  </div>
                  <div>
                    <span className="font-bold">AI & Tools :</span> APIs, LLMs, OpenAI, Google AI Studio, Gemini API, WhatsApp Business API, Prompt Engineering, Workflow Automation, Notion
                  </div>
                  <div>
                    <span className="font-bold">Technical Skills :</span> SQL, Google Sheets
                  </div>
                  <div>
                    <span className="font-bold">Soft Skills :</span> Communication, Problem Solving, Analytical Thinking, Teamwork, Adaptability, Quick Learning
                  </div>
                </div>
              </div>

              {/* 5. PROJECTS */}
              <div className="mb-3">
                <div className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 text-black">
                  PROJECTS
                </div>

                {/* SparexChange */}
                <div className="mb-2">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="text-[11.5px] font-bold text-black">
                      SparexChange{' '}
                      <a
                        href="https://sparexchange-tau.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-normal text-[#B87333] underline ml-1"
                      >
                        [Live Prototype]
                      </a>
                    </span>
                    <span className="text-[10.5px] font-bold text-black">
                      Jan '25 — Mar '25
                    </span>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[10px] sm:text-[10.5px] text-black space-y-0.5 leading-snug">
                    <li>Conducted market research and competitor analysis to identify customer needs, market gaps, and friction points in the automobile spare-parts buying journey.</li>
                    <li>Mapped user journeys and prioritized product features based on user needs and business requirements, defining an MVP focused on spare-part discovery, inventory visibility, and transaction management.</li>
                    <li>Designed an OTP-based payment and verification flow to improve transaction reliability and create a smoother customer experience.</li>
                  </ul>
                </div>

                {/* Mango Farmer Token System */}
                <div className="mb-2">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="text-[11.5px] font-bold text-black">
                      Mango Farmer Token System{' '}
                      <a
                        href="https://farmer-token.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-normal text-[#B87333] underline ml-1"
                      >
                        [Live Prototype]
                      </a>
                    </span>
                    <span className="text-[10.5px] font-bold text-black">
                      Mar '26 — May '26
                    </span>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[10px] sm:text-[10.5px] text-black space-y-0.5 leading-snug">
                    <li>Conducted field-based user research by observing farmers and factory staff and speaking directly with farmers to understand their day-to-day challenges with token and queue processes.</li>
                    <li>Mapped the existing workflow and identified friction and visibility gaps, translating field observations into product opportunities.</li>
                    <li>Designed a simple app-based workflow for token management and process visibility, focusing on an intuitive user experience for users with varying levels of technical familiarity.</li>
                  </ul>
                </div>

                {/* JobLence */}
                <div className="mb-1">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="text-[11.5px] font-bold text-black">
                      JobLence{' '}
                      <a
                        href="https://joblens-ten.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-normal text-[#B87333] underline ml-1"
                      >
                        [Live Prototype]
                      </a>
                    </span>
                    <span className="text-[10.5px] font-bold text-black">
                      May '26 — Jun '26
                    </span>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-[10px] sm:text-[10.5px] text-black space-y-0.5 leading-snug">
                    <li>Identified job-search friction among students and early-career candidates.</li>
                    <li>Analysed the job-discovery journey and designed a simplified experience.</li>
                    <li>Defined core MVP features around job search, filtering, and relevance to improve the overall discovery experience.</li>
                  </ul>
                </div>
              </div>

              {/* 6. EDUCATION */}
              <div className="mb-3">
                <div className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 text-black">
                  EDUCATION
                </div>
                
                <div className="space-y-1 text-[10.5px] sm:text-[11px]">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-black">
                      B. Tech CSE, The Apollo University (GPA: 7.17)
                    </span>
                    <span className="font-bold text-black shrink-0 ml-2">
                      Oct '22 — Jun '26
                    </span>
                  </div>

                  <div className="flex justify-between items-start">
                    <span className="font-bold text-black">
                      Intermediate, Govt. Jr. College
                    </span>
                    <span className="font-bold text-black shrink-0 ml-2">
                      Jul '20 — Jun '22
                    </span>
                  </div>

                  <div className="flex justify-between items-start">
                    <span className="font-bold text-black">
                      SSC, Camford English High School
                    </span>
                    <span className="font-bold text-black shrink-0 ml-2">
                      Jun '19 — Mar '20
                    </span>
                  </div>
                </div>
              </div>

              {/* 7. CERTIFICATIONS */}
              <div>
                <div className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5 text-black">
                  CERTIFICATIONS
                </div>
                <div className="space-y-1 text-[10.5px] sm:text-[11px] text-black">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-black">
                      IBM Data Fundamentals, IBM
                    </span>
                    <span className="font-bold text-black shrink-0 ml-2">
                      Dec '25
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-black">
                      Acquiring Data AI Fundamentals, Nasscom
                    </span>
                    <span className="font-bold text-black shrink-0 ml-2">
                      Nov '24
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-black">
                      Aha! Product Management Professional Certificate, LinkedIn
                    </span>
                    <span className="font-bold text-black shrink-0 ml-2">
                      May '26
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      )}

    </div>
  );
}
