"use client";

import React from "react";
import { X, CheckCircle2, Clock, Calendar, Sparkles, ShieldCheck, ChevronRight } from "lucide-react";
import { ServiceItem } from "@/data/servicesData";

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBook: (treatmentTitle: string) => void;
}

export default function ServiceDetailModal({
  service,
  onClose,
  onBook
}: ServiceDetailModalProps) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-cyan-600 text-white p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-2">
            {service.category} Dentistry
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">{service.title}</h2>
          <div className="flex items-center gap-4 mt-2 text-xs text-cyan-100 font-semibold">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-cyan-200" />
              Duration: {service.duration}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-200 font-bold text-sm">
              Starting from {service.startingPrice}
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-300">
          
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              Treatment Overview
            </h3>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">
              {service.fullDesc}
            </p>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-500" />
              Key Patient Benefits
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-2xl bg-sky-50/70 dark:bg-slate-800/60 border border-sky-100 dark:border-slate-700/60">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Procedure */}
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-500" />
              Step-by-Step Clinical Procedure
            </h3>
            <div className="space-y-2.5">
              {service.procedureSteps.map((step, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                  <span className="w-7 h-7 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 text-white font-black text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400">Estimated Cost</span>
            <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">
              {service.startingPrice}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-300"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBook(service.title);
              }}
              className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white font-bold text-xs flex items-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              Book {service.title.split(" ")[0]}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
