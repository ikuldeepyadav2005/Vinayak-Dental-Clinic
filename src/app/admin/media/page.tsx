"use client";

import React, { useState } from "react";
import { FolderKanban, Upload, Search, Trash2, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { useData } from "@/context/DataContext";

export default function AdminMediaPage() {
  const { media, addMedia, deleteMedia } = useData();
  const [selectedFolder, setSelectedFolder] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filteredMedia = media.filter(m => {
    const matchesFolder = selectedFolder === "All" || m.folder === selectedFolder;
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const handleUploadSimulate = () => {
    addMedia({
      name: `uploaded_photo_${Date.now()}.jpg`,
      url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      folder: "Gallery",
      size: "1.4 MB"
    });
  };

  return (
    <div className="space-y-6 pb-12">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-sky-500" />
            Media Library & Assets Manager
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Upload, organize into folders, and manage site images and media files.
          </p>
        </div>

        <button
          onClick={handleUploadSimulate}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-2 shadow-md"
        >
          <Upload className="w-4 h-4" />
          Upload Asset
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search media files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          {["All", "Banners", "Doctors", "Gallery", "Treatments"].map(folder => (
            <button
              key={folder}
              onClick={() => setSelectedFolder(folder)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                selectedFolder === folder
                  ? "bg-sky-600 text-white font-bold"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {folder}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMedia.map((file) => (
          <div key={file.id} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm p-3 space-y-2 group">
            <div className="relative h-36 rounded-xl overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file.url} alt={file.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <button
                onClick={() => deleteMedia(file.id)}
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow"
                title="Delete Media"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div>
              <p className="font-bold text-xs text-slate-900 dark:text-white truncate">{file.name}</p>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mt-0.5">
                <span>{file.folder}</span>
                <span>{file.size}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
