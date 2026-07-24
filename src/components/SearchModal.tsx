"use client";

import React, { useState } from "react";
import { Search, X, ChevronRight, Stethoscope, HelpCircle, User, BookOpen } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { faqsData } from "@/data/faqsData";
import { doctorsData } from "@/data/doctorsData";
import { blogsData } from "@/data/blogsData";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTreatment: (treatmentTitle: string) => void;
}

export default function SearchModal({
  isOpen,
  onClose,
  onSelectTreatment
}: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | "treatments" | "faqs" | "doctors" | "blogs">("all");

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const filteredServices = servicesData.filter(
    s => s.title.toLowerCase().includes(trimmed) || s.shortDesc.toLowerCase().includes(trimmed)
  );

  const filteredFaqs = faqsData.filter(
    f => f.question.toLowerCase().includes(trimmed) || f.answer.toLowerCase().includes(trimmed)
  );

  const filteredDoctors = doctorsData.filter(
    d => d.name.toLowerCase().includes(trimmed) || d.title.toLowerCase().includes(trimmed)
  );

  const filteredBlogs = blogsData.filter(
    b => b.title.toLowerCase().includes(trimmed) || b.summary.toLowerCase().includes(trimmed)
  );

  const handleResultClick = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 overflow-hidden">
        
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-6 h-6 text-sky-500 shrink-0 ml-2" />
          <input
            type="text"
            autoFocus
            placeholder="Search treatments (RCT, Aligners, Whitening), FAQs, Doctors..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-base outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery("")}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-200"
          >
            ESC
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 overflow-x-auto text-xs font-semibold">
          {[
            { id: "all", label: "All Results" },
            { id: "treatments", label: `Treatments (${filteredServices.length})` },
            { id: "faqs", label: `FAQs (${filteredFaqs.length})` },
            { id: "doctors", label: `Doctors (${filteredDoctors.length})` },
            { id: "blogs", label: `Blogs (${filteredBlogs.length})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setCategoryFilter(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                categoryFilter === tab.id
                  ? "bg-sky-600 text-white font-bold"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          
          {/* Treatments Section */}
          {(categoryFilter === "all" || categoryFilter === "treatments") && filteredServices.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5" />
                Treatments & Services
              </h3>
              <div className="space-y-2">
                {filteredServices.map(s => (
                  <div
                    key={s.id}
                    onClick={() => handleResultClick(() => onSelectTreatment(s.title))}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 cursor-pointer flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400">
                        {s.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {s.shortDesc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                        {s.startingPrice}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQs Section */}
          {(categoryFilter === "all" || categoryFilter === "faqs") && filteredFaqs.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                Frequently Asked Questions
              </h3>
              <div className="space-y-2">
                {filteredFaqs.map(f => (
                  <div
                    key={f.id}
                    onClick={() => handleResultClick(() => {
                      const el = document.querySelector("#faq");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    })}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-cyan-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 cursor-pointer group transition-colors"
                  >
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                      Q: {f.question}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                      {f.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Doctors Section */}
          {(categoryFilter === "all" || categoryFilter === "doctors") && filteredDoctors.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                Our Doctors
              </h3>
              <div className="space-y-2">
                {filteredDoctors.map(d => (
                  <div
                    key={d.id}
                    onClick={() => handleResultClick(() => {
                      const el = document.querySelector("#doctors");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    })}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 cursor-pointer flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-indigo-600">
                        {d.name} ({d.title})
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {d.experience} • {d.education}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Blogs Section */}
          {(categoryFilter === "all" || categoryFilter === "blogs") && filteredBlogs.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Dental Care Articles
              </h3>
              <div className="space-y-2">
                {filteredBlogs.map(b => (
                  <div
                    key={b.id}
                    onClick={() => handleResultClick(() => {
                      const el = document.querySelector("#blog");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    })}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 cursor-pointer group transition-colors"
                  >
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-emerald-600">
                      {b.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {b.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredServices.length === 0 && filteredFaqs.length === 0 && filteredDoctors.length === 0 && filteredBlogs.length === 0 && (
            <div className="py-10 text-center text-slate-400 text-sm">
              No matching dental services, FAQs, or doctors found for &ldquo;{query}&rdquo;.
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
