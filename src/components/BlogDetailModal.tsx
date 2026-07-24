"use client";

import React from "react";
import { X, Clock, Calendar, User, Tag, Share2, MessageCircle } from "lucide-react";
import { BlogPost } from "@/data/blogsData";
import { clinicInfo } from "@/data/clinicData";

interface BlogDetailModalProps {
  blog: BlogPost | null;
  onClose: () => void;
  onBook: () => void;
}

export default function BlogDetailModal({
  blog,
  onClose,
  onBook
}: BlogDetailModalProps) {
  if (!blog) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Banner Header Image */}
        <div className="relative h-48 sm:h-64 w-full shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white transition-colors backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
            <span className="inline-block px-3 py-1 rounded-full bg-sky-500/90 text-white text-xs font-bold uppercase tracking-wider mb-1">
              {blog.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-black leading-tight">
              {blog.title}
            </h2>
            <div className="flex items-center gap-4 text-xs text-slate-300 pt-1">
              <span className="flex items-center gap-1 font-semibold">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                {blog.author}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                {blog.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                {blog.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* Blog Article Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
          <div className="p-4 bg-sky-50 dark:bg-slate-800/70 rounded-2xl border-l-4 border-sky-500 italic text-slate-700 dark:text-slate-200">
            &ldquo;{blog.summary}&rdquo;
          </div>

          <div className="prose dark:prose-invert max-w-none space-y-4">
            {blog.content.split("\n\n").map((paragraph, idx) => {
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={idx} className="text-lg font-black text-slate-900 dark:text-white pt-2">
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              if (paragraph.startsWith("1. ") || paragraph.startsWith("- ")) {
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-1 font-medium text-slate-700 dark:text-slate-300">
                    {paragraph.split("\n").map((li, i) => (
                      <li key={i}>{li.replace(/^[0-9]+\.\s+|^-\s+/, "")}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-sm">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="pt-4 flex items-center gap-2 flex-wrap border-t border-slate-100 dark:border-slate-800">
            <Tag className="w-4 h-4 text-sky-500" />
            {blog.tags.map((tag, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold">
                #{tag}
              </span>
            ))}
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Written by Expert Dentists at Vinayak Dental Clinic
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onBook();
              }}
              className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-bold text-xs hover:from-sky-700 shadow-md"
            >
              Book Dental Consultation
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
