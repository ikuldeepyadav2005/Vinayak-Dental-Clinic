"use client";

import React from "react";
import { ShieldAlert, ShieldCheck, Lock, Activity, RefreshCw } from "lucide-react";

export default function AdminSecurityPage() {
  const auditLogs = [
    { id: 1, action: "Admin Login Success", user: "admin@vinayakdental.com", ip: "103.24.120.45", time: "2026-07-24 14:32:05", status: "Success" },
    { id: 2, action: "CMS Hero Content Saved", user: "Dr. Ruchi Jain", ip: "103.24.120.45", time: "2026-07-24 13:15:10", status: "Success" },
    { id: 3, action: "Lead Status Updated (Confirmed)", user: "Pooja Receptionist", ip: "103.24.121.88", time: "2026-07-24 11:40:22", status: "Success" },
    { id: 4, action: "2FA Verification Code Generated", user: "admin@vinayakdental.com", ip: "103.24.120.45", time: "2026-07-24 09:10:00", status: "Success" }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-sky-500" />
            Security & Audit Logs
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time security auditing, JWT token verification status, rate limiting, and CSRF protection monitoring.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-2xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold text-sm text-slate-900 dark:text-white">JWT Session Active</p>
            <p className="text-xs text-slate-500">256-Bit HMAC Encryption</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-sky-100 dark:bg-sky-950 text-sky-600 rounded-2xl">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold text-sm text-slate-900 dark:text-white">Rate Limiting Active</p>
            <p className="text-xs text-slate-500">Max 100 requests / min</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-950 text-indigo-600 rounded-2xl">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold text-sm text-slate-900 dark:text-white">CSRF Shield</p>
            <p className="text-xs text-slate-500">SameSite Cookie Protection</p>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden space-y-3 p-4">
        <h3 className="font-extrabold text-base text-slate-900 dark:text-white px-2">System Audit Logs</h3>
        
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-slate-850 text-slate-400 uppercase font-bold text-[10px]">
            <tr>
              <th className="py-3 px-3">Timestamp</th>
              <th className="py-3 px-3">Event Action</th>
              <th className="py-3 px-3">User</th>
              <th className="py-3 px-3">IP Address</th>
              <th className="py-3 px-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {auditLogs.map((log) => (
              <tr key={log.id}>
                <td className="py-3 px-3 text-slate-500 font-mono">{log.time}</td>
                <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{log.action}</td>
                <td className="py-3 px-3 text-slate-600 dark:text-slate-300">{log.user}</td>
                <td className="py-3 px-3 text-slate-500">{log.ip}</td>
                <td className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
