"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Plus, Trash2, CheckCircle2, Upload, Sparkles } from "lucide-react";
import { useData } from "@/context/DataContext";

export default function AdminGalleryPage() {
  const { smileGallery, photosGallery } = useData();
  const [activeTab, setActiveTab] = useState<"beforeAfter" | "photos">("beforeAfter");

  return (
    <div className="space-y-6 pb-12">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-sky-500" />
            Smile & Clinic Gallery Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Upload and organize Before/After smile makeover cases, clinic infrastructure, and doctor photos.
          </p>
        </div>

        <button className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-2 shadow-md">
          <Upload className="w-4 h-4" />
          Upload New Image
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 text-xs font-bold">
        <button
          onClick={() => setActiveTab("beforeAfter")}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === "beforeAfter" ? "bg-sky-600 text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
          }`}
        >
          Before & After Smile Transformations ({smileGallery.length})
        </button>
        <button
          onClick={() => setActiveTab("photos")}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === "photos" ? "bg-sky-600 text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
          }`}
        >
          Clinic Facilities & Tour ({photosGallery.length})
        </button>
      </div>

      {activeTab === "beforeAfter" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {smileGallery.map((item) => (
            <div key={item.id} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{item.title}</h3>
                <span className="text-[10px] font-bold text-sky-600 bg-sky-50 dark:bg-slate-800 px-2 py-0.5 rounded">{item.duration}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 h-44 rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.beforeImage} alt="Before" className="w-full h-full object-cover" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.afterImage} alt="After" className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-slate-500">{item.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photosGallery.map((photo) => (
            <div key={photo.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm p-3 space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.imageUrl} alt={photo.title} className="w-full h-44 object-cover rounded-xl" />
              <span className="text-[9px] font-bold uppercase text-cyan-600 bg-cyan-50 dark:bg-slate-800 px-2 py-0.5 rounded">{photo.category}</span>
              <p className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{photo.title}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
