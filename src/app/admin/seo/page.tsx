"use client";

import React, { useState } from "react";
import { Search, Save, CheckCircle2, Globe, FileCode, RefreshCw } from "lucide-react";
import { clinicInfo } from "@/data/clinicData";

export default function AdminSEOPage() {
  const [seoForm, setSeoForm] = useState({
    title: "Vinayak Dental Clinic (विनायक डेंटल क्लिनिक) - Best Dentist in Pratap Nagar, Jaipur",
    description: "Vinayak Dental Clinic offers advanced dental care with modern technology & experienced dentists in Pratap Nagar, Sanganer, Jaipur. Painless Root Canal, Invisible Aligners, Dental Implants & Teeth Whitening.",
    keywords: "Vinayak Dental Clinic, Dentist in Jaipur, Dentist Pratap Nagar, Root Canal Jaipur, Clear Aligners Jaipur, Dr Ruchi Jain",
    ogImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200",
    canonical: "https://vinayakdentaljaipur.com"
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Search className="w-6 h-6 text-sky-500" />
            SEO & Search Engine Metadata Panel
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure search titles, meta descriptions, Open Graph preview tags, canonical URLs, and sitemap directives.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 shadow-md">
            <CheckCircle2 className="w-4 h-4" />
            <span>SEO Settings Updated!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
        
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
            Meta Title (Page Title Tag)
          </label>
          <input
            type="text"
            required
            value={seoForm.title}
            onChange={(e) => setSeoForm({ ...seoForm, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
            Meta Description Tag
          </label>
          <textarea
            rows={3}
            required
            value={seoForm.description}
            onChange={(e) => setSeoForm({ ...seoForm, description: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
            Focus Keywords (Comma Separated)
          </label>
          <input
            type="text"
            value={seoForm.keywords}
            onChange={(e) => setSeoForm({ ...seoForm, keywords: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
              Open Graph Image URL
            </label>
            <input
              type="text"
              value={seoForm.ogImage}
              onChange={(e) => setSeoForm({ ...seoForm, ogImage: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
              Canonical Base URL
            </label>
            <input
              type="text"
              value={seoForm.canonical}
              onChange={(e) => setSeoForm({ ...seoForm, canonical: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg"
          >
            <Save className="w-4 h-4" />
            <span>Save SEO Settings</span>
          </button>

          <button
            type="button"
            onClick={() => setSavedSuccess(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5 text-sky-500" />
            <span>Regenerate sitemap.xml</span>
          </button>
        </div>

      </form>

    </div>
  );
}
