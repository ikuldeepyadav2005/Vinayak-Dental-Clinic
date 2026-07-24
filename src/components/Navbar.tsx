"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Phone, 
  Search, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Calendar, 
  Clock, 
  Sparkles,
  MapPin
} from "lucide-react";
import { clinicInfo } from "@/data/clinicData";

interface NavbarProps {
  onOpenBooking: (treatment?: string) => void;
  onOpenSearch: () => void;
  onOpenHoursModal: () => void;
  workingHours: { weekdays: string; sunday: string };
  activePage?: string;
  setActivePage?: (page: string) => void;
}

export default function Navbar({
  onOpenBooking,
  onOpenSearch,
  onOpenHoursModal,
  workingHours,
  activePage = "home",
  setActivePage
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Check saved theme or system preference
    if (localStorage.getItem("theme") === "dark" || 
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About Clinic", href: "#about", id: "about" },
    { name: "Doctors", href: "#doctors", id: "doctors" },
    { name: "Treatments", href: "#treatments", id: "treatments" },
    { name: "Smile Gallery", href: "#gallery", id: "gallery" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
    { name: "Pricing", href: "#pricing", id: "pricing" },
    { name: "Blog", href: "#blog", id: "blog" },
    { name: "Contact", href: "#contact", id: "contact" }
  ];

  const handleNavClick = (id: string, href: string) => {
    if (setActivePage) setActivePage(id);
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top Banner with Quick Info */}
      <div className="bg-gradient-to-r from-sky-900 via-sky-800 to-cyan-900 text-white text-xs py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1 opacity-90">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              Pratap Nagar, Sanganer, Jaipur
            </span>
            <span className="hidden sm:inline opacity-40">|</span>
            <button 
              onClick={onOpenHoursModal}
              className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors bg-white/10 px-2 py-0.5 rounded-full"
              title="Click to edit timings demo"
            >
              <Clock className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
              <span>{workingHours.weekdays.split(":")[0]}: {workingHours.weekdays.split(": ")[1]}</span>
              <span className="text-[10px] bg-cyan-400/20 text-cyan-200 px-1.5 py-0.2 rounded font-semibold ml-1">Editable</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="bg-amber-400/20 text-amber-300 font-bold px-2 py-0.5 rounded-full text-[11px] flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
              ⭐ {clinicInfo.googleRating} ({clinicInfo.totalReviews}+ Reviews)
            </span>
            <a 
              href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 font-bold hover:text-cyan-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              {clinicInfo.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? "glass-panel bg-white/85 dark:bg-slate-900/85 backdrop-blur-md shadow-lg border-b border-sky-100 dark:border-slate-800" 
          : "bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Clinic Logo */}
            <Link 
              href="#home" 
              onClick={() => handleNavClick("home", "#home")}
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-600 to-blue-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
                {/* Tooth Icon Graphic */}
                <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8.5 2 6 3.5 6 6c0 2.5 1 5 1.5 7.5S8.5 19 10 21c1.5 2 2.5 1 3.5 0s1.5-1 3-3.5 1.5-6.5 1.5-9C18 3.5 15.5 2 12 2zm0 15c-1.5 0-2.5-3-3-5.5S8 6 12 6s2.5 3 3 5.5-1.5 5.5-3 5.5z"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-sky-900 via-sky-700 to-cyan-600 dark:from-sky-300 dark:to-cyan-400 bg-clip-text text-transparent">
                  {clinicInfo.name}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {clinicInfo.nameHindi}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id, link.href)}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activePage === link.id
                      ? "text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 font-bold"
                      : "text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Search Trigger */}
              <button
                onClick={onOpenSearch}
                className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors"
                aria-label="Search site"
                title="Search services, FAQs & blogs"
              >
                <Search className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              </button>

              {/* Dark/Light Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle theme"
                title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-amber-400" />
                ) : (
                  <Moon className="w-5 h-5 text-sky-600" />
                )}
              </button>

              {/* Book Appointment CTA */}
              <button
                onClick={() => onOpenBooking()}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white font-bold text-sm shadow-md shadow-sky-500/25 hover:shadow-lg transition-all transform active:scale-95"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top duration-200">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id, link.href)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  activePage === link.id
                    ? "bg-sky-500 text-white font-bold"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {link.name}
              </button>
            ))}

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment Now
              </button>
              
              <a
                href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                className="w-full py-3 rounded-xl border border-sky-500 text-sky-600 dark:text-sky-400 font-bold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call Clinic ({clinicInfo.phone})
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
