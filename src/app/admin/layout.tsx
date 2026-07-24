"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import { DataProvider } from "@/context/DataContext";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // If on login page, render without admin layout chrome
  if (pathname === "/admin/login") {
    return (
      <AdminAuthProvider>
        <DataProvider>
          {children}
        </DataProvider>
      </AdminAuthProvider>
    );
  }

  return (
    <AdminAuthProvider>
      <DataProvider>
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
          {/* Admin Navigation Sidebar */}
          <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

          {/* Admin Header Bar */}
          <AdminHeader collapsed={collapsed} />

          {/* Main Content Area */}
          <main className={`p-6 transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"}`}>
            {children}
          </main>
        </div>
      </DataProvider>
    </AdminAuthProvider>
  );
}
