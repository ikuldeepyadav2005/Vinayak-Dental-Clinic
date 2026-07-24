"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Bell, 
  Search, 
  Sun, 
  Moon, 
  User, 
  ShieldCheck, 
  Key, 
  LogOut, 
  ExternalLink,
  Sparkles,
  CheckCircle2,
  X
} from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useData } from "@/context/DataContext";

interface AdminHeaderProps {
  collapsed: boolean;
}

export default function AdminHeader({ collapsed }: AdminHeaderProps) {
  const { user, logout } = useAdminAuth();
  const { leads } = useData();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const newLeads = leads.filter(l => l.status === "New");

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordSuccess(true);
    setTimeout(() => {
      setPasswordSuccess(false);
      setShowPasswordModal(false);
      setNewPassword("");
    }, 1200);
  };

  return (
    <header className={`h-20 sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all duration-300 ${
      collapsed ? "ml-20" : "ml-64"
    }`}>
      <div className="h-full px-6 flex items-center justify-between">
        
        {/* Left Search Bar */}
        <div className="flex items-center gap-3 w-72">
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search leads, patients, treatments..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white border-0 outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Right User Actions */}
        <div className="flex items-center gap-4">
          
          {/* Main Site Link */}
          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 font-bold text-xs hover:bg-sky-100 transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          {/* Role Badge */}
          <span className="hidden md:inline-block px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 font-black text-xs uppercase tracking-wider">
            Role: {user?.role || "Admin"}
          </span>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 relative transition-colors"
            >
              <Bell className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              {newLeads.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-amber-400 text-slate-900 font-black text-[10px] flex items-center justify-center animate-pulse">
                  {newLeads.length}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    New Patient Inquiries ({newLeads.length})
                  </h4>
                  <button onClick={() => setShowNotifications(false)} className="text-slate-400">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="py-2 space-y-2 max-h-64 overflow-y-auto">
                  {newLeads.length > 0 ? (
                    newLeads.map((lead) => (
                      <Link
                        key={lead.id}
                        href="/admin/leads"
                        onClick={() => setShowNotifications(false)}
                        className="block p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <p className="font-bold text-xs text-slate-900 dark:text-white">{lead.name}</p>
                        <p className="text-[11px] text-sky-600 font-semibold">{lead.treatment}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{lead.createdAt}</p>
                      </Link>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 text-center py-4">No pending new inquiries.</p>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    href="/admin/leads"
                    onClick={() => setShowNotifications(false)}
                    className="block text-center text-xs font-bold text-sky-600 hover:underline"
                  >
                    View All Leads & Appointments
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200"}
                alt={user?.name || "Admin"}
                className="w-9 h-9 rounded-xl object-cover border-2 border-sky-500"
              />
              <div className="hidden lg:block text-left">
                <p className="font-bold text-xs text-slate-900 dark:text-white">{user?.name || "Dr. Ruchi Jain"}</p>
                <p className="text-[10px] text-slate-400 font-medium">{user?.email}</p>
              </div>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-in fade-in zoom-in-95">
                <div className="p-3 border-b border-slate-100 dark:border-slate-800">
                  <p className="font-bold text-xs text-slate-900 dark:text-white">{user?.name}</p>
                  <p className="text-[10px] text-slate-400">{user?.role} Account</p>
                </div>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    setShowPasswordModal(true);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 mt-1"
                >
                  <Key className="w-4 h-4 text-sky-500" />
                  Change Password
                </button>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    logout();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Change Account Password</h3>
              <button onClick={() => setShowPasswordModal(false)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleChangePasswordSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="Minimum 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
                >
                  {passwordSuccess ? "Password Updated!" : "Update Password"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="py-2.5 px-4 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </header>
  );
}
