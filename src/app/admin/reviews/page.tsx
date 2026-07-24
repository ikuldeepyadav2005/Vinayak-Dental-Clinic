"use client";

import React, { useState } from "react";
import { Star, Plus, Trash2, Edit3, Save, CheckCircle2, X, ExternalLink } from "lucide-react";
import { useData } from "@/context/DataContext";
import { Testimonial } from "@/data/testimonialsData";

export default function AdminReviewsPage() {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useData();
  const [editingReview, setEditingReview] = useState<Testimonial | null>(null);
  const [isNew, setIsNew] = useState(false);

  const handleCreateNew = () => {
    const newRev: Testimonial = {
      id: `rev-${Date.now()}`,
      name: "Patient Name",
      location: "Pratap Nagar, Jaipur",
      rating: 5,
      date: "Just now",
      treatment: "Dental Consultation",
      review: "Write the patient review quote here...",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    };
    setEditingReview(newRev);
    setIsNew(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview) return;
    if (isNew) addTestimonial(editingReview);
    else updateTestimonial(editingReview);
    setEditingReview(null);
  };

  return (
    <div className="space-y-6 pb-12">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
            Patient Reviews Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage Google reviews, feature top patient testimonials, and update rating scores.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-2 shadow-md"
        >
          <Plus className="w-4 h-4" />
          Add Patient Review
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((item) => (
          <div key={item.id} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                  Verified Google Review
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed mt-3">
                &ldquo;{item.review}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-xs text-slate-900 dark:text-white">{item.name}</p>
                <p className="text-[10px] text-slate-400">{item.location} • {item.treatment}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingReview(item);
                    setIsNew(false);
                  }}
                  className="p-1.5 rounded-lg bg-sky-50 dark:bg-slate-800 text-sky-600 hover:bg-sky-100"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteTestimonial(item.id)}
                  className="p-1.5 rounded-lg bg-red-50 dark:bg-slate-800 text-red-600 hover:bg-red-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {isNew ? "Add Patient Review" : "Edit Review"}
              </h3>
              <button onClick={() => setEditingReview(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Patient Name</label>
                <input
                  type="text"
                  required
                  value={editingReview.name}
                  onChange={(e) => setEditingReview({ ...editingReview, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Treatment & Location</label>
                <input
                  type="text"
                  value={editingReview.treatment}
                  onChange={(e) => setEditingReview({ ...editingReview, treatment: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Review Content</label>
                <textarea
                  rows={3}
                  required
                  value={editingReview.review}
                  onChange={(e) => setEditingReview({ ...editingReview, review: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 py-2.5 rounded-xl bg-sky-600 text-white font-bold text-xs">
                  Save Review
                </button>
                <button type="button" onClick={() => setEditingReview(null)} className="py-2.5 px-4 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
