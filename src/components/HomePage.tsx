/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { ArrowRight, FileText, ExternalLink, Bot, Users, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import profilePic from '../assets/essessvi-real-photo.jpg';

export default function HomePage() {
  return (
    <div className="w-full min-h-[calc(100vh-5rem)] bg-[#FAF9F6] text-neutral-900 selection:bg-[#B87333] selection:text-white flex items-center py-10 sm:py-16 md:py-20 font-sans">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 w-full relative">
        
        {/* Subtle ambient accent */}
        <div 
          className="absolute -top-20 -left-20 w-96 h-96 bg-[#B87333]/5 rounded-full blur-3xl pointer-events-none" 
          aria-hidden="true"
        />

        {/* Top Status Bar: Explicitly PM Internship Positioning */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-8 sm:mb-10 pb-5 sm:pb-6 border-b border-neutral-200/80">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-sans tracking-widest uppercase font-bold text-[#B87333]">
            <span className="font-extrabold">{PERSONAL_INFO.name.toUpperCase()}</span>
            <span className="text-neutral-300" aria-hidden="true">•</span>
            <span className="text-neutral-600 font-semibold tracking-normal normal-case sm:uppercase">
              Aspiring Product Manager
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-neutral-200 shadow-2xs text-[11px] font-sans font-semibold text-neutral-800 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Seeking PM Intern & APM Intern Roles</span>
          </div>
        </div>

        {/* Main 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Narrative Cards (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <span className="h-px w-6 bg-[#B87333]"></span>
              <span className="text-xs font-sans uppercase tracking-widest text-[#B87333] font-black">
                Portfolio & Product Thinking
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight text-[#B87333] leading-[1.12] mb-4 sm:mb-5 uppercase">
              Understanding Friction. Building Simple Products.
            </h1>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6 font-medium">
              B.Tech CSE graduate ('26) from The Apollo University. I focus on understanding where everyday users get stuck—through field research, direct interviews, and workflow mapping—before designing practical solutions.
            </p>

            {/* Scannable 3-Pillar Visual Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              
              <Link to="/work/agentroomai" className="bg-white border border-neutral-200 p-3.5 shadow-2xs hover:border-[#B87333] transition-colors block group">
                <div className="flex items-center justify-between text-xs font-bold text-neutral-900 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Bot className="w-4 h-4 text-[#B87333]" />
                    AI Workflows
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#B87333] group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-[11.5px] text-neutral-600 leading-relaxed">
                  Engineered automated WhatsApp order flows using n8n, OpenAI, and APIs at AgentRoomAI.
                </p>
              </Link>

              <Link to="/research/farmer-token" className="bg-white border border-neutral-200 p-3.5 shadow-2xs hover:border-[#B87333] transition-colors block group">
                <div className="flex items-center justify-between text-xs font-bold text-neutral-900 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#B87333]" />
                    Field Research
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#B87333] group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-[11.5px] text-neutral-600 leading-relaxed">
                  Conducted 12 on-site farmer interviews at market yards to map queue bottlenecks.
                </p>
              </Link>

              <Link to="/work/sparexchange" className="bg-white border border-neutral-200 p-3.5 shadow-2xs hover:border-[#B87333] transition-colors block group">
                <div className="flex items-center justify-between text-xs font-bold text-neutral-900 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#B87333]" />
                    MVP Scoping
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#B87333] group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-[11.5px] text-neutral-600 leading-relaxed">
                  Designed automotive spare-parts discovery prototype with OTP escrow handoffs.
                </p>
              </Link>

            </div>

            {/* Core Capabilities - Clean Scannable Matrix */}
            <div className="pt-4 border-t border-neutral-200 text-xs text-neutral-700 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-medium">
              <span className="font-bold text-[#B87333] uppercase tracking-wider text-[11px]">Core Skills:</span>
              <span>User Research</span>
              <span className="text-neutral-300">•</span>
              <span>Customer Journey Mapping</span>
              <span className="text-neutral-300">•</span>
              <span>Prompt Engineering</span>
              <span className="text-neutral-300">•</span>
              <span>MVP Definition</span>
              <span className="text-neutral-300">•</span>
              <span>SQL & Analytics</span>
            </div>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
              <Link
                to="/work"
                className="w-full sm:w-auto text-center justify-center px-6 py-3 bg-[#B87333] text-white font-sans font-bold text-xs uppercase tracking-wider hover:bg-neutral-900 transition-colors inline-flex items-center gap-2 shadow-xs cursor-pointer min-h-[44px]"
              >
                <span>View Visual Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/resume"
                className="w-full sm:w-auto text-center justify-center px-6 py-3 bg-white border border-neutral-300 text-neutral-900 font-sans font-bold text-xs uppercase tracking-wider hover:border-[#B87333] hover:text-[#B87333] transition-colors inline-flex items-center gap-2 shadow-2xs cursor-pointer min-h-[44px]"
              >
                <FileText className="w-4 h-4" />
                <span>View / Download Resume PDF</span>
              </Link>
            </div>

            {/* Direct Live Prototype Links */}
            <div className="mt-5 pt-4 border-t border-neutral-200/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="font-bold text-neutral-500 uppercase tracking-wider text-[11px]">
                Live Prototypes:
              </span>
              <a
                href="https://sparexchange-tau.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-neutral-800 hover:text-[#B87333] transition-colors"
              >
                <span>SpareXChange</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-neutral-300">·</span>
              <a
                href="https://farmer-token.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-neutral-800 hover:text-[#B87333] transition-colors"
              >
                <span>Mango Farmer Token</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-neutral-300">·</span>
              <a
                href="https://joblens-ten.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-neutral-800 hover:text-[#B87333] transition-colors"
              >
                <span>JobLence</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Right Column: Pristine Framed Portrait (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2">
            <div className="w-full max-w-sm sm:max-w-md bg-white border border-neutral-200 p-3.5 sm:p-4 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] relative group">
              
              {/* Photo Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 border border-neutral-200">
                <img 
                  src={profilePic || '/profile.jpg'} 
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.endsWith('/profile.jpg')) {
                      target.src = '/profile.jpg';
                    }
                  }}
                  alt="Essessvi Vadlamudi - Aspiring Product Manager" 
                  className="w-full h-full object-cover object-center filter brightness-[1.01] contrast-[1.01] transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle corner badge */}
                <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 border border-neutral-200/80 shadow-2xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="text-[10px] font-sans font-bold tracking-wider uppercase text-neutral-800">
                    Essessvi Vadlamudi
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
