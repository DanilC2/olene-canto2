"use client";

import React from "react";
import { Quote } from "lucide-react";

export default function FounderMessageSection() {
  return (
    <section
      id="founder-message"
      className="py-20 sm:py-24 lg:py-32 bg-[#09090b] text-white relative overflow-hidden border-b border-zinc-800"
    >
      {/* Subtle Warm Luxury Glows */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-amber-500/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-[#d9b578]/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Managing Director's Message */}
        <div className="space-y-8 sm:space-y-10 rounded-2xl border border-white/10 bg-zinc-950/70 p-6 sm:p-8 lg:p-12 shadow-xl">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 text-[#d9b578]">
                <Quote className="w-5 h-5 text-[#d9b578]" />
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#d9b578]">
                  MANAGING DIRECTOR&apos;S MESSAGE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif-luxury font-medium text-white leading-[1.18]">
                A Collective Devotion to <br className="hidden sm:block" />
                <span className="italic text-[#d9b578] font-normal">
                  Hospitality & Quality
                </span>
              </h2>
            </div>

            <div className="relative">
              <Quote className="w-14 h-14 text-[#d9b578]/15 absolute -top-2 right-0 pointer-events-none" />
              <blockquote>
                <p className="text-lg sm:text-xl lg:text-2xl font-serif-luxury italic text-[#f4efe6] leading-relaxed sm:leading-[1.7]">
                  &ldquo;Olene Canto is all about the combined efforts of chefs, cooks, servers, farmers, and all other stakeholders and I see that partnership extending to our guests by providing the highest quality food and service in a warm and welcoming environment.&rdquo;
                </p>
              </blockquote>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-3">
              <p className="text-base font-bold text-white tracking-wide font-sans-clean">
                Ashik K V
              </p>
              <p className="text-xs text-[#d9b578] font-semibold tracking-wider uppercase">
                Managing Director, Olene Foods Pvt. Ltd.
              </p>
            </div>
        </div>
      </div>
    </section>
  );
}
