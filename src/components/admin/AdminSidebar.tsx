"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileEdit, 
  BookOpen, 
  Image as ImageIcon, 
  Search, 
  FolderKanban, 
  Star, 
  Settings, 
  Bell, 
  UserCheck, 
  ShieldAlert, 
  Database, 
  BarChart3, 
  LogOut,
  ExternalLink,
  ChevronLeft
} from "lucide-react";
import { useAdminAuth } from "@/context/AdminAuthContext";

interface AdminSidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export default function AdminSidebar({ collapsed, setCollapsed }: AdminSidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAdminAuth();

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Leads Management", href: "/admin/leads", icon: Users, badge: "New" },
    { name: "Appointments", href: "/admin/appointments", icon: Calendar },
    { name: "Website Content (CMS)", href: "/admin/content", icon: FileEdit },
    { name: "Blogs & Articles", href: "/admin/blogs", icon: BookOpen },
    { name: "Smile & Clinic Gallery", href: "/admin/gallery", icon: ImageIcon },
    { name: "SEO Settings", href: "/admin/seo", icon: Search },
    { name: "Media Library", href: "/admin/media", icon: FolderKanban },
    { name: "Patient Reviews", href: "/admin/reviews", icon: Star },
    { name: "Clinic Settings", href: "/admin/settings", icon: Settings },
    { name: "User Roles (RBAC)", href: "/admin/users", icon: UserCheck },
    { name: "Security & Audit Logs", href: "/admin/security", icon: ShieldAlert },
    { name: "Backup & Analytics", href: "/admin/analytics", icon: BarChart3 }
  ];

  return (
    <aside className={`fixed left-0 top-0 bottom-0 z-40 bg-slate-900 text-slate-300 border-r border-slate-800 transition-all duration-300 flex flex-col justify-between ${
      collapsed ? "w-20" : "w-64"
    }`}>
      
      {/* Brand Header */}
      <div>
        <div className="h-20 flex items-center justify-between px-4 border-b border-slate-800">
          {!collapsed ? (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-sky-600 text-white flex items-center justify-center font-bold shadow-md">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8.5 2 6 3.5 6 6c0 2.5 1 5 1.5 7.5S8.5 19 10 21c1.5 2 2.5 1 3.5 0s1.5-1 3-3.5 1.5-6.5 1.5-9C18 3.5 15.5 2 12 2zm0 15c-1.5 0-2.5-3-3-5.5S8 6 12 6s2.5 3 3 5.5-1.5 5.5-3 5.5z"/>
                </svg>
              </div>
              <div>
                <h1 className="font-extrabold text-sm text-white tracking-wide">Vinayak CMS</h1>
                <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Admin Portal</p>
              </div>
            </div>
          ) : (
            <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-tr from-cyan-500 to-sky-600 text-white flex items-center justify-center font-bold">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C8.5 2 6 3.5 6 6c0 2.5 1 5 1.5 7.5S8.5 19 10 21c1.5 2 2.5 1 3.5 0s1.5-1 3-3.5 1.5-6.5 1.5-9C18 3.5 15.5 2 12 2zm0 15c-1.5 0-2.5-3-3-5.5S8 6 12 6s2.5 3 3 5.5-1.5 5.5-3 5.5z"/>
              </svg>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft className={`w-5 h-5 transition-transform ${collapsed ? "rotate-180" : ""}`} />
          </button>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const IconComponent = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-md shadow-sky-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/80"
                }`}
                title={collapsed ? item.name : undefined}
              >
                <IconComponent className="w-5 h-5 shrink-0" />
                {!collapsed && (
                  <div className="flex items-center justify-between w-full">
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-400 text-slate-900 uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile & Logout */}
      <div className="p-3 border-t border-slate-800">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-cyan-400 hover:bg-slate-800 mb-2 transition-colors"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          {!collapsed && <span>View Main Website</span>}
        </Link>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>

    </aside>
  );
}
