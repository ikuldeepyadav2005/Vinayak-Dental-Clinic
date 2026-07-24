"use client";

import React, { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  UserCheck, 
  MessageCircle, 
  Mail, 
  Grid, 
  List,
  Sparkles
} from "lucide-react";
import { useData } from "@/context/DataContext";
import { doctorsData } from "@/data/doctorsData";

export default function AdminAppointmentsPage() {
  const { leads, updateLeadStatus } = useData();
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [notificationMsg, setNotificationMsg] = useState("");

  const handleSendNotification = (leadName: string, type: "WhatsApp" | "Email") => {
    setNotificationMsg(`${type} confirmation dispatch queued for ${leadName}!`);
    setTimeout(() => setNotificationMsg(""), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-sky-500" />
            Appointments & Doctor Assignment
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Approve, reschedule, assign attending doctors, and dispatch instant SMS/WhatsApp confirmations.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewMode("list")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
              viewMode === "list" ? "bg-sky-600 text-white" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <List className="w-4 h-4" />
            <span>List View</span>
          </button>
          <button
            onClick={() => setViewMode("calendar")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
              viewMode === "calendar" ? "bg-sky-600 text-white" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>Calendar View</span>
          </button>
        </div>
      </div>

      {notificationMsg && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-800 rounded-xl text-xs text-emerald-300 font-semibold text-center flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {viewMode === "list" ? (
        /* List View */
        <div className="space-y-4">
          {leads.map((appt) => (
            <div 
              key={appt.id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{appt.name}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    appt.status === "Confirmed" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" :
                    appt.status === "New" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" :
                    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}>
                    {appt.status}
                  </span>
                </div>

                <p className="text-xs font-bold text-sky-600 dark:text-sky-400">
                  🩺 {appt.treatment}
                </p>
                <p className="text-xs text-slate-500">
                  📅 Date: <span className="font-semibold text-slate-800 dark:text-slate-200">{appt.preferredDate || "Not specified"}</span> | ⏰ Window: <span className="font-semibold text-slate-800 dark:text-slate-200">{appt.preferredTime}</span>
                </p>
              </div>

              {/* Assign Doctor & Quick Actions */}
              <div className="flex flex-wrap items-center gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 dark:border-slate-800">
                
                {/* Assign Doctor Selector */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-0.5">Assigned Doctor:</label>
                  <select
                    value={appt.assignedDoctor || doctorsData[0].name}
                    onChange={(e) => updateLeadStatus(appt.id, appt.status, e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white outline-none"
                  >
                    {doctorsData.map((doc) => (
                      <option key={doc.id} value={doc.name}>
                        {doc.name} ({doc.title.split("&")[0]})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Approve / Confirm */}
                <button
                  onClick={() => updateLeadStatus(appt.id, "Confirmed")}
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Approve
                </button>

                {/* Reject / Cancel */}
                <button
                  onClick={() => updateLeadStatus(appt.id, "Cancelled")}
                  className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1 shadow-sm"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Reject
                </button>

                {/* Dispatch Confirmation Actions */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleSendNotification(appt.name, "WhatsApp")}
                    className="p-2 rounded-xl bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100"
                    title="Send WhatsApp Confirmation"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleSendNotification(appt.name, "Email")}
                    className="p-2 rounded-xl bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 hover:bg-sky-100"
                    title="Send Email Confirmation"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      ) : (
        /* Calendar View Simulator */
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              July 2026 Appointment Calendar
            </h3>
            <span className="text-xs font-bold text-sky-600">Today: July 24, 2026</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => (
              <div key={i} className="font-bold text-slate-400 py-2 uppercase text-[10px]">{d}</div>
            ))}
            {[...Array(31)].map((_, dayIdx) => {
              const dayNum = dayIdx + 1;
              const hasAppt = dayNum === 24 || dayNum === 25 || dayNum === 26;
              return (
                <div 
                  key={dayIdx} 
                  className={`p-3 rounded-2xl border text-left min-h-[70px] ${
                    hasAppt ? "bg-sky-50 dark:bg-slate-800 border-sky-300 dark:border-sky-700" : "border-slate-100 dark:border-slate-800"
                  }`}
                >
                  <span className="font-bold text-slate-900 dark:text-white">{dayNum}</span>
                  {hasAppt && (
                    <span className="block mt-1 px-1.5 py-0.5 rounded bg-sky-600 text-white font-black text-[9px] truncate">
                      {dayNum === 24 ? "3 Appointments" : "2 Appointments"}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
