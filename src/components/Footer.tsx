"use client";

import React from "react";
import Link from "next/link";
import { 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  MessageSquare, 
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { clinicInfo } from "@/data/clinicData";
import { servicesData } from "@/data/servicesData";

interface FooterProps {
  onOpenBooking: (treatment?: string) => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const topServices = servicesData.slice(0, 8);

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 relative overflow-hidden">
      {/* Soft Background Accent Lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">

          {/* Col 1: Clinic Info */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-sky-600 flex items-center justify-center text-white shadow-lg">
                <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8.5 2 6 3.5 6 6c0 2.5 1 5 1.5 7.5S8.5 19 10 21c1.5 2 2.5 1 3.5 0s1.5-1 3-3.5 1.5-6.5 1.5-9C18 3.5 15.5 2 12 2zm0 15c-1.5 0-2.5-3-3-5.5S8 6 12 6s2.5 3 3 5.5-1.5 5.5-3 5.5z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">{clinicInfo.name}</h3>
                <p className="text-xs font-medium text-cyan-400">{clinicInfo.nameHindi}</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              {clinicInfo.tagline}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-4 h-4 fill-amber-300" />
              <span>⭐ {clinicInfo.googleRating} / 5.0 Rating ({clinicInfo.totalReviews}+ Patient Reviews)</span>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                className="p-2.5 rounded-xl bg-sky-600/20 hover:bg-sky-600 text-sky-400 hover:text-white transition-colors"
                title="Call Clinic"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${clinicInfo.whatsapp}?text=Hello%20Vinayak%20Dental%20Clinic,%20I%20want%20to%20inquire%20about%20a%20dental%20appointment.`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white transition-colors"
                title="Chat on WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href={clinicInfo.googleMapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600 text-cyan-400 hover:text-white transition-colors"
                title="Get Directions"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Quick Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Home", href: "#home" },
                { name: "About Clinic", href: "#about" },
                { name: "Our Doctors", href: "#doctors" },
                { name: "Dental Treatments", href: "#treatments" },
                { name: "Smile Transformations", href: "#gallery" },
                { name: "Patient Reviews", href: "#testimonials" },
                { name: "Transparent Pricing", href: "#pricing" },
                { name: "Dental Health Blog", href: "#blog" },
                { name: "Contact & Location", href: "#contact" }
              ].map((item, idx) => (
                <li key={idx}>
                  <a 
                    href={item.href}
                    className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-slate-300"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-cyan-500" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Treatments */}
          <div>
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Popular Treatments
            </h4>
            <ul className="space-y-2.5 text-sm">
              {topServices.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onOpenBooking(service.title)}
                    className="hover:text-cyan-400 transition-colors text-left flex items-center gap-1.5 text-slate-300 w-full"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-sky-400" />
                    <span>{service.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-5">
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Clinic Contact
            </h4>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-snug">
                  {clinicInfo.address.full}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                <a href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`} className="text-slate-300 hover:text-cyan-400 font-semibold">
                  {clinicInfo.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                <span className="text-slate-300">{clinicInfo.email}</span>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Working Hours:</p>
                  <p className="text-xs text-slate-400 mt-0.5">{clinicInfo.workingHours.weekdays}</p>
                  <p className="text-xs text-amber-400 font-medium mt-0.5">{clinicInfo.workingHours.sunday}</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={clinicInfo.googleMapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Copyright and Legal links */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {clinicInfo.name} ({clinicInfo.nameHindi}). All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-200 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-200 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-200 cursor-pointer">Sitemap</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
