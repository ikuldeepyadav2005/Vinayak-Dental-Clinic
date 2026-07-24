"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Calendar, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Star, 
  User, 
  Search, 
  ChevronDown, 
  ChevronRight, 
  Heart, 
  Smile, 
  Activity, 
  Zap, 
  Layers, 
  Cpu, 
  PhoneCall, 
  ExternalLink,
  Users,
  Lock,
  ThumbsUp,
  FileText
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import AppointmentModal from "@/components/AppointmentModal";
import SearchModal from "@/components/SearchModal";
import EditableHoursModal from "@/components/EditableHoursModal";
import ServiceDetailModal from "@/components/ServiceDetailModal";
import BlogDetailModal from "@/components/BlogDetailModal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import DynamicIcon from "@/components/DynamicIcon";
import SchemaOrg from "@/components/SchemaOrg";

import { clinicInfo } from "@/data/clinicData";
import { servicesData, ServiceItem } from "@/data/servicesData";
import { doctorsData, Doctor } from "@/data/doctorsData";
import { testimonialsData, reviewsSummary } from "@/data/testimonialsData";
import { smileCases, clinicPhotos } from "@/data/galleryData";
import { pricingPackages } from "@/data/pricingData";
import { blogsData, BlogPost } from "@/data/blogsData";
import { faqsData } from "@/data/faqsData";

export default function HomePage() {
  // State variables for modals & interactions
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBookingTreatment, setSelectedBookingTreatment] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isHoursModalOpen, setIsHoursModalOpen] = useState(false);
  
  const [workingHours, setWorkingHours] = useState({
    weekdays: clinicInfo.workingHours.weekdays,
    sunday: clinicInfo.workingHours.sunday
  });

  const [activeServiceModal, setActiveServiceModal] = useState<ServiceItem | null>(null);
  const [activeBlogModal, setActiveBlogModal] = useState<BlogPost | null>(null);

  const [serviceCategoryFilter, setServiceCategoryFilter] = useState<string>("All");
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState<string>("Before & After");
  const [activeFaqId, setActiveFaqId] = useState<string | null>(faqsData[0].id);
  const [activePage, setActivePage] = useState<string>("home");

  const openBookingModal = (treatmentTitle?: string) => {
    if (treatmentTitle) setSelectedBookingTreatment(treatmentTitle);
    else setSelectedBookingTreatment("");
    setIsBookingOpen(true);
  };

  // Why Choose Us Items
  const whyChooseUsList = [
    { title: "Modern Equipment", desc: "Digital RVG, Rotary Endodontics & LED Laser units.", icon: Cpu },
    { title: "Experienced Doctors", desc: "Led by Dr. Ruchi Jain with 12+ years clinical excellence.", icon: Award },
    { title: "Pain Free Treatment", desc: "Digital local anesthesia & gentle atraumatic protocols.", icon: Heart },
    { title: "Sterilized Instruments", desc: "Class-B vacuum autoclave pouch sterilization.", icon: ShieldCheck },
    { title: "Affordable Prices", desc: "Transparent rates with flexible zero-interest EMI options.", icon: CheckCircle2 },
    { title: "Transparent Consultation", desc: "Honest diagnosis shown live on digital X-ray screen.", icon: Sparkles },
    { title: "Digital Diagnosis", desc: "Low-radiation intraoral cameras and instant scans.", icon: Activity },
    { title: "Friendly Staff", desc: "Warm, empathetic care ensuring a stress-free visit.", icon: Users },
    { title: "Emergency Care", desc: "Same-day priority appointments for acute toothaches.", icon: PhoneCall }
  ];

  // Service categories
  const categories = ["All", "Preventive", "Restorative", "Cosmetic", "Orthodontic", "Surgical", "Emergency"];
  const filteredServices = serviceCategoryFilter === "All" 
    ? servicesData 
    : servicesData.filter(s => s.category === serviceCategoryFilter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Schema.org JSON-LD for LocalBusiness & Dentist SEO */}
      <SchemaOrg />

      {/* Top Navigation */}
      <Navbar
        onOpenBooking={openBookingModal}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenHoursModal={() => setIsHoursModalOpen(true)}
        workingHours={workingHours}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main>
        {/* ========================================================================= */}
        {/* 1. HERO SECTION */}
        {/* ========================================================================= */}
        <section id="home" className="relative pt-8 pb-20 lg:pt-16 lg:pb-32 overflow-hidden gradient-bg-light">
          {/* Subtle Background Glows */}
          <div className="absolute top-10 left-1/3 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Left Column: Headlines & CTAs */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                
                {/* Rating Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-800/80 border border-sky-200 dark:border-slate-700 shadow-sm backdrop-blur-md">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    ⭐ {clinicInfo.googleRating} / 5.0 Rating ({clinicInfo.totalReviews}+ Verified Patient Reviews)
                  </span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                  Healthy Smile <br className="hidden sm:inline" />
                  <span className="bg-gradient-to-r from-sky-600 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
                    Begins Here
                  </span>
                </h1>

                {/* Sub Heading */}
                <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  Advanced Dental Care with Modern Technology and Experienced Dentists in Jaipur.
                </p>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <button
                    onClick={() => openBookingModal()}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white font-black text-base shadow-xl shadow-sky-500/25 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-0.5 active:scale-95"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Book Appointment</span>
                  </button>

                  <a
                    href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-sky-500 hover:bg-sky-50 dark:hover:bg-slate-700 text-sky-600 dark:text-sky-400 font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Call Now ({clinicInfo.phone})</span>
                  </a>

                  <a
                    href={`https://wa.me/${clinicInfo.whatsapp}?text=Hello%20Vinayak%20Dental%20Clinic,%20I%20want%20to%20book%20a%20dental%20appointment.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Key Highlights Bar */}
                <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 max-w-xl mx-auto lg:mx-0 text-left">
                  <div>
                    <span className="block text-2xl font-black text-sky-600 dark:text-sky-400">12+ Yrs</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Clinical Experience</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-cyan-600 dark:text-cyan-400">8,000+</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Happy Smiles</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-emerald-600 dark:text-emerald-400">100%</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Painless Care</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Hero Visual Card / Glassmorphic Showcase */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                    alt="Smiling family at Vinayak Dental Clinic"
                    className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

                  {/* Floating Overlay Badge 1 */}
                  <div className="absolute top-6 right-6 glass-panel px-4 py-2.5 rounded-2xl text-slate-900 dark:text-white shadow-xl flex items-center gap-3 animate-pulse">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <div>
                      <p className="text-xs font-black">Open Today</p>
                      <p className="text-[10px] text-slate-600 dark:text-slate-300">9:00 AM – 8:00 PM</p>
                    </div>
                  </div>

                  {/* Floating Overlay Badge 2 */}
                  <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-2xl text-slate-900 dark:text-white shadow-2xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-extrabold text-sky-600 dark:text-sky-400">Dr. Ruchi Jain (BDS, MDS)</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Chief Dental Surgeon</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Pratap Nagar, Jaipur</p>
                    </div>
                    <button
                      onClick={() => openBookingModal()}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-bold text-xs shadow-md"
                    >
                      Book Visit
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* ========================================================================= */}
        {/* 2. SERVICES SECTION (18 TREATMENTS) */}
        {/* ========================================================================= */}
        <section id="treatments" className="py-20 bg-white dark:bg-slate-950 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider mb-3">
                Comprehensive Dental Care
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Our Dental Treatments & Services
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                From preventive checkups and painless root canals to clear aligners and dental implants, we provide complete family dental solutions.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setServiceCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    serviceCategoryFilter === cat
                      ? "bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-md scale-105"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  {cat} Dentistry
                </button>
              ))}
            </div>

            {/* Services Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="glass-card p-6 flex flex-col justify-between relative group cursor-pointer"
                  onClick={() => setActiveServiceModal(service)}
                >
                  {service.popular && (
                    <span className="absolute top-4 right-4 bg-amber-400 text-slate-900 font-black text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow">
                      Popular Treatment
                    </span>
                  )}

                  <div>
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-400 text-white flex items-center justify-center mb-5 shadow-md shadow-sky-500/20 group-hover:scale-110 transition-transform">
                      <DynamicIcon name={service.iconName} className="w-7 h-7" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {service.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Footer Info & Action */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400">Starting From</span>
                      <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                        {service.startingPrice}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveServiceModal(service);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 font-bold text-xs group-hover:bg-sky-600 group-hover:text-white transition-all flex items-center gap-1"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 3. WHY CHOOSE US */}
        {/* ========================================================================= */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 font-bold text-xs uppercase tracking-wider mb-3">
                Patient First Commitment
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Why Choose Vinayak Dental Clinic?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                We combine compassionate care, state-of-the-art dental equipment, and ethical transparency to make every visit comfortable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whyChooseUsList.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div 
                    key={idx}
                    className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-start gap-4"
                  >
                    <div className="p-3 rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-500 text-white shrink-0 shadow-md">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 4. ABOUT CLINIC */}
        {/* ========================================================================= */}
        <section id="about" className="py-20 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Left Image Collage */}
              <div className="lg:col-span-6 relative">
                <div className="grid grid-cols-2 gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600"
                    alt="Vinayak Dental Clinic Interior"
                    className="rounded-3xl shadow-lg object-cover h-64 w-full"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600"
                    alt="Dental Consultation"
                    className="rounded-3xl shadow-lg object-cover h-64 w-full mt-8"
                  />
                </div>

                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 glass-panel px-6 py-3 rounded-2xl text-center shadow-xl border border-white dark:border-slate-700">
                  <p className="text-xl font-black text-sky-600 dark:text-sky-400">100% Infection Free</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold">Strict Autoclave Sterilization Standards</p>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-xs uppercase tracking-wider">
                  About Vinayak Dental Clinic
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                  Providing Exceptional Dental Care with Heart and Precision
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  Located in Pratap Nagar, Sanganer, Jaipur, <strong>Vinayak Dental Clinic (विनायक डेंटल क्लिनिक)</strong> is dedicated to delivering world-class oral healthcare in a warm, relaxing environment.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    "Experienced Dentists led by Dr. Ruchi Jain",
                    "Patient First Approach with zero unnecessary procedures",
                    "Latest Dental Technology: Digital RVG, Rotary RCT & Lasers",
                    "Class-B Vacuum Autoclave Hygiene & Sterilization",
                    "Personalized Treatment Plans for all age groups",
                    "Comfortable, stress-free climate-controlled environment",
                    "Ethical & Transparent Consultation with video X-ray explanation"
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="p-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => openBookingModal()}
                    className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-sky-500/20 hover:shadow-xl transition-all"
                  >
                    Schedule a Consultation
                  </button>
                </div>

              </div>

            </div>
          </div>
        </section>


        {/* ========================================================================= */}
        {/* 5. DOCTORS SECTION */}
        {/* ========================================================================= */}
        <section id="doctors" className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold text-xs uppercase tracking-wider mb-3">
                Expert Clinical Team
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Meet Our Experienced Dentists
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                Our specialists bring decades of combined experience, advanced clinical qualifications, and a gentle touch to every treatment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {doctorsData.map((doc) => (
                <div 
                  key={doc.id}
                  className="glass-card overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col justify-between group"
                >
                  <div>
                    {/* Doctor Photo */}
                    <div className="relative h-72 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-4 left-4 bg-sky-600 text-white font-bold text-xs px-3 py-1 rounded-full shadow">
                        {doc.experience}
                      </span>
                    </div>

                    {/* Doctor Details */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                          {doc.name}
                        </h3>
                        <p className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider mt-0.5">
                          {doc.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">
                          🎓 {doc.education}
                        </p>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {doc.bio}
                      </p>

                      {/* Specializations */}
                      <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Specializations:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {doc.specialization.map((spec, i) => (
                            <span key={i} className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 text-[11px] font-semibold border border-sky-100 dark:border-slate-700">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Doctor Card Footer CTA */}
                  <div className="p-6 pt-0 space-y-3">
                    <button
                      onClick={() => openBookingModal(`Consultation with ${doc.name}`)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
                    >
                      <Calendar className="w-4 h-4" />
                      Book Consultation with {doc.name.split(" ")[1]}
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 6. GALLERY (BEFORE/AFTER SLIDER + CLINIC INFRASTRUCTURE) */}
        {/* ========================================================================= */}
        <section id="gallery" className="py-20 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 font-bold text-xs uppercase tracking-wider mb-3">
                Real Patient Results & Infrastructure
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Smile Gallery & Clinic Environment
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                Drag the interactive before-and-after slider to explore real smile makeovers, or tour our modern clinical facilities in Pratap Nagar.
              </p>
            </div>

            {/* Gallery Category Filter */}
            <div className="flex items-center justify-center gap-3 mb-10">
              {["Before & After", "Clinic Tour"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGalleryCategoryFilter(cat)}
                  className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
                    galleryCategoryFilter === cat
                      ? "bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-md scale-105"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Before & After Interactive Sliders */}
            {galleryCategoryFilter === "Before & After" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {smileCases.map((item) => (
                  <div key={item.id} className="p-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md">
                    <BeforeAfterSlider item={item} />
                  </div>
                ))}
              </div>
            ) : (
              /* Clinic Photo Tour Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {clinicPhotos.map((photo) => (
                  <div key={photo.id} className="rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-800 group relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">{photo.category}</span>
                      <p className="font-bold text-sm">{photo.title}</p>
                      <p className="text-xs text-slate-300 line-clamp-2 mt-1">{photo.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 7. TESTIMONIALS (GOOGLE REVIEW STYLE CARDS) */}
        {/* ========================================================================= */}
        <section id="testimonials" className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
              
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block px-3.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 font-bold text-xs uppercase tracking-wider">
                  Patient Reviews & Ratings
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                  Trusted by 80+ Patients in Jaipur
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  Read genuine feedback from families and individuals who experienced painless dental treatments at Vinayak Dental Clinic.
                </p>

                {/* Score Summary Box */}
                <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-5xl font-black text-slate-900 dark:text-white">4.8</span>
                    <div>
                      <div className="flex items-center text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                        Based on 80+ Google Reviews
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-12 font-bold">5 Stars</span>
                      <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full w-[92%]" />
                      </div>
                      <span className="w-8 text-right font-bold">92%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-12 font-bold">4 Stars</span>
                      <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full w-[6%]" />
                      </div>
                      <span className="w-8 text-right font-bold">6%</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Review Cards Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {testimonialsData.map((item) => (
                  <div key={item.id} className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-amber-400">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400" />
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                          ✓ Verified Google Review
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed mt-3">
                        &ldquo;{item.review}&rdquo;
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-black text-slate-900 dark:text-white">{item.name}</p>
                        <p className="text-[10px] text-slate-400">{item.location} • {item.treatment}</p>
                      </div>
                      <span className="text-[10px] text-slate-400">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 8. PRICING SECTION */}
        {/* ========================================================================= */}
        <section id="pricing" className="py-20 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-xs uppercase tracking-wider mb-3">
                Transparent & Affordable
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Treatment Pricing Packages
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                Clear, upfront pricing with zero hidden costs. Flexible 0% interest EMI options available for aligners and implants.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pricingPackages.map((pkg) => (
                <div 
                  key={pkg.id}
                  className={`p-8 rounded-3xl border flex flex-col justify-between relative transition-all duration-300 hover:shadow-2xl ${
                    pkg.popular
                      ? "bg-slate-900 text-white border-cyan-500 shadow-xl shadow-cyan-500/10 scale-105"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-sky-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                      pkg.popular ? "bg-slate-800 text-cyan-400" : "bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400"
                    }`}>
                      {pkg.category}
                    </span>

                    <h3 className="text-xl font-extrabold mt-3 mb-1">{pkg.name}</h3>
                    <p className={`text-xs ${pkg.popular ? "text-slate-300" : "text-slate-500 dark:text-slate-400"}`}>
                      {pkg.tagline}
                    </p>

                    <div className="my-6 flex items-baseline gap-2">
                      <span className="text-4xl font-black text-emerald-500">{pkg.price}</span>
                      {pkg.originalPrice && (
                        <span className={`text-sm line-through ${pkg.popular ? "text-slate-400" : "text-slate-400"}`}>
                          {pkg.originalPrice}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-3 text-xs mb-8">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => openBookingModal(pkg.name)}
                    className={`w-full py-3.5 rounded-2xl font-bold text-xs shadow-md transition-all ${
                      pkg.popular
                        ? "bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 text-white"
                        : "bg-sky-600 hover:bg-sky-700 text-white"
                    }`}
                  >
                    Book Treatment at {pkg.price}
                  </button>

                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 9. FAQ SECTION (15 DENTAL FAQS) */}
        {/* ========================================================================= */}
        <section id="faq" className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 font-bold text-xs uppercase tracking-wider mb-3">
                Patient Help Center
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                Have questions about root canals, clear aligners, prices, or appointment timing? We have answers.
              </p>
            </div>

            <div className="space-y-3">
              {faqsData.map((faq) => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setActiveFaqId(isOpen ? null : faq.id)}
                      className="w-full p-5 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center justify-between gap-4"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 font-black text-xs flex items-center justify-center shrink-0">
                          Q
                        </span>
                        {faq.question}
                      </span>
                      <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? "rotate-180 text-sky-500" : ""}`} />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-0 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60 mt-1">
                        <p className="pt-3">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 10. BLOG SECTION */}
        {/* ========================================================================= */}
        <section id="blog" className="py-20 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-teal-100 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300 font-bold text-xs uppercase tracking-wider mb-3">
                Dental Knowledge & Guides
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Dental Health Articles & Blogs
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                Expert tips written by Dr. Ruchi Jain and clinical specialists to help you maintain a healthy, cavity-free smile.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogsData.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setActiveBlogModal(post)}
                  className="glass-card overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-sky-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-3 text-[11px] text-slate-400">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <span className="text-xs font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Full Article <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ========================================================================= */}
        {/* 11. CONTACT & GOOGLE MAPS SECTION */}
        {/* ========================================================================= */}
        <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950/80 text-cyan-700 dark:text-cyan-300 font-bold text-xs uppercase tracking-wider mb-3">
                Visit Vinayak Dental Clinic
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                Location & Contact Details
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
                Located near Community Center, Kumbha Marg, Pratap Nagar, Sanganer, Jaipur.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Contact Card */}
              <div className="lg:col-span-5 p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-sky-600 text-white flex items-center justify-center font-bold shadow-md">
                    📍
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{clinicInfo.name}</h3>
                    <p className="text-xs text-sky-600 dark:text-sky-400 font-bold">{clinicInfo.nameHindi}</p>
                  </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Clinic Address:</p>
                      <p className="text-slate-600 dark:text-slate-300 leading-snug mt-0.5">
                        {clinicInfo.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Phone & Appointment Booking:</p>
                      <a href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`} className="text-sky-600 font-bold hover:underline">
                        {clinicInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">Operational Hours:</p>
                      <p className="text-slate-600 dark:text-slate-300">{workingHours.weekdays}</p>
                      <p className="text-amber-500 font-bold mt-0.5">{workingHours.sunday}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={clinicInfo.googleMapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Get Directions
                  </a>

                  <button
                    onClick={() => openBookingModal()}
                    className="py-3 px-5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white font-bold text-xs"
                  >
                    Book Visit
                  </button>
                </div>

              </div>

              {/* Google Map Embed */}
              <div className="lg:col-span-7 h-[420px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
                <iframe
                  title="Vinayak Dental Clinic Location"
                  src={clinicInfo.googleMapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onOpenBooking={openBookingModal} />

      {/* Floating WhatsApp and Emergency Call */}
      <FloatingActions />

      {/* Modals */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialTreatment={selectedBookingTreatment}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectTreatment={(title) => openBookingModal(title)}
      />

      <EditableHoursModal
        isOpen={isHoursModalOpen}
        onClose={() => setIsHoursModalOpen(false)}
        workingHours={workingHours}
        onSaveHours={(newHours) => setWorkingHours(newHours)}
      />

      <ServiceDetailModal
        service={activeServiceModal}
        onClose={() => setActiveServiceModal(null)}
        onBook={(title) => openBookingModal(title)}
      />

      <BlogDetailModal
        blog={activeBlogModal}
        onClose={() => setActiveBlogModal(null)}
        onBook={() => openBookingModal()}
      />

    </div>
  );
}
