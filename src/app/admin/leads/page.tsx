"use client";

import React, { useState } from "react";
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  MessageCircle, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  X,
  FileSpreadsheet
} from "lucide-react";
import { useData, LeadItem } from "@/context/DataContext";
import { clinicInfo } from "@/data/clinicData";

export default function AdminLeadsPage() {
  const { leads, updateLeadStatus, deleteLead } = useData();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(search.toLowerCase()) ||
                          lead.phone.includes(search) ||
                          lead.treatment.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportCSV = () => {
    const headers = "ID,Name,Phone,Email,Treatment,Date,Time,Status,Source\n";
    const rows = filteredLeads.map(l => 
      `"${l.id}","${l.name}","${l.phone}","${l.email}","${l.treatment}","${l.preferredDate}","${l.preferredTime}","${l.status}","${l.source}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vinayak_dental_leads_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  const handleWhatsAppAction = (lead: LeadItem) => {
    const text = encodeURIComponent(
      `Hello ${lead.name}, this is Vinayak Dental Clinic Jaipur following up regarding your appointment inquiry for ${lead.treatment}.`
    );
    window.open(`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}?text=${text}`, "_blank");
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-sky-500" />
            Leads & Inquiries Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            View, track, assign, and export all patient form submissions and WhatsApp leads.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Export CSV / Excel
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, phone, or treatment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto text-xs font-semibold">
          <span className="text-slate-400 font-bold uppercase text-[10px] mr-1">Status:</span>
          {["All", "New", "Contacted", "Confirmed", "Cancelled"].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                statusFilter === st
                  ? "bg-sky-600 text-white font-bold"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Data Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Patient Name</th>
                <th className="py-3.5 px-4">Phone & Email</th>
                <th className="py-3.5 px-4">Requested Treatment</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Source & IP</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors">
                  <td className="py-4 px-4 font-bold text-slate-900 dark:text-white">
                    {lead.name}
                    <span className="block text-[10px] font-normal text-slate-400">{lead.createdAt}</span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{lead.phone}</p>
                    <p className="text-[10px] text-slate-400">{lead.email || "No email"}</p>
                  </td>
                  <td className="py-4 px-4 font-bold text-sky-600 dark:text-sky-400">
                    {lead.treatment}
                  </td>
                  <td className="py-4 px-4 text-slate-700 dark:text-slate-300">
                    <p className="font-semibold">{lead.preferredDate || "Flexible"}</p>
                    <p className="text-[10px] text-slate-400">{lead.preferredTime}</p>
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    <span className="font-bold">{lead.source}</span>
                    <span className="block text-[10px] text-slate-400">IP: {lead.ip}</span>
                  </td>
                  <td className="py-4 px-4">
                    <select
                      value={lead.status}
                      onChange={(e) => updateLeadStatus(lead.id, e.target.value as any)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border-0 outline-none cursor-pointer ${
                        lead.status === "New" ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" :
                        lead.status === "Confirmed" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" :
                        lead.status === "Contacted" ? "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300" :
                        "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="py-4 px-4 text-right space-x-1">
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="p-1.5 rounded-lg bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 hover:bg-sky-100"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleWhatsAppAction(lead)}
                      className="p-1.5 rounded-lg bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100"
                      title="WhatsApp Contact"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteLead(lead.id)}
                      className="p-1.5 rounded-lg bg-red-50 dark:bg-slate-800 text-red-600 dark:text-red-400 hover:bg-red-100"
                      title="Delete Lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Detail View Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{selectedLead.name}</h3>
                <p className="text-xs text-sky-600 font-bold">{selectedLead.treatment}</p>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                <p><span className="font-bold text-slate-400">Phone:</span> {selectedLead.phone}</p>
                <p><span className="font-bold text-slate-400">Email:</span> {selectedLead.email || "N/A"}</p>
                <p><span className="font-bold text-slate-400">Requested Date:</span> {selectedLead.preferredDate} ({selectedLead.preferredTime})</p>
                <p><span className="font-bold text-slate-400">Source:</span> {selectedLead.source} | IP: {selectedLead.ip}</p>
                <p><span className="font-bold text-slate-400">Submission Date:</span> {selectedLead.createdAt}</p>
              </div>

              <div>
                <p className="font-bold text-slate-700 dark:text-slate-300 uppercase mb-1 text-[10px]">Patient Notes / Message:</p>
                <div className="p-3 bg-sky-50 dark:bg-slate-800/60 rounded-xl text-slate-800 dark:text-slate-200 border border-sky-100 dark:border-slate-700">
                  {selectedLead.message || "No notes provided."}
                </div>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  updateLeadStatus(selectedLead.id, "Contacted");
                  setSelectedLead(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-sky-600 text-white font-bold text-xs"
              >
                Mark as Contacted
              </button>
              <button
                onClick={() => setSelectedLead(null)}
                className="py-2.5 px-4 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
