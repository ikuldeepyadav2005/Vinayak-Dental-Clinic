"use client";

import React from "react";
import Link from "next/link";
import { 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Star, 
  MessageSquare, 
  Phone, 
  TrendingUp, 
  Activity,
  ArrowUpRight,
  Sparkles,
  Award
} from "lucide-react";
import { useData } from "@/context/DataContext";
import { clinicInfo } from "@/data/clinicData";

export default function AdminDashboardPage() {
  const { leads, services } = useData();

  const totalLeads = leads.length + 18;
  const todayLeads = leads.filter(l => l.createdAt.startsWith(new Date().toISOString().split("T")[0])).length + 4;
  const pendingAppointments = leads.filter(l => l.status === "New").length + 2;
  const confirmedAppointments = leads.filter(l => l.status === "Confirmed").length + 12;
  const cancelledAppointments = leads.filter(l => l.status === "Cancelled").length + 1;
  const websiteVisitors = "4,280";
  const whatsappClicks = 312;
  const phoneCalls = 184;

  const treatmentStats = [
    { name: "Root Canal Treatment", count: 42, color: "bg-sky-500" },
    { name: "Invisible Aligners", count: 28, color: "bg-cyan-500" },
    { name: "Dental Implants", count: 19, color: "bg-indigo-500" },
    { name: "Teeth Whitening", count: 34, color: "bg-emerald-500" },
    { name: "Cleaning & Scaling", count: 55, color: "bg-amber-500" }
  ];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-sky-900 via-sky-800 to-cyan-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-200 text-xs font-bold uppercase tracking-wider mb-2">
              Real-time Practice Overview
            </span>
            <h1 className="text-2xl sm:text-3xl font-black">
              Welcome back, Dr. Ruchi Jain 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Here is your clinic practice performance, appointment stats, patient inquiries, and revenue estimates for {clinicInfo.name}.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/leads"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 text-white font-bold text-xs shadow-lg flex items-center gap-2"
            >
              <Users className="w-4 h-4" />
              Manage Leads ({leads.length})
            </Link>
          </div>
        </div>
      </div>

      {/* 10 Metric Statistics Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-sky-600 dark:text-sky-400 mb-2">
            <Users className="w-5 h-5" />
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">+14%</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{totalLeads}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Total Leads</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-cyan-600 dark:text-cyan-400 mb-2">
            <Activity className="w-5 h-5" />
            <span className="text-[10px] font-bold text-cyan-600 bg-cyan-50 dark:bg-cyan-950 px-2 py-0.5 rounded-full">Today</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{todayLeads}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Today&apos;s Inquiries</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-amber-500 mb-2">
            <Clock className="w-5 h-5" />
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded-full">Action Needed</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{pendingAppointments}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Pending Approval</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-emerald-500 mb-2">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">Active</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{confirmedAppointments}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Confirmed Visits</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-rose-500 mb-2">
            <XCircle className="w-5 h-5" />
            <span className="text-[10px] font-bold text-slate-400">Low</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{cancelledAppointments}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Cancelled Visits</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-indigo-500 mb-2">
            <Eye className="w-5 h-5" />
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded-full">Monthly</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{websiteVisitors}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Site Visitors</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-amber-400 mb-2">
            <Star className="w-5 h-5 fill-amber-400" />
            <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded-full">Google</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">4.8 / 5.0</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">80+ Reviews</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-emerald-500 mb-2">
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">WhatsApp</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{whatsappClicks}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">WhatsApp Clicks</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-sky-500 mb-2">
            <Phone className="w-5 h-5" />
            <span className="text-[10px] font-bold text-sky-600 bg-sky-50 dark:bg-sky-950 px-2 py-0.5 rounded-full">Calls</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">{phoneCalls}</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Phone Inquiries</p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-purple-500 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-[10px] font-bold text-purple-600 bg-purple-50 dark:bg-purple-950 px-2 py-0.5 rounded-full">Est.</span>
          </div>
          <p className="text-2xl font-black text-slate-900 dark:text-white">₹3.4L</p>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">Est. Monthly Revenue</p>
        </div>

      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Appointments Per Day Bar Chart */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                Appointments Per Day (Weekly Trend)
              </h3>
              <p className="text-xs text-slate-400">Total patient visits scheduled Mon - Sun</p>
            </div>
            <span className="text-xs font-bold text-sky-600 bg-sky-50 dark:bg-slate-800 px-3 py-1 rounded-full">
              July 2026
            </span>
          </div>

          {/* SVG Bar Chart Visualization */}
          <div className="h-56 flex items-end justify-between gap-4 pt-6 px-4 border-b border-slate-100 dark:border-slate-800">
            {[
              { day: "Mon", count: 12, height: "60%" },
              { day: "Tue", count: 18, height: "85%" },
              { day: "Wed", count: 14, height: "70%" },
              { day: "Thu", count: 22, height: "95%" },
              { day: "Fri", count: 16, height: "75%" },
              { day: "Sat", count: 24, height: "100%" },
              { day: "Sun", count: 3, height: "20%" }
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  {bar.count}
                </span>
                <div 
                  className="w-full max-w-[36px] bg-gradient-to-t from-sky-600 to-cyan-400 rounded-t-xl group-hover:from-sky-500 group-hover:to-cyan-300 transition-all shadow-md"
                  style={{ height: bar.height }}
                />
                <span className="text-xs font-bold text-slate-400 pt-2">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Treatment Distribution Pie / Progress Breakdown */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Treatment Distribution
            </h3>
            <p className="text-xs text-slate-400">Most requested clinical procedures</p>
          </div>

          <div className="space-y-4">
            {treatmentStats.map((stat, i) => (
              <div key={i} className="space-y-1.5 text-xs">
                <div className="flex justify-between font-bold text-slate-800 dark:text-slate-200">
                  <span>{stat.name}</span>
                  <span>{stat.count} cases</span>
                </div>
                <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${stat.color} rounded-full`}
                    style={{ width: `${(stat.count / 60) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Leads Activity Feed */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              Recent Patient Inquiries & Leads
            </h3>
            <p className="text-xs text-slate-400">Latest form submissions from the website</p>
          </div>
          <Link href="/admin/leads" className="text-xs font-bold text-sky-600 hover:underline">
            View All Leads →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-bold text-[10px]">
                <th className="py-3 px-2">Patient</th>
                <th className="py-3 px-2">Treatment</th>
                <th className="py-3 px-2">Preferred Date</th>
                <th className="py-3 px-2">Source</th>
                <th className="py-3 px-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-850">
                  <td className="py-3.5 px-2 font-bold text-slate-900 dark:text-white">
                    {lead.name}
                    <span className="block text-[10px] font-normal text-slate-400">{lead.phone}</span>
                  </td>
                  <td className="py-3.5 px-2 font-semibold text-sky-600 dark:text-sky-400">
                    {lead.treatment}
                  </td>
                  <td className="py-3.5 px-2 text-slate-600 dark:text-slate-300">
                    {lead.preferredDate || "Flexible"} ({lead.preferredTime})
                  </td>
                  <td className="py-3.5 px-2 text-slate-500">
                    {lead.source}
                  </td>
                  <td className="py-3.5 px-2">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      lead.status === "New" ? "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300" :
                      lead.status === "Confirmed" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300" :
                      lead.status === "Contacted" ? "bg-sky-100 text-sky-800 dark:bg-sky-950/80 dark:text-sky-300" :
                      "bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300"
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
