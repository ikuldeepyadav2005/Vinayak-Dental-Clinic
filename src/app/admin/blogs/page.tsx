"use client";

import React, { useState } from "react";
import { BookOpen, Plus, Trash2, Edit3, Save, CheckCircle2, Eye, X } from "lucide-react";
import { useData } from "@/context/DataContext";
import { BlogPost } from "@/data/blogsData";

export default function AdminBlogsPage() {
  const { blogs, addBlog, updateBlog, deleteBlog } = useData();
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isNew, setIsNew] = useState(false);

  const handleCreateNew = () => {
    const newArticle: BlogPost = {
      id: `blog-${Date.now()}`,
      slug: `new-article-${Date.now()}`,
      title: "New Dental Care Article Title",
      category: "Oral Care",
      author: "Dr. Ruchi Jain",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      readTime: "5 min read",
      summary: "Short summary of the new dental article...",
      imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
      tags: ["Oral Hygiene", "Dental Care"],
      content: "Write the full content of your article here using markdown formatting..."
    };
    setEditingBlog(newArticle);
    setIsNew(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;

    if (isNew) {
      addBlog(editingBlog);
    } else {
      updateBlog(editingBlog);
    }
    setEditingBlog(null);
  };

  return (
    <div className="space-y-6 pb-12">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sky-500" />
            Dental Blog & Article CMS
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Publish educational articles, manage categories, tags, and search engine metadata.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create New Article
        </button>
      </div>

      {/* Blog List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((post) => (
          <div key={post.id} className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between p-5 space-y-4">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.imageUrl} alt={post.title} className="w-full h-40 object-cover rounded-2xl mb-3" />
              <span className="text-[10px] font-bold text-sky-600 bg-sky-50 dark:bg-slate-800 px-2.5 py-1 rounded-md uppercase">
                {post.category}
              </span>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-2 line-clamp-2">{post.title}</h3>
              <p className="text-xs text-slate-500 line-clamp-2 mt-1">{post.summary}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-slate-400">{post.date}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingBlog(post);
                    setIsNew(false);
                  }}
                  className="p-1.5 rounded-lg bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 hover:bg-sky-100"
                  title="Edit Blog"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteBlog(post.id)}
                  className="p-1.5 rounded-lg bg-red-50 dark:bg-slate-800 text-red-600 dark:text-red-400 hover:bg-red-100"
                  title="Delete Blog"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Create Blog Modal */}
      {editingBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-2xl shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                {isNew ? "Create New Article" : "Edit Blog Article"}
              </h3>
              <button onClick={() => setEditingBlog(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  value={editingBlog.title}
                  onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Category</label>
                  <select
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value as any })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="Oral Care">Oral Care</option>
                    <option value="Treatments">Treatments</option>
                    <option value="Prevention">Prevention</option>
                    <option value="Kids Care">Kids Care</option>
                    <option value="Guides">Guides</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Author</label>
                  <input
                    type="text"
                    value={editingBlog.author}
                    onChange={(e) => setEditingBlog({ ...editingBlog, author: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Featured Image URL</label>
                <input
                  type="text"
                  value={editingBlog.imageUrl}
                  onChange={(e) => setEditingBlog({ ...editingBlog, imageUrl: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Summary</label>
                <textarea
                  rows={2}
                  value={editingBlog.summary}
                  onChange={(e) => setEditingBlog({ ...editingBlog, summary: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Full Article Content</label>
                <textarea
                  rows={8}
                  value={editingBlog.content}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono leading-relaxed"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold flex items-center justify-center gap-2 shadow-md"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Article</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingBlog(null)}
                  className="py-3 px-5 rounded-xl bg-slate-200 dark:bg-slate-800 font-bold"
                >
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
