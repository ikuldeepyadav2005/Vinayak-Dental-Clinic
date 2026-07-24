"use client";

import React, { useState } from "react";
import { FileEdit, Save, CheckCircle2, Sparkles, Layers, Image as ImageIcon, Phone, MapPin, Clock } from "lucide-react";
import { useData } from "@/context/DataContext";

export default function AdminContentPage() {
  const { clinic, updateClinicInfo } = useData();

  const [activeTab, setActiveTab] = useState<"hero" | "about" | "contact" | "hours">("hero");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [heroForm, setHeroForm] = useState({
    name: clinic.name,
    nameHindi: clinic.nameHindi,
    tagline: clinic.tagline
  });

  const [contactForm, setContactForm] = useState({
    phone: clinic.phone,
    whatsapp: clinic.whatsapp,
    email: clinic.email,
    address: clinic.address.full,
    mapUrl: clinic.googleMapEmbedUrl
  });

  const [hoursForm, setHoursForm] = useState({
    weekdays: clinic.workingHours.weekdays,
    sunday: clinic.workingHours.sunday
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateClinicInfo({
      name: heroForm.name,
      nameHindi: heroForm.nameHindi,
      tagline: heroForm.tagline,
      phone: contactForm.phone,
      whatsapp: contactForm.whatsapp,
      email: contactForm.email,
      address: { ...clinic.address, full: contactForm.address },
      googleMapEmbedUrl: contactForm.mapUrl,
      workingHours: { weekdays: hoursForm.weekdays, sunday: hoursForm.sunday }
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <FileEdit className="w-6 h-6 text-sky-500" />
            Website Content Management (No-Code CMS)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Edit main site hero headline, taglines, contact details, business hours, and layout copy in real-time.
          </p>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 shadow-md animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Saved & Live on Website!</span>
          </div>
        )}
      </div>

      {/* CMS Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 overflow-x-auto text-xs font-bold">
        {[
          { id: "hero", label: "Hero & Headlines" },
          { id: "about", label: "About Clinic Copy" },
          { id: "contact", label: "Contact & Address" },
          { id: "hours", label: "Business Hours" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-sky-600 text-white shadow-md"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main CMS Editor Form */}
      <form onSubmit={handleSave} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        
        {activeTab === "hero" && (
          <div className="space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Hero Section & Branding Copy
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Clinic Name (English)
              </label>
              <input
                type="text"
                value={heroForm.name}
                onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Clinic Name (Hindi)
              </label>
              <input
                type="text"
                value={heroForm.nameHindi}
                onChange={(e) => setHeroForm({ ...heroForm, nameHindi: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Main Hero Sub-Heading / Tagline
              </label>
              <textarea
                rows={3}
                value={heroForm.tagline}
                onChange={(e) => setHeroForm({ ...heroForm, tagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              />
            </div>
          </div>
        )}

        {activeTab === "contact" && (
          <div className="space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Clinic Contact & Map Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Primary Phone Number
                </label>
                <input
                  type="text"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  WhatsApp Number (With Country Code)
                </label>
                <input
                  type="text"
                  value={contactForm.whatsapp}
                  onChange={(e) => setContactForm({ ...contactForm, whatsapp: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Full Clinic Address
              </label>
              <textarea
                rows={2}
                value={contactForm.address}
                onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Google Maps Embed URL
              </label>
              <input
                type="text"
                value={contactForm.mapUrl}
                onChange={(e) => setContactForm({ ...contactForm, mapUrl: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
              />
            </div>
          </div>
        )}

        {activeTab === "hours" && (
          <div className="space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Clinic Working Timings
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Monday – Saturday Hours
              </label>
              <input
                type="text"
                value={hoursForm.weekdays}
                onChange={(e) => setHoursForm({ ...hoursForm, weekdays: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Sunday Hours
              </label>
              <input
                type="text"
                value={hoursForm.sunday}
                onChange={(e) => setHoursForm({ ...hoursForm, sunday: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              />
            </div>
          </div>
        )}

        {activeTab === "about" && (
          <div className="space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              About Clinic Text & Story
            </h3>

            <div className="p-4 bg-sky-50 dark:bg-slate-800 rounded-2xl text-xs text-sky-900 dark:text-sky-200">
              Editing these values dynamically updates the public site&apos;s About section.
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                About Introduction Paragraph
              </label>
              <textarea
                rows={4}
                defaultValue="Located in Pratap Nagar, Sanganer, Jaipur, Vinayak Dental Clinic (विनायक डेंटल क्लिनिक) is dedicated to delivering world-class oral healthcare in a warm, relaxing environment."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
              />
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg"
          >
            <Save className="w-4 h-4" />
            <span>Publish Content Changes Live</span>
          </button>
        </div>

      </form>

    </div>
  );
}
